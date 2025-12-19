import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useEvents } from '@/contexts/EventContext';
import { useAuth } from '@/contexts/AuthContext';
import { EventCard } from '@/components/EventCard';
import { getEventStatus, sortEventsByDate } from '@/utils/eventHelpers';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Clock, 
  CheckCircle2,
  Plus,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const StaffDashboard: React.FC = () => {
  const { events } = useEvents();
  const { user } = useAuth();

  const stats = useMemo(() => {
    const today = events.filter(e => getEventStatus(e.date) === 'today');
    const upcoming = events.filter(e => getEventStatus(e.date) === 'upcoming');
    const completed = events.filter(e => getEventStatus(e.date) === 'completed');
    
    return { today, upcoming, completed, total: events.length };
  }, [events]);

  const recentEvents = useMemo(() => {
    return sortEventsByDate(events).slice(0, 3);
  }, [events]);

  const statCards = [
    {
      label: 'Total Events',
      value: stats.total,
      icon: CalendarDays,
      color: 'bg-primary/10 text-primary',
    },
    {
      label: 'Today',
      value: stats.today.length,
      icon: Clock,
      color: 'bg-amber-100 text-amber-700',
    },
    {
      label: 'Upcoming',
      value: stats.upcoming.length,
      icon: TrendingUp,
      color: 'bg-blue-100 text-blue-700',
    },
    {
      label: 'Completed',
      value: stats.completed.length,
      icon: CheckCircle2,
      color: 'bg-emerald-100 text-emerald-700',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              <LayoutDashboard className="inline-block mr-3 h-8 w-8 text-primary" />
              Dashboard
            </h1>
            <p className="text-muted-foreground">
              Welcome back, {user?.name?.split(' ')[0]}! Here's your event overview.
            </p>
          </div>
          
          <Link to="/create-event">
            <Button size="lg" className="gap-2">
              <Plus className="h-5 w-5" />
              Create Event
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2.5 rounded-lg ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Today's Events Alert */}
      {stats.today.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-8 p-5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-amber-100 flex items-center justify-center">
                <Clock className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <h3 className="font-semibold text-amber-900 text-lg">
                  {stats.today.length} Event{stats.today.length > 1 ? 's' : ''} Today
                </h3>
                <p className="text-amber-700 text-sm">
                  Make sure everything is prepared for today's events
                </p>
              </div>
            </div>
            <Link to="/events?filter=today">
              <Button variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-100">
                View All
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </motion.div>
      )}

      {/* Recent Events */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold text-foreground">Recent Events</h2>
          <Link to="/events" className="text-sm text-primary hover:underline flex items-center gap-1">
            View all events
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {recentEvents.length === 0 ? (
          <div className="text-center py-12 bg-card rounded-xl border border-border">
            <CalendarDays className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium text-foreground mb-2">No events yet</h3>
            <p className="text-muted-foreground mb-4">
              Get started by creating your first event
            </p>
            <Link to="/create-event">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Event
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <EventCard event={event} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffDashboard;
