import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { isValidEmail, isValidPhone } from './validation';

export type FormType = 'contact' | 'agent_inquiry' | 'property_listing' | 'property_inquiry' | 'newsletter';

let supabase: SupabaseClient | null = null;

function getSupabase() {
  if (supabase) return supabase;
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (url && key) {
    supabase = createClient(url, key);
  }
  return supabase;
}

function persistLocally(type: FormType, payload: Record<string, unknown>) {
  const key = 'aih_submissions';
  const existing = JSON.parse(localStorage.getItem(key) || '[]');
  existing.push({ type, payload, submittedAt: new Date().toISOString() });
  localStorage.setItem(key, JSON.stringify(existing));
}

export async function submitForm(type: FormType, payload: Record<string, unknown>) {
  const client = getSupabase();
  if (client) {
    const { error } = await client.from('form_submissions').insert({ type, payload });
    if (error) throw new Error(error.message);
    return;
  }
  persistLocally(type, payload);
}

export function validateContactForm(data: {
  name: string;
  phone: string;
  email: string;
  message: string;
}) {
  const errors: Record<string, string> = {};
  if (!data.name.trim()) errors.name = 'Full name is required.';
  if (!data.phone.trim()) errors.phone = 'Phone number is required.';
  else if (!isValidPhone(data.phone)) errors.phone = 'Enter a valid phone number.';
  if (data.email && !isValidEmail(data.email)) errors.email = 'Enter a valid email address.';
  if (!data.message.trim()) errors.message = 'Message is required.';
  return errors;
}

export function validatePropertyInquiry(data: {
  name: string;
  phone: string;
  email: string;
  message: string;
}) {
  return validateContactForm(data);
}

export function validateAgentInquiry(data: {
  name: string;
  phone: string;
  email: string;
  message: string;
}) {
  const errors = validateContactForm({ ...data, message: data.message.trim() || '' });
  if (!data.message.trim()) errors.message = 'Please describe what you are looking for.';
  return errors;
}

export function validateListingStep(step: number, form: Record<string, unknown>): Record<string, string> {
  const errors: Record<string, string> = {};
  if (step === 1) {
    if (!String(form.ownerName || '').trim()) errors.ownerName = 'Owner name is required.';
    if (!String(form.phone || '').trim()) errors.phone = 'Phone is required.';
    else if (!isValidPhone(String(form.phone))) errors.phone = 'Enter a valid phone number.';
    if (form.email && !isValidEmail(String(form.email))) errors.email = 'Enter a valid email address.';
  }
  if (step === 2) {
    if (!String(form.propertyTitle || '').trim()) errors.propertyTitle = 'Property title is required.';
    if (!String(form.area || '').trim()) errors.area = 'Area is required.';
    if (!String(form.price || '').trim()) errors.price = 'Price is required.';
  }
  if (step === 4) {
    const images = form.images as File[] | undefined;
    if (!images?.length) errors.images = 'Upload at least one property image.';
  }
  if (step === 5) {
    if (!String(form.description || '').trim()) errors.description = 'Property description is required.';
  }
  return errors;
}
