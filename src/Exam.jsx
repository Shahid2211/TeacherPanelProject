import React, { useState } from 'react';
import { Box, Typography, TextField, MenuItem, FormLabel, Button } from '@mui/material';
import LeftSidebar from './LeftSidebar';
import Header from './Header';

export default function Exam() {
  // Initialize state with default MenuItem values
  const [selectedExamType, setSelectedExamType] = useState('Select Exam Type');
  const [selectedSubExam, setSelectedSubExam] = useState('Select Sub Exam');
  const [selectedTeacher, setSelectedTeacher] = useState('Select Teacher');
  const [selectedClass, setSelectedClass] = useState('Select Class');
  const [selectedSection, setSelectedSection] = useState('Select Section');
  const [selectedSubject, setSelectedSubject] = useState('Select Subject');
  const [activeField, setActiveField] = useState(null);

  const handleFocus = (label) => {
    setActiveField(label);
  };

  const handleBlur = () => {
    setActiveField(null);
  };

  return (
    <Box sx={{ p: 0, m: 0, width: '100%', height: 'auto', bgcolor: 'white' }}>
      <LeftSidebar />
      <Box
        className="dashboard"
        sx={{
          mt: '0px',
          width: { xs: '100%', lg: '80%' },
          height: '800px',
          minHeight: 'calc(100vh - 50px)',
          bgcolor: '#fdede0',
          position: 'relative',
          right: '0px',
          marginLeft: { xs: 0, lg: '250px' },
          padding: { xs: '0 10px', sm: '0 15px', lg: '0 20px' },
          overflowY: 'hidden',
          overflowX: 'hidden',
        }}
      >
        <Header />
        <Box
          className="exam"
          sx={{
            width: { xs: '100%', sm: '90%', lg: '950px' },
            mt: '20px',
            display: 'flex',
            ml: '50px',
            height: '400px',
            p: 4,
            background: 'linear-gradient(135deg, #f6d365, #fda085)',
            flexDirection: { xs: 'column', sm: 'column', lg: 'column' },
            gap: { xs: '16px', sm: '20px', lg: '24px' },
          }}
        >
          <Typography variant="h5" sx={{ mt: '20px' }}>
            Examination Details
          </Typography>
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row', lg: 'row' },
              gap: '16px',
            }}
          >
            <Box sx={{ flex: 1, position: 'relative' }}>
              <FormLabel sx={{ mb: '8px', display: 'block',textAlign:'left' }}>Exam Type</FormLabel>
              <TextField
                select
                value={selectedExamType}
                onChange={(e) => setSelectedExamType(e.target.value)}
                onFocus={() => handleFocus('Select Exam Type')}
                onBlur={handleBlur}
                sx={{ width: '100%', bgcolor: 'white',textAlign:'left' }}
                SelectProps={{
                  IconComponent: () => null, // Remove dropdown icon
                  MenuProps: {
                    PaperProps: {
                      style: {
                        maxHeight: 200,
                      },
                    },
                  },
                }}
              >
                <MenuItem value="Select Exam Type" sx={{ minHeight: '36px', color: 'grey' }}>
                  Select Exam Type
                </MenuItem>
                
              </TextField>
            </Box>
            <Box sx={{ flex: 1, position: 'relative' }}>
              <FormLabel sx={{ mb: '8px', display: 'block' ,textAlign:'left'}}>Sub Exam</FormLabel>
              <TextField
                select
                value={selectedSubExam}
                onChange={(e) => setSelectedSubExam(e.target.value)}
                onFocus={() => handleFocus('Select Sub Exam')}
                onBlur={handleBlur}
                sx={{ width: '100%', bgcolor: 'white' ,textAlign:'left'}}
                SelectProps={{
                  IconComponent: () => null,
                  MenuProps: {
                    PaperProps: {
                      style: {
                        maxHeight: 200,
                      },
                    },
                  },
                }}
              >
                <MenuItem value="Select Sub Exam" sx={{ minHeight: '36px', color: 'grey',bgcolor:'blue' }}>
                  Select Sub Exam
                </MenuItem>
               
              </TextField>
            </Box>
            <Box sx={{ flex: 1, position: 'relative' }}>
              <FormLabel sx={{ mb: '8px', display: 'block' ,textAlign:'left'}}>Teacher</FormLabel>
              <TextField
                select
                value={selectedTeacher}
                onChange={(e) => setSelectedTeacher(e.target.value)}
                onFocus={() => handleFocus('Select Teacher:')}
                
                onBlur={handleBlur}
                sx={{ width: '100%', bgcolor: 'white',textAlign:'left' }}
                SelectProps={{
                  IconComponent: () => null,
                  MenuProps: {
                    PaperProps: {
                      style: {
                        maxHeight: 200,
                      },
                    },
                  },
                }}
              >
                <MenuItem value="Select Teacher" sx={{ minHeight: '36px', color: 'grey' }}>
                  Select Teacher
                </MenuItem>
              
              </TextField>
            </Box>
          </Box>
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row', lg: 'row' },
              gap: '16px',
            }}
          >
            <Box sx={{ flex: 1, position: 'relative' }}>
              <FormLabel sx={{ mb: '8px', display: 'block',textAlign:'left' }}>Class</FormLabel>
              <TextField
                select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                onFocus={() => handleFocus('Select Class')}
                onBlur={handleBlur}
                sx={{ width: '100%', bgcolor: 'white',textAlign:'left' }}
                SelectProps={{
                  IconComponent: () => null,
                  MenuProps: {
                    PaperProps: {
                      style: {
                        maxHeight: 200,
                      },
                    },
                  },
                }}
              >
                <MenuItem value="Select Class" sx={{ minHeight: '36px', color: 'grey' }}>
                  Select Class
                </MenuItem>
                
              </TextField>
            </Box>
            <Box sx={{ flex: 1, position: 'relative' }}>
              <FormLabel sx={{ mb: '8px', display: 'block' ,textAlign:'left'}}>Section</FormLabel>
              <TextField
                select
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                onFocus={() => handleFocus('Select Section')}
                onBlur={handleBlur}
                sx={{ width: '100%', bgcolor: 'white' ,textAlign:'left'}}
                SelectProps={{
                  IconComponent: () => null,
                  MenuProps: {
                    PaperProps: {
                      style: {
                        maxHeight: 200,
                      },
                    },
                  },
                }}
              >
                <MenuItem value="Select Section" sx={{ minHeight: '36px', color: 'grey' }}>
                  Select Section
                </MenuItem>
               <MenuItem value='class A'>class A</MenuItem>
              </TextField>
            </Box>
            <Box sx={{ flex: 1, position: 'relative' }}>
              <FormLabel sx={{ mb: '8px', display: 'block' ,textAlign:'left'}}>Subject</FormLabel>
              <TextField
                select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                onFocus={() => handleFocus('Select Subject')}
                onBlur={handleBlur}
                sx={{ width: '100%', bgcolor: 'white',textAlign:'left' }}
                SelectProps={{
                  IconComponent: () => null,
                  MenuProps: {
                    PaperProps: {
                      style: {
                        maxHeight: 200,
                      },
                    },
                  },
                }}
              >
                <MenuItem value="Select Subject" sx={{ minHeight: '36px', color: 'grey' }}>
                  Select Subject
                </MenuItem>
            
              </TextField>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Button sx={{ bgcolor: 'blue', width: '200px', color: 'white' }}>Get Student</Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}