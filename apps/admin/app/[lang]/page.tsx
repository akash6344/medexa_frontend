import { ROUTES } from "@/utils/src/constants/routes"
import { redirect } from "next/navigation"

export default function Page() {
  redirect(ROUTES.OVERVIEW)
}
