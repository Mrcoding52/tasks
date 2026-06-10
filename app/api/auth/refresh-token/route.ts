// app/api/auth/refresh-token/route.ts
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import axios from 'axios';

export async function POST() {
  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get('refresh_token')?.value;

    if (!refreshToken) {
      return NextResponse.json({ error: 'Refresh token missing' }, { status: 401 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

    const { data } = await axios.post(
      `${baseUrl}/auth/refresh-token`, 
      { refreshToken: refreshToken },
      {
        headers: {
          Authorization: `Bearer ${refreshToken}`,
        },
      }
    );

    // 🎯 FIX ULTRA-SÉCURISÉ : On teste toutes les clés possibles renvoyées par NestJS
    const newAccessToken = data.accessToken || data.access_token || data.token; 

    if (!newAccessToken) {
      console.error("❌ NestJS a répondu 200 mais l'access token est introuvable dans :", data);
      return NextResponse.json({ error: 'Token structure mismatch' }, { status: 500 });
    }

    // On renvoie exactement la structure attendue par l'intercepteur Axios
    const response = NextResponse.json({ accessToken: newAccessToken });

    // Mise à jour du cookie de session pour le proxy
    response.cookies.set('access_token', newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 15 * 60, // 15 minutes
    });

    return response;

  } catch (error: any) {
    const response = NextResponse.json(
      { error: 'Session expired, please login again' },
      { status: 401 }
    );
    
    response.cookies.set('access_token', '', { path: '/', maxAge: 0 });
    response.cookies.set('refresh_token', '', { path: '/', maxAge: 0 });
    
    return response;
  }
}