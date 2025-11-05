
import React, { useState } from 'react';
import useAuth from '../hooks/useAuth';
import DashboardLayout from '../components/DashboardLayout';
import EmployeeForm from '../components/EmployeeForm';
import EmployeeList from '../components/EmployeeList';
import HRLeaveList from '../components/HRLeaveList';
import HRAttendanceList from '../components/HRAttendanceList';
import Profile from '../components/Profile';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import GroupIcon from '@mui/icons-material/Group';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import EventNoteIcon from '@mui/icons-material/EventNote';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import PersonIcon from '@mui/icons-material/Person';

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  width: 240,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: 240,
    boxSizing: 'border-box',
    backgroundColor: theme.palette.background.paper,
    borderRight: '1px solid rgba(0, 0, 0, 0.08)',
  },
}));

const navItems = [
  { label: 'Employee List', icon: <GroupIcon /> },
  { label: 'Add Employee', icon: <PersonAddIcon /> },
  { label: 'Leave Requests', icon: <EventNoteIcon /> },
  { label: 'Attendance Records', icon: <AssignmentTurnedInIcon /> },
  { label: 'Profile', icon: <PersonIcon /> },
];

export default function HRDashboard() {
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
        return <EmployeeList />;
      case 1:
        return <EmployeeForm />;
      case 2:
        return <HRLeaveList />;
      case 3:
        return <HRAttendanceList />;
      case 4:
        return <Profile />;
      default:
        return null;
    }
  };

  const HRSidebar = ({ selected, onNavigate }) => (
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
      title="EMS HR"
      user={user}
      onLogout={handleLogout}
      sidebar={<HRSidebar selected={selected} onNavigate={setSelected} />}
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
