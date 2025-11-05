import React, { useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth';
import { markAttendance, listMyAttendance } from '../api/api';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import CircularProgress from '@mui/material/CircularProgress';

import Alert from '@mui/material/Alert';
import { useNotification } from '../context/NotificationContext';

export default function Attendance() {
  const { token } = useAuth();
  const { notify } = useNotification();
  const [records, setRecords] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAttendance() {
      setLoading(true);
      const res = await listMyAttendance(token);
      setRecords(Array.isArray(res) ? res : []);
      setLoading(false);
    }
    fetchAttendance();
  }, [token, message]);

  const handleMark = async () => {
    setMessage('');
    const res = await markAttendance(token);
    setMessage(res.message || 'Error');
    if (res.success || res.message === 'Attendance marked') {
      notify('Attendance marked successfully', 'success');
    } else {
      notify(res.message || 'Error marking attendance', 'error');
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2, maxWidth: 700, mx: 'auto' }}>
      <Typography variant="h6" fontWeight="bold" color="primary" gutterBottom>
        Attendance
      </Typography>
      <Button onClick={handleMark} variant="contained" color="success" fullWidth sx={{ mb: 2 }}>
        Mark Attendance
      </Button>
      {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
      {loading ? <div className="flex justify-center py-4"><CircularProgress /></div> : (
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {records.map(rec => (
                <TableRow key={rec._id}>
                  <TableCell>{rec.date?.slice(0,10)}</TableCell>
                  <TableCell>
                    <span style={{
                      color: rec.status === 'Present' ? '#2e7d32' : '#d32f2f',
                      fontWeight: 600
                    }}>{rec.status}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  );
}
