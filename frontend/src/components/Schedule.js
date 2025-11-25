import React, { useState } from 'react';
import { Box, Typography, Paper, Stack, Button } from '@mui/material';

const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const timeSlots = [
  '08:00 - 08:50',
  '08:50 - 09:40',
  '08:45 - 10:35',
  '10:35 - 11:25',
  '11:30 - 12:20',
  '12:20 - 13:10',
  '13:15 - 14:05',
  '14:05 - 14:55',
  '15:00 - 15:50',
  '15:50 - 16:40',
  '16:45 - 17:35',
  '17:35 - 18:25',
];

// Timetable data based on your image (full version)
const timetable = {
  Monday: {
    '08:45 - 10:35': '',
    '10:35 - 11:25': '',
    '11:30 - 12:20': '',
    '12:20 - 13:10': '',
    '13:15 - 14:05': '',
    '14:05 - 14:55': '',
    '15:00 - 15:50': '',
    '15:50 - 16:40': '',
    '16:45 - 17:35': '',
    '17:35 - 18:25': '',
  },
  Tuesday: {
    '08:45 - 10:35': 'B.Tech CSE II R1UC201C (PR) Section-08_P2 (GU_A-209)',
    '10:35 - 11:25': 'B.Tech CSE II R1UC201C (PR) Section-08_P2 (GU_A-209)',
    '11:30 - 12:20': 'B.Tech CSE II G2UA120B (PR) Section-08_P2 (GU_C-447)',
    '12:20 - 13:10': 'B.Tech CSE II G2UA120B (PR) Section-08_P2 (GU_C-447)',
    '13:15 - 14:05': '',
    '14:05 - 14:55': '',
    '15:00 - 15:50': '',
    '15:50 - 16:40': 'B.Tech CSE II C1UC222B (PP) - C1UC222B-Section-8 (GU_A1-104)',
    '16:45 - 17:35': 'B.Tech CSE II R1UC201C (PR) - R1UC201C-Section-8 (GU_A1-104)',
    '17:35 - 18:25': '',
  },
  Wednesday: {
    '08:45 - 10:35': '',
    '10:35 - 11:25': '',
    '11:30 - 12:20': 'B.Tech CSE II G3UB101B (PR) - Section-08_P2 (GU_A-111)',
    '12:20 - 13:10': 'B.Tech CSE II G3UB101B (PR) - Section-08_P2 (GU_A-111)',
    '13:15 - 14:05': '',
    '14:05 - 14:55': '',
    '15:00 - 15:50': '',
    '15:50 - 16:40': 'B.Tech CSE II C1UC222B (PP) - C1UC222B-Section-8 (GU_A1-104)',
    '16:45 - 17:35': 'B.Tech CSE II C1UC224T (PP) - C1UC224T-Section-8 (GU_A1-104)',
    '17:35 - 18:25': 'B.Tech CSE II C1UC224T (PP) - C1UC224T-Section-8 (GU_A1-104)',
  },
  Thursday: {
    '08:45 - 10:35': '',
    '10:35 - 11:25': '',
    '11:30 - 12:20': '',
    '12:20 - 13:10': '',
    '13:15 - 14:05': '',
    '14:05 - 14:55': '',
    '15:00 - 15:50': '',
    '15:50 - 16:40': 'B.Tech CSE II C1UB197 (PP) - C1UB197-Section-8 (GU_A1-104)',
    '16:45 - 17:35': 'B.Tech CSE II R1UC201C (PR) - R1UC201C-Section-8 (GU_A1-107)',
    '17:35 - 18:25': '',
  },
  Friday: {
    '08:45 - 10:35': 'B.Tech CSE II G3UB101B (PR) - Section-08_P2 (GU_A-111)',
    '10:35 - 11:25': 'B.Tech CSE II G3UB101B (PR) - Section-08_P2 (GU_A-111)',
    '11:30 - 12:20': '',
    '12:20 - 13:10': '',
    '13:15 - 14:05': '',
    '14:05 - 14:55': '',
    '15:00 - 15:50': '',
    '15:50 - 16:40': 'B.Tech CSE II C1UC222B (PP) - C1UC222B-Section-8 (GU_A1-104)',
    '16:45 - 17:35': 'B.Tech CSE II C1UC224T (PP) - C1UC224T-Section-8 (GU_A1-104)',
    '17:35 - 18:25': 'B.Tech CSE II C1UC224T (PP) - C1UC224T-Section-8 (GU_A1-104)',
  },
  Saturday: {
    '08:45 - 10:35': '',
    '10:35 - 11:25': '',
    '11:30 - 12:20': '',
    '12:20 - 13:10': '',
    '13:15 - 14:05': 'B.Tech CSE II G3UB101B (PP) - G3UB101B-Section-8 (GU_A1-104)',
    '14:05 - 14:55': 'B.Tech CSE II C1UB197 (PP) - C1UB197-Section-8 (GU_A1-104)',
    '15:00 - 15:50': '',
    '15:50 - 16:40': '',
    '16:45 - 17:35': '',
    '17:35 - 18:25': '',
  },
  Sunday: {
    '08:45 - 10:35': '',
    '10:35 - 11:25': '',
    '11:30 - 12:20': '',
    '12:20 - 13:10': '',
    '13:15 - 14:05': '',
    '14:05 - 14:55': '',
    '15:00 - 15:50': '',
    '15:50 - 16:40': '',
    '16:45 - 17:35': '',
    '17:35 - 18:25': '',
  },
};

export default function Schedule() {
  const [selectedDay, setSelectedDay] = useState(0);
  const todayName = dayNames[selectedDay];
  const todayClasses = timetable[todayName] || {};

  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: '#18171c' }}>
      {/* Day Selector */}
      <Stack spacing={2} sx={{ pt: 8, pb: 2, px: 1, alignItems: 'center', bgcolor: 'transparent' }}>
        {days.map((d, i) => (
          <Button
            key={d + i}
            variant={selectedDay === i ? 'contained' : 'outlined'}
            onClick={() => setSelectedDay(i)}
            sx={{
              minWidth: 0,
              width: 44,
              height: 44,
              borderRadius: 2,
              bgcolor: selectedDay === i ? '#7b2ff2' : '#fff',
              color: selectedDay === i ? '#fff' : '#18171c',
              fontWeight: 'bold',
              fontSize: 22,
              boxShadow: selectedDay === i ? 3 : 0,
              p: 0,
            }}
          >
            {d}
          </Button>
        ))}
      </Stack>
      {/* Schedule List */}
      <Box sx={{ flex: 1, pt: 6, pl: 2, pr: 1 }}>
        <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
          Schedule
        </Typography>
        <Box sx={{ borderBottom: '1px solid #444', mb: 2 }} />
        {timeSlots.map((slot, idx) =>
          todayClasses[slot] ? (
            <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', mb: 3 }}>
              <Typography sx={{ color: '#fff', width: 80, fontWeight: 500, fontSize: 18, pt: 1 }}>
                {slot.split(' - ')[0]}
              </Typography>
              <Paper sx={{ bgcolor: '#7b2ff2', color: '#fff', borderRadius: 4, px: 3, py: 2, minWidth: 220, ml: 1 }}>
                <Typography sx={{ fontSize: 16, fontWeight: 500, whiteSpace: 'pre-line' }}>{todayClasses[slot]}</Typography>
              </Paper>
            </Box>
          ) : null
        )}
        {Object.values(todayClasses).filter(Boolean).length === 0 && (
          <Typography sx={{ color: '#aaa', mt: 4 }}>No classes scheduled.</Typography>
        )}
      </Box>
    </Box>
  );
} 