"use client"

import { useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"

function AuthCallbackContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { setUser } = useAuth()

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Check for Supabase OAuth callback (hash-based)
        const hash = window.location.hash
        if (hash) {
          // Extract access_token and other params from hash
          const hashParams = new URLSearchParams(hash.substring(1))
          const accessToken = hashParams.get("access_token")
          const refreshToken = hashParams.get("refresh_token")
          const error = hashParams.get("error")
          const errorDescription = hashParams.get("error_description")

          if (error) {
            console.error("OAuth error:", error, errorDescription)
            router.push(`/login?error=oauth_failed&message=${encodeURIComponent(errorDescription || error)}`)
            return
          }

          if (accessToken) {
            // Supabase OAuth callback - store tokens and verify
            const { verifyToken } = await import("@/lib/supabaseAuth")
            const authResponse = await verifyToken()

            if (authResponse?.user) {
              setUser(authResponse.user)
              const redirectPath = localStorage.getItem("auth_redirect") || "/dashboard"
              localStorage.removeItem("auth_redirect")
              router.push(redirectPath)
              return
            }
          }
        }

        // Check for traditional OAuth callback (query params)
        const token = searchParams.get("token")
        const refreshToken = searchParams.get("refreshToken")
        const provider = searchParams.get("provider")
        const code = searchParams.get("code")
        const error = searchParams.get("error")
        const errorDescription = searchParams.get("error_description")

        if (error) {
          console.error("OAuth error:", error, errorDescription)
          router.push(`/login?error=oauth_failed&message=${encodeURIComponent(errorDescription || error)}`)
          return
        }

        // Handle Supabase OAuth callback with code
        if (code) {
          const { verifyToken } = await import("@/lib/supabaseAuth")
          const authResponse = await verifyToken()

          if (authResponse?.user) {
            setUser(authResponse.user)
            const redirectPath = localStorage.getItem("auth_redirect") || "/dashboard"
            localStorage.removeItem("auth_redirect")
            router.push(redirectPath)
            return
          } else {
            router.push("/login?error=verification_failed")
            return
          }
        }

        // Handle traditional token-based callback
        if (token && refreshToken) {
          // Store tokens
          localStorage.setItem("token", token)
          localStorage.setItem("refreshToken", refreshToken)
          localStorage.setItem("authProvider", provider || "local")
          localStorage.setItem("isAuthenticated", "true")

          // Verify token and get user
          const API_BASE_URL =
            process.env.NEXT_PUBLIC_API_BASE_URL ||
            process.env.NEXT_PUBLIC_API_URL ||
            "http://localhost:4000"

          try {
            const response = await fetch(`${API_BASE_URL}/api/auth/verify`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              credentials: "include",
            })

            if (response.ok) {
              const data = await response.json()
              if (data.user) {
                localStorage.setItem("user", JSON.stringify(data.user))
                setUser(data.user)
                const redirectPath = localStorage.getItem("auth_redirect") || "/dashboard"
                localStorage.removeItem("auth_redirect")
                router.push(redirectPath)
                return
              }
            }
          } catch (err) {
            console.error("Token verification error:", err)
          }

          router.push("/login?error=verification_failed")
          return
        }

        // No valid callback params found
        router.push("/login?error=invalid_callback")
      } catch (err) {
        console.error("Auth callback error:", err)
        router.push("/login?error=callback_failed")
      }
    }

    handleCallback()
  }, [router, searchParams, setUser])

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="mb-4">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
        </div>
        <p className="text-muted-foreground">Completing authentication...</p>
      </div>
    </div>
  )
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <div className="mb-4">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
            </div>
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </div>
      }
    >
      <AuthCallbackContent />
    </Suspense>
  )
}


