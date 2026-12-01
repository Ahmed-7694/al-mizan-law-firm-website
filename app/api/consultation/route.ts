import { NextRequest, NextResponse } from 'next/server';

interface ConsultationRequestBody {
  fullName?: string;
  phone?: string;
  practiceArea?: string;
  summary?: string;
  locale?: 'ar' | 'en';
}

const VALID_PRACTICE_AREAS = new Set([
  'corporate',
  'litigation',
  'labor',
  'ip',
  'advisory',
]);

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ConsultationRequestBody;
    const fullName = (body.fullName ?? '').trim();
    const phone = (body.phone ?? '').trim();
    const practiceArea = (body.practiceArea ?? 'corporate').trim();
    const summary = (body.summary ?? '').trim();
    const locale = body.locale === 'en' ? 'en' : 'ar';

    if (fullName.length < 2) {
      return NextResponse.json(
        {
          error:
            locale === 'ar'
              ? 'يرجى إدخال الاسم الكامل بشكل صحيح.'
              : 'Please enter a valid full name.',
        },
        { status: 400 }
      );
    }

    const digitsOnly = phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      return NextResponse.json(
        {
          error:
            locale === 'ar'
              ? 'يرجى إدخال رقم هاتف أو واتساب صحيح.'
              : 'Please provide a valid phone or WhatsApp number.',
        },
        { status: 400 }
      );
    }

    if (!VALID_PRACTICE_AREAS.has(practiceArea)) {
      return NextResponse.json(
        {
          error:
            locale === 'ar'
              ? 'مجال الممارسة المحدد غير صالح.'
              : 'Selected practice area is invalid.',
        },
        { status: 400 }
      );
    }

    if (summary.length < 10) {
      return NextResponse.json(
        {
          error:
            locale === 'ar'
              ? 'يرجى كتابة ملخص موجز لا يقل عن ١٠ أحرف.'
              : 'Please enter a brief summary of at least 10 characters.',
        },
        { status: 400 }
      );
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `MZ-${new Date().getFullYear()}-${randomCode}`;

    return NextResponse.json(
      {
        status: 'received',
        referenceId,
        receivedAt: new Date().toISOString(),
        practiceArea,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
