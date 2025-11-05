import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

const DashboardRoot = styled('div')({
  display: 'flex',
  minHeight: '100vh',
  background: '#f8fafc'
});

const MainContent = styled('main')(({ theme }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  marginTop: 64,
  marginLeft: 240,
  backgroundColor: '#f8fafc',
  minHeight: 'calc(100vh - 64px)',
  overflow: 'auto',
  '@media (max-width: 600px)': {
    marginLeft: 0,
    padding: theme.spacing(2),
  },
}));

const ContentWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: 'white',
  borderRadius: theme.shape.borderRadius,
  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  padding: theme.spacing(3),
  minHeight: 'calc(100vh - 112px)',
}));

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
}));

const LogoutButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: 'white',
  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
  },
  padding: '6px 16px',
  borderRadius: '8px',
  textTransform: 'none',
  fontWeight: 600,
}));

export default function DashboardLayout({ 
  children, 
  title, 
  user, 
  onLogout, 
  sidebar 
}) {
  return (
    <DashboardRoot>
      <StyledAppBar position="fixed">
        <Toolbar sx={{ px: 3 }}>
          <Typography 
            variant="h6" 
            sx={{ 
              flexGrow: 1, 
              fontWeight: 600,
              color: 'primary.main',
              letterSpacing: 0.5 
            }}
          >
            {title}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Tooltip title={user?.name || 'User'}>
              <Avatar 
                sx={{ 
                  bgcolor: 'primary.main',
                  width: 36,
                  height: 36
                }}
              >
                {user?.name?.[0] || 'U'}
              </Avatar>
            </Tooltip>
            <LogoutButton onClick={onLogout}>
              Logout
            </LogoutButton>
          </Box>
        </Toolbar>
      </StyledAppBar>
      {sidebar}
      <MainContent>
        <ContentWrapper>
          {children}
        </ContentWrapper>
      </MainContent>
    </DashboardRoot>
  );
}