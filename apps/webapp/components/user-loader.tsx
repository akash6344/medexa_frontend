// // "use client"

// // import { useEffect } from "react"
// // import { useQuery } from "@tanstack/react-query"
// // import { useUserStore } from "@/store/useUserStore"
// // import { createUserApiClient } from "@/lib/api/administration/user-api-client"

// // export function UserLoader() {
// //   const setUser = useUserStore((s) => s.setUser)
// //   const setLoading = useUserStore((s) => s.setLoading)

// //   const userApi = createUserApiClient({ authToken: "" })

// //   useQuery({
// //     queryKey: ["current-user"],
// //     queryFn: async () => {
// //       const res = await userApi.getCurrentUser()
// //       return res.data.data
// //     },
// //     onSuccess: (user) => {
// //       setUser(user)
// //       setLoading(false)
// //     },
// //     onError: () => {
// //       setUser(null)
// //       setLoading(false)
// //     },
// //     retry: false,
// //   })

// //   return null // no UI
// // }

// "use client"

// import { useEffect } from "react"
// import { useQuery } from "@tanstack/react-query"
// import { useUserStore } from "@/store/useUserStore"
// import { createUserApiClient } from "@/lib/api/administration/user-api-client"

// export function UserLoader() {
//   const setUser = useUserStore((s) => s.setUser)
//   const setLoading = useUserStore((s) => s.setLoading)

//   const userApi = createUserApiClient({ authToken: "" })

//   const {
//     data: currentUser,
//     isLoading,
//     isError,
//   } = useQuery({
//     queryKey: ["current-user"],
//     queryFn: async () => {
//       const res = await userApi.getCurrentUser()
//       return res.data.data
//     },
//     retry: false,
//   })

//   // Update loading state
//   useEffect(() => {
//     setLoading(isLoading)
//   }, [isLoading, setLoading])

//   // Update user on success
//   useEffect(() => {
//     if (currentUser) {
//       setUser(currentUser)
//     }
//   }, [currentUser, setUser])

//   // Clear user on error
//   useEffect(() => {
//     if (isError) {
//       setUser(null)
//     }
//   }, [isError, setUser])

//   return null
// }

"use client"

import { useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import axios from "axios"
import { useUserStore } from "@/store/useUserStore"
import { createUserApiClient } from "@/lib/api/administration/user-api-client"
import { logoutCognitoUser } from "@/app/utils/auth"
import { useLocaleRedirect } from "@/app/utils/redirect"

export function UserLoader() {
  const router = useRouter()
  const { redirectToLogin } = useLocaleRedirect()

  const setUser = useUserStore((s) => s.setUser)
  const setLoading = useUserStore((s) => s.setLoading)

  const userApi = createUserApiClient({ authToken: "" })

  const {
    data: currentUser,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["current-user"],
    queryFn: async () => {
      const res = await userApi.getCurrentUser()
      return res.data.data
    },
    retry: false,
  })

  // Always update loading status
  useEffect(() => {
    setLoading(isLoading)
  }, [isLoading, setLoading])

  // On success → save user
  useEffect(() => {
    if (currentUser) {
      setUser(currentUser)
    }
  }, [currentUser, setUser])

  // On error → only logout on authentication errors (401/403), not on network/404/CORS errors
  useEffect(() => {
    if (isError && error) {
      console.error("User load error:", error)

      // Check if it's an axios error with a response
      const isAuthError =
        axios.isAxiosError(error) &&
        (error.response?.status === 401 || error.response?.status === 403)

      if (isAuthError) {
        // Authentication error - user is not authorized, logout and redirect
        console.warn("Authentication failed, logging out user")
        setUser(null)
        setLoading(false)
        logoutCognitoUser()
        redirectToLogin()
      } else {
        // Network error, 404, CORS, or other non-auth errors - handle gracefully
        console.warn(
          "User load failed (non-auth error), keeping user session:",
          error
        )
        setLoading(false)
        // Don't logout - user might still be authenticated, just API is unavailable
        // You might want to show an error toast or retry mechanism here
      }
    }
  }, [isError, error, setUser, setLoading, redirectToLogin])

  return null
}
