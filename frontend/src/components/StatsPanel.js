import React, { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import { listEmployees, listAllLeaves, listAllAttendance } from '../api/api';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import AttendancePieChart from './AttendancePieChart';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function StatsPanel() {
  const { token } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const empRes = await listEmployees(token);
      setEmployees(Array.isArray(empRes) ? empRes : Array.isArray(empRes.employees) ? empRes.employees : []);
      const leavesRes = await listAllLeaves(token);
      setLeaves(Array.isArray(leavesRes) ? leavesRes : Array.isArray(leavesRes.leaves) ? leavesRes.leaves : []);
      const attRes = await listAllAttendance(token);
      setAttendance(Array.isArray(attRes) ? attRes : Array.isArray(attRes.attendance) ? attRes.attendance : []);
    }
    fetchData();
  }, [token]);

  const totalEmployees = employees.length;
  const presentCount = attendance.filter(a => a.status === 'Present').length;
  const leaveCount = leaves.filter(l => l.status === 'Approved').length;
  // For bar chart: group attendance by date
  const attendanceByDate = {};
  attendance.forEach(a => {
    const date = a.date?.slice(0, 10);
    if (!attendanceByDate[date]) attendanceByDate[date] = { Present: 0, Absent: 0 };
    if (a.status === 'Present') attendanceByDate[date].Present++;
    else attendanceByDate[date].Absent++;
  });
  const barData = Object.entries(attendanceByDate).map(([date, val]) => ({ date, ...val }));

  return (
    <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2, maxWidth: 1100, mx: 'auto' }}>
      <Typography variant="h6" fontWeight="bold" color="primary" gutterBottom>
        Analytics & Statistics
      </Typography>
      <Box sx={{ display: 'flex', gap: 4, mb: 4, flexWrap: 'wrap' }}>
        <Box sx={{ flex: 1, minWidth: 320 }}>
          <Typography variant="subtitle1" fontWeight="bold" color="text.secondary" gutterBottom>
            Attendance & Leave Overview
          </Typography>
          <AttendancePieChart present={presentCount} leave={leaveCount} total={totalEmployees} />
        </Box>
        <Box sx={{ flex: 2, minWidth: 400 }}>
          <Typography variant="subtitle1" fontWeight="bold" color="text.secondary" gutterBottom>
            Attendance Trend (Last 30 Days)
          </Typography>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData.slice(-30)}>
              <XAxis dataKey="date" fontSize={12} angle={-45} textAnchor="end" height={60} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Present" fill="#43a047" name="Present" />
              <Bar dataKey="Absent" fill="#e53935" name="Absent" />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </Box>
    </Paper>
  );
}