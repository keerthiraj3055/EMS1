import React, { useState } from 'react';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import useAuth from '../hooks/useAuth';
import { addEmployee } from '../api/api';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CenterCard from './CenterCard';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import { useNotification } from '../context/NotificationContext';


export default function EmployeeForm({ onAdded }) {
  const { token } = useAuth();
  const { notify } = useNotification();
  const [form, setForm] = useState({ name: '', email: '', department: '', designation: '', password: '' });
  const [autoPassword, setAutoPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [credDialog, setCredDialog] = useState(false);
  const [createdCreds, setCreatedCreds] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  function randomPassword(length = 8) {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let pwd = '';
    for (let i = 0; i < length; i++) {
      pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return pwd;
  }

  const handleSubmit = async e => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setMessage('');
    let password = form.password;
    if (autoPassword) {
      password = randomPassword(10);
    }
    const submitForm = { ...form, password };
    if (!submitForm.password) delete submitForm.password;
    const res = await addEmployee(token, submitForm);
    if (res.user && res.credentials) {
      // Use backend-generated credentials for dialog
      setCreatedCreds({ email: res.credentials.email, password: res.credentials.password });
      setCredDialog(true);
      setForm({ name: '', email: '', department: '', designation: '', password: '' });
      setMessage('');
      onAdded && onAdded();
      notify('Employee added successfully', 'success');
    } else if (res.user) {
      // Fallback if credentials not returned
      setCreatedCreds({ email: submitForm.email, password });
      setCredDialog(true);
      setForm({ name: '', email: '', department: '', designation: '', password: '' });
      setMessage('');
      onAdded && onAdded();
      notify('Employee added successfully', 'success');
    } else {
      setMessage(res.message || 'Error');
      notify(res.message || 'Error adding employee', 'error');
    }
    setSubmitting(false);
  };

  return (
    <CenterCard maxWidth={700}>
      <Typography variant="h6" fontWeight="bold" color="primary" gutterBottom>
        Add Employee
      </Typography>
      {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField label="Name" name="name" value={form.name} onChange={handleChange} required fullWidth />
        <TextField label="Email" name="email" value={form.email} onChange={handleChange} required fullWidth />
        <TextField label="Department" name="department" value={form.department} onChange={handleChange} fullWidth />
        <TextField label="Designation" name="designation" value={form.designation} onChange={handleChange} fullWidth />
        <FormControlLabel
          control={<Checkbox checked={autoPassword} onChange={e => setAutoPassword(e.target.checked)} />}
          label="Auto-generate password"
          sx={{ mt: 1 }}
        />
        <TextField
          label="Password"
          name="password"
          value={form.password}
          onChange={handleChange}
          type="password"
          fullWidth
          required={!autoPassword}
          disabled={autoPassword}
        />
        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }} disabled={submitting}>
          {submitting ? 'Adding...' : 'Add'}
        </Button>
      </Box>

      {/* Credentials Dialog */}
      <Dialog
  open={credDialog}
  onClose={() => {
    setCredDialog(false);
    setMessage('');
  }}
>
  <DialogTitle>Employee Credentials</DialogTitle>
  <DialogContent dividers>
    <Typography gutterBottom>Email: <strong>{createdCreds.email}</strong></Typography>
    <Typography gutterBottom>
      Password: <strong>{createdCreds.password}</strong>
      <IconButton
        size="small"
        onClick={() => {
          navigator.clipboard.writeText(createdCreds.password);
          notify('Password copied to clipboard', 'info');
        }}
      >
        <ContentCopyIcon fontSize="small" />
      </IconButton>
    </Typography>
    <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
      Please copy and share these credentials with the employee.
    </Typography>
  </DialogContent>
  <DialogActions>
    <Button onClick={() => setCredDialog(false)} variant="contained">
      Close
    </Button>
  </DialogActions>
</Dialog>

    </CenterCard>
  );
}
