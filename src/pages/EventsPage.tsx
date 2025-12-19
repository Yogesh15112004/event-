import React, { useState, useMemo } from 'react';
import { useEvents } from '@/contexts/EventContext';
import { useAuth } from '@/contexts/AuthContext';
import { Event } from '@/types';
import { EventCard } from '@/components/EventCard';
import { EventDetailModal } from '@/components/EventDetailModal';
import { EventFormModal } from '@/components/EventFormModal';
import { StatusBadge } from '@/components/StatusBadge';
import { 
  sortEventsByDate, 
  filterEventsByStatus, 
  getEventStatus 
} from '@/utils/eventHelpers';
import { 
  CalendarDays, 
  LayoutGrid, 
  List, 
  Search,
  Filter,
  Calendar,
  Clock,
  AlertCircle
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';

const EventsPage: React.FC = () => {
  const { events, updateEvent, deleteEvent } = useEvents();
  const { user } = useAuth();
  const { toast } = useToast();
  const isStaff = user?.role === 'staff';

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'upcoming' | 'today' | 'completed'>('all');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [deletingEvent, setDeletingEvent] = useState<Event | null>(null);

  const filteredEvents = useMemo(() => {
    let result = events;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(event =>
        event.name.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.department.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query)
      );
    }

    // Status filter
    result = filterEventsByStatus(result, statusFilter);

    // Sort by date
    return sortEventsByDate(result);
  }, [events, searchQuery, statusFilter]);

  // Group events by status for timeline view
  const todayEvents = filteredEvents.filter(e => getEventStatus(e.date) === 'today');
  const upcomingEvents = filteredEvents.filter(e => getEventStatus(e.date) === 'upcoming');
  const completedEvents = filteredEvents.filter(e => getEventStatus(e.date) === 'completed');

  const handleEditSubmit = (eventData: Omit<Event, 'id' | 'createdAt'>) => {
    if (editingEvent) {
      updateEvent(editingEvent.id, eventData);
      toast({
        title: 'Event updated',
        description: 'The event has been successfully updated.',
      });
    }
    setEditingEvent(null);
  };

  const handleDeleteConfirm = () => {
    if (deletingEvent) {
      deleteEvent(deletingEvent.id);
      toast({
        title: 'Event deleted',
        description: 'The event has been removed.',
      });
    }
    setDeletingEvent(null);
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          <CalendarDays className="inline-block mr-3 h-8 w-8 text-primary" />
          Events
        </h1>
        <p className="text-muted-foreground">
          {isStaff ? 'Manage and organize campus events' : 'Discover upcoming campus events'}
        </p>
      </div>

      {/* Today's Events Notification */}
      {todayEvents.length > 0 && statusFilter === 'all' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-center gap-3"
        >
          <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center">
            <AlertCircle className="h-5 w-5 text-amber-600" />
          </div>
          <div>
            <p className="font-medium text-amber-800">
              {todayEvents.length} event{todayEvents.length > 1 ? 's' : ''} happening today!
            </p>
            <p className="text-sm text-amber-600">Don't miss out on today's activities</p>
          </div>
        </motion.div>
      )}

      {/* Filters & Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11"
          />
        </div>

        <div className="flex gap-3">
          <Select value={statusFilter} onValueChange={(v: any) => setStatusFilter(v)}>
            <SelectTrigger className="w-[140px] h-11">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Events</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="upcoming">Upcoming</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex rounded-lg border border-border overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2.5 transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-card hover:bg-secondary'
              }`}
            >
              <LayoutGrid className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2.5 transition-colors ${
                viewMode === 'list' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-card hover:bg-secondary'
              }`}
            >
              <List className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Events Display */}
      {filteredEvents.length === 0 ? (
        <div className="text-center py-16">
          <div className="h-16 w-16 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
            <Calendar className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">No events found</h3>
          <p className="text-muted-foreground">
            {searchQuery 
              ? 'Try adjusting your search or filters' 
              : 'No events available at the moment'}
          </p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <EventCard
                event={event}
                onClick={() => setSelectedEvent(event)}
                showActions={isStaff}
                onEdit={() => setEditingEvent(event)}
                onDelete={() => setDeletingEvent(event)}
              />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEvents.map((event, index) => {
            const status = getEventStatus(event.date);
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => setSelectedEvent(event)}
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/20 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="hidden sm:flex flex-col items-center justify-center w-16 h-16 rounded-lg bg-primary/5 text-primary">
                  <span className="text-2xl font-bold">
                    {new Date(event.date).getDate()}
                  </span>
                  <span className="text-xs uppercase">
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <StatusBadge status={status} />
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {event.time}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                    {event.name}
                  </h3>
                  <p className="text-sm text-muted-foreground truncate">
                    {event.venue} • {event.department}
                  </p>
                </div>

                {isStaff && (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingEvent(event);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeletingEvent(event);
                      }}
                      className="text-destructive hover:bg-destructive/10"
                    >
                      Delete
                    </Button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Event Detail Modal */}
      <EventDetailModal
        event={selectedEvent}
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />

      {/* Edit Event Modal */}
      {isStaff && (
        <EventFormModal
          event={editingEvent}
          isOpen={!!editingEvent}
          onClose={() => setEditingEvent(null)}
          onSubmit={handleEditSubmit}
        />
      )}

      {/* Delete Confirmation */}
      <AlertDialog open={!!deletingEvent} onOpenChange={() => setDeletingEvent(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Event</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{deletingEvent?.name}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default EventsPage;
