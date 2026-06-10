import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import axios from 'axios';

export async function POST() {
  try {
    // 1. On récupère les cookies de manière asynchrone (Next.js 15+)
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('access_token')?.value;

    // 2. On prépare la réponse de succès pour le client
    const response = NextResponse.json({ message: 'Logged out successfully' });

    // 3. ON SUPPRIME LES COOKIES DU NAVIGATEUR IMMÉDIATEMENT
    response.cookies.set('access_token', '', { path: '/', maxAge: 0 });
    response.cookies.set('refresh_token', '', { path: '/', maxAge: 0 });

    // 4. On prévient le vrai backend NestJS pour détruire la session côté serveur (si un token existe)
    if (accessToken) {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
      await axios.post(
        `${baseUrl}/auth/logout`, 
        {}, 
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
    }

    return response;

  } catch (error) {
    // Même si le vrai backend NestJS renvoie une erreur (par exemple si le token était déjà expiré),
    // on veut quand même que le Route Handler réponde positivement pour nettoyer le navigateur de l'utilisateur.
    const cookieStore = await cookies();
    const response = NextResponse.json({ message: 'Logged out (local clean)' });
    response.cookies.set('access_token', '', { path: '/', maxAge: 0 });
    response.cookies.set('refresh_token', '', { path: '/', maxAge: 0 });
    
    return response;
  }
}