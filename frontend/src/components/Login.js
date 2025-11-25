import React, { useState } from 'react';
import { Box, Paper, Typography, TextField, Button, Alert } from '@mui/material';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { login, error } = useAuth();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError(null);
    const success = login(userId, password);
    if (success) {
      navigate('/');
    } else {
      setFormError('Invalid userId or password');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#18171c', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Paper sx={{ p: 4, borderRadius: 4, minWidth: 340 }}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>Login</Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="User ID"
            value={userId}
            onChange={e => setUserId(e.target.value)}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          {(formError || error) && <Alert severity="error" sx={{ mb: 2 }}>{formError || error}</Alert>}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mb: 1 }}
          >
            Login
          </Button>
        </form>
      </Paper>
    </Box>
  );
} 