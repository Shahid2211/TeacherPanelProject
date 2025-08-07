import React, { useState } from 'react';
import { Box, Button, Typography, TextField, Paper, MenuItem,FormLabel, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { styled } from '@mui/material/styles';
import LeftSidebar from './LeftSidebar';
import Header from './Header';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  fontFamily: '"Enriqueta", serif',
  fontSize: '18px',
  width: '125px',
  height: '50px',
  color: theme.palette.text.primary,
  textAlign: 'center',
  '&.header': {
    backgroundColor: '#008080',
    color: theme.palette.common.white,
    fontSize: '20px',
    width: '100px',
    height: '30px',
    border: '1px solid white',
    fontWeight: 600,
  },
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37), 0 1.5px 10px 0 rgba(0,0,0,0.25)',
  borderRadius: '12px',
  backgroundColor: theme.palette.background.paper,
  overflow: 'auto',
}));

export default function Attendence_form() {
  const [selectedTeacher, setSelectedTeacher] = useState('Select Teacher');
  const [selectedClass, setSelectedClass] = useState('Select Class');
  const [selectedStream, setSelectedStream] = useState('Select Stream');
  const [selectedSection,setSelectedSection]=useState('Select Section')
    const [selectedDate, setSelectedDate] = useState(dayjs('2025-08-06')); // Default to today
  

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
          padding: { xs: '0 10px', lg: '0 20px' },
          overflowY: 'hidden',
          overflowX: 'hidden',
        }}
      >
        <Header />
        <Box sx={{ width: '940px', p: 4, height: '100%', mt: '-10px' }}>
          <Paper
            sx={{
              width: '100%',
              height: '400px',
              p: 4,
              bgcolor: '#DFFDFF',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            <Typography
              variant="h4"
              sx={{ background: 'linear-gradient(135deg, #a1c98e, teal)', color: 'black' }}
            >
              Attendence Form
            </Typography>
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: '16px',
                alignItems: 'center',
              }}
            >
              <Box sx={{ flex: 1 }}>
                <FormLabel sx={{ mb: '8px', display: 'block', textAlign: 'left' }}>
                  Teacher
                </FormLabel>
                <TextField
                  select
                  value={selectedTeacher}
                  onChange={(e) => setSelectedTeacher(e.target.value)}
                  onFocus={() => handleFocus('Select Teacher')}
                  onBlur={handleBlur}
                  sx={{ width: '100%', bgcolor: 'white', textAlign: 'left' }}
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
              <Box sx={{ flex: 1 }}>
                <FormLabel sx={{ mb: '8px', display: 'block', textAlign: 'left' }}>
                  Class
                </FormLabel>
                <TextField
                  select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  onFocus={() => handleFocus('Select Class')}
                  onBlur={handleBlur}
                  sx={{ width: '100%', bgcolor: 'white', textAlign: 'left' }}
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
            </Box>
             <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: '16px',
                alignItems: 'center',
              }}
            >
            <Box sx={{ flex: 1 }}>
                <FormLabel sx={{ mb: '8px', display: 'block', textAlign: 'left' }}>
                  Section
                </FormLabel>
                <TextField
                  select
                  value={selectedTeacher}
                  onChange={(e) => setSelectedTeacher(e.target.value)}
                  onFocus={() => handleFocus('Select Teacher')}
                  onBlur={handleBlur}
                  sx={{ width: '100%', bgcolor: 'white', textAlign: 'left' }}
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
                    Select Section
                  </MenuItem>
                </TextField>
              </Box>
              <Box sx={{ flex: 1 }}>
                <FormLabel sx={{ mb: '8px', display: 'block', textAlign: 'left' }}>
                  Date
                </FormLabel>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    value={selectedDate}
                    onChange={(newValue) => setSelectedDate(newValue)}
                    sx={{ width: '100%', bgcolor: 'white', textAlign: 'left' }}
                    slotProps={{
                      textField: {
                        onFocus: () => handleFocus('Select Date'),
                        onBlur: handleBlur,
                      },
                      day: (dayProps) => ({
                        sx: {
                          '&.Mui-selected': {
                            backgroundColor: 'blue !important',
                            color: 'white !important',
                          },
                          ...(dayjs(dayProps.day).isSame(dayjs('2025-08-06'), 'day') && {
                            backgroundColor: 'blue !important',
                            color: 'white !important',
                          }),
                        },
                      }),
                    }}
                  />
                </LocalizationProvider>
              </Box>
              </Box>
            <Box sx={{ flex: 1 }}>
                <FormLabel sx={{ mb: '8px', display: 'block', textAlign: 'left' }}>
                  Stream
                </FormLabel>
                <TextField
                  select
                  value={selectedStream}
                  onChange={(e) => setSelectedStream(e.target.value)}
                  onFocus={() => handleFocus('Select Stream')}
                  onBlur={handleBlur}
                  sx={{ width: '100%', bgcolor: 'white', textAlign: 'left' }}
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
                  <MenuItem value="Select Stream" sx={{ minHeight: '36px', color: 'grey' }}>
                    Select Stream
                  </MenuItem>
                </TextField>
              </Box>
              <Box sx={{display:'flex',justifyContent:'left',alignItems:'center'}}><Typography variant='body' >No Student Foun in all Stream</Typography></Box>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}
