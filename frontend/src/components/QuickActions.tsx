import React from 'react';
import { Box, Typography, Paper, Grid, IconButton, Tooltip } from '@mui/material';
import { motion } from 'framer-motion';
import {
  Bookmark as BookmarkIcon,
  Notifications as NotificationsIcon,
  CalendarToday as CalendarIcon,
  Message as MessageIcon,
  Settings as SettingsIcon,
  Help as HelpIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const MotionPaper = motion(Paper);

interface QuickAction {
  icon: React.ReactNode;
  label: string;
  path: string;
  color: string;
}

const quickActions: QuickAction[] = [
  {
    icon: <BookmarkIcon />,
    label: 'Bookmarks',
    path: '/bookmarks',
    color: '#7b2ff2'
  },
  {
    icon: <NotificationsIcon />,
    label: 'Notifications',
    path: '/notifications',
    color: '#ff6b6b'
  },
  {
    icon: <CalendarIcon />,
    label: 'Calendar',
    path: '/calendar',
    color: '#4ecdc4'
  },
  {
    icon: <MessageIcon />,
    label: 'Messages',
    path: '/messages',
    color: '#45b7d1'
  },
  {
    icon: <SettingsIcon />,
    label: 'Settings',
    path: '/settings',
    color: '#96ceb4'
  },
  {
    icon: <HelpIcon />,
    label: 'Help',
    path: '/help',
    color: '#ffeead'
  }
];

export default function QuickActions() {
  const navigate = useNavigate();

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

  return (
    <Box sx={{ mt: 4, mb: 2 }}>
      <Typography variant="h6" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
        Quick Actions
      </Typography>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <Grid container spacing={2}>
          {quickActions.map((action, index) => (
            <Grid item xs={4} sm={2} key={action.label}>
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
                onClick={() => navigate(action.path)}
                elevation={4}
              >
                <Tooltip title={action.label} placement="top">
                  <IconButton
                    sx={{
                      color: action.color,
                      '&:hover': {
                        bgcolor: 'rgba(255, 255, 255, 0.1)'
                      }
                    }}
                  >
                    {action.icon}
                  </IconButton>
                </Tooltip>
                <Typography
                  variant="caption"
                  sx={{
                    display: 'block',
                    mt: 1,
                    color: '#fff',
                    fontWeight: 500
                  }}
                >
                  {action.label}
                </Typography>
              </MotionPaper>
            </Grid>
          ))}
        </Grid>
      </motion.div>
    </Box>
  );
} 