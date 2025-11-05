import React, { useState } from 'react';
import useAuth from '../hooks/useAuth';
import { applyLeave } from '../api/api';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';

import Alert from '@mui/material/Alert';
import { useNotification } from '../context/NotificationContext';

export default function LeaveForm({ onApplied }) {
  const { token } = useAuth();
  const { notify } = useNotification();
  const [form, setForm] = useState({ from: '', to: '', reason: '' });
  const [message, setMessage] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage('');
    const res = await applyLeave(token, form);
    if (res.leave) {
      setMessage('Leave applied!');
      setForm({ from: '', to: '', reason: '' });
      onApplied && onApplied();
      notify('Leave applied successfully', 'success');
    } else {
      setMessage(res.message || 'Error');
      notify(res.message || 'Error applying leave', 'error');
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2, maxWidth: 500, mx: 'auto' }}>
      <Typography variant="h6" fontWeight="bold" color="primary" gutterBottom>
        Apply for Leave
      </Typography>
      {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField label="From" name="from" type="date" value={form.from} onChange={handleChange} required fullWidth InputLabelProps={{ shrink: true }} />
        <TextField label="To" name="to" type="date" value={form.to} onChange={handleChange} required fullWidth InputLabelProps={{ shrink: true }} />
        <TextField label="Reason" name="reason" value={form.reason} onChange={handleChange} required fullWidth />
        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
          Apply
        </Button>
      </Box>
    </Paper>
  );
}
