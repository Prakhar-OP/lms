import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  Button, 
  Chip,
  Modal,
  IconButton,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Skeleton
} from '@mui/material';
import { useAuth } from './AuthContext';
import SearchIcon from '@mui/icons-material/Search';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CloseIcon from '@mui/icons-material/Close';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PeopleIcon from '@mui/icons-material/People';

interface EventData {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  time: string;
  location: string;
  type: string;
  participants: number;
  isInterested: boolean;
}

const eventTypes = [
  'ALL',
  'CONFERENCE',
  'COMPETITION',
  'CAREER',
  'WORKSHOP',
  'SEMINAR',
  'OTHER'
];

// Mock events to show if API fails or returns empty
const mockEvents: EventData[] = [
  {
    id: '1',
    title: 'Tech Workshop',
    description: 'A hands-on workshop on web development.',
    image: 'https://source.unsplash.com/featured/?workshop',
    date: '2025-06-10',
    time: '10:00 AM',
    location: 'Room 101',
    type: 'WORKSHOP',
    participants: 50,
    isInterested: false,
  },
  {
    id: '2',
    title: 'Annual Coding Competition',
    description: 'Show off your coding skills and win prizes!',
    image: 'https://source.unsplash.com/featured/?coding,competition',
    date: '2025-06-15',
    time: '2:00 PM',
    location: 'Auditorium',
    type: 'COMPETITION',
    participants: 120,
    isInterested: true,
  },
  {
    id: '3',
    title: 'Career Guidance Seminar',
    description: 'Get advice from industry experts on your career path.',
    image: 'https://source.unsplash.com/featured/?career,seminar',
    date: '2025-06-20',
    time: '11:00 AM',
    location: 'Conference Hall',
    type: 'SEMINAR',
    participants: 80,
    isInterested: false,
  },
  {
    id: '4',
    title: 'Startup Pitch Event',
    description: 'Pitch your startup idea to investors and mentors.',
    image: 'https://source.unsplash.com/featured/?startup,pitch',
    date: '2025-06-25',
    time: '3:00 PM',
    location: 'Innovation Lab',
    type: 'OTHER',
    participants: 60,
    isInterested: false,
  },
  {
    id: '5',
    title: 'Robotics Expo',
    description: 'Explore the latest in robotics and automation.',
    image: 'https://source.unsplash.com/featured/?robotics,expo',
    date: '2025-07-01',
    time: '9:00 AM',
    location: 'Exhibition Center',
    type: 'WORKSHOP',
    participants: 200,
    isInterested: true,
  },
  {
    id: '6',
    title: 'Alumni Meet',
    description: 'Reconnect with alumni and expand your network.',
    image: 'https://source.unsplash.com/featured/?alumni,meet',
    date: '2025-07-05',
    time: '5:00 PM',
    location: 'Main Hall',
    type: 'OTHER',
    participants: 150,
    isInterested: false,
  },
];

export default function Events() {
  const { user } = useAuth();
  const [events, setEvents] = useState<EventData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('ALL');

  useEffect(() => {
    setIsLoading(true);
    fetch('/api/events', {
      headers: {
        'Content-Type': 'application/json',
        // Add auth header if needed
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch events');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setEvents(data);
        } else {
          setEvents(mockEvents);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        setEvents(mockEvents);
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  const handleEventClick = (event: EventData) => {
    setSelectedEvent(event);
  };

  const handleCloseModal = () => {
    setSelectedEvent(null);
  };

  const handleInterestToggle = (eventId: string) => {
    console.log(`Toggling interest for event ${eventId}`);
  };

  const filteredEvents = (events || []).filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'ALL' || event.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
        Events
      </Typography>

      {/* Search and Filter Bar */}
      <Paper sx={{ bgcolor: '#23222a', borderRadius: 4, p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: '#fff',
                  '& fieldset': { borderColor: '#444' },
                  '&:hover fieldset': { borderColor: '#7b2ff2' },
                  '&.Mui-focused fieldset': { borderColor: '#7b2ff2' }
                }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#7b2ff2' }} />
                  </InputAdornment>
                )
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel sx={{ color: '#fff' }}>Event Type</InputLabel>
              <Select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                label="Event Type"
                sx={{
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: '#444' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#7b2ff2' },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#7b2ff2' }
                }}
              >
                {eventTypes.map(type => (
                  <MenuItem key={type} value={type}>{type}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      {/* Events Grid */}
      <Grid container spacing={3}>
        {isLoading ? (
          Array.from(new Array(6)).map((_, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 4 }} />
            </Grid>
          ))
        ) : error ? (
          <Grid item xs={12}>
            <Typography color="error">Error loading events.</Typography>
          </Grid>
        ) : filteredEvents.length === 0 ? (
          <Grid item xs={12}>
            <Typography color={error ? 'error' : 'inherit'}>
              {error ? 'Error loading events. Showing sample events.' : 'No events found matching your criteria.'}
            </Typography>
          </Grid>
        ) : (
          filteredEvents.map(event => (
            <Grid item xs={12} sm={6} md={4} key={event.id}>
              <Card 
                sx={{ 
                  bgcolor: '#23222a', 
                  borderRadius: 4,
                  cursor: 'pointer',
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)'
                  }
                }}
                onClick={() => handleEventClick(event)}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={event.image}
                  alt={event.title}
                />
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600 }}>
                      {event.title}
                    </Typography>
                    <IconButton 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleInterestToggle(event.id);
                      }}
                      sx={{ color: event.isInterested ? '#7b2ff2' : '#fff' }}
                    >
                      {event.isInterested ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                    </IconButton>
                  </Box>
                  <Typography variant="body2" sx={{ color: '#bbb', mb: 2 }}>
                    {event.description}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <CalendarTodayIcon sx={{ color: '#7b2ff2', mr: 1, fontSize: 20 }} />
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {new Date(event.date).toLocaleDateString()}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <AccessTimeIcon sx={{ color: '#7b2ff2', mr: 1, fontSize: 20 }} />
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {event.time}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <LocationOnIcon sx={{ color: '#7b2ff2', mr: 1, fontSize: 20 }} />
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {event.location}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 2 }}>
                    <Chip 
                      label={event.type} 
                      size="small"
                      sx={{ 
                        bgcolor: '#7b2ff2',
                        color: '#fff',
                        '&:hover': { bgcolor: '#6a1de0' }
                      }}
                    />
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <PeopleIcon sx={{ color: '#7b2ff2', mr: 0.5, fontSize: 20 }} />
                      <Typography variant="body2" sx={{ color: '#fff' }}>
                        {event.participants}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>

      {/* Event Details Modal */}
      <Modal
        open={Boolean(selectedEvent)}
        onClose={handleCloseModal}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2
        }}
      >
        <div>
          {selectedEvent && (
            <Paper sx={{ 
              bgcolor: '#23222a', 
              borderRadius: 4,
              maxWidth: 800,
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto'
            }}>
              <Box sx={{ position: 'relative' }}>
                <CardMedia
                  component="img"
                  height="300"
                  image={selectedEvent.image}
                  alt={selectedEvent.title}
                />
                <IconButton
                  onClick={handleCloseModal}
                  sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    bgcolor: 'rgba(0, 0, 0, 0.5)',
                    color: '#fff',
                    '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.7)' }
                  }}
                >
                  <CloseIcon />
                </IconButton>
              </Box>
              <Box sx={{ p: 3 }}>
                <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                  {selectedEvent.title}
                </Typography>
                <Typography variant="body1" sx={{ color: '#bbb', mb: 3 }}>
                  {selectedEvent.description}
                </Typography>
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <CalendarTodayIcon sx={{ color: '#7b2ff2', mr: 1 }} />
                      <Typography variant="body2" sx={{ color: '#fff' }}>
                        {new Date(selectedEvent.date).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <AccessTimeIcon sx={{ color: '#7b2ff2', mr: 1 }} />
                      <Typography variant="body2" sx={{ color: '#fff' }}>
                        {selectedEvent.time}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <LocationOnIcon sx={{ color: '#7b2ff2', mr: 1 }} />
                      <Typography variant="body2" sx={{ color: '#fff' }}>
                        {selectedEvent.location}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Chip 
                    label={selectedEvent.type} 
                    sx={{ 
                      bgcolor: '#7b2ff2',
                      color: '#fff',
                      '&:hover': { bgcolor: '#6a1de0' }
                    }}
                  />
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <PeopleIcon sx={{ color: '#7b2ff2', mr: 0.5 }} />
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {selectedEvent.participants} participants
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                  <Button 
                    variant="contained" 
                    color="secondary"
                    startIcon={selectedEvent.isInterested ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                    onClick={() => handleInterestToggle(selectedEvent.id)}
                    sx={{ 
                      px: 4, 
                      py: 1.5,
                      borderRadius: 2,
                      textTransform: 'none',
                      fontSize: '1.1rem'
                    }}
                  >
                    {selectedEvent.isInterested ? 'Interested' : 'Show Interest'}
                  </Button>
                </Box>
              </Box>
            </Paper>
          )}
        </div>
      </Modal>
    </Box>
  );
} 