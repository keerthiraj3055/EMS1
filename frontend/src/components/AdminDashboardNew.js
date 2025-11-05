import React, { useState, useEffect } from 'react';
import { Box, Container, Typography, Paper, Grid, TextField, Button, Avatar } from '@mui/material';
import { styled } from '@mui/material/styles';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import AssessmentRoundedIcon from '@mui/icons-material/AssessmentRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import EmployeeList from './EmployeeList';
import StatsPanel from './StatsPanel';

// Styled Components
const StyledSidebar = styled(Box)(({ theme }) => ({
  width: 240,
  backgroundColor: theme.palette.background.paper,
  borderRight: `1px solid ${theme.palette.divider}`,
  height: '100vh',
  position: 'fixed',
  left: 0,
  top: 0,
  padding: theme.spacing(2),
  display: 'flex',
  flexDirection: 'column',
}));

const StyledMenuItem = styled(Box)(({ theme, active }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  backgroundColor: active ? theme.palette.primary.light : 'transparent',
  color: active ? theme.palette.primary.main : theme.palette.text.primary,
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
    transform: 'scale(1.02)',
    transition: 'transform 0.2s ease-in-out',
  },
}));

const StyledCard = styled(Paper)(({ theme, color }) => ({
  padding: theme.spacing(4),
  textAlign: 'center',
  borderRadius: theme.shape.borderRadius * 2,
  backgroundColor: color,
  color: '#fff',
  minHeight: 160,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
  '&:hover': {
    transform: 'scale(1.05)',
    transition: 'all 0.2s ease-in-out',
    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.25)',
  },
}));

const MainContent = styled(Box)(({ theme }) => ({
  marginLeft: 240,
  padding: theme.spacing(3),
  backgroundColor: theme.palette.grey[50],
  minHeight: '100vh',
}));

const TopBar = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  padding: theme.spacing(2),
  gap: theme.spacing(2),
}));

const AdminDashboardNew = () => {
  const [activeItem, setActiveItem] = useState('dashboard');
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalHRs: 0,
    onLeave: 0,
  });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const navigate = useNavigate();
  const { logout, user } = useAuth();

  useEffect(() => {
    // Example fetch - replace with your backend API
    // fetch('/api/admin/stats')
    //   .then(res => res.json())
    //   .then(data => setStats(data))
    //   .catch(err => console.error('Failed to load stats:', err));

    // Mock data for now
    setStats({
      totalEmployees: 45,
      totalHRs: 3,
      onLeave: 5,
    });
  }, []);

  const handleCreateHR = (e) => {
    e.preventDefault();
    console.log('Creating HR:', formData);
    // Add your API call here
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Sidebar */}
      <StyledSidebar>
        <Typography variant="h6" sx={{ mb: 4, fontWeight: 'bold' }}>
          EMS Admin
        </Typography>

        <StyledMenuItem
          active={activeItem === 'dashboard'}
          onClick={() => setActiveItem('dashboard')}
        >
          <DashboardRoundedIcon />
          <Typography>Dashboard</Typography>
        </StyledMenuItem>

        <StyledMenuItem
          active={activeItem === 'employees'}
          onClick={() => setActiveItem('employees')}
        >
          <PeopleRoundedIcon />
          <Typography>Employees</Typography>
        </StyledMenuItem>

        <StyledMenuItem
          active={activeItem === 'stats'}
          onClick={() => setActiveItem('stats')}
        >
          <AssessmentRoundedIcon />
          <Typography>Stats</Typography>
        </StyledMenuItem>
      </StyledSidebar>

      {/* Main Content */}
      <MainContent>
        <TopBar>
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            {user?.name?.[0] || 'A'}
          </Avatar>
          <Button
            variant="outlined"
            startIcon={<LogoutRoundedIcon />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </TopBar>

        <Container maxWidth="lg">
          <Typography
            variant="h4"
            sx={{ 
              mb: 5, 
              color: 'primary.main', 
              fontWeight: 800,
              position: 'relative',
              '&:after': {
                content: '""',
                position: 'absolute',
                bottom: -8,
                left: 0,
                width: 100,
                height: 4,
                backgroundColor: 'primary.main',
                borderRadius: 2
              }
            }}
          >
            {activeItem === 'dashboard' && 'Admin Dashboard'}
            {activeItem === 'employees' && 'Manage Employees'}
            {activeItem === 'stats' && 'Statistics'}
          </Typography>

          {activeItem === 'dashboard' && (
            <>
              {/* Responsive Stats Section */}
              <Grid container spacing={4} sx={{ mb: 6 }}>
                {[
                  { 
                    title: 'Total Employees', 
                    value: stats.totalEmployees, 
                    color: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
                    icon: <PeopleRoundedIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                  },
                  { 
                    title: 'Total HRs', 
                    value: stats.totalHRs, 
                    color: 'linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)',
                    icon: <PeopleRoundedIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                  },
                  { 
                    title: 'On Leave', 
                    value: stats.onLeave, 
                    color: 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)',
                    icon: <AssessmentRoundedIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                  },
                ].map((card, i) => (
                  <Grid item xs={12} sm={6} lg={4} key={i}>
                    <StyledCard color={card.color}>
                      {card.icon}
                      <Typography variant="h6" sx={{ mt: 2, fontWeight: 500, opacity: 0.9 }}>
                        {card.title}
                      </Typography>
                      <Typography variant="h3" sx={{ mt: 1, fontWeight: 'bold' }}>
                        {card.value}
                      </Typography>
                    </StyledCard>
                  </Grid>
                ))}
              </Grid>

              {/* Add HR Form */}
            </>
          )}

          {activeItem === 'employees' && <EmployeeList />}
          {activeItem === 'stats' && <StatsPanel />}
          <Paper 
            sx={{ 
              p: 4, 
              borderRadius: 3,
              boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.1)',
              backgroundColor: 'background.paper'
            }}
          >
            <Typography 
              variant="h5" 
              sx={{ 
                mb: 4, 
                fontWeight: 'bold',
                color: 'text.primary',
                position: 'relative',
                '&:after': {
                  content: '""',
                  position: 'absolute',
                  bottom: -8,
                  left: 0,
                  width: 60,
                  height: 4,
                  backgroundColor: 'primary.main',
                  borderRadius: 2
                }
              }}
            >
              Add New HR
            </Typography>
            <form onSubmit={handleCreateHR}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="HR Name"
                    variant="outlined"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2
                      }
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="HR Email"
                    type="email"
                    variant="outlined"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2
                      }
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    sx={{
                      mt: 2,
                      px: 6,
                      py: 1.5,
                      borderRadius: 2,
                      boxShadow: '0 4px 14px 0 rgba(0, 118, 255, 0.39)',
                      '&:hover': {
                        transform: 'translateY(-1px)',
                        boxShadow: '0 6px 20px 0 rgba(0, 118, 255, 0.39)',
                        transition: 'transform 0.2s ease-in-out',
                      },
                    }}
                  >
                    Create HR
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Paper>
        </Container>
      </MainContent>
    </Box>
  );
};

export default AdminDashboardNew;
