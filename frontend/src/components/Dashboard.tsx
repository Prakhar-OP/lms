import React from 'react';
import { Box, Typography, Paper, Grid, Button, Skeleton, Chip } from '@mui/material';
import { useAuth } from './AuthContext';
import SchoolIcon from '@mui/icons-material/School';
import EventIcon from '@mui/icons-material/Event';
import AssignmentIcon from '@mui/icons-material/Assignment';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApiQuery } from '../hooks/useApiQuery';
import { format } from 'date-fns';
import QuickActions from './QuickActions';

interface DashboardData {
  nextClass: {
    date: string;
    time: string;
    subject: string;
    room: string;
  };
  assignments: {
    pending: number;
    upcoming: number;
  };
  attendance: {
    percentage: number;
    totalClasses: number;
    attendedClasses: number;
  };
  events: {
    upcoming: number;
    today: number;
  };
  fees: {
    status: 'paid' | 'due' | 'pending';
    amount?: number;
    dueDate?: string;
  };
}

const MotionPaper = motion(Paper);

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data, isLoading, error } = useApiQuery<DashboardData>({
    queryKey: ['dashboard'],
    endpoint: '/api/dashboard',
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  if (error) {
    return (
      <Box sx={{ p: 2 }}>
        <Typography color="error">Error loading dashboard data</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
          Hello, <span style={{ fontWeight: 900 }}>{user?.name || user?.userId}</span>
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MotionPaper
              variants={itemVariants}
              sx={{ 
                bgcolor: '#7b2ff2', 
                color: '#fff', 
                borderRadius: 4, 
                p: 3, 
                mb: 2,
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <Typography sx={{ fontWeight: 600 }}>Next Class</Typography>
              {isLoading ? (
                <Skeleton variant="text" width="60%" height={40} />
              ) : (
                <>
                  <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>
                    {format(new Date(data?.nextClass.date || ''), 'EEE d MMMM')} {data?.nextClass.time}
                  </Typography>
                  <Typography sx={{ mt: 1 }}>{data?.nextClass.subject}</Typography>
                  <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
                    Room: {data?.nextClass.room}
                  </Typography>
                </>
              )}
            </MotionPaper>
          </Grid>

          <Grid item xs={6} md={3}>
            <MotionPaper
              variants={itemVariants}
              sx={{ 
                bgcolor: '#23222a', 
                color: '#fff', 
                borderRadius: 4, 
                p: 2, 
                textAlign: 'center', 
                cursor: 'pointer', 
                transition: '0.2s',
                '&:hover': { 
                  boxShadow: 6, 
                  bgcolor: '#3a2fa0',
                  transform: 'translateY(-4px)'
                } 
              }}
              onClick={() => navigate('/assignments')}
              elevation={4}
            >
              <AssignmentIcon sx={{ fontSize: 40, color: '#7b2ff2' }} />
              <Typography sx={{ fontWeight: 600, mt: 1 }}>Assignments</Typography>
              {isLoading ? (
                <Skeleton variant="text" width="40%" height={40} />
              ) : (
                <>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {data?.assignments.pending}
                  </Typography>
                  <Chip 
                    label={`${data?.assignments.upcoming} upcoming`}
                    size="small"
                    sx={{ mt: 1, bgcolor: 'rgba(123, 47, 242, 0.1)' }}
                  />
                </>
              )}
            </MotionPaper>
          </Grid>

          <Grid item xs={6} md={3}>
            <MotionPaper
              variants={itemVariants}
              sx={{ 
                bgcolor: '#23222a', 
                color: '#fff', 
                borderRadius: 4, 
                p: 2, 
                textAlign: 'center', 
                cursor: 'pointer', 
                transition: '0.2s',
                '&:hover': { 
                  boxShadow: 6, 
                  bgcolor: '#3a2fa0',
                  transform: 'translateY(-4px)'
                } 
              }}
              onClick={() => navigate('/attendance')}
              elevation={4}
            >
              <SchoolIcon sx={{ fontSize: 40, color: '#7b2ff2' }} />
              <Typography sx={{ fontWeight: 600, mt: 1 }}>Attendance</Typography>
              {isLoading ? (
                <Skeleton variant="text" width="40%" height={40} />
              ) : (
                <>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {data?.attendance.percentage}%
                  </Typography>
                  <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
                    {data?.attendance.attendedClasses}/{data?.attendance.totalClasses} classes
                  </Typography>
                </>
              )}
            </MotionPaper>
          </Grid>

          <Grid item xs={6} md={3}>
            <MotionPaper
              variants={itemVariants}
              sx={{ 
                bgcolor: '#23222a', 
                color: '#fff', 
                borderRadius: 4, 
                p: 2, 
                textAlign: 'center', 
                cursor: 'pointer', 
                transition: '0.2s',
                '&:hover': { 
                  boxShadow: 6, 
                  bgcolor: '#3a2fa0',
                  transform: 'translateY(-4px)'
                } 
              }}
              onClick={() => navigate('/events')}
              elevation={4}
            >
              <EventIcon sx={{ fontSize: 40, color: '#7b2ff2' }} />
              <Typography sx={{ fontWeight: 600, mt: 1 }}>Events</Typography>
              {isLoading ? (
                <Skeleton variant="text" width="40%" height={40} />
              ) : (
                <>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {data?.events.upcoming}
                  </Typography>
                  <Chip 
                    label={`${data?.events.today} today`}
                    size="small"
                    sx={{ mt: 1, bgcolor: 'rgba(123, 47, 242, 0.1)' }}
                  />
                </>
              )}
            </MotionPaper>
          </Grid>

          <Grid item xs={6} md={3}>
            <MotionPaper
              variants={itemVariants}
              sx={{ 
                bgcolor: '#23222a', 
                color: '#fff', 
                borderRadius: 4, 
                p: 2, 
                textAlign: 'center', 
                cursor: 'pointer', 
                transition: '0.2s',
                '&:hover': { 
                  boxShadow: 6, 
                  bgcolor: '#3a2fa0',
                  transform: 'translateY(-4px)'
                } 
              }}
              onClick={() => navigate('/fees')}
              elevation={4}
            >
              <MonetizationOnIcon sx={{ fontSize: 40, color: '#7b2ff2' }} />
              <Typography sx={{ fontWeight: 600, mt: 1 }}>Fees</Typography>
              {isLoading ? (
                <Skeleton variant="text" width="40%" height={40} />
              ) : (
                <>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {data?.fees.status === 'paid' ? 'Paid' : 'Due'}
                  </Typography>
                  {data?.fees.status === 'due' && (
                    <>
                      <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>
                        ₹{data.fees.amount}
                      </Typography>
                      <Button 
                        variant="contained" 
                        color="secondary" 
                        size="small" 
                        sx={{ mt: 1 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate('/fees/pay');
                        }}
                      >
                        Pay Now
                      </Button>
                    </>
                  )}
                </>
              )}
            </MotionPaper>
          </Grid>
        </Grid>
        <QuickActions />
      </motion.div>
    </Box>
  );
} 