import { format, formatDistanceToNow, formatDistance } from 'date-fns';

export function formatDate(date: string | Date): string {
  return format(new Date(date), 'MMM d, yyyy');
}

export function formatDateTime(date: string | Date): string {
  return format(new Date(date), 'MMM d, yyyy h:mm a');
}

export function formatRelativeTime(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function formatTimeDistance(
  date: string | Date,
  baseDate: string | Date = new Date()
): string {
  return formatDistance(new Date(date), new Date(baseDate));
}

export function isExpired(date: string | Date): boolean {
  return new Date(date) < new Date();
}

export function getTimeRemaining(date: string | Date): string {
  const diff = new Date(date).getTime() - new Date().getTime();
  if (diff <= 0) return 'Expired';
  
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return `${hours}h ${minutes}m remaining`;
  }
  return `${minutes}m remaining`;
}
