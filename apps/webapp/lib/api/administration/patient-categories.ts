import { getIdToken } from "@/app/utils/auth"
import axios, { AxiosRequestConfig, AxiosResponse } from "axios"

interface ApiConfig {
  baseUrl?: string
}

export interface PatientCategory {
  id: string
  name: string
  description?: string
  status: "active" | "inactive"
  tenant_id: string
  created_at: string
  updated_at: string
  created_by: string
  updated_by: string
  createdBy?: {
    id: string
    name: string
  }
  updatedBy?: {
    id: string
    name: string
  }
}

export interface PatientCategoryListResponse {
  data: PatientCategory[]
  pagination?: {
    page: number
    limit: number
    totalPages: number
    totalData: number
  }
  success: boolean
}

export interface PatientCategoryResponse {
  data: PatientCategory
  success: boolean
  message?: string
}

export interface CreatePatientCategoryParams {
  name: string
  description?: string
  status: "active" | "inactive"
}

export interface UpdatePatientCategoryParams {
  name?: string
  description?: string
  status?: "active" | "inactive"
}

class PatientCategoriesApiClient {
  private baseUrl: string

  constructor(config: ApiConfig) {
    this.baseUrl = config.baseUrl ?? process.env.NEXT_PUBLIC_BASE_API_URI ?? ""
  }

  private async getJsonRequestConfig(): Promise<AxiosRequestConfig> {
    const token = await getIdToken()
    return {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: token ? `Bearer ${token}` : "",
      },
    }
  }

  async getPatientCategories(params?: {
    page?: number
    limit?: number
    status?: string
    search?: string
  }): Promise<AxiosResponse<PatientCategoryListResponse>> {
    const config = await this.getJsonRequestConfig()
    return axios.get(`${this.baseUrl}/api/v1/patient-categories`, {
      ...config,
      params,
    })
  }

  async createPatientCategory(
    payload: CreatePatientCategoryParams
  ): Promise<AxiosResponse<PatientCategoryResponse>> {
    const config = await this.getJsonRequestConfig()
    return axios.post(
      `${this.baseUrl}/api/v1/patient-categories`,
      payload,
      config
    )
  }

  async updatePatientCategory(
    id: string,
    payload: UpdatePatientCategoryParams
  ): Promise<AxiosResponse<PatientCategoryResponse>> {
    const config = await this.getJsonRequestConfig()
    return axios.put(
      `${this.baseUrl}/api/v1/patient-categories/${id}`,
      payload,
      config
    )
  }

  async deletePatientCategory(id: string): Promise<AxiosResponse<any>> {
    const config = await this.getJsonRequestConfig()
    return axios.delete(
      `${this.baseUrl}/api/v1/patient-categories/${id}`,
      config
    )
  }

  async getPatientCategoryById(
    id: string
  ): Promise<AxiosResponse<PatientCategoryResponse>> {
    const config = await this.getJsonRequestConfig()
    return axios.get(`${this.baseUrl}/api/v1/patient-categories/${id}`, config)
  }
}

export const createPatientCategoriesApiClient = (config: ApiConfig) =>
  new PatientCategoriesApiClient(config)
