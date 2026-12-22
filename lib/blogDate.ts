export function formatDate(date: string): string {
  const parsed = new Date(date + 'T00:00:00Z');
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

// Short form used in the blog index list, e.g. "Dec 22, 2026".
export function formatShortDate(date: string): string {
  const parsed = new Date(date + 'T00:00:00Z');
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
