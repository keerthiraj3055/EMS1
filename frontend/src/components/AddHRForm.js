import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CenterCard from './CenterCard';
import { useNotification } from '../context/NotificationContext';
import { createHR } from '../api/api';
import useAuth from '../hooks/useAuth';

export default function AddHRForm() {
  const { token } = useAuth();
  const { notify } = useNotification();
  const [form, setForm] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [credDialogOpen, setCredDialogOpen] = useState(false);
  const [createdCreds, setCreatedCreds] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await createHR(token, form);
      // Expecting API to return { credentials: { email, password } }
      if (res && res.credentials) {
        setCreatedCreds({ email: res.credentials.email, password: res.credentials.password });
        setCredDialogOpen(true);
        notify('HR created successfully', 'success');
        setForm({ name: '', email: '' });
      } else {
        notify(res?.message || 'Failed to create HR', 'error');
      }
    } catch (error) {
      notify(error?.message || 'Failed to create HR', 'error');
    }
    setLoading(false);
  };

  const handleCopyCredentials = async () => {
    try {
      const text = `Email: ${createdCreds.email}\nPassword: ${createdCreds.password}`;
      await navigator.clipboard.writeText(text);
      notify('Credentials copied to clipboard', 'success');
    } catch (err) {
      notify('Unable to copy credentials', 'error');
    }
  };

  return (
    <CenterCard maxWidth={700} sx={{ mt: 4, mb: 4 }}>
      <Box component="form" onSubmit={handleSubmit} noValidate>
          <Typography
            variant="h5"
            gutterBottom
            sx={{
              fontWeight: 500,
              color: 'primary.main',
              mb: 3,
              textAlign: 'center'
            }}
          >
            Add New HR
          </Typography>
          
          <TextField
            margin="normal"
            required
            fullWidth
            id="name"
            label="HR Name"
            name="name"
            autoComplete="name"
            autoFocus
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            sx={{ mb: 2 }}
          />
          
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="HR Email"
            name="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            sx={{ mb: 3 }}
          />
          
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{
                mt: 2,
                mb: 2,
                px: 4,
                py: 1,
                borderRadius: 2,
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 500,
                boxShadow: 1,
                '&:hover': {
                  boxShadow: 2,
                }
              }}
            >
              {loading ? 'Creating...' : 'Create HR'}
            </Button>
          </Box>
        </Box>

      {/* Credentials dialog shown after successful creation */}
      <Dialog
        open={credDialogOpen}
        onClose={() => setCredDialogOpen(false)}
        aria-labelledby="hr-created-dialog"
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 2,
            minWidth: 320,
            textAlign: 'center'
          }
        }}
      >
        <DialogTitle id="hr-created-dialog" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
          <CheckCircleIcon color="success" sx={{ fontSize: 32 }} />
          <Typography variant="h6" component="span">HR Created Successfully</Typography>
        </DialogTitle>
        <DialogContent dividers sx={{ pt: 1, pb: 1 }}>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Email:</strong> {createdCreds.email}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>Password:</strong> {createdCreds.password}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 2 }}>
          <Button onClick={handleCopyCredentials} variant="contained" color="primary" sx={{ textTransform: 'none' }}>
            Copy Credentials
          </Button>
          <Button onClick={() => setCredDialogOpen(false)} variant="outlined" sx={{ textTransform: 'none' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </CenterCard>
  );
}