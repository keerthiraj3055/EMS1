import React from 'react';
import useAuth from '../hooks/useAuth';
import AdminDashboard from '../pages/AdminDashboard';
import HRDashboard from '../pages/HRDashboard';
import EmployeeDashboard from '../pages/EmployeeDashboard';

export default function Dashboard() {
  const { user } = useAuth();
  if (!user) return null;
  if (user.role === 'Admin') return <AdminDashboard />;
  if (user.role === 'HR') return <HRDashboard />;
  return <EmployeeDashboard />;
}
