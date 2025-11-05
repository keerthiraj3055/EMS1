import React from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Toolbar, Box } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import BarChartIcon from '@mui/icons-material/BarChart';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const drawerWidth = 220;

export default function AdminSidebar({ onNavigate, selected }) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto' }}>
        <List>
          <ListItem button selected={selected === 'dashboard'} onClick={() => onNavigate('dashboard')}>
            <ListItemIcon><DashboardIcon /></ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItem>
          <ListItem button selected={selected === 'employees'} onClick={() => onNavigate('employees')}>
            <ListItemIcon><PeopleIcon /></ListItemIcon>
            <ListItemText primary="Employees" />
          </ListItem>
          <ListItem button selected={selected === 'stats'} onClick={() => onNavigate('stats')}>
            <ListItemIcon><BarChartIcon /></ListItemIcon>
            <ListItemText primary="Stats" />
          </ListItem>
          <ListItem button selected={selected === 'add-hr'} onClick={() => onNavigate('add-hr')}>
            <ListItemIcon><PersonAddIcon /></ListItemIcon>
            <ListItemText primary="Add HR" />
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
}
