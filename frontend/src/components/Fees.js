import React from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemText, Divider, Button, Chip } from '@mui/material';
import { useAuth } from './AuthContext';

const mockFeesData = {
  totalDue: 50000,
  paid: 30000,
  upcomingPayments: [
    {
      id: 1,
      description: 'Tuition Fee - Semester 1',
      amount: 25000,
      dueDate: '2024-04-15',
      status: 'PENDING'
    },
    {
      id: 2,
      description: 'Hostel Fee - Quarter 1',
      amount: 15000,
      dueDate: '2024-04-30',
      status: 'PENDING'
    }
  ],
  paymentHistory: [
    {
      id: 1,
      description: 'Registration Fee',
      amount: 5000,
      date: '2024-01-15',
      status: 'PAID'
    },
    {
      id: 2,
      description: 'Library Fee',
      amount: 2000,
      date: '2024-02-01',
      status: 'PAID'
    }
  ]
};

export default function Fees() {
  const { user } = useAuth();

  const getStatusColor = (status) => {
    switch (status) {
      case 'PAID':
        return 'success';
      case 'PENDING':
        return 'warning';
      case 'OVERDUE':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
        Fees & Payments
      </Typography>

      {/* Summary Card */}
      <Paper sx={{ bgcolor: '#23222a', borderRadius: 4, p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ color: '#fff' }}>
            Total Due
          </Typography>
          <Typography variant="h6" sx={{ color: '#7b2ff2', fontWeight: 700 }}>
            ₹{mockFeesData.totalDue.toLocaleString()}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" sx={{ color: '#bbb' }}>
            Paid Amount
          </Typography>
          <Typography variant="body2" sx={{ color: '#7b2ff2' }}>
            ₹{mockFeesData.paid.toLocaleString()}
          </Typography>
        </Box>
      </Paper>

      {/* Upcoming Payments */}
      <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
        Upcoming Payments
      </Typography>
      <Paper sx={{ bgcolor: '#23222a', borderRadius: 4, mb: 3 }}>
        <List>
          {mockFeesData.upcomingPayments.map((payment, index) => (
            <React.Fragment key={payment.id}>
              <ListItem>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography sx={{ color: '#fff', fontWeight: 500 }}>
                        {payment.description}
                      </Typography>
                      <Chip 
                        label={payment.status} 
                        size="small"
                        color={getStatusColor(payment.status)}
                        sx={{ ml: 1 }}
                      />
                    </Box>
                  }
                  secondary={
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                      <Typography variant="body2" sx={{ color: '#bbb' }}>
                        Due: {new Date(payment.dueDate).toLocaleDateString()}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#7b2ff2', fontWeight: 500 }}>
                        ₹{payment.amount.toLocaleString()}
                      </Typography>
                    </Box>
                  }
                />
              </ListItem>
              {index < mockFeesData.upcomingPayments.length - 1 && <Divider component="li" sx={{ bgcolor: '#444' }} />}
            </React.Fragment>
          ))}
        </List>
      </Paper>

      {/* Payment History */}
      <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
        Payment History
      </Typography>
      <Paper sx={{ bgcolor: '#23222a', borderRadius: 4 }}>
        <List>
          {mockFeesData.paymentHistory.map((payment, index) => (
            <React.Fragment key={payment.id}>
              <ListItem>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography sx={{ color: '#fff', fontWeight: 500 }}>
                        {payment.description}
                      </Typography>
                      <Chip 
                        label={payment.status} 
                        size="small"
                        color={getStatusColor(payment.status)}
                        sx={{ ml: 1 }}
                      />
                    </Box>
                  }
                  secondary={
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                      <Typography variant="body2" sx={{ color: '#bbb' }}>
                        Paid: {new Date(payment.date).toLocaleDateString()}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#7b2ff2', fontWeight: 500 }}>
                        ₹{payment.amount.toLocaleString()}
                      </Typography>
                    </Box>
                  }
                />
              </ListItem>
              {index < mockFeesData.paymentHistory.length - 1 && <Divider component="li" sx={{ bgcolor: '#444' }} />}
            </React.Fragment>
          ))}
        </List>
      </Paper>

      {/* Pay Now Button */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
        <Button 
          variant="contained" 
          color="secondary"
          sx={{ 
            px: 4, 
            py: 1.5,
            borderRadius: 2,
            textTransform: 'none',
            fontSize: '1.1rem'
          }}
        >
          Pay Now
        </Button>
      </Box>
    </Box>
  );
} 