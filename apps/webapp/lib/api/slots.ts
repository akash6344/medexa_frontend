import { getIdToken } from "@/app/utils/auth"
import axios, { AxiosRequestConfig, AxiosResponse } from "axios"

interface ApiConfig {
  baseUrl?: string
}

export type SlotVisitType =
  | "doctor_consultation"
  | "follow_up"
  | "procedure_appointment"
  | "teleconsultation"
  | "home_visit"
  | "multi_doctor_appointment"

export type Shift = "Morning" | "Evening"

export interface SlotBreak {
  start: string
  end: string
}

export interface SlotDetails {
  duration: number
  breaks: SlotBreak[]
}

export interface Slot {
  id: string
  tenant_id: string
  doctorId: string
  date: string
  startTime: string
  endTime: string
  shift: Shift
  slots: SlotDetails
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

export interface SlotsListResponse {
  success: boolean
  data: Slot[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
}

export interface GetSlotsParams {
  page?: number
  limit?: number
  doctorId?: string
  startDate?: string // ISO date string
  endDate?: string // ISO date string
  slotVisitType?: SlotVisitType
  shift?: Shift
}

class SlotsApiClient {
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

  async getSlots(
    params?: GetSlotsParams
  ): Promise<AxiosResponse<SlotsListResponse>> {
    const config = await this.getJsonRequestConfig()
    return axios.get(`${this.baseUrl}/api/v1/slots`, {
      ...config,
      params: {
        ...params,
        page: params?.page?.toString(),
        limit: params?.limit?.toString(),
      },
    })
  }
}

export const createSlotsApiClient = (config: ApiConfig) =>
  new SlotsApiClient(config)

