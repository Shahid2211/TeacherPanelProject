
import React, { useState } from 'react';
import { Box, Typography, TextField, FormControlLabel, MenuItem, InputAdornment, IconButton, Button } from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import InsertLinkIcon from '@mui/icons-material/InsertLink';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import ListIcon from '@mui/icons-material/List';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import LeftSidebar from './LeftSidebar';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import Header from './Header';

export default function EditAnnouncement() {
  const [selectedUser, setSelectedUser] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [openUser, setOpenUser] = useState(false);
  const [openClass, setOpenClass] = useState(false);
  const [openSection, setOpenSection] = useState(false);
  const [selectedHeading, setSelectedHeading] = useState('body1'); // Default to normal for first dropdown
  const [openHeading, setOpenHeading] = useState(false);
  const [selectedHeading2, setSelectedHeading2] = useState('body1'); // Default to normal for new dropdown
  const [openHeading2, setOpenHeading2] = useState(false);

  // Handle opening/closing dropdowns
  const handleOpen = (setter) => (e) => {
    e.stopPropagation();
    setter(true);
  };
  const handleClose = (setter) => () => setter(false);

  // Handle selection and close dropdown
  const handleChange = (setter, setOpen) => (e) => {
    setter(e.target.value);
    setOpen(false);
  };

  // Handle clearing selections
  const handleClear = (setter, setOpen) => (e) => {
    e.stopPropagation();
    setter('');
    setOpen(false);
  };

  // Handle clicking on input to open dropdown
  const handleInputClick = (setter) => (e) => {
    e.stopPropagation();
    setter(true);
  };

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
        <Box  className='Paper'
          sx={{
            width: '900px',
            height: '600px',
            bgcolor: '#F9F9F9',
            boxShadow: 3,
            margin: 'auto',
            mt: '30px',
            p: 3,
            borderRadius: '8px',
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontFamily: 'Nunito, sans-serif',
              fontWeight: 'bold',
              mb: 3,
              textAlign: 'center',
            }}
          >
            Edit Announcement Here
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2, mb: 3 }}>
            <Box sx={{ flex: 1,textAlign:'left'}}>
              <FormControlLabel
                label="Select User:"
                sx={{ fontFamily: 'Nunito, sans-serif', mb: 1,ml:'5px'}}
                control={<Box />}
              />
              <TextField
                select
                fullWidth
                label="Select user(s)"
                value={selectedUser}
                onChange={handleChange(setSelectedUser, setOpenUser)}
                open={openUser}
                onOpen={handleOpen(setOpenUser)}
                onClose={handleClose(setOpenUser)}
                variant="outlined"
                SelectProps={{
                  IconComponent: () => null,
                }}
                sx={{
                  fontFamily: 'Nunito, sans-serif',
                  bgcolor:'white',
                  '& .MuiSelect-select': { cursor: 'pointer' },
                  '& .MuiInputBase-root': { cursor: 'pointer' },
                  
                }}
                onClick={handleInputClick(setOpenUser)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end" sx={{ display: 'flex', alignItems: 'center' }}>
                      {selectedUser && (
                        <IconButton
                          onClick={handleClear(setSelectedUser, setOpenUser)}
                          size="small"
                          sx={{ mr: '10px' }}
                        >
                          <ClearIcon fontSize="small" />
                        </IconButton>
                      )}
                      <Box sx={{ pr: 1 }}>|</Box>
                      <IconButton
                        onClick={handleOpen(setOpenUser)}
                        sx={{ cursor: 'pointer', p: 0 }}
                      >
                        <ArrowDropDownIcon />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="" disabled>Select user(s)</MenuItem>
                <MenuItem value="user1">Parent</MenuItem>
                <MenuItem value="user2">Child</MenuItem>
                <MenuItem value="user3">User</MenuItem>
              </TextField>
            </Box>
            <Box sx={{ flex: 1,textAlign:'left' }}>
              <FormControlLabel
                label="Select Class:"
                sx={{ fontFamily: 'Nunito, sans-serif', mb: 1 ,ml:'5px'}}
                control={<Box />}
              />
              <TextField
                select
                fullWidth
                label="Select class(es)"
                value={selectedClass}
                onChange={handleChange(setSelectedClass, setOpenClass)}
                open={openClass}
                onOpen={handleOpen(setOpenClass)}
                onClose={handleClose(setOpenClass)}
                variant="outlined"
                
                SelectProps={{
                  IconComponent: () => null,
                }}
                sx={{
                  fontFamily: 'Nunito, sans-serif',
                  bgcolor:'white',
                  '& .MuiSelect-select': { cursor: 'pointer' },
                  '& .MuiInputBase-root': { cursor: 'pointer' },
                }}
                onClick={handleInputClick(setOpenClass)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end" sx={{ display: 'flex', alignItems: 'center' }}>
                      {selectedClass && (
                        <IconButton
                          onClick={handleClear(setSelectedClass, setOpenClass)}
                          size="small"
                          sx={{ mr: '10px',bgcolor:'white' }}
                        >
                          <ClearIcon fontSize="small" />
                        </IconButton>
                      )}
                      <Box sx={{ pr: 1 }}>|</Box>
                      <IconButton
                        onClick={handleOpen(setOpenClass)}
                        sx={{ cursor: 'pointer', p: 0 }}
                      >
                        <ArrowDropDownIcon />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="" disabled>Select class(es)</MenuItem>
                <MenuItem value="class1">Class 1</MenuItem>
                <MenuItem value="class2">Class 2</MenuItem>
                <MenuItem value="class3">Class 3</MenuItem>
              </TextField>
            </Box>
            <Box sx={{ flex: 1,textAlign:'left',}}>
              <FormControlLabel
                label="Select Section:"
                sx={{ fontFamily: 'Nunito, sans-serif', mb: 1 ,ml:'5px'}}
                control={<Box />}
              />
              <TextField
                select
                fullWidth
                label="Select a section"
                type='text'
                disabled={true}
                value={selectedSection}
                onChange={handleChange(setSelectedSection, setOpenSection)}
                open={openSection}
                onOpen={handleOpen(setOpenSection)}
                onClose={handleClose(setOpenSection)}
                variant="outlined"
                SelectProps={{
                  IconComponent: () => null,
                }}
                sx={{
                  fontFamily: 'Nunito, sans-serif',
                  '& .MuiSelect-select': { cursor: 'pointer' },
                  '& .MuiInputBase-root': { cursor: 'pointer' },
                }}
                onClick={handleInputClick(setOpenSection)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end" sx={{ display: 'flex', alignItems: 'center' }}>
                      {selectedSection && (
                        <IconButton
                          onClick={handleClear(setSelectedSection, setOpenSection)}
                          size="small"
                          sx={{ mr: '10px' }}
                        >
                          <ClearIcon fontSize="small" />
                        </IconButton>
                      )}
                      <Box sx={{ pr: 1 }}>|</Box>
                      <IconButton
                        onClick={handleOpen(setOpenSection)}
                        sx={{ cursor: 'pointer', p: 0 }}
                      >
                        <ArrowDropDownIcon />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="" disabled>Select a section</MenuItem>
                <MenuItem value="sectionA">Section A</MenuItem>
                <MenuItem value="sectionB">Section B</MenuItem>
                <MenuItem value="sectionC" disabled>Section C</MenuItem>
              </TextField>
            </Box>
          </Box>
          <TextField
            fullWidth
            placeholder="Enter title here..."
            variant="outlined"
            sx={{
              fontFamily: 'Nunito, sans-serif',
              bgcolor:'white',
              '& .MuiInputBase-input': { textAlign: 'left' },
            }}
          />
          <Box className="Messages box" sx={{ width: '900px',height:'300px',border: '1px solid rgba(0, 0, 0, 0.12)', margin: 'auto', mt: '20px'}}>
          <Box
            className="some"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              bgcolor: '#F9F9F9',
              p: '11px 0px',

              borderRadius:'none',
              // borderRadius: '8px',
            
            }}
          >
            <TextField
              select
              value={selectedHeading}
              onChange={handleChange(setSelectedHeading, setOpenHeading)}
              open={openHeading}
              onOpen={handleOpen(setOpenHeading)}
              onClose={handleClose(setOpenHeading)}
              variant="outlined"
              SelectProps={{
                IconComponent: () => null,
              }}
              sx={{
                width: '210px',
              
                fontFamily: 'Nunito, sans-serif',
                '& .MuiSelect-select': { cursor: 'pointer' },
                '& .MuiInputBase-root': { cursor: 'pointer' },
              }}
              onClick={handleInputClick(setOpenHeading)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end" sx={{ display: 'flex', alignItems: 'center' }}>
                    <IconButton
                      onClick={handleOpen(setOpenHeading)}
                      sx={{ cursor: 'pointer', p: 0 }}
                    >
                      <UnfoldMoreIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            >
              <MenuItem value="h1">
                <Typography variant="h4">Heading 1</Typography>
              </MenuItem>
              <MenuItem value="h2">
                <Typography variant="h5">Heading 2</Typography>
              </MenuItem>
              <MenuItem value="h3">
                <Typography variant="h6">Heading 3</Typography>
              </MenuItem>
              <MenuItem value="body1">
                <Typography variant="body1">Normal</Typography>
              </MenuItem>
            </TextField>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <IconButton>
                <FormatBoldIcon />
              </IconButton>
              <IconButton>
                <FormatItalicIcon />
              </IconButton>
              <IconButton>
                <FormatUnderlinedIcon />
              </IconButton>
              <IconButton>
                <InsertLinkIcon />
              </IconButton>
              <IconButton>
                <FormatListNumberedIcon />
              </IconButton>
              <IconButton>
                <ListIcon />
              </IconButton>
              <IconButton>
                <WarningAmberIcon />
              </IconButton>
            </Box>
          </Box>
          
          <Box
            className="message-input"
            sx={{
              bgcolor: 'white',
              p: '17px 0px',
              // borderRadius: '8px',
              // boxShadow: 3,
              mt: '-30px',
            }}
          >
            <TextField
              fullWidth
              placeholder="Write message here..."
              variant="outlined"
              multiline
              rows={4}
              sx={{
                fontFamily: 'Nunito, sans-serif',
                '& .MuiInputBase-input': { textAlign: 'left' },
              }}
            />
          </Box>
        </Box>
        <Box sx={{display:'flex',gap:2,justifyContent:'center',alignItems:'center',mt:'20px'}}><Button sx={{bgcolor:'#28a745',color:'white'}}>Save</Button><Button sx={{bgcolor:'#dc3545',color:'white'}}>Cancele</Button></Box>
        </Box>
        
      </Box>
    </Box>
  );
}
