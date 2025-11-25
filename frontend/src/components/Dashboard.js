import React from 'react';
import { Box, Typography, Paper, Grid, Button } from '@mui/material';
import { useAuth } from './AuthContext';
import SchoolIcon from '@mui/icons-material/School';
import EventIcon from '@mui/icons-material/Event';
import AssignmentIcon from '@mui/icons-material/Assignment';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import { useNavigate } from 'react-router-dom';

const mockNextClass = {
  date: 'Thu 2 January',
  time: '8:20 AM',
  subject: 'Semiconductors and opto-electronics lab',
};

const mockAssignments = 3;
const mockAttendance = 85;
const mockEvents = 2;
const mockFeesDue = false;

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
        Hello, <span style={{ fontWeight: 900 }}>{user?.userId}</span>
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Paper sx={{ bgcolor: '#7b2ff2', color: '#fff', borderRadius: 4, p: 3, mb: 2 }}>
            <Typography sx={{ fontWeight: 600 }}>Next Class</Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>{mockNextClass.date} {mockNextClass.time}</Typography>
            <Typography sx={{ mt: 1 }}>{mockNextClass.subject}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={3}>
          <Paper
            sx={{ bgcolor: '#23222a', color: '#fff', borderRadius: 4, p: 2, textAlign: 'center', cursor: 'pointer', transition: '0.2s', '&:hover': { boxShadow: 6, bgcolor: '#3a2fa0' } }}
            onClick={() => navigate('/assignments')}
            elevation={4}
          >
            <AssignmentIcon sx={{ fontSize: 40, color: '#7b2ff2' }} />
            <Typography sx={{ fontWeight: 600, mt: 1 }}>Assignments</Typography>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>{mockAssignments}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={3}>
          <Paper
            sx={{ bgcolor: '#23222a', color: '#fff', borderRadius: 4, p: 2, textAlign: 'center', cursor: 'pointer', transition: '0.2s', '&:hover': { boxShadow: 6, bgcolor: '#3a2fa0' } }}
            onClick={() => navigate('/attendance')}
            elevation={4}
          >
            <SchoolIcon sx={{ fontSize: 40, color: '#7b2ff2' }} />
            <Typography sx={{ fontWeight: 600, mt: 1 }}>Attendance</Typography>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>{mockAttendance}%</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={3}>
          <Paper
            sx={{ bgcolor: '#23222a', color: '#fff', borderRadius: 4, p: 2, textAlign: 'center', cursor: 'pointer', transition: '0.2s', '&:hover': { boxShadow: 6, bgcolor: '#3a2fa0' } }}
            onClick={() => navigate('/events')}
            elevation={4}
          >
            <EventIcon sx={{ fontSize: 40, color: '#7b2ff2' }} />
            <Typography sx={{ fontWeight: 600, mt: 1 }}>Events</Typography>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>{mockEvents}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6} md={3}>
          <Paper
            sx={{ bgcolor: '#23222a', color: '#fff', borderRadius: 4, p: 2, textAlign: 'center', cursor: 'pointer', transition: '0.2s', '&:hover': { boxShadow: 6, bgcolor: '#3a2fa0' } }}
            onClick={() => navigate('/fees')}
            elevation={4}
          >
            <MonetizationOnIcon sx={{ fontSize: 40, color: '#7b2ff2' }} />
            <Typography sx={{ fontWeight: 600, mt: 1 }}>Fees</Typography>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>{mockFeesDue ? 'Due' : 'Paid'}</Typography>
            {mockFeesDue && <Button variant="contained" color="secondary" size="small" sx={{ mt: 1 }}>Pay Now</Button>}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
} 