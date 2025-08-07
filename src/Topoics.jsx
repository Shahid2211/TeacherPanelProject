import React from 'react';
import LeftSidebar from './LeftSidebar';
import Header from './Header';
import {
  Box,
  Button,
  Typography,
  TextField,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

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

export default function Chap_App() {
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
          overflowY: 'hidden', // Remove vertical scrollbar
          overflowX: 'hidden',
        }}
      >
        <Header />
        <Box sx={{ width: '940px' }}>
          <Paper
            sx={{
              width: '1000px',
              height: '300px',
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              ml:'30px',
                overflowY: 'hidden',
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: '20px', alignItems: 'flex-start' }}>
              <TextField
                placeholder='Serach'
                variant="outlined"
                sx={{ width: '300px' }}
              />
              <Button
                variant="contained"
                onClick={()=>{navigation('/addTopic')}}
                sx={{ bgcolor: '#2be27eff', color: 'white', width: '200px',height:'55px' }}
              >
                Add Topics
              </Button>
            </Box>
            <StyledTableContainer>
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
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}