export { cn } from 'cn';

export function formatDate(timestamp: string | number | Date) {
  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) return 'Unknown date';

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatRelativeDate(timestamp: string | number | Date): string {
  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) return '';

  const difference = Date.now() - date.getTime();

  if (difference < 0) return formatDate(date);

  if (difference < 60_000) return 'Just now';

  if (difference < 3_600_000) {
    return `${Math.floor(difference / 60_000)}m ago`;
  }

  if (difference < 86_400_000) {
    return `${Math.floor(difference / 3_600_000)}h ago`;
  }

  if (difference < 604_800_000) {
    return `${Math.floor(difference / 86_400_000)}d ago`;
  }

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined,
  }).format(date);
}
