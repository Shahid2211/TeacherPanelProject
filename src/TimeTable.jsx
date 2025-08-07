import React, { useState } from 'react';
import LeftSidebar from './LeftSidebar';
import Header from './Header';
import {
  Container,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Box, Button, Typography, Select, MenuItem, FormControl, InputLabel } from '@mui/material';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  fontFamily: '"Enriqueta", serif',
  fontSize: '18px',
  width: '125px',
  height: '50px',
  color: theme.palette.text.primary,
  textAlign: 'center',
  '&.header': {
    backgroundColor: '#2295c7ff',
    color: theme.palette.common.white,
    fontSize: '20px',
    width: '125px',
    height: '50px',
    fontWeight: 600,
    border: 'none',
  },
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37), 0 1.5px 10px 0 rgba(0,0,0,0.25)',
  borderRadius: '12px',
  backgroundColor: theme.palette.background.paper, // White background for body
  overflow: 'auto',
}));

export default function Time_Table() {
  const [classValue, setClassValue] = useState('');
  const [sectionValue, setSectionValue] = useState('');
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const handleClassChange = (event) => {
    setClassValue(event.target.value);
  };

  const handleSectionChange = (event) => {
    setSectionValue(event.target.value);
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
          overflowY: 'hidden', // Remove vertical scrollbar
          overflowX: 'hidden',
        }}
      >
        <Header />
        <Box
          className="body"
          sx={{
            width: '940px',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
          }}
        >
          <Typography variant="h4" sx={{ mt: '20px' }}>
            Time Table
          </Typography>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              gap: '80px',
              width: '100%',
              mb: '10px',
              mt: '20px',
              ml: '20px',
            }}
          >
            <FormControl sx={{ flex: 1 }}>
              <InputLabel id="class-select-label">Class</InputLabel>
              <Select
                labelId="class-select-label"
                value={classValue}
                label="Class"
                sx={{ width: '500px',bgcolor:'white'}}
                onChange={handleClassChange}
              >
                <MenuItem value="class1">Class 1</MenuItem>
                <MenuItem value="class2">Class 2</MenuItem>
                <MenuItem value="class3">Class 3</MenuItem>
              </Select>
            </FormControl>
            <FormControl sx={{ flex: 1 }}>
              <InputLabel id="section-select-label">Section</InputLabel>
              <Select
                labelId="section-select-label"
                value={sectionValue}
                label="Section"
                sx={{ width: '500px',bgcolor:'white'}}
                onChange={handleSectionChange}
              >
                <MenuItem value="sectionA">Section A</MenuItem>
                <MenuItem value="sectionB">Section B</MenuItem>
                <MenuItem value="sectionC">Section C</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Button sx={{ width: '200px',height:'50px', bgcolor: '#2cb956ff', color: 'white', ml: '820px', mt: '30px'}}>
            Show TimeTable
          </Button>
          <StyledTableContainer component={Paper} sx={{
            // bgcolor: '#2295c7ff',
            // bgcolor:'rgb(63, 81, 181)',
            bgcolor:'#3F51B5',
            width: 1000,
            marginLeft: '20px',
            mt:'40px'
          }}>
            <Table sx={{ bgcolor: 'white' }}>
              <TableHead sx={{ border: 'none' }}>
                <TableRow sx={{ border: 'none' }}>
                  <StyledTableCell className="header" colSpan={3}>
                    Time
                  </StyledTableCell>
                  {days.map((day) => (
                    <StyledTableCell key={day} className="header">
                      {day}
                    </StyledTableCell>
                  ))}
                </TableRow>
                <TableRow sx={{ border: '1px solid white' }}>
                  <StyledTableCell style={{ border: '1px solid white' }} className="header">Start</StyledTableCell>
                  <StyledTableCell style={{ border: '1px solid white' }} className="header">End</StyledTableCell>
                  <StyledTableCell style={{ border: '1px solid white' }} className="header">Period</StyledTableCell>
                  {days.map((_, idx) => (
                    <StyledTableCell key={idx} className="header" />
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={9} align="center">
                    No Data Available
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </StyledTableContainer>
        </Box>
      </Box>
    </Box>
  );
}