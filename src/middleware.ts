/*
 * Copyright (c) Igor Wiśniewski <igor@wisstack.pl>
 * Własność kodu źródłowego: Igor Wiśniewski (igor@wisstack.pl)
 */
import { updateSession } from '@/utils/supabase/middleware'
import { type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
    return await updateSession(request)
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
}
