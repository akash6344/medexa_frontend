import { getIdToken } from "@/app/utils/auth"
import axios, { AxiosRequestConfig, AxiosResponse } from "axios"

interface ApiConfig {
  baseUrl?: string
}

export interface Country {
  id: string
  iso_code: string
  name_en: string
  name_local: string
  currency_code: string
  currency_symbol: string
  vat_applicable: boolean
  vat_rate: number
  time_zone: string
  date_format: string
  phone_code: string
  active: boolean
  created_at: string
  updated_at: string
}

export interface Patient {
  id: string
  tenant_id: string
  category: string
  first_name: string
  last_name: string
  dob: string
  gender: string
  country_id: string
  blood_group: string
  civil_id: string
  passport_number: string
  issuing_country_id: string
  mobile_number: string
  alternate_number: string
  email: string
  emergency_contact: string
  city: string
  postal_code: string
  permanent_address: string
  insurance_provider_id: string
  plan_type: string
  policy_number: string
  policy_validity: string
  photo_url: string
  insurance_card_url: string
  status: "active" | "inactive"
  created_at: string
  updated_at: string
  created_by: string
  updated_by: string
  country?: Country
  issuing_country?: Country
}

export interface PatientListResponse {
  data: Patient[]
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
  success: boolean
}

export interface PatientResponse {
  data: Patient
  success: boolean
  message?: string
}

export interface GetPatientsParams {
  page?: number
  limit?: number
  status?: string
  search?: string
  gender?: string
  blood_group?: string
  country_id?: string
  category?: string
}

export interface CreatePatientParams {
  category: string
  first_name: string
  last_name: string
  dob: string
  gender: string
  country_id: string
  blood_group: string
  civil_id: string
  passport_number: string
  issuing_country_id: string
  mobile_number: string
  alternate_number: string
  email: string
  emergency_contact: string
  city: string
  postal_code: string
  permanent_address: string
  insurance_provider_id: string
  plan_type: string
  policy_number: string
  policy_validity: string
  photo_url: string
  insurance_card_url: string
  status: "active" | "inactive"
}

export interface UpdatePatientParams {
  category?: string
  first_name?: string
  last_name?: string
  dob?: string
  gender?: string
  country_id?: string
  blood_group?: string
  civil_id?: string
  passport_number?: string
  issuing_country_id?: string
  mobile_number?: string
  alternate_number?: string
  email?: string
  emergency_contact?: string
  city?: string
  postal_code?: string
  permanent_address?: string
  insurance_provider_id?: string
  plan_type?: string
  policy_number?: string
  policy_validity?: string
  photo_url?: string
  insurance_card_url?: string
  status?: "active" | "inactive"
}

export interface LinkFamilyMemberParams {
  family_member_id: string
  relationship_type: string
}

export interface LinkFamilyMemberResponse {
  success: boolean
  message?: string
  data?: any
}

class PatientsApiClient {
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

  async getPatients(
    params?: GetPatientsParams
  ): Promise<AxiosResponse<PatientListResponse>> {
    const config = await this.getJsonRequestConfig()
    return axios.get(`${this.baseUrl}/api/v1/patients`, {
      ...config,
      params,
    })
  }

  async createPatient(
    payload: CreatePatientParams
  ): Promise<AxiosResponse<PatientResponse>> {
    const config = await this.getJsonRequestConfig()
    return axios.post(`${this.baseUrl}/api/v1/patients`, payload, config)
  }

  async getPatientById(id: string): Promise<AxiosResponse<PatientResponse>> {
    const config = await this.getJsonRequestConfig()
    return axios.get(`${this.baseUrl}/api/v1/patients/${id}`, config)
  }

  async updatePatient(
    id: string,
    payload: UpdatePatientParams
  ): Promise<AxiosResponse<PatientResponse>> {
    const config = await this.getJsonRequestConfig()
    return axios.put(`${this.baseUrl}/api/v1/patients/${id}`, payload, config)
  }

  async deletePatient(id: string): Promise<AxiosResponse<any>> {
    const config = await this.getJsonRequestConfig()
    return axios.delete(`${this.baseUrl}/api/v1/patients/${id}`, config)
  }

  async linkFamilyMember(
    patientId: string,
    payload: LinkFamilyMemberParams
  ): Promise<AxiosResponse<LinkFamilyMemberResponse>> {
    const config = await this.getJsonRequestConfig()
    return axios.post(
      `${this.baseUrl}/api/v1/patients/${patientId}/family`,
      payload,
      config
    )
  }
}

export const createPatientsApiClient = (config: ApiConfig) =>
  new PatientsApiClient(config)
