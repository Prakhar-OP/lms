import React from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemText, Divider, LinearProgress } from '@mui/material';

const mockAttendanceData = [
  {
    id: 1,
    course: 'Engineering Mathematics-2',
    percentage: 90,
  },
  {
    id: 2,
    course: 'Basics Electrical and Electronics Engineering',
    percentage: 92,
  },
  {
    id: 3,
    course: 'CBM',
    percentage: 78,
  },
  {
    id: 4,
    course: 'OOPS With Java',
    percentage: 78,
  },
  {
    id: 5,
    course: 'Discrete Mathematics',
    percentage: 68,
  },
  {
    id: 6,
    course: 'Engineering Drawing Protocal',
    percentage: 45,
  },
];

export default function Attendance() {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
        Attendance
      </Typography>
      <Paper sx={{ bgcolor: '#23222a', borderRadius: 4 }}>
        <List>
          {mockAttendanceData.map((item, index) => (
            <React.Fragment key={item.id}>
              <ListItem>
                <ListItemText
                  primary={<Typography sx={{ color: '#fff', fontWeight: 500 }}>{item.course}</Typography>}
                  secondary={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ width: '100%', mr: 1 }}>
                        <LinearProgress variant="determinate" value={item.percentage} sx={{ height: 8, borderRadius: 4, bgcolor: '#444', '& .MuiLinearProgress-bar': { bgcolor: '#7b2ff2' } }} />
                      </Box>
                      <Box sx={{ minWidth: 35 }}>
                        <Typography variant="body2" sx={{ color: '#bbb' }}>{`${item.percentage}%`}</Typography>
                      </Box>
                    </Box>
                  }
                />
              </ListItem>
              {index < mockAttendanceData.length - 1 && <Divider component="li" sx={{ bgcolor: '#444' }} />}
            </React.Fragment>
          ))}
        </List>
      </Paper>
    </Box>
  );
} 