import React, { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import { listAllAttendance } from '../api/api';
import CenterCard from './CenterCard';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import Box from '@mui/material/Box';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import CircularProgress from '@mui/material/CircularProgress';

export default function HRAttendanceList() {
  const { token } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAttendance() {
      setLoading(true);
      const res = await listAllAttendance(token);
      setRecords(Array.isArray(res) ? res : []);
      setLoading(false);
    }
    fetchAttendance();
  }, [token]);

  if (loading) return <div className="flex justify-center py-4"><CircularProgress /></div>;
  return (
    <CenterCard maxWidth={900}>
      <Typography variant="h6" fontWeight="bold" color="primary" gutterBottom>
        All Attendance Records
      </Typography>
      <Box sx={{ overflowX: 'auto' }}>
        <TableContainer>
          <Table sx={{ width: '100%', tableLayout: 'auto' }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>Employee</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>Email</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>Date</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {records.map(rec => (
                <TableRow key={rec._id}>
                  <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>{rec.user?.name}</TableCell>
                  <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>{rec.user?.email}</TableCell>
                  <TableCell sx={{ whiteSpace: 'nowrap', textAlign: 'left' }}>{rec.date?.slice(0,10)}</TableCell>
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
      </Box>
    </CenterCard>
  );
}
