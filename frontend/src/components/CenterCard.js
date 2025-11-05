import React from 'react';
import Paper from '@mui/material/Paper';

export default function CenterCard({ children, maxWidth = 900, sx = {}, ...props }) {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 4,
        mb: 4,
        borderRadius: 2,
        width: { xs: '95%', sm: '85%', md: '75%' },
        maxWidth,
        mx: 'auto',
        boxShadow: 2,
        ...sx
      }}
      {...props}
    >
      {children}
    </Paper>
  );
}
