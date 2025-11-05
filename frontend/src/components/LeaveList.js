import React, { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import { listMyLeaves } from '../api/api';
import CenterCard from './CenterCard';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

export default function LeaveList() {
  const { token } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLeaves() {
      setLoading(true);
      const res = await listMyLeaves(token);
      setLeaves(Array.isArray(res) ? res : []);
      setLoading(false);
    }
    fetchLeaves();
  }, [token]);

  if (loading) return <div className="flex justify-center py-4"><CircularProgress /></div>;
  return (
    <CenterCard maxWidth={1000}>
      <Typography
        component="h2"
        sx={{
          fontSize: '1.5rem',
          fontWeight: 700,
          color: 'primary.main',
          mb: 3,
          textAlign: 'center',
          borderBottom: '2px solid',
          borderColor: 'primary.light',
          pb: 1.5
        }}
      >
        All Leave Requests
      </Typography>

      <Box sx={{ overflowX: 'auto' }}>
        <TableContainer>
          <Table sx={{ width: '100%', tableLayout: 'auto', minWidth: 650 }}>
            <TableHead>
              <TableRow sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <TableCell sx={{ py: 1.5, px: 2, whiteSpace: 'nowrap', textAlign: 'left' }}>Employee</TableCell>
                <TableCell sx={{ py: 1.5, px: 2, whiteSpace: 'nowrap', textAlign: 'left' }}>Email</TableCell>
                <TableCell sx={{ py: 1.5, px: 2, whiteSpace: 'nowrap', textAlign: 'left' }}>From</TableCell>
                <TableCell sx={{ py: 1.5, px: 2, whiteSpace: 'nowrap', textAlign: 'left' }}>To</TableCell>
                <TableCell sx={{ py: 1.5, px: 2, whiteSpace: 'nowrap', textAlign: 'left' }}>Reason</TableCell>
                <TableCell sx={{ py: 1.5, px: 2, whiteSpace: 'nowrap', textAlign: 'left' }}>Status</TableCell>
                <TableCell sx={{ py: 1.5, px: 2, whiteSpace: 'nowrap', textAlign: 'left' }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {leaves.map(lv => (
                <TableRow key={lv._id} sx={{ '&:hover': { backgroundColor: 'grey.50' } }}>
                  <TableCell sx={{ py: 1.25, px: 2, whiteSpace: 'nowrap', textAlign: 'left' }}>{lv.user?.name}</TableCell>
                  <TableCell sx={{ py: 1.25, px: 2, whiteSpace: 'nowrap', textAlign: 'left' }}>{lv.user?.email}</TableCell>
                  <TableCell sx={{ py: 1.25, px: 2, whiteSpace: 'nowrap', textAlign: 'left' }}>{lv.from?.slice(0,10)}</TableCell>
                  <TableCell sx={{ py: 1.25, px: 2, whiteSpace: 'nowrap', textAlign: 'left' }}>{lv.to?.slice(0,10)}</TableCell>
                  <TableCell sx={{ py: 1.25, px: 2, whiteSpace: 'nowrap', textAlign: 'left' }}>{lv.reason}</TableCell>
                  <TableCell sx={{ py: 1.25, px: 2 }}>
                    <span style={{
                      color: lv.status === 'Pending' ? '#ed6c02' : lv.status === 'Approved' ? '#2e7d32' : '#d32f2f',
                      fontWeight: 600
                    }}>{lv.status}</span>
                  </TableCell>
                  <TableCell sx={{ py: 1.25, px: 2, whiteSpace: 'nowrap', textAlign: 'left' }}>
                    <Button variant="text" color="error" size="small">🗑️</Button>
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
