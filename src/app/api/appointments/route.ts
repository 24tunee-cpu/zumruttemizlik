import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sanitizeInput, isValidEmail, isValidPhone, getClientIp } from '@/lib/security';
import { checkDistributedRateLimit } from '@/lib/rate-limit';

const WINDOW = 10 * 60 * 1000;
const MAX = 5;

const SLOTS = new Set(['morning', 'afternoon', 'evening', 'flexible']);

function corsHeaders(request: NextRequest) {
  const origin = request.headers.get('origin');
  const allowed =
    origin &&
    (origin.includes('zumrutvaditemizlik.com') ||
      origin.includes('localhost') ||
      origin.includes('127.0.0.1'));
  return {
    'Access-Control-Allow-Origin': allowed && origin ? origin : 'https://www.zumrutvaditemizlik.com',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

export async function OPTIONS(request: NextRequest) {
  return NextResponse.json({}, { headers: corsHeaders(request) });
}

export async function POST(request: NextRequest) {
  const headers = corsHeaders(request);
  const clientIp = getClientIp(request);
  const rl = await checkDistributedRateLimit(`appointments:${clientIp}`, MAX, WINDOW);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'Çok fazla istek. Lütfen daha sonra deneyin.' }, { status: 429, headers });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    if (body.website || body.honeypot) {
      return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400, headers });
    }

    const name = sanitizeInput(String(body.name || '')).slice(0, 120);
    const email = sanitizeInput(String(body.email || '').toLowerCase()).slice(0, 200);
    const phone = body.phone ? sanitizeInput(String(body.phone)).slice(0, 30) : '';
    const preferredDateStr = String(body.preferredDate || '');
    const timeSlot = String(body.timeSlot || 'flexible');
    const district = body.district ? sanitizeInput(String(body.district)).slice(0, 120) : null;
    const address = body.address ? sanitizeInput(String(body.address)).slice(0, 500) : null;
    const serviceHint = body.serviceHint ? sanitizeInput(String(body.serviceHint)).slice(0, 200) : null;
    const notes = body.notes ? sanitizeInput(String(body.notes)).slice(0, 2000) : null;

    if (name.length < 2) {
      return NextResponse.json({ error: 'İsim gerekli' }, { status: 400, headers });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: 'Geçerli e-posta girin' }, { status: 400, headers });
    }
    if (phone && !isValidPhone(phone)) {
      return NextResponse.json({ error: 'Geçerli telefon girin' }, { status: 400, headers });
    }
    const preferredDate = new Date(preferredDateStr);
    if (Number.isNaN(preferredDate.getTime())) {
      return NextResponse.json({ error: 'Geçerli tarih seçin' }, { status: 400, headers });
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (preferredDate < today) {
      return NextResponse.json({ error: 'Tarih bugünden önce olamaz' }, { status: 400, headers });
    }
    if (!SLOTS.has(timeSlot)) {
      return NextResponse.json({ error: 'Geçersiz saat dilimi' }, { status: 400, headers });
    }

    const row = await prisma.appointmentRequest.create({
      data: {
        name,
        email,
        phone: phone || null,
        preferredDate,
        timeSlot,
        district,
        address,
        serviceHint,
        notes,
      },
      select: { id: true },
    });

    return NextResponse.json({ ok: true, id: row.id }, { status: 201, headers });
  } catch {
    return NextResponse.json({ error: 'Kayıt başarısız' }, { status: 500, headers });
  }
}
