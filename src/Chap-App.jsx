import React from 'react'

// import { Box } from '@mui/material';

import LeftSidebar from './LeftSidebar';
import Header from './Header';
import { Box, Button, Typography } from '@mui/material';
export default function Chap_App() {
  return (
   <Box sx={{ p: 0, m: 0, width: '100%',height:'auto', bgcolor: 'white' }}>
      <LeftSidebar />
      <Box
        className="dashboard"
        sx={{
           mt: '0px',
         width: {xs:'100%',lg:'80%'},
          height: '800px',
          minHeight: 'calc(100vh - 50px)',
          bgcolor: '#fdede0',
          position: 'relative',
          right: '0px',
          marginLeft: { xs: 0, lg: '250px' },
          padding: { xs: '0 10px', lg: '0 20px' },
        
           overflowY: 'hidden', // Remove vertical scrollbar
          overflowX: 'hidden', 
        }}
      >
        <Header />
        <Box sx={{width:'940px',
          // background:'rgb(229, 231, 235)',
          p:4,height:"100%",mt:'-10px'}}>
        <h1>Initiated Chats</h1>
          <p>No initiated chats available.</p>
          <Button sx={{
            // backgroundColor:'rgb(16, 185, 129)',
            // backgroundImage:' radial-gradient( circle farthest-corner at -1.2% 43.9%,  rgba(252,146,32,1) 16.1%, rgba(255,4,4,1) 74.3% )',
            backgroundImage:' radial-gradient( circle farthest-corner at 10% 20%,  rgba(246,161,34,0.85) 0.1%, rgba(254,118,118,0.87) 90% )',
            // background:'linear-gradient(135deg, #f6d365, #fda085)',
            color:'white',fontSize:'1.2rem'}}>Refresh Initiated Chat</Button>
        </Box>
        
      </Box>
    </Box>
  )
}
