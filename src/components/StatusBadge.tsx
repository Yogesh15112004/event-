import { EventStatus } from '@/types';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: EventStatus;
  className?: string;
}

const statusConfig: Record<EventStatus, { label: string; className: string }> = {
  upcoming: {
    label: 'Upcoming',
    className: 'status-upcoming',
  },
  today: {
    label: 'Today',
    className: 'status-today',
  },
  completed: {
    label: 'Completed',
    className: 'status-completed',
  },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const config = statusConfig[status];
  
  return (
    <span className={cn('status-badge', config.className, className)}>
      {status === 'today' && (
        <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current animate-pulse-soft" />
      )}
      {config.label}
    </span>
  );
};
