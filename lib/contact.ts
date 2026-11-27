export const contactEmail = "sushwesinw@gmail.com";

export function buildContactMailto(name: string, email: string, message: string) {
  const subject = `Portfolio enquiry from ${name.trim()}`;
  const body = `Name: ${name.trim()}\nReply to: ${email.trim()}\n\n${message.trim()}`;
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
