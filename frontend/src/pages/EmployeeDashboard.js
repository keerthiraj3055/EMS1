

import React, { useState } from 'react';
import useAuth from '../hooks/useAuth';
import LeaveForm from '../components/LeaveForm';
import LeaveList from '../components/LeaveList';
import Attendance from '../components/Attendance';
import Profile from '../components/Profile';
import DashboardLayout from '../components/DashboardLayout';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import HistoryIcon from '@mui/icons-material/History';
import PersonIcon from '@mui/icons-material/Person';

const drawerWidth = 240;

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: drawerWidth,
    boxSizing: 'border-box',
    backgroundColor: theme.palette.background.paper,
    borderRight: '1px solid rgba(0, 0, 0, 0.08)',
  },
}));
const navItems = [
  { label: 'Attendance', icon: <AssignmentIndIcon /> },
  { label: 'Apply Leave', icon: <EventAvailableIcon /> },
  { label: 'Leave History', icon: <HistoryIcon /> },
  { label: 'Profile', icon: <PersonIcon /> },
];

export default function EmployeeDashboard() {
  const [selected, setSelected] = useState(0);
  const { setUser, setToken, user } = useAuth();

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    window.location.href = '/login';
  };

  const renderContent = () => {
    switch (selected) {
      case 0:
        return <Attendance />;
      case 1:
        return <LeaveForm />;
      case 2:
        return <LeaveList />;
      case 3:
        return <Profile />;
      default:
        return null;
    }
  };

  const EmployeeSidebar = ({ selected, onNavigate }) => (
    <StyledDrawer variant="permanent">
      <div style={{ height: 64 }} />
      <List sx={{ p: 2 }}>
        {navItems.map((item, index) => (
          <ListItem key={item.label} disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              selected={selected === index}
              onClick={() => onNavigate(index)}
              sx={{
                borderRadius: 1,
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'white',
                  },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText 
                primary={item.label} 
                primaryTypographyProps={{ 
                  fontWeight: selected === index ? 600 : 400,
                  fontSize: '0.95rem'
                }} 
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </StyledDrawer>
  );

  return (
    <DashboardLayout
      title="EMS Employee"
      user={user}
      onLogout={handleLogout}
      sidebar={<EmployeeSidebar selected={selected} onNavigate={setSelected} />}
    >
      <Typography
        variant="h5"
        sx={{
          mb: 4,
          fontWeight: 600,
          color: 'primary.main',
          position: 'relative',
          '&:after': {
            content: '""',
            position: 'absolute',
            bottom: '-8px',
            left: 0,
            width: '40px',
            height: '3px',
            bgcolor: 'primary.main',
            borderRadius: '2px'
          }
        }}
      >
        {navItems[selected].label}
      </Typography>
      {renderContent()}
    </DashboardLayout>
  );
}
