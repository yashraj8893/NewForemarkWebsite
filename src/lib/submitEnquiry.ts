export async function submitEnquiry(fields: Record<string, FormDataEntryValue | null>) {
  const response = await fetch('https://formsubmit.co/ajax/hello@foremark.in', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...fields, _honey: '', _captcha: 'false' }),
  });
  if (!response.ok) throw new Error(`Submission failed: ${response.status}`);
  const result = await response.json();
  if (result.success !== true && result.success !== 'true') {
    throw new Error('The form provider did not accept the enquiry.');
  }
}
