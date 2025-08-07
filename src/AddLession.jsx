
import React, { useState } from 'react';
import { Box, Button, Typography, TextField, Select, MenuItem, FormControl, InputLabel, IconButton } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';
import LeftSidebar from './LeftSidebar';
import Header from './Header';

export default function AddLesson() {
  const navigate = useNavigate();
  // State for Select components
  const [classValue, setClassValue] = useState('');
  const [subjectValue, setSubjectValue] = useState('');

  return (
    <Box sx={{ p: 0, m: 0, width: '100%', height: 'auto', bgcolor: 'white' }}>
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
        <Box
          sx={{
            width: '650px',
            height: '600px',
            background: 'linear-gradient(135deg, #f6d365, #fda085)',
            boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.15)',
            borderRadius: '8px',
            margin: '20px auto',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <Box sx={{ position: 'relative' }}>
            <Typography
              variant="h5"
              sx={{
                // background: 'linear-gradient(135deg, #f6d365, #fda085)',
                color: 'black',
                fontSize: '1.5rem',
                fontWeight: 'bold',
                // fontFamily:'Nunito',
                padding: '10px',
                borderRadius: '4px',
                textAlign: 'center',
              }}
            >
              Add Lesson
            </Typography>
            <IconButton
              onClick={() => navigate('/lession')}
              sx={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '40px',
                height: '40px',
                bgcolor: 'rgba(255, 255, 255, 0.2)',
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.3)' },
              }}
            >
              <CloseIcon sx={{ color: 'white' }} />
            </IconButton>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <InputLabel sx={{ fontSize: '1.2rem' }} id="class-label">Class:</InputLabel>
            <InputLabel sx={{ fontSize: '1.2rem', mr: '240px' }} id="subject-label">Subject:</InputLabel>
          </Box>
          <Box sx={{ display: 'flex', gap: '20px' }}>
            <FormControl sx={{ flex: 1 }}>
              <InputLabel id="class-label">Select Class</InputLabel>
              <Select
                labelId="class-label"
                id="class-select"
                value={classValue}
                onChange={(e) => setClassValue(e.target.value)}
                label="Select Class"
                sx={{ bgcolor: 'white' }}
              >
                <MenuItem value="" disabled>Select Class</MenuItem>
                <MenuItem value="1">Class 1</MenuItem>
                <MenuItem value="2">Class 2</MenuItem>
                <MenuItem value="3">Class 3</MenuItem>
              </Select>
            </FormControl>
            <FormControl sx={{ flex: 1 }} disabled={false}>
              <InputLabel id="subject-label">Select Subject</InputLabel>
              <Select
                labelId="subject-label"
                id="subject-select"
                value={subjectValue}
                onChange={(e) => setSubjectValue(e.target.value)}
                label="Select Subject"
                sx={{ bgcolor: 'white' }}
              >
                <MenuItem value="" disabled>Select Subject</MenuItem>
                <MenuItem value="math">Mathematics</MenuItem>
                <MenuItem value="science">Science</MenuItem>
                <MenuItem value="english">English</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Box>
            <InputLabel sx={{ textAlign: 'left', fontSize: '1.2rem' }}>Lesson Name:</InputLabel>
            <TextField
              fullWidth
              placeholder="Enter Lesson Name"
              sx={{ bgcolor: 'white' }}
            />
          </Box>

          <Box>
            <InputLabel sx={{ textAlign: 'left', fontSize: '1.2rem' }}>Lesson Content:</InputLabel>
            <TextField
              fullWidth
              multiline
              rows={4}
              placeholder="Enter Lesson Content"
              sx={{ bgcolor: 'white' }}
            />
          </Box>

          <Box>
            <InputLabel sx={{ textAlign: 'left', fontSize: '1.2rem' }}>Lesson Path (Max 2 MB, PDF only):</InputLabel>
            <Button
              variant="contained"
              component="label"
              sx={{
                width: '20%',
                bgcolor: '#F0F0F0',
                color: 'black',
                mr: '600px',
                textTransform: 'none',
                '&:hover': { bgcolor: '#E0E0E0' },
              }}
            >
              No file chosen
              <input
                type="file"
                accept="application/pdf"
                hidden
              />
            </Button>
          </Box>

         <Button
            variant="contained"
            sx={{
              marginLeft: 'auto', // Changed from alignSelf: 'right' to push button to the right
              width: '150px', // Changed to match your provided snippet
              bgcolor: '#CA7842',
              '&:hover': { bgcolor: '#954C2E' },
              mt: 'auto',
            }}
          >
            Save Lesson
          </Button>
        
        </Box>
      </Box>
    </Box>
  );
}