export function formatShortPhone(phone?: string | null): string {
  if (!phone) {
    return "";
  }

  return phone.replace(/\s*\(.*?\)\s*$/, "").trim() || phone;
}
