import React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import HomeIcon from '@mui/icons-material/Home';
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import EventIcon from '@mui/icons-material/Event';
import PersonIcon from '@mui/icons-material/Person';

export default function BottomNav({ value, onChange }) {
  return (
    <Box sx={{ position: 'fixed', bottom: 24, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 100 }}>
      <Paper elevation={6} sx={{ borderRadius: 8, px: 2, py: 0.5, width: 320, bgcolor: '#fff' }}>
        <BottomNavigation
          showLabels={false}
          value={value}
          onChange={onChange}
          sx={{ bgcolor: 'transparent', borderRadius: 8 }}
        >
          <BottomNavigationAction icon={<HomeIcon />} />
          <BottomNavigationAction icon={<ChatBubbleIcon />} />
          <BottomNavigationAction icon={<EventIcon />} />
          <BottomNavigationAction icon={<PersonIcon />} />
        </BottomNavigation>
      </Paper>
    </Box>
  );
} 