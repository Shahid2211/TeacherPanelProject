import React, { useState } from 'react';
import { Box, Button, Typography, TextField, MenuItem,Paper, FormLabel, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { styled } from '@mui/material/styles';
import LeftSidebar from './LeftSidebar';
import Header from './Header';
import { useNavigate } from 'react-router-dom';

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

export default function Attendence() {
  const [selectedTeacher, setSelectedTeacher] = useState('Select Teacher');
  const [selectedClass, setSelectedClass] = useState('Select Class');
  const [selectedStream, setSelectedStream] = useState('Select Stream');
  const [activeField, setActiveField] = useState(null);

  const handleFocus = (label) => {
    setActiveField(label);
  };

  const handleBlur = () => {
    setActiveField(null);
  };
const navigation=useNavigate()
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
              bgcolor: 'white',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            <Typography
              variant="h4"
              sx={{ background: 'linear-gradient(135deg, #a1c98e, teal)', color: 'black' }}
            >
              Student Attendance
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
              <Box
                sx={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  mt: { xs: '0px', sm: '28px' },
                }}
              >
                <Button
                  sx={{
                    width: '100%',
                    backgroundColor: '#008080',
                    color: 'white',
                    fontSize: '1.2rem',
                    height: '55px',
                  }}
                  onClick={()=>{navigation('/attendance-form')}}
                >
                  Add Attendance
                </Button>
              </Box>
            </Box>
            <StyledTableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ border: '1px solid rgba(0, 0, 0, 0.12)' }}>
                    <StyledTableCell className="header">ClassName</StyledTableCell>
                    <StyledTableCell className="header">Topic</StyledTableCell>
                    <StyledTableCell className="header">SearchName</StyledTableCell>
                    <StyledTableCell className="header">LessonName</StyledTableCell>
                    <StyledTableCell className="header">Action</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      No Data Available
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </StyledTableContainer>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}