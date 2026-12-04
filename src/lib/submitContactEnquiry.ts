export async function submitContactEnquiry(fields: Record<string, FormDataEntryValue | null>) {
  const configuredKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
  const accessKey = configuredKey && configuredKey !== 'YOUR_ACCESS_KEY_HERE'
    ? configuredKey
    : import.meta.env.VITE_WEB3FORMS_DEFAULT_FORM_ID?.trim();
  if (!accessKey) {
    throw new Error('Contact form is not configured: missing Web3Forms access key.');
  }

  const payload = Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, value ?? ''])
  );

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...payload, access_key: accessKey }),
  });
  const result = await response.json().catch(() => null);

  if (!response.ok || result?.success !== true) {
    throw new Error(result?.message || `Form submission failed${response.status ? ` (${response.status})` : ''}.`);
  }
}
