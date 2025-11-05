import React, { useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth';
import { listHRs, listEmployees, listAllLeaves, listAllAttendance } from '../api/api';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

export default function AdminPanel({ showDashboardOnly, showOnlyStats }) {
  const { token } = useAuth();
  const [hrs, setHRs] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const hrsRes = await listHRs(token);
      setHRs(Array.isArray(hrsRes) ? hrsRes : Array.isArray(hrsRes.hrs) ? hrsRes.hrs : []);
      const empRes = await listEmployees(token);
      setEmployees(Array.isArray(empRes) ? empRes : Array.isArray(empRes.employees) ? empRes.employees : []);
      const leavesRes = await listAllLeaves(token);
      setLeaves(Array.isArray(leavesRes) ? leavesRes : Array.isArray(leavesRes.leaves) ? leavesRes.leaves : []);
      const attRes = await listAllAttendance(token);
      setAttendance(Array.isArray(attRes) ? attRes : Array.isArray(attRes.attendance) ? attRes.attendance : []);
    }
    fetchData();
  }, [token]);

  if (showOnlyStats) {
    // For stats page, render nothing (handled by StatsPanel)
    return null;
  }
  // Dashboard: show summary, recent activity, and HR creation with credential dialog
  return (
    <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2, maxWidth: 1100, mx: 'auto' }}>
      <Typography variant="h6" fontWeight="bold" color="primary" gutterBottom>
        Admin Dashboard
      </Typography>
      <Box sx={{ display: 'flex', gap: 3, mb: 4, flexWrap: 'wrap' }}>
        <Box sx={{ flex: 1, minWidth: 220, bgcolor: 'primary.light', color: 'primary.contrastText', p: 2, borderRadius: 2, boxShadow: 1 }}>
          <Typography variant="subtitle2" color="inherit">Total Employees</Typography>
          <Typography variant="h5" fontWeight="bold">{employees.length}</Typography>
        </Box>
        <Box sx={{ flex: 1, minWidth: 220, bgcolor: 'secondary.light', color: 'secondary.contrastText', p: 2, borderRadius: 2, boxShadow: 1 }}>
          <Typography variant="subtitle2" color="inherit">Total HRs</Typography>
          <Typography variant="h5" fontWeight="bold">{hrs.length}</Typography>
        </Box>
        <Box sx={{ flex: 1, minWidth: 220, bgcolor: '#ffe082', color: 'text.primary', p: 2, borderRadius: 2, boxShadow: 1 }}>
          <Typography variant="subtitle2" color="inherit">On Leave</Typography>
          <Typography variant="h5" fontWeight="bold">{leaves.filter(l => l.status === 'Approved').length}</Typography>
        </Box>
        <Box sx={{ flex: 1, minWidth: 220, bgcolor: '#b2dfdb', color: 'text.primary', p: 2, borderRadius: 2, boxShadow: 1 }}>
          <Typography variant="subtitle2" color="inherit">Present Today</Typography>
          <Typography variant="h5" fontWeight="bold">{attendance.filter(a => a.status === 'Present').length}</Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap', mt: 4 }}>
        <Box sx={{ flex: 1, minWidth: 320 }}>
          <Typography variant="subtitle1" fontWeight="bold" color="primary" gutterBottom>
            Recent HRs
          </Typography>
          <TableContainer sx={{ bgcolor: 'background.paper', borderRadius: 2, boxShadow: 0 }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: 'secondary.light' }}>
                  <TableCell sx={{ fontWeight: 'bold', color: 'secondary.contrastText' }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: 'secondary.contrastText' }}>Email</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {hrs.slice(-5).reverse().map(hr => (
                  <TableRow key={hr._id}>
                    <TableCell>{hr.name}</TableCell>
                    <TableCell>{hr.email}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
        <Box sx={{ flex: 1, minWidth: 320 }}>
          <Typography variant="subtitle1" fontWeight="bold" color="primary" gutterBottom>
            Recent Employees
          </Typography>
          <TableContainer sx={{ bgcolor: 'background.paper', borderRadius: 2, boxShadow: 0 }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: 'primary.light' }}>
                  <TableCell sx={{ fontWeight: 'bold', color: 'primary.contrastText' }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: 'primary.contrastText' }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: 'primary.contrastText' }}>Department</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: 'primary.contrastText' }}>Designation</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.slice(-5).reverse().map(emp => (
                  <TableRow key={emp._id}>
                    <TableCell>{emp.name}</TableCell>
                    <TableCell>{emp.email}</TableCell>
                    <TableCell>{emp.department}</TableCell>
                    <TableCell>{emp.designation}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Box>
    </Paper>
  );
}
