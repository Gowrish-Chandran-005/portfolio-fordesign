import { CONTACT_CONFIG } from '../config/contact';

export interface InquiryPayload {
  name: string;
  email: string;
  company: string;
  project_type: string;
  budget: string;
  deadline: string;
  description: string;
  honeypot?: string;
}

export type InquirySubmitResult =
  | { status: 'saved' }
  | { status: 'unconfigured' }
  | { status: 'duplicate' }
  | { status: 'error'; message: string };

let lastSubmittedSignature = '';
let lastSubmittedAt = 0;
const DUPLICATE_WINDOW_MS = 30_000;

export function isSupabaseConfigured(): boolean {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  return Boolean(url && key && !url.includes('YOUR_') && !key.includes('YOUR_'));
}

export async function submitInquiry(payload: InquiryPayload): Promise<InquirySubmitResult> {
  // Basic client-side honeypot spam check (never rendered to real users)
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { status: 'saved' };
  }

  const signature = `${payload.email.trim().toLowerCase()}|${payload.project_type}|${payload.description.trim()}`;
  const now = Date.now();
  if (signature === lastSubmittedSignature && now - lastSubmittedAt < DUPLICATE_WINDOW_MS) {
    return { status: 'duplicate' };
  }

  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!isSupabaseConfigured() || !url || !anonKey) {
    return { status: 'unconfigured' };
  }

  try {
    const endpoint = `${url.replace(/\/+$/, '')}/rest/v1/inquiries`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        company: payload.company.trim() || null,
        project_type: payload.project_type,
        budget: payload.budget,
        deadline: payload.deadline.trim() || null,
        description: payload.description.trim(),
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      return {
        status: 'error',
        message: errText || `Submission failed (HTTP ${res.status}). Please use the direct email option.`,
      };
    }

    lastSubmittedSignature = signature;
    lastSubmittedAt = now;
    return { status: 'saved' };
  } catch (err) {
    return {
      status: 'error',
      message:
        err instanceof Error
          ? err.message
          : 'Network error while sending inquiry. Please use the direct email option.',
    };
  }
}

export function buildMailtoHref(payload: InquiryPayload): string {
  const subject = encodeURIComponent(
    `[Portfolio Inquiry] ${payload.project_type} — ${payload.name}`
  );
  const body = encodeURIComponent(
    [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Company / Brand: ${payload.company || 'N/A'}`,
      `Project Type: ${payload.project_type}`,
      `Approximate Budget: ${payload.budget}`,
      `Expected Deadline: ${payload.deadline || 'Flexible'}`,
      '',
      'Project Description:',
      payload.description,
    ].join('\n')
  );
  return `mailto:${CONTACT_CONFIG.email}?subject=${subject}&body=${body}`;
}
