import React, { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import { getProfile, updateProfile } from '../api/api';
import CenterCard from './CenterCard';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

import Alert from '@mui/material/Alert';
import { useNotification } from '../context/NotificationContext';

export default function Profile() {
  const { token, setUser } = useAuth();
  const { notify } = useNotification();
  const [profile, setProfile] = useState(null);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({ name: '', department: '', designation: '', password: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function fetchProfile() {
      const res = await getProfile(token);
      setProfile(res);
      setForm({ name: res.name || '', department: res.department || '', designation: res.designation || '', password: '' });
    }
    fetchProfile();
  }, [token]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage('');
    const updateData = { ...form };
    if (!form.password) delete updateData.password;
    const res = await updateProfile(token, updateData);
    if (res.user) {
      setProfile(res.user);
      setUser(res.user);
      setEdit(false);
      setMessage('Profile updated!');
      notify('Profile updated successfully', 'success');
    } else {
      setMessage(res.message || 'Error');
      notify(res.message || 'Error updating profile', 'error');
    }
  };

  if (!profile) return <div className="flex justify-center py-4">Loading...</div>;
  return (
    <CenterCard maxWidth={700}>
      <Typography variant="h6" fontWeight="bold" color="primary" gutterBottom>
        Profile
      </Typography>
      {edit ? (
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField label="Name" name="name" value={form.name} onChange={handleChange} required fullWidth />
          <TextField label="Department" name="department" value={form.department} onChange={handleChange} fullWidth />
          <TextField label="Designation" name="designation" value={form.designation} onChange={handleChange} fullWidth />
          <TextField label="New Password" name="password" value={form.password} onChange={handleChange} type="password" fullWidth autoComplete="new-password" helperText="Leave blank to keep current password" />
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
            Save
          </Button>
          <Button type="button" onClick={() => setEdit(false)} variant="outlined" color="secondary" fullWidth sx={{ mt: 1 }}>
            Cancel
          </Button>
        </Box>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography><b>Name:</b> {profile.name}</Typography>
          <Typography><b>Email:</b> {profile.email}</Typography>
          <Typography><b>Department:</b> {profile.department}</Typography>
          <Typography><b>Designation:</b> {profile.designation}</Typography>
          <Button onClick={() => setEdit(true)} variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
            Edit
          </Button>
        </Box>
      )}
      {message && <Alert severity="success" sx={{ mt: 2 }}>{message}</Alert>}
    </CenterCard>
  );
}
