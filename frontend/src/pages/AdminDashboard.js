import React, { useState } from 'react';
import useAuth from '../hooks/useAuth';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import AdminSidebar from '../components/AdminSidebar';
import AdminPanel from '../components/AdminPanel';
import StatsPanel from '../components/StatsPanel';
import EmployeeList from '../components/EmployeeList';
import AddHRForm from '../components/AddHRForm';


export default function AdminDashboard() {
  const { setUser, setToken, user } = useAuth();
  const [selected, setSelected] = useState('dashboard');

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    window.location.href = '/login';
  };

  let content;
  if (selected === 'dashboard') content = <AdminPanel showDashboardOnly />;
  else if (selected === 'employees') content = <EmployeeList />;
  else if (selected === 'stats') content = <StatsPanel />;
  else if (selected === 'add-hr') content = <AddHRForm />;

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            EMS Admin
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Tooltip title={user?.name || 'Admin'}>
              <Avatar sx={{ bgcolor: 'secondary.main' }}>{user?.name?.[0] || 'A'}</Avatar>
            </Tooltip>
            <Button 
              variant="contained" 
              onClick={handleLogout}
              sx={{ 
                bgcolor: 'common.white', 
                color: 'primary.main',
                '&:hover': { 
                  bgcolor: 'primary.light', 
                  color: 'common.white' 
                } 
              }}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
      <AdminSidebar selected={selected} onNavigate={setSelected} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8,
          bgcolor: '#f5f5f5',
          minHeight: 'calc(100vh - 64px)',
          overflowX: 'hidden',
          overflowY: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
          {content}
        </Box>
      </Box>
    </Box>
  );
}
