import React, { useState } from 'react';
import { Box, List, ListItem, ListItemIcon, ListItemText, Typography, Collapse } from '@mui/material';
import { Link } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HouseIcon from '@mui/icons-material/House';
import AssignmentIcon from '@mui/icons-material/Assignment';
import BookIcon from '@mui/icons-material/Book';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import DescriptionIcon from '@mui/icons-material/Description'; // For View Admit Card
import CampaignIcon from '@mui/icons-material/Campaign'; // For View Announcement
import ChatIcon from '@mui/icons-material/Chat'; // For Chat App
import MessageIcon from '@mui/icons-material/Message'; // For Exam
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import './LeftSidebar.css';

export default function LeftSidebar() {
  // State to manage dropdown open/closed states
  const [open, setOpen] = useState({
    classroom: false,
    assignment: false,
    studyMaterial: false,
    attendance: false,
    examination: false,
  });

  // Toggle dropdown
  const handleToggle = (key) => {
    setOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Box
      className="left-sidebar"
      sx={{
        width: 250,
        height: '100vh',
        // background: 'radial-gradient(circle at 10% 80%, rgb(255, 197, 61) 0%, rgb(255, 94, 7) 90%)',
         background: 'linear-gradient(135deg, #f6d365, #fda085)',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 1011,
        display: 'flex',
        flexDirection: 'column',
        p: 2,
        overflowY: 'auto',
        overflowX:'hidden'
      }}
    >
      
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 3,
          mt: 2,
        }}
      >
        <img
          src="https://arizshad-002-site5.ktempurl.com/SchoolDocs/logo.jpg"
          alt="Jeevan Adarsh Vidyalay Logo"
          style={{ width: '40px', height: '40px', marginRight: '8px' }} // Image to the left
        />
        <Typography
          variant="h6"
          sx={{
            fontFamily: 'Nunito, sans-serif',
            fontWeight: 700,
            color: 'white',
            textAlign: 'center',
          }}
        >
          JEEVAN ADARSH VIDYALAY
        </Typography>
      </Box>


      {/* Sidebar Menu */}
      <List sx={{ flexGrow: 1 }}>
        {/* Dashboard (No Dropdown) */}
        <ListItem
          component={Link}
          to="/"
          sx={{
            borderRadius: '8px',
            mb: 1,
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              '& .MuiListItemIcon-root': { color: 'white' },
              '& .MuiListItemText-primary': { color: 'white' },
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
            <HouseIcon />
          </ListItemIcon>
          <ListItemText
            primary="Dashboard"
            primaryTypographyProps={{
              fontFamily: 'Nunito, sans-serif',
              fontSize: '16px',
              fontWeight: 500,
            }}
          />
        </ListItem>

        {/* Classroom Management Dropdown */}
        <ListItem
          onClick={() => handleToggle('classroom')}
          sx={{
            borderRadius: '8px',
            mb: 1,
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
            <CalendarTodayIcon />
          </ListItemIcon>
          <ListItemText
            primary="Classroom Management"
            primaryTypographyProps={{
              fontFamily: 'Nunito, sans-serif',
              fontSize: '16px',
              fontWeight: 500,
            }}
          />
          {open.classroom ? <ExpandLess sx={{ color: 'white' }} /> : <ExpandMore sx={{ color: 'white' }} />}
        </ListItem>
        <Collapse in={open.classroom} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItem
              component={Link}
              to="/timetable"
              sx={{
                pl: 4,
                color: 'white',
                borderRadius: '8px',
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.2)' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
                <CalendarTodayIcon />
              </ListItemIcon>
              <ListItemText
                primary="Timetable"
                primaryTypographyProps={{
                  fontFamily: 'Nunito, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                }}
              />
            </ListItem>
          </List>
        </Collapse>

        {/* Assignment Dropdown */}
        <ListItem
          onClick={() => handleToggle('assignment')}
          sx={{
            borderRadius: '8px',
            mb: 1,
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
            <AssignmentIcon />
          </ListItemIcon>
          <ListItemText
            primary="Assignment"
            primaryTypographyProps={{
              fontFamily: 'Nunito, sans-serif',
              fontSize: '16px',
              fontWeight: 500,
            }}
          />
          {open.assignment ? <ExpandLess sx={{ color: 'white' }} /> : <ExpandMore sx={{ color: 'white' }} />}
        </ListItem>
        <Collapse in={open.assignment} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItem
              component={Link}
              to="/createAssignment"
              sx={{
                pl: 4,
                color: 'white',
                borderRadius: '8px',
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.2)' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
                <AssignmentIcon />
              </ListItemIcon>
              <ListItemText
                primary="Create Assignment"
                primaryTypographyProps={{
                  fontFamily: 'Nunito, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                }}
              />
            </ListItem>
            <ListItem
              component={Link}
              to="/view-assignment"
              sx={{
                pl: 4,
                color: 'white',
                borderRadius: '8px',
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.2)' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
                <AssignmentIcon />
              </ListItemIcon>
              <ListItemText
                primary="View Assignment"
                primaryTypographyProps={{
                  fontFamily: 'Nunito, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                }}
              />
            </ListItem>
          </List>
        </Collapse>

        {/* Study Material Dropdown */}
        <ListItem
          onClick={() => handleToggle('studyMaterial')}
          sx={{
            borderRadius: '8px',
            mb: 1,
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
            <BookIcon />
          </ListItemIcon>
          <ListItemText
            primary="Study Material"
            primaryTypographyProps={{
              fontFamily: 'Nunito, sans-serif',
              fontSize: '16px',
              fontWeight: 500,
            }}
          />
          {open.studyMaterial ? <ExpandLess sx={{ color: 'white' }} /> : <ExpandMore sx={{ color: 'white' }} />}
        </ListItem>
        <Collapse in={open.studyMaterial} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItem
              component={Link}
              to="/lession"
              sx={{
                pl: 4,
                color: 'white',
                borderRadius: '8px',
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.2)' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
                <BookIcon />
              </ListItemIcon>
              <ListItemText
                primary="Lesson"
                primaryTypographyProps={{
                  fontFamily: 'Nunito, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                }}
              />
            </ListItem>
            <ListItem
              component={Link}
              to="/topic"
              sx={{
                pl: 4,
                color: 'white',
                borderRadius: '8px',
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.2)' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
                <BookIcon />
              </ListItemIcon>
              <ListItemText
                primary="Topic"
                primaryTypographyProps={{
                  fontFamily: 'Nunito, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                }}
              />
            </ListItem>
          </List>
        </Collapse>

        {/* Attendance Dropdown */}
        <ListItem
          onClick={() => handleToggle('attendance')}
          sx={{
            borderRadius: '8px',
            mb: 1,
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
            <CalendarTodayIcon />
          </ListItemIcon>
          <ListItemText
            primary="Attendance"
            primaryTypographyProps={{
              fontFamily: 'Nunito, sans-serif',
              fontSize: '16px',
              fontWeight: 500,
            }}
          />
          {open.attendance ? <ExpandLess sx={{ color: 'white' }} /> : <ExpandMore sx={{ color: 'white' }} />}
        </ListItem>
        <Collapse in={open.attendance} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItem
              component={Link}
              to="/attendance"
              sx={{
                pl: 4,
                color: 'white',
                borderRadius: '8px',
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.2)' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
                <CalendarTodayIcon />
              </ListItemIcon>
              <ListItemText
                primary="Attendance"
                primaryTypographyProps={{
                  fontFamily: 'Nunito, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                }}
              />
            </ListItem>
          </List>
        </Collapse>

        {/* Examination Dropdown */}
        <ListItem
          onClick={() => handleToggle('examination')}
          sx={{
            borderRadius: '8px',
            mb: 1,
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
            <MessageIcon />
          </ListItemIcon>
          <ListItemText
            primary="Examination"
            primaryTypographyProps={{
              fontFamily: 'Nunito, sans-serif',
              fontSize: '16px',
              fontWeight: 500,
            }}
          />
          {open.examination ? <ExpandLess sx={{ color: 'white' }} /> : <ExpandMore sx={{ color: 'white' }} />}
        </ListItem>
        <Collapse in={open.examination} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItem
              component={Link}
              to="/exam"
              sx={{
                pl: 4,
                color: 'white',
                borderRadius: '8px',
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.2)' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
                <MessageIcon />
              </ListItemIcon>
              <ListItemText
                primary="Exam"
                primaryTypographyProps={{
                  fontFamily: 'Nunito, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                }}
              />
            </ListItem>
          </List>
        </Collapse>

        {/* View Admit Card */}
        <ListItem
          component={Link}
          to="/admidcard"
          sx={{
            borderRadius: '8px',
            mb: 1,
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              '& .MuiListItemIcon-root': { color: 'white' },
              '& .MuiListItemText-primary': { color: 'white' },
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
            <DescriptionIcon />
          </ListItemIcon>
          <ListItemText
            primary="View Admit Card"
            primaryTypographyProps={{
              fontFamily: 'Nunito, sans-serif',
              fontSize: '16px',
              fontWeight: 500,
            }}
          />
        </ListItem>

        {/* View Announcement */}
        <ListItem
          component={Link}
          to="/announcement"
          sx={{
            borderRadius: '8px',
            mb: 1,
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              '& .MuiListItemIcon-root': { color: 'white' },
              '& .MuiListItemText-primary': { color: 'white' },
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
            <CampaignIcon />
          </ListItemIcon>
          <ListItemText
            primary="View Announcement"
            primaryTypographyProps={{
              fontFamily: 'Nunito, sans-serif',
              fontSize: '16px',
              fontWeight: 500,
            }}
          />
        </ListItem>

        {/* Chat App */}
        <ListItem
          component={Link}
          to="/chap-app"
          sx={{
            borderRadius: '8px',
            mb: 1,
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              '& .MuiListItemIcon-root': { color: 'white' },
              '& .MuiListItemText-primary': { color: 'white' },
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
            <ChatIcon />
          </ListItemIcon>
          <ListItemText
            primary="Chat App"
            primaryTypographyProps={{
              fontFamily: 'Nunito, sans-serif',
              fontSize: '16px',
              fontWeight: 500,
            }}
          />
        </ListItem>

        {/* Settings */}
        <ListItem
          component={Link}
          to="/settings"
          sx={{
            borderRadius: '8px',
            mb: 1,
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              '& .MuiListItemIcon-root': { color: 'white' },
              '& .MuiListItemText-primary': { color: 'white' },
            },
          }}
        >
          <ListItemIcon sx={{ from: 40, color: 'white' }}>
            <SettingsIcon />
          </ListItemIcon>
          <ListItemText
            primary="Settings"
            primaryTypographyProps={{
              fontFamily: 'Nunito, sans-serif',
              fontSize: '16px',
              fontWeight: 500,
            }}
          />
        </ListItem>

        {/* LogOut */}
        <ListItem
          component={Link}
          to="/logout"
          sx={{
            borderRadius: '8px',
            mb: 1,
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              '& .MuiListItemIcon-root': { color: 'white' },
              '& .MuiListItemText-primary': { color: 'white' },
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText
            primary="LogOut"
            primaryTypographyProps={{
              fontFamily: 'Nunito, sans-serif',
              fontSize: '16px',
              fontWeight: 500,
            }}
          />
        </ListItem>
      </List>
    </Box>
  );
}