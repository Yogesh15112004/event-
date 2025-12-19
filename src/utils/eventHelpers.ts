import { Event, EventStatus } from '@/types';

export const getEventStatus = (dateStr: string): EventStatus => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const eventDate = new Date(dateStr);
  eventDate.setHours(0, 0, 0, 0);
  
  if (eventDate.getTime() === today.getTime()) {
    return 'today';
  } else if (eventDate > today) {
    return 'upcoming';
  } else {
    return 'completed';
  }
};

export const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatTime = (timeStr: string): string => {
  const [hours, minutes] = timeStr.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};

export const sortEventsByDate = (events: Event[]): Event[] => {
  return [...events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const filterEventsByStatus = (events: Event[], status: EventStatus | 'all'): Event[] => {
  if (status === 'all') return events;
  return events.filter(event => getEventStatus(event.date) === status);
};

export const getDaysUntilEvent = (dateStr: string): number => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const eventDate = new Date(dateStr);
  eventDate.setHours(0, 0, 0, 0);
  const diffTime = eventDate.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};
