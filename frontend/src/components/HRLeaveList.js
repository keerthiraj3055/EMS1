import React, { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import { listAllLeaves, decideLeave } from '../api/api';
import CenterCard from './CenterCard';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import Box from '@mui/material/Box';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';

export default function HRLeaveList() {
  const { token } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function fetchLeaves() {
      setLoading(true);
      const res = await listAllLeaves(token);
      setLeaves(Array.isArray(res) ? res : []);
      setLoading(false);
    }
    fetchLeaves();
  }, [token, message]);

  const handleDecision = async (id, status) => {
    setMessage('');
    const res = await decideLeave(token, id, status);
    setMessage(res.message || 'Error');
  };

  if (loading) return <div className="flex justify-center py-4"><CircularProgress /></div>;
  return (
    <CenterCard maxWidth={900}>
      <Typography variant="h6" fontWeight="bold" color="primary" gutterBottom>
        All Leave Requests
      </Typography>
      {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
      <Box sx={{ overflowX: 'auto' }}>
        <TableContainer>
          <Table sx={{ width: '100%', tableLayout: 'auto' }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>Employee</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>Email</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>From</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>To</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>Reason</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>Status</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {leaves.map(lv => (
                <TableRow key={lv._id}>
                  <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>{lv.user?.name}</TableCell>
                  <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>{lv.user?.email}</TableCell>
                  <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>{lv.from?.slice(0,10)}</TableCell>
                  <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>{lv.to?.slice(0,10)}</TableCell>
                  <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>{lv.reason}</TableCell>
                  <TableCell>
                    <span style={{
                      color: lv.status === 'Pending' ? '#ed6c02' : lv.status === 'Approved' ? '#2e7d32' : '#d32f2f',
                      fontWeight: 600
                    }}>{lv.status}</span>
                  </TableCell>
                  <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>
                    {lv.status === 'Pending' && (
                      <>
                        <Button onClick={() => handleDecision(lv._id, 'Approved')} variant="contained" color="success" size="small" sx={{ mr: 1 }}>Approve</Button>
                        <Button onClick={() => handleDecision(lv._id, 'Rejected')} variant="contained" color="error" size="small">Reject</Button>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </CenterCard>
  );
}
