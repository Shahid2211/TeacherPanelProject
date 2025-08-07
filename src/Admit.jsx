
import React, { useState } from 'react';
import { Box, Typography, Button, TextField, MenuItem, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Modal, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import './TeachBoard.css'; // Custom CSS for flip effect (optional)
import LeftSidebar from './LeftSidebar';
import Header from './Header';
import { useNavigate } from 'react-router-dom';

// Sample data for dropdowns (replace with actual data as needed)
const examTypes = ['Midterm', 'Final', 'Quarterly'];
const subExams = ['Math', 'Science', 'English'];
const sessions = ['Morning', 'Afternoon', 'Evening', 'Night', 'Late Night'];
const classes = ['Class 1', 'Class 2', 'Class 3'];
const sections = ['A', 'B', 'C'];

export default function Admit() {
  const [examType, setExamType] = useState('');
  const [subExam, setSubExam] = useState('');
  const [session, setSession] = useState('');
  const [classValue, setClassValue] = useState('');
  const [section, setSection] = useState('');
  const [openModal, setOpenModal] = useState(false);

  // Handle Get Admit Details button click
  const handleGetAdmitDetails = () => {
    if (!examType || !subExam || !session || !classValue || !section) {
      setOpenModal(true);
    } else {
      // Proceed with fetching admit details (implement your logic here)
      console.log('Fetching admit details...');
    }
  };

  // Handle closing the modal
  const handleCloseModal = () => {
    setOpenModal(false);
  };
   const handleSave = () => {
    // Implement save logic here
    console.log('Save button clicked');
  };

  // Handle Cancel button click
  const handleCancel = () => {
    // Implement cancel logic here (e.g., reset fields or navigate away)
    console.log('Cancel button clicked');
    setExamType('');
    setSubExam('');
    setSession('');
    setClassValue('');
    setSection('');
  };
 const navigation=useNavigate()

  return (
    <Box sx={{ p: 0, m: 0, width: '100%', minHeight: '100vh', bgcolor: 'white' }}>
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
        <Typography variant='h5' sx={{ bgcolor: '#090040', textAlign: 'left', color: 'white', mt: '30px', ml: '70px', width: '900px',p:'16px' }}>
          Create New Admit Card
        </Typography>
        <Box sx={{ml:'70px',mt:2,textAlign:'left'}}>
          <Button sx={{ height: '50px', width: '200px',color: 'secondary',border:'1px solid blue' }} onClick={()=>{navigation('/admidcard')}}>Admit Card</Button>
          <Button sx={{ height: '50px', width: '300px',bgcolor: 'rgb(25, 118, 210);', color: 'white',border:'1px solid blue',ml:1}} onClick={()=>{navigation('/admit')}}>Create New AdmitCard</Button>
        </Box>

        <Box
          sx={{
            width: '900px',
            height: '400px',
            boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
            bgcolor: 'white',
            p: 2,
            m: '20px auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
          }}
        >
          {/* First Row: Exam Type, Sub Exam, Session (up to 3) */}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', width: '100%' }}>
            <TextField
              select
              label="Exam Type"
              value={examType}
              onChange={(e) => setExamType(e.target.value)}
              size="small"
              sx={{ minWidth: '120px' }}
            >
              {examTypes.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              label="Sub Exam"
              value={subExam}
              onChange={(e) => setSubExam(e.target.value)}
              size="small"
              sx={{ minWidth: '120px' }}
            >
              {subExams.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              label="Session"
              value={session}
              onChange={(e) => setSession(e.target.value)}
              size="small"
              sx={{ minWidth: '120px' }}
            >
              {sessions.slice(0, 3).map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          {/* Second Row: Class, Section (centered) */}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', width: '100%' }}>
            <TextField
              select
              label="Class"
              value={classValue}
              onChange={(e) => setClassValue(e.target.value)}
              size="small"
              sx={{ minWidth: '120px' }}
            >
              {classes.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              label="Section"
              value={section}
              onChange={(e) => setSection(e.target.value)}
              size="small"
              sx={{ minWidth: '120px' }}
            >
              {sections.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          {/* Get Admit Details Button */}
          <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={handleGetAdmitDetails}>
            Get Admit Details
          </Button>

          {/* Table */}
          <TableContainer component={Paper} sx={{ mt: 2, width: '100%', overflowX: 'auto' }}>
            <Table sx={{ bgcolor: '#F9F9F9', border: '1px solid rgba(0, 0, 0, 0.1)' }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ bgcolor: '#F5F5F5', border: '1px solid rgba(0, 0, 0, 0.1)', boxShadow: 'inset 0 0 2px rgba(0, 0, 0, 0.05)' }}>
                    Student Name
                  </TableCell>
                  <TableCell sx={{ bgcolor: '#F5F5F5', border: '1px solid rgba(0, 0, 0, 0.1)', boxShadow: 'inset 0 0 2px rgba(0, 0, 0, 0.05)' }}>
                    Roll No
                  </TableCell>
                  <TableCell sx={{ bgcolor: '#F5F5F5', border: '1px solid rgba(0, 0, 0, 0.1)', boxShadow: 'inset 0 0 2px rgba(0, 0, 0, 0.05)' }}>
                    Admission No
                  </TableCell>
                  <TableCell sx={{ bgcolor: '#F5F5F5', border: '1px solid rgba(0, 0, 0, 0.1)', boxShadow: 'inset 0 0 2px rgba(0, 0, 0, 0.05)' }}>
                    Father's Name
                  </TableCell>
                  <TableCell sx={{ bgcolor: '#F5F5F5', border: '1px solid rgba(0, 0, 0, 0.1)', boxShadow: 'inset 0 0 2px rgba(0, 0, 0, 0.05)' }}>
                    Mobile No
                  </TableCell>
                  <TableCell sx={{ bgcolor: '#F5F5F5', border: '1px solid rgba(0, 0, 0, 0.1)', boxShadow: 'inset 0 0 2px rgba(0, 0, 0, 0.05)' }}>
                    Action
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody sx={{ bgcolor: '#F5F5F5', border: '1px solid rgba(0, 0, 0, 0.1)', boxShadow: 'inset 0 0 2px rgba(0, 0, 0, 0.05)' }}>
                <TableRow>
                  <TableCell
                    colSpan={6}
                    align="center"
                    sx={{ border: '1px solid rgba(0, 0, 0, 0.1)', boxShadow: 'inset 0 0 2px rgba(0, 0, 0, 0.05)' }}
                  >
                    No data available
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
  {/* Save and Cancel Buttons */}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 2 }}>
            <Button variant="contained" color="primary" onClick={handleSave}>
              Save
            </Button>
            <Button variant="outlined" color="secondary" onClick={handleCancel}>
              Cancel
            </Button>
          </Box>

          {/* Modal for Missing Information */}
          <Modal
            open={openModal}
            onClose={handleCloseModal}
            aria-labelledby="modal-missing-information"
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'flex-start',
              p: 2,
            }}
          >
            <Box
              sx={{
                width: 400,
                bgcolor: 'white',
                boxShadow: 24,
                p: 3,
                borderRadius: 2,
                position: 'relative',
                mt: '10%',
                mr: '24%',
              }}
            >
              {/* <IconButton
                onClick={handleCloseModal}
                sx={{ position: 'absolute', top: 8, right: 8 }}
              >
                <CloseIcon />
              </IconButton> */}
              <Typography id="modal-missing-information" variant="h6" gutterBottom>
                Missing Information
              </Typography>
              <Typography variant="body2" sx={{ mb: 3,fontSize:'1rem' }}>
                Please select all required details before proceeding.
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button variant="contained" color="primary" onClick={handleCloseModal}>
                  OK
                </Button>
              </Box>
            </Box>
          </Modal>
        </Box>
      </Box>
    </Box>
  );
}