import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEvents } from '@/contexts/EventContext';
import { useAuth } from '@/contexts/AuthContext';
import { Event } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { PlusCircle, ArrowLeft, Calendar, Clock, MapPin, Building2, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';

const CreateEventPage: React.FC = () => {
  const { addEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    date: '',
    time: '',
    venue: '',
    department: '',
    organizer: user?.name || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = 'Event name is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    if (!formData.venue.trim()) newErrors.venue = 'Venue is required';
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    if (!formData.organizer.trim()) newErrors.organizer = 'Organizer is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    addEvent({
      ...formData,
      createdBy: user?.id || '',
    });

    toast({
      title: 'Event created!',
      description: 'Your event has been successfully created.',
    });

    navigate('/events');
  };

  const inputGroups = [
    {
      id: 'name',
      label: 'Event Name',
      icon: PlusCircle,
      placeholder: 'Enter a descriptive event name',
      type: 'text',
    },
    {
      id: 'venue',
      label: 'Venue',
      icon: MapPin,
      placeholder: 'e.g., Main Auditorium, Block A',
      type: 'text',
    },
    {
      id: 'department',
      label: 'Department',
      icon: Building2,
      placeholder: 'e.g., Computer Science',
      type: 'text',
    },
    {
      id: 'organizer',
      label: 'Organizer',
      icon: User,
      placeholder: 'Name of the organizer',
      type: 'text',
    },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        
        <h1 className="text-3xl font-bold text-foreground mb-2">
          <PlusCircle className="inline-block mr-3 h-8 w-8 text-primary" />
          Create New Event
        </h1>
        <p className="text-muted-foreground">
          Fill in the details below to create a new academic event
        </p>
      </motion.div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-xl border border-border p-6 lg:p-8"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Event Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="flex items-center gap-2">
              <PlusCircle className="h-4 w-4 text-primary" />
              Event Name
            </Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter a descriptive event name"
              className={`h-12 ${errors.name ? 'border-destructive' : ''}`}
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Provide detailed information about the event..."
              rows={4}
              className={errors.description ? 'border-destructive' : ''}
            />
            {errors.description && <p className="text-xs text-destructive">{errors.description}</p>}
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Date
              </Label>
              <Input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                className={`h-12 ${errors.date ? 'border-destructive' : ''}`}
              />
              {errors.date && <p className="text-xs text-destructive">{errors.date}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="time" className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Time
              </Label>
              <Input
                id="time"
                name="time"
                type="time"
                value={formData.time}
                onChange={handleChange}
                className={`h-12 ${errors.time ? 'border-destructive' : ''}`}
              />
              {errors.time && <p className="text-xs text-destructive">{errors.time}</p>}
            </div>
          </div>

          {/* Venue */}
          <div className="space-y-2">
            <Label htmlFor="venue" className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              Venue
            </Label>
            <Input
              id="venue"
              name="venue"
              value={formData.venue}
              onChange={handleChange}
              placeholder="e.g., Main Auditorium, Block A"
              className={`h-12 ${errors.venue ? 'border-destructive' : ''}`}
            />
            {errors.venue && <p className="text-xs text-destructive">{errors.venue}</p>}
          </div>

          {/* Department and Organizer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="department" className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-primary" />
                Department
              </Label>
              <Input
                id="department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="e.g., Computer Science"
                className={`h-12 ${errors.department ? 'border-destructive' : ''}`}
              />
              {errors.department && <p className="text-xs text-destructive">{errors.department}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="organizer" className="flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                Organizer
              </Label>
              <Input
                id="organizer"
                name="organizer"
                value={formData.organizer}
                onChange={handleChange}
                placeholder="Name of the organizer"
                className={`h-12 ${errors.organizer ? 'border-destructive' : ''}`}
              />
              {errors.organizer && <p className="text-xs text-destructive">{errors.organizer}</p>}
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
              className="flex-1 h-12"
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 h-12">
              <PlusCircle className="h-5 w-5 mr-2" />
              Create Event
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default CreateEventPage;
