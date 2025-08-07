
import React, { memo } from 'react';
import { Box, Typography, IconButton, Button } from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const Header = () => {
  return (
    <Box
      className="Header"
      sx={{
        width: '100%', // Changed to 100% to match parent container
        display: 'flex',
        minHeight: '40px', // Changed to minHeight to include padding
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        zIndex: 1000,
        boxSizing: 'border-box', // Include padding in height
        background: 'linear-gradient(135deg, #f6d365, #fda085)',
      }}
    >
      <Box className="headeritemL" sx={{ position: 'relative', left: '10px' }}>
        <Typography variant="h5" component="h1" sx={{ color: 'white', width: '100%' }}>
          Teacher Dashboard
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', ml: 'auto' }}>
        <IconButton sx={{ backgroundColor: 'transparent' }}>
          <AccountCircleIcon sx={{ fontSize: '2rem', color: '#343a40' }} />
        </IconButton>
        <Typography sx={{ fontSize: '1rem', fontFamily: 'Nunito, sans-serif', ml: 1, color: 'white' }}>
          Welcome, Roshni!
        </Typography>
      </Box>
      <Box className="headeritemR" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton sx={{ backgroundColor: 'transparent' }}>
            <NotificationsIcon sx={{ fontSize: '2rem', color: '#f95b00e8' }} />
          </IconButton>
          <Button
            sx={{
              fontSize: '1rem',
              fontFamily: 'Nunito, sans-serif',
              backgroundColor: 'rgb(25, 118, 210)',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              ml: '-10px',
              textTransform: 'capitalize',
              '&:hover': {
                bgcolor: '#00796b',
                color: '#fff',
              },
            }}
          >
            Allow Notification
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default memo(Header);
