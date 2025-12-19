import React from 'react';
import { Event } from '@/types';
import { getEventStatus, formatDate, formatTime, getDaysUntilEvent } from '@/utils/eventHelpers';
import { StatusBadge } from './StatusBadge';
import { Calendar, Clock, MapPin, Building2, User } from 'lucide-react';
import { motion } from 'framer-motion';

interface EventCardProps {
  event: Event;
  onClick?: () => void;
  showActions?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  onClick,
  showActions,
  onEdit,
  onDelete,
}) => {
  const status = getEventStatus(event.date);
  const daysUntil = getDaysUntilEvent(event.date);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="event-card cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <StatusBadge status={status} />
        {status === 'upcoming' && daysUntil > 0 && (
          <span className="text-xs text-muted-foreground">
            {daysUntil} {daysUntil === 1 ? 'day' : 'days'} away
          </span>
        )}
      </div>

      <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
        {event.name}
      </h3>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {event.description}
      </p>

      <div className="space-y-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-primary/70" />
          <span>{formatDate(event.date)}</span>
          <span className="text-border">•</span>
          <Clock className="h-4 w-4 text-primary/70" />
          <span>{formatTime(event.time)}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary/70" />
          <span className="truncate">{event.venue}</span>
        </div>

        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-primary/70" />
          <span>{event.department}</span>
        </div>

        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-primary/70" />
          <span>{event.organizer}</span>
        </div>
      </div>

      {showActions && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-border">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.();
            }}
            className="flex-1 py-2 px-3 text-sm font-medium rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
          >
            Edit
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.();
            }}
            className="flex-1 py-2 px-3 text-sm font-medium rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
          >
            Delete
          </button>
        </div>
      )}
    </motion.div>
  );
};
