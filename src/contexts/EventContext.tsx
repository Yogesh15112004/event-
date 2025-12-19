import React, { createContext, useContext, useState, useCallback } from 'react';
import { Event } from '@/types';

interface EventContextType {
  events: Event[];
  addEvent: (event: Omit<Event, 'id' | 'createdAt'>) => void;
  updateEvent: (id: string, event: Partial<Event>) => void;
  deleteEvent: (id: string) => void;
  getEventById: (id: string) => Event | undefined;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

// Initial demo events
const INITIAL_EVENTS: Event[] = [
  {
    id: '1',
    name: 'Annual Tech Symposium 2024',
    description: 'Join us for the biggest tech event of the year featuring industry leaders, workshops, and networking opportunities. Topics include AI, Machine Learning, Cloud Computing, and more.',
    date: new Date().toISOString().split('T')[0], // Today
    time: '09:00',
    venue: 'Main Auditorium, Block A',
    department: 'Computer Science',
    organizer: 'Dr. Sarah Johnson',
    createdBy: '1',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Career Fair - Spring 2024',
    description: 'Connect with top employers from various industries. Bring your resume and dress professionally. Over 50 companies will be present.',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    time: '10:00',
    venue: 'Convention Center',
    department: 'Placement Cell',
    organizer: 'Career Services Team',
    createdBy: '1',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Guest Lecture: Future of Renewable Energy',
    description: 'Distinguished lecture by Prof. Michael Chen from MIT on sustainable energy solutions and their implementation in developing nations.',
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    time: '14:00',
    venue: 'Seminar Hall 2',
    department: 'Environmental Science',
    organizer: 'Prof. Emily Watson',
    createdBy: '1',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Hackathon: Code for Change',
    description: '24-hour hackathon focused on building solutions for social impact. Teams of 3-4 members. Prizes worth $5000.',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    time: '08:00',
    venue: 'Innovation Hub',
    department: 'Computer Science',
    organizer: 'Tech Club',
    createdBy: '1',
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Workshop: Research Paper Writing',
    description: 'Learn the art of writing and publishing research papers. Topics include literature review, methodology, and journal selection.',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    time: '11:00',
    venue: 'Library Conference Room',
    department: 'Research & Development',
    organizer: 'Dr. James Miller',
    createdBy: '1',
    createdAt: new Date().toISOString(),
  },
];

export const EventProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>(() => {
    const stored = localStorage.getItem('eventNotifier_events');
    return stored ? JSON.parse(stored) : INITIAL_EVENTS;
  });

  const saveEvents = (newEvents: Event[]) => {
    setEvents(newEvents);
    localStorage.setItem('eventNotifier_events', JSON.stringify(newEvents));
  };

  const addEvent = useCallback((eventData: Omit<Event, 'id' | 'createdAt'>) => {
    const newEvent: Event = {
      ...eventData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    saveEvents([...events, newEvent]);
  }, [events]);

  const updateEvent = useCallback((id: string, eventData: Partial<Event>) => {
    const updated = events.map(event =>
      event.id === id ? { ...event, ...eventData } : event
    );
    saveEvents(updated);
  }, [events]);

  const deleteEvent = useCallback((id: string) => {
    saveEvents(events.filter(event => event.id !== id));
  }, [events]);

  const getEventById = useCallback((id: string) => {
    return events.find(event => event.id === id);
  }, [events]);

  return (
    <EventContext.Provider value={{ events, addEvent, updateEvent, deleteEvent, getEventById }}>
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = (): EventContextType => {
  const context = useContext(EventContext);
  if (context === undefined) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
};
