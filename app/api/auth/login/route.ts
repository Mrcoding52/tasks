// app/api/auth/login/route.ts
import { NextResponse } from 'next/server';
import axios from 'axios';
import { LoginResponse } from '@/lib/features/auth/types';

export async function POST(request: Request) {
  try {
    // 1. On récupère l'email et le password envoyés par le client React
    const body = await request.json();
    
    // 2. On transmet ces données au VRAI backend distant
    const { data } = await axios.post<LoginResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/login`, 
      body,
      { headers: { "Content-Type": "application/json" } }
    );

    // 3. On extrait les tokens et l'utilisateur de la Réponse du Vrai Backend
    const { accessToken, refreshToken, user } = data;

    // 4. On prépare la réponse qu'on va renvoyer au client React (On cache volontairement les tokens)
    const response = NextResponse.json({ user });

    // 5. ON INJECTE LES TOKENS DANS LES COOKIES DE MANIÈRE SÉCURISÉE
    
    // Config de l'Access Token (Durée courte, ex: 15 minutes)
    response.cookies.set('access_token', accessToken, {
      httpOnly: true,                         
      secure: process.env.NODE_ENV === 'production', 
      sameSite: 'lax',                        
      path: '/',                              
      maxAge: 15 * 60,                        
    });

    // Config du Refresh Token (Durée longue, ex: 7 jours)
    response.cookies.set('refresh_token', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,                // Expiration en secondes (7 jours)
    });

    // 6. On renvoie la réponse enrichie des cookies vers le navigateur
    return response;

  } catch (error: any) {
    // Gestion des erreurs du vrai backend transmis au client
    return NextResponse.json(
      { error: error.response?.data?.message || 'Authentication failed' },
      { status: error.response?.status || 500 }
    );
  }
}