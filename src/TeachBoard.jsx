
import React, { useState } from 'react'; // Added useState
import { Box, Typography, Button, FormControlLabel, Radio, TextField, GlobalStyles,MenuItem } from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import SchoolIcon from '@mui/icons-material/School';
import AssignmentIcon from '@mui/icons-material/Assignment';
import './TeachBoard.css'; // Custom CSS for flip effect (optional)
import LeftSidebar from './LeftSidebar';
import Header from './Header';
import { useNavigate } from 'react-router-dom';

export default function TeachBoard() {
  // Placeholder functions (replace with actual implementations)
  const fetchProfile = () => console.log('Fetching profile...');
  const fetchPaymentDetails = () => console.log('Fetching payment details...');
  const fetchClassSubjects = () => console.log('Fetching class subjects...');
  const navigate = (path) => console.log(`Navigating to ${path}...`);
  const attendanceValues = [1.0, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0];
  const xAxisLines = Array(11).fill(''); // 11 placeholders for X-axis lines  

  // State for radio button selection
  const [selectedTimePeriod, setSelectedTimePeriod] = useState('currentDay'); // Default to "Current Day"

  // Handler for radio button change
  const handleTimePeriodChange = (event) => {
    setSelectedTimePeriod(event.target.value);
  };
const navigation=useNavigate()
  return (
    <>
    {/* <GlobalStyles
        styles={{
          body: { overflowX: 'hidden' }, // Prevent viewport horizontal scrollbar
          '*': { boxSizing: 'border-box' }, // Ensure consistent sizing
        }}
      /> */}
    <Box sx={{ p: 0, m: 0, width: '100%', minHeight: '100vh', bgcolor: 'white' }}>
      <LeftSidebar />
      <Box
        className="dashboard"
        sx={{
          mt: '0px',
          width: {xs:'100%',lg:'80%'},
          minHeight: 'calc(100vh -50px)', // Ensure it takes full viewport height minus header
          bgcolor: '#fdede0',
          position: 'relative', // Changed from fixed to relative
          right: '0px',
          
          marginLeft: { xs:0, lg: '250px' },
          padding: { xs: '0 10px', lg: '0 20px' },
        
          padding: '0 20px',
          overflowY: 'hidden', // Enable vertical scrolling
          overflowX:'hidden',
        
        }}
      >
        <Header />
        <Box
          className="rout"
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 300px)',
            gap: '70px',
            justifyContent: 'center',
            padding: '0px 20px 0px 20px',
            mt: '90px',
            ml: '60px',
          }}
        >
          {/* Classes Box with Flip Effect */}
          <Box
            className="flip-container"
            sx={{
              width: 200,
              height: 150,
              background: 'linear-gradient(135deg, #c2f0c2, #d3e8f7)',
              perspective: '1000px',
              '&:hover .flipper': {
                transform: 'rotateY(180deg)',
              },
            }}
          >
            <Box
              className="flipper"
              sx={{
                position: 'relative',
                width: '100%',
                height: '100%',
                marginTop: '15px',
                marginLeft: '30px',
                transition: 'transform 0.6s',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Front Side */}
              <Box
                className="front"
                sx={{
                  background: 'linear-gradient(135deg, #c2f0c2, #d3e8f7)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  backfaceVisibility: 'hidden',
                  zIndex: 2,
                }}
              >
                <img
                  src="https://wsms.teacher.codetorise.com/static/media/cass.bf3f52693ac3e2911c9d.png"
                  alt="Classes"
                  style={{ width: '50px', height: '50px', marginBottom: '0px', marginLeft: '-100px' }}
                />
                <Button
                  sx={{
                    background: 'none',
                    color: 'black',
                    fontSize: '25px',
                    fontFamily: 'Nunito, sans-serif',
                    textTransform: 'none',
                  }}
                  startIcon={<SchoolIcon />}
                  onClick={fetchProfile}
                >
                  Classes
                </Button>
              </Box>
              {/* Back Side */}
              <Box
                className="back"
                sx={{
                  background: 'white',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  zIndex: 1,
                  p: 1,
                }}
              >
                <SchoolIcon sx={{ fontSize: 40, color: '#4B0082' }} />
                <p>1</p>
                <br />
                <Typography sx={{ fontFamily: 'Nunito, sans-serif', fontSize: '16px', mt: -10 }}>
                  A: 26 students
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Assignment Box with Flip Effect */}
          <Box
            className="flip-container"
            sx={{
              width: 200,
              height: 150,
              background: 'linear-gradient(135deg, #c2f0c2, #1485d6)',
              perspective: '1000px',
              '&:hover .flipper': {
                transform: 'rotateY(180deg)',
              },
            }}
          >
            <Box
              className="flipper"
              sx={{
                position: 'relative',
                width: '100%',
                height: '100%',
                marginTop: '15px',
                marginLeft: '30px',
                transition: 'transform 0.6s',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Front Side */}
              <Box
                className="front"
                sx={{
                  background: 'linear-gradient(135deg, #c2f0c2, #1485d6)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  backfaceVisibility: 'hidden',
                  zIndex: 2,
                }}
              >
                <img
                  src="https://wsms.teacher.codetorise.com/static/media/assignment.888c41b2d4b562a8ad74.png"
                  alt="Assignment"
                  style={{ width: '50px', height: '50px', marginBottom: '0px', marginLeft: '-100px' }}
                />
                <Button
                  sx={{
                    background: 'none',
                    color: 'black',
                    fontSize: '25px',
                    fontFamily: 'Nunito, sans-serif',
                    textTransform: 'none',
                  }}
                  startIcon={<AssignmentIcon />}
                  onClick={() => navigate('/assignment')}
                >
                  Assignment
                </Button>
              </Box>
              {/* Back Side */}
              <Box
                className="back"
                sx={{
                  background: 'white',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  zIndex: 1,
                  p: 1,
                }}
              >
                <AssignmentIcon sx={{ fontSize: 40, color: '#0FD163' }} />
                <Typography sx={{ fontFamily: 'Nunito, sans-serif', fontSize: '14px', mt: 1 }}>
                  Submitted Assignment: 1
                </Typography>
                <Typography sx={{ fontFamily: 'Nunito, sans-serif', fontSize: '14px' }}>
                  Pending Assignment: 0
                </Typography>
                <Typography sx={{ fontFamily: 'Nunito, sans-serif', fontSize: '14px' }}>
                  Progress: 100%
                </Typography>
                <Box
                  sx={{
                    width: '90%',
                    height: '5px',
                    backgroundColor: 'blue',
                    mt: 1,
                  }}
                />
              </Box>
            </Box>
          </Box>

          {/* Subjects Box with Flip Effect */}
          <Box
            className="flip-container"
            sx={{
              width: 200,
              height: 150,
              background: 'linear-gradient(135deg, #e6d0f0, #f8c0c0)',
              perspective: '1000px',
              '&:hover .flipper': {
                transform: 'rotateY(180deg)',
              },
            }}
          >
            <Box
              className="flipper"
              sx={{
                position: 'relative',
                width: '100%',
                height: '100%',
                marginTop: '15px',
                marginLeft: '30px',
                transition: 'transform 0.6s',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Front Side */}
              <Box
                className="front"
                sx={{
                  background: 'linear-gradient(135deg, #e6d0f0, #f8c0c0)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  backfaceVisibility: 'hidden',
                  zIndex: 2,
                }}
              >
                <img
                  src="https://wsms.teacher.codetorise.com/static/media/subjecte.a1645a42e86d60fbec3f.png"
                  alt="Subjects"
                  style={{ width: '80px', height: '80px', marginBottom: '0px', marginLeft: '-100px' }}
                />
                <Button
                  sx={{
                    background: 'none',
                    color: 'black',
                    fontSize: '25px',
                    fontFamily: 'Nunito, sans-serif',
                    textTransform: 'none',
                  }}
                  startIcon={<MenuBookIcon />}
                  onClick={fetchClassSubjects}
                >
                  Subjects
                </Button>
              </Box>
              {/* Back Side */}
              <Box
                className="back"
                sx={{
                  background: 'white',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  zIndex: 1,
                  p: 1,
                }}
              >
                <MenuBookIcon sx={{ fontSize: 40, color: '#FF00FF' }} />
                <Typography sx={{ fontFamily: 'Nunito, sans-serif', fontSize: '14px', mt: 1 }}>
                  Math, Science, History
                </Typography>
                <Typography sx={{ fontFamily: 'Nunito, sans-serif', fontSize: '14px' }}>
                  Arts, English
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Second Row: Time Table (Centered) */}
        <Box
          className="second-row"
          sx={{
            display: 'flex',
            justifyContent: 'center',
            mt: '60px',
          }}
        >
          <Box
            sx={{
              width: 200,
              height: 150,
              background: 'linear-gradient(135deg, rgb(248, 215, 218) 0%, rgb(255, 243, 205) 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src="https://wsms.teacher.codetorise.com/static/media/due.d67c5d6cd67f1ea2bd76.png"
              alt="Time Table"
              style={{ width: '50px', height: '50px', marginBottom: '0px', marginLeft: '-100px' }}
            />
            <Button
              sx={{
                background: 'none',
                color: 'black',
                fontSize: '25px',
                fontFamily: 'Nunito, sans-serif',
                textTransform: 'none',
              }}
              startIcon={<AssignmentIcon />}
              onClick={()=>{navigation('/timetable')}}
            >
              Time Table
            </Button>
          </Box>
        </Box>

        {/* Attendance Section */}
        <Box
          className="Attendance"
          sx={{
            width: '900px',
            height: '800px',
            display:'block',
            // direction:'column',
            justifyContent:'center',
            alignItems:'center',
            bgcolor: '#FAFAFA',
            // display:'flex',
            
            p: '40px',
            mt: '40px',
            ml:'50px',
            mb: '30px', // Add margin-bottom to ensure spacing at the bottom
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontFamily: 'Nunito, sans-serif',
              fontWeight: 'bold',
              mb: 3,
            }}
          >
            Attendance Overview
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2, marginLeft:'150px' }}>
            {/* Radio Buttons for Time Period Selection */}
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1, borderRadius:'50%'  }}>
              <FormControlLabel
                control={
                  <Radio
                    name="timePeriod"
                    value="currentDay"
                    checked={selectedTimePeriod === 'currentDay'}
                    onChange={handleTimePeriodChange}
                  />
                }
                label="Current Day"
                sx={{ fontFamily: 'Nunito, sans-serif' }}
              />
              <FormControlLabel
                control={
                  <Radio
                    name="timePeriod"
                    value="currentWeek"
                    checked={selectedTimePeriod === 'currentWeek'}
                    onChange={handleTimePeriodChange}
                  />
                }
                label="Current Week"
                sx={{ fontFamily: 'Nunito, sans-serif' }}
              />
              <FormControlLabel
                control={
                  <Radio
                    name="timePeriod"
                    value="selectedMonth"
                    checked={selectedTimePeriod === 'selectedMonth'}
                    onChange={handleTimePeriodChange}
                  />
                }
                label="Selected Month"
                sx={{ fontFamily: 'Nunito, sans-serif' }}
              />
              <FormControlLabel
                control={
                  <Radio
                    name="timePeriod"
                    value="currentMonth"
                    checked={selectedTimePeriod === 'currentMonth'}
                    onChange={handleTimePeriodChange}
                  />
                }
                label="Current Month"
                sx={{ fontFamily: 'Nunito, sans-serif' }}
              />
            </Box>
          </Box>
        
          <Box sx={{ display: 'flex', flexDirection: 'row', gap: '40px', mt:'10px', ml: '25px' }}>
            <TextField
              select
              label="Select Class"
              defaultValue=""
              sx={{ width: '450px' }}
              variant="outlined"
            >
              <MenuItem value="1">Class 1</MenuItem>
              <MenuItem value="2">Class 2</MenuItem>
              <MenuItem value="3">Class 3</MenuItem>
              <MenuItem value="4">Class 4</MenuItem>
              <MenuItem value="5">Class 5</MenuItem>
            </TextField>

            <TextField
              select
              label="Select Section"
              defaultValue=""
              sx={{ width: '400px' }}
              variant="outlined"
            >
              <MenuItem value="A">Section A</MenuItem>
              <MenuItem value="B">Section B</MenuItem>
              <MenuItem value="C">Section C</MenuItem>
              <MenuItem value="D">Section D</MenuItem>
            </TextField>
          </Box>

          {/* Single Shadow Box with width 800px */}
          <Box sx={{ ml: '70px', mt:'30px' }}>
            <Box
              sx={{
                width: '800px',
                height: '400px',
                boxShadow: 3,
                padding: '20px',
                position: 'relative',
                backgroundColor: 'white',
                marginLeft:'-50px',
                borderRadius: '8px',
              }}
            >
              {/* Heading inside the box */}
              <Typography variant="h6" sx={{ marginBottom: '10px', fontWeight: 'bold' }}>
                Attendance Overview - Daily
              </Typography>

              {/* No of Students Label on Left Side */}
              <Typography
                variant="h6"
                sx={{
                  position: 'absolute',
                  left: '0px',
                  top: '50%',
                  transform: 'rotate(-90deg)',
                  transformOrigin: 'center',
                }}
              >
                No of Students
              </Typography>

              {/* Y-Axis Line and Labels */}
              <Box sx={{ position: 'absolute', left: '90px', top: '50px', height: '300px' }}>
                {/* Y-Axis Line */}
                <Box
                  sx={{
                    width: '2px',
                    height: '300px',
                    backgroundColor: 'black',
                    position: 'absolute',
                    left: '40px',
                  }}
                />
                {/* Y-Axis Labels */}
                <Box sx={{ height: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', marginRight: '10px', mt:'10px' }}>
                  {attendanceValues.map((value) => (
                    <Typography key={value} variant="body2" sx={{ textAlign: 'right' }}>
                      {value.toFixed(1)}
                    </Typography>
                  ))}
                </Box>
              </Box>

              {/* Grid with 11 Horizontal Rows and X-Axis Label */}
              <Box sx={{ position: 'absolute', bottom: '10px', left: '130px', width: '650px', height: '300px', mb:'40px' }}>
                {/* Horizontal Rows */}
                <Box sx={{ height: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  {attendanceValues.map((_, index) => (
                    <Box
                      key={index}
                      sx={{
                        width: '100%',
                        height: '1px',
                        backgroundColor: 'black',
                        position: 'relative',
                        left: '0',
                      }}
                    />
                  ))}
                </Box>
                {/* X-Axis Label (Centered Name) */}
                <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
                  <Typography variant="body2" sx={{ textAlign: 'center' }}>
                    Dates
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box> 
      </Box>
    </Box>
    </>
  );
}