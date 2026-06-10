// ./proxy.ts (À la racine du projet)
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  // 🎯 CORRECTION : On cherche 'access_token' (le nom défini dans ton login route)
  const cookieToken = request.cookies.get('access_token')?.value;
  
  // Nettoyage des guillemets si présents
  const token = cookieToken ? cookieToken.replace(/^"|"$/g, '').trim() : null;

  const { pathname } = request.nextUrl;

  // 🛡️ EXCLUSION DES ASSETS INTERNES ET DES ROUTES D'API
  if (
    pathname.startsWith('/_next') || 
    pathname.startsWith('/api') || 
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // ❌ CAS 1 : Pas de token valide et tente d'entrer dans le dashboard -> Redirection Login
  if (!token) {
    if (pathname.startsWith('/dashboard')) {
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }
  }

  // 🎯 CAS 2 : Token présent et tente d'aller sur le login ou la racine -> Redirection Dashboard
  if (token) {
    if (pathname === '/auth/login' || pathname === '/') {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*$).*)'],
};