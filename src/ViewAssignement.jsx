import React from 'react';
import { Box, Button, Typography, TextField, MenuItem } from '@mui/material';
import LeftSidebar from './LeftSidebar';
import Header from './Header';
import { styled } from '@mui/material/styles';
import {

  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,

} from '@mui/material';
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  fontFamily: '"Enriqueta", serif',
  fontSize: '18px',
  width: '125px',

  height: '50px',
  color: theme.palette.text.primary,
  textAlign: 'center',
  '&.header': {
    backgroundColor: '#008080', // Matching Time_Table header background
    color: theme.palette.common.white,
    fontSize: '20px',
    width: '100px',
    height: '30px',

    border:'1px solid white',
    fontWeight: 600,
    // border: 'none', // No border for header cells
  },
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37), 0 1.5px 10px 0 rgba(0,0,0,0.25)', // Matching Time_Table shadow
  borderRadius: '12px',
  backgroundColor: theme.palette.background.paper, // White background for body
  overflow: 'auto',
}));
export default function ViewAssignment() {
  // Sample data for dropdowns (replace with actual data as needed)
  const teachers = ['Teacher A', 'Teacher B', 'Teacher C'];
  const classes = ['Class 1', 'Class 2', 'Class 3'];
  const sections = ['Section A', 'Section B', 'Section C'];
  const subjects = ['Math', 'Science', 'English'];
  const assignments = ['Assignment 1', 'Assignment 2', 'Assignment 3'];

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
        <Typography variant='h5'sx={{mt:'20px'}} >View Assignment</Typography>
        <Box
          className="selectItem"
          sx={{
            width: '1000px',
            display: 'flex',
            flexDirection: 'row',
            gap: '16px',
            ml:'50px',
            mt: '20px',
          }}
        >
            
          <TextField
            select
            label="Select Teacher"
            defaultValue=""
            sx={{ flex: 1 ,bgcolor:'white'}}
          >
            {teachers.map((teacher) => (
              <MenuItem key={teacher} value={teacher}>
                {teacher}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Select Class"
            defaultValue=""
            sx={{ flex: 1,bgcolor:'white' }}
          >
            {classes.map((cls) => (
              <MenuItem key={cls} value={cls}>
                {cls}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Select Section"
            defaultValue=""
            sx={{ flex: 1,bgcolor:'white'}}
          >
            {sections.map((section) => (
              <MenuItem key={section} value={section}>
                {section}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Select Subject"
            defaultValue=""
            sx={{ flex: 1,bgcolor:'white'}}
          >
            {subjects.map((subject) => (
              <MenuItem key={subject} value={subject}>
                {subject}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Select Assignment"
            defaultValue=""
            sx={{ flex: 1,bgcolor:'white'}}
          >
            {assignments.map((assignment) => (
              <MenuItem key={assignment} value={assignment}>
                {assignment}
              </MenuItem>
            ))}
          </TextField>
        </Box>
        <StyledTableContainer sx={{mt:'30px',width:'1000px',ml:'50px'}}>
              <Table>
                <TableHead>
                  <TableRow sx={{border: '1px solid rgba(0, 0, 0, 0.12)'}}>
                    <StyledTableCell className="header" >ClassName</StyledTableCell>
                    <StyledTableCell className="header" >Topic</StyledTableCell>
                    <StyledTableCell className="header" >SearchName</StyledTableCell>
                    <StyledTableCell className="header" >LessonName</StyledTableCell>
                    <StyledTableCell className="header" >Action</StyledTableCell>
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
            <Box sx={{display:'flex',justifyContent:'left',alignItems:'center',gap:'0px',mt:'30px',ml:'50px'}}><Button sx={{width:'200px',fontSize:'1.2rem',bgcolor:'#0eaa3dff',color:'white'}}>Save</Button> <Button sx={{width:'200px',fontSize:'1.2rem',bgcolor:'#7516ceff',color:'white'}}>Cancele</Button></Box>
      </Box>
    </Box>
  );
}