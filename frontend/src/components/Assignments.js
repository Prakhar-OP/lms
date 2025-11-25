import React from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemText, Divider } from '@mui/material';

const mockAssignments = [
  {
    id: 1,
    title: 'Math Homework 1',
    course: 'Engineering Mathematics-1',
    dueDate: '2025-06-01',
  },
  {
    id: 2,
    title: 'Physics Lab Report',
    course: 'Semiconductors and opto-electronics lab',
    dueDate: '2025-06-05',
  },
  {
    id: 3,
    title: 'DSA Project',
    course: 'Introduction to Digital Systems',
    dueDate: '2025-06-10',
  },
];

export default function Assignments() {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
        Assignments
      </Typography>
      <Paper sx={{ bgcolor: '#23222a', borderRadius: 4 }}>
        <List>
          {mockAssignments.map((assignment, index) => (
            <React.Fragment key={assignment.id}>
              <ListItem>
                <ListItemText
                  primary={<Typography sx={{ color: '#fff', fontWeight: 500 }}>{assignment.title}</Typography>}
                  secondary={
                    <>
                      <Typography sx={{ color: '#bbb' }}>{assignment.course}</Typography>
                      <Typography sx={{ color: '#bbb' }}>Due: {assignment.dueDate}</Typography>
                    </>
                  }
                />
              </ListItem>
              {index < mockAssignments.length - 1 && <Divider component="li" sx={{ bgcolor: '#444' }} />}
            </React.Fragment>
          ))}
        </List>
      </Paper>
    </Box>
  );
} 