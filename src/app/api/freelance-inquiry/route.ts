import { NextRequest, NextResponse } from 'next/server';
import crypto from 'node:crypto';

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/png',
  'image/jpeg',
]);

// Simple in-memory rate limiter (5 submissions per 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

function sanitizeText(val: FormDataEntryValue | null, maxLen = 2000): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: 'Too many submissions. Please wait a few minutes and try again.' },
        { status: 429 }
      );
    }

    const formData = await req.formData();

    // Honeypot check
    const honeypot = sanitizeText(formData.get('honeypot'), 100);
    if (honeypot) {
      return NextResponse.json({ ok: false, error: 'Invalid submission.' }, { status: 400 });
    }

    const fullName = sanitizeText(formData.get('fullName'), 150);
    const workEmail = sanitizeText(formData.get('workEmail'), 200);
    const companyName = sanitizeText(formData.get('companyName'), 150);
    const websiteUrl = sanitizeText(formData.get('websiteUrl'), 300);
    const location = sanitizeText(formData.get('location'), 150);
    const contactMethod = sanitizeText(formData.get('contactMethod'), 40);
    const whatsappNumber = sanitizeText(formData.get('whatsappNumber'), 40);
    const projectType = sanitizeText(formData.get('projectType'), 100);
    const projectDescription = sanitizeText(formData.get('projectDescription'), 4000);
    const budget = sanitizeText(formData.get('budget'), 80);
    const timeline = sanitizeText(formData.get('timeline'), 80);
    const launchDate = sanitizeText(formData.get('launchDate'), 40);
    const additionalInfo = sanitizeText(formData.get('additionalInfo'), 2000);
    const consent = formData.get('consent') === 'true';

    let selectedServices: string[] = [];
    let selectedFeatures: string[] = [];
    let referenceLinks: { label: string; url: string }[] = [];

    try {
      selectedServices = JSON.parse(String(formData.get('selectedServices') || '[]'));
      selectedFeatures = JSON.parse(String(formData.get('selectedFeatures') || '[]'));
      referenceLinks = JSON.parse(String(formData.get('referenceLinks') || '[]'));
    } catch {
      return NextResponse.json(
        { ok: false, error: 'Malformed selection data.' },
        { status: 400 }
      );
    }

    // Server-side required field validation
    if (!fullName) {
      return NextResponse.json({ ok: false, error: 'Full name is required.' }, { status: 400 });
    }
    if (!workEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
      return NextResponse.json({ ok: false, error: 'Valid work email is required.' }, { status: 400 });
    }
    if (contactMethod === 'WhatsApp' && !whatsappNumber) {
      return NextResponse.json(
        { ok: false, error: 'WhatsApp number is required when WhatsApp is selected.' },
        { status: 400 }
      );
    }
    if (!Array.isArray(selectedServices) || selectedServices.length === 0) {
      return NextResponse.json(
        { ok: false, error: 'Please select at least one service.' },
        { status: 400 }
      );
    }
    if (!projectDescription || projectDescription.length < 15) {
      return NextResponse.json(
        { ok: false, error: 'Project description must be at least 15 characters.' },
        { status: 400 }
      );
    }
    if (!budget || !timeline) {
      return NextResponse.json(
        { ok: false, error: 'Budget and timeline are required.' },
        { status: 400 }
      );
    }
    if (!consent) {
      return NextResponse.json(
        { ok: false, error: 'Consent is required before submitting.' },
        { status: 400 }
      );
    }

    // Attachment validation
    const file = formData.get('attachment');
    let attachmentMeta: { name: string; size: number; type: string } | null = null;
    if (file && file instanceof File && file.size > 0) {
      if (!ALLOWED_MIME_TYPES.has(file.type)) {
        return NextResponse.json(
          { ok: false, error: 'Unsupported attachment file type.' },
          { status: 400 }
        );
      }
      if (file.size > MAX_FILE_BYTES) {
        return NextResponse.json(
          { ok: false, error: 'Attachment exceeds 5MB limit.' },
          { status: 400 }
        );
      }
      attachmentMeta = {
        name: file.name.slice(0, 150),
        size: file.size,
        type: file.type,
      };
    }

    const inquiryId = crypto.randomUUID();
    const record = {
      id: inquiryId,
      submittedAt: new Date().toISOString(),
      fullName,
      workEmail,
      companyName,
      websiteUrl,
      location,
      contactMethod,
      whatsappNumber,
      selectedServices,
      projectType,
      projectDescription,
      selectedFeatures,
      referenceLinks,
      budget,
      timeline,
      launchDate,
      additionalInfo,
      attachment: attachmentMeta,
    };

    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Online form submission is temporarily unavailable while backend integration is being finalized. Please reach out directly at param3052003@gmail.com.',
        },
        { status: 503 }
      );
    }

    const webhookRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });

    if (!webhookRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Unable to deliver your inquiry right now. Please email param3052003@gmail.com.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, id: inquiryId }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unexpected server error while processing your inquiry.' },
      { status: 500 }
    );
  }
}
