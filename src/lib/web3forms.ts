export const WEB3FORMS_SUBMIT_URL = 'https://api.web3forms.com/submit';
export const WEB3FORMS_ACCESS_KEY = '96c4da7b-2536-408d-bfbf-19ea19f97623';

export interface ContactFormPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  interest: string;
  message: string;
}

export async function submitContactToWeb3Forms(data: ContactFormPayload) {
  const response = await fetch(WEB3FORMS_SUBMIT_URL, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      interest: data.interest,
      message: data.message,
    }),
  });

  let result: { success?: boolean; message?: string } = {};
  try {
    result = await response.json();
  } catch {
    /* non-JSON error response */
  }

  if (!response.ok || result.success === false) {
    throw new Error(
      result.message ||
        'Unable to send your message. Please try again or contact us directly.',
    );
  }

  return result;
}
