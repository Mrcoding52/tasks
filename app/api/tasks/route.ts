// app/api/tasks/route.ts
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import axios from 'axios';

export async function GET() {
    // 1. On AJOUTE le 'await' ici car cookies() retourne désormais une Promesse
    const cookieStore = await cookies();
    
    // 2. Maintenant, .get() fonctionne parfaitement sans erreur TypeScript !
    const accessToken = cookieStore.get('access_token')?.value;

    if (!accessToken) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { data } = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/tasks`, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });

        return NextResponse.json(data);
    } catch (error: any) {
        return NextResponse.json(
            { error: 'Failed to fetch' }, 
            { status: error.response?.status || 500 }
        );
    }
}