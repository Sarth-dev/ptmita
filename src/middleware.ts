import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request: { headers: request.headers } })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) { return request.cookies.get(name)?.value },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({ name, value, ...options })
          response = NextResponse.next({ request: { headers: request.headers } })
          response.cookies.set({ name, value, ...options })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({ name, value: '', ...options })
          response = NextResponse.next({ request: { headers: request.headers } })
          response.cookies.set({ name, value: '', ...options })
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  const pathname = request.nextUrl.pathname
  const isDashboardPage = pathname === '/admin/terminal/mat'
  const isLoginPage = pathname === '/admin/terminal'

  if (isDashboardPage) {
    if (!user) {
      return NextResponse.redirect(new URL('/admin/terminal', request.url))
    }

    // --- NEW: SECONDARY DATABASE CHECK ---
    // Check if this user exists in our 'admins' table
    const { data: adminEntry } = await supabase
      .from('admins')
      .select('id')
      .eq('id', user.id)
      .single()

    if (!adminEntry) {
      // If they are a merchant (in auth.users) but NOT an admin, kick them out
      return NextResponse.redirect(new URL('/admin/terminal', request.url))
    }
  }

  return response
}

export const config = {
  matcher: ['/admin/terminal', '/admin/terminal/mat'],
}