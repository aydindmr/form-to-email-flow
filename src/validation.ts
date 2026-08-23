export function validateContact(input: { name?: string; email?: string; message?: string }) {
  const errors: string[] = [];
  if (!input.name?.trim()) errors.push("name");
  if (!input.message || input.message.trim().length < 10) errors.push("message");
  if (input.email && !/^\S+@\S+\.\S+$/.test(input.email)) errors.push("email");
  return { valid: errors.length === 0, errors };
}
