import React, { useState } from 'react';
import LeftSidebar from './LeftSidebar';
import Header from './Header';
import {
  Box,
  Button,
  Typography,
  TextField,
  Paper,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  InputAdornment,
} from '@mui/material';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import InsertLinkIcon from '@mui/icons-material/InsertLink';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import ListIcon from '@mui/icons-material/List';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';

export default function AddTopics() {
  const [classValue, setClassValue] = useState('');
  const [subjectValue, setSubjectValue] = useState('');
  const [lessonValue, setLessonValue] = useState('');
  const [selectedHeading, setSelectedHeading] = useState('body1');
  const [openHeading, setOpenHeading] = useState(false);
  const [topicContent, setTopicContent] = useState('');
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderlined, setIsUnderlined] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [isNumberedList, setIsNumberedList] = useState(false);
  const [isBulletedList, setIsBulletedList] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [fileName, setFileName] = useState('No file chosen'); // Added state for file name

  const handleClassChange = (event) => {
    setClassValue(event.target.value);
  };

  const handleSubjectChange = (event) => {
    setSubjectValue(event.target.value);
  };

  const handleLessonChange = (event) => {
    setLessonValue(event.target.value);
  };

  const handleChange = (setValue, setOpen) => (event) => {
    setValue(event.target.value);
    setOpen(false);
  };

  const handleOpen = (setOpen) => () => {
    setOpen(true);
  };

  const handleClose = (setOpen) => () => {
    setOpen(false);
  };

  const handleInputClick = (setOpen) => () => {
    setOpen(true);
  };

  const handleBoldClick = () => {
    setIsBold(!isBold);
  };

  const handleItalicClick = () => {
    setIsItalic(!isItalic);
  };

  const handleUnderlineClick = () => {
    setIsUnderlined(!isUnderlined);
  };

  const handleLinkClick = () => {
    const url = prompt('Enter URL:');
    if (url) {
      setLinkUrl(url);
      setTopicContent((prev) => `${prev} [Link](${url})`);
    }
  };

  const handleNumberedListClick = () => {
    setIsNumberedList(!isNumberedList);
    if (!isNumberedList) {
      setTopicContent((prev) => `${prev}\n1. Item 1\n2. Item 2`);
    }
  };

  const handleBulletedListClick = () => {
    setIsBulletedList(!isBulletedList);
    if (!isBulletedList) {
      setTopicContent((prev) => `${prev}\n- Item 1\n- Item 2`);
    }
  };

  const handleWarningClick = () => {
    setShowWarning(!showWarning);
    if (!showWarning) {
      setTopicContent((prev) => `${prev}\n⚠️ Warning: Add note here`);
    }
  };

  const handleTopicContentChange = (event) => {
    setTopicContent(event.target.value);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setFileName(file ? file.name : 'No file chosen');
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
        <Box sx={{ width: '940px' }}>
          <Paper
            sx={{
              width: '1000px',
              height: '700px',
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              ml: '30px',
              overflowY: 'auto', // Changed to auto to prevent content clipping
            }}
          >
            <Typography
              variant="h4"
              sx={{ background: 'linear-gradient(135deg, #a1c98e, teal)', width: '100%', color: 'white' }}
            >
              Topic Master Pages
            </Typography>
            <Box className="SelectItem" sx={{ display: 'flex', flexDirection: 'row', gap: '30px' }}>
              <FormControl sx={{ flex: 1 }}>
                <InputLabel id="class-select-label">Class</InputLabel>
                <Select
                  labelId="class-select-label"
                  value={classValue}
                  label="Class"
                  onChange={handleClassChange}
                >
                  <MenuItem value="class1">Class 1</MenuItem>
                  <MenuItem value="class2">Class 2</MenuItem>
                  <MenuItem value="class3">Class 3</MenuItem>
                </Select>
              </FormControl>
              <FormControl sx={{ flex: 1 }}>
                <InputLabel id="subject-select-label">Subject</InputLabel>
                <Select
                  labelId="subject-select-label"
                  value={subjectValue}
                  label="Subject"
                  onChange={handleSubjectChange}
                >
                  <MenuItem value="math">Math</MenuItem>
                  <MenuItem value="science">Science</MenuItem>
                  <MenuItem value="english">English</MenuItem>
                </Select>
              </FormControl>
              <FormControl sx={{ flex: 1 }}>
                <InputLabel id="lesson-select-label">Lesson</InputLabel>
                <Select
                  labelId="lesson-select-label"
                  value={lessonValue}
                  label="Lesson"
                  onChange={handleLessonChange}
                >
                  <MenuItem value="lesson1">Lesson 1</MenuItem>
                  <MenuItem value="lesson2">Lesson 2</MenuItem>
                  <MenuItem value="lesson3">Lesson 3</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-start' }}>
              <label>Video Link</label>
              <TextField placeholder="Enter Video Link" variant="outlined" sx={{ width: '500px' }} />
              <label>Topic Heading</label>
              <TextField placeholder="Enter Topic Heading" variant="outlined" sx={{ width: '500px' }} />
              <label>Topic Content</label>
              <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start', border: '1px solid rgb(0,0,0,0.12)', height: '50px', mt: '10px' }}>
                <Box
                  className="some"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    mt: '-10px',
                    bgcolor: '#F9F9F9',
                    p: '11px 0px',
                    width: '100%',
                    borderRadius: 'none',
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
                    <IconButton onClick={handleBoldClick}>
                      <FormatBoldIcon />
                    </IconButton>
                    <IconButton onClick={handleItalicClick}>
                      <FormatItalicIcon />
                    </IconButton>
                    <IconButton onClick={handleUnderlineClick}>
                      <FormatUnderlinedIcon />
                    </IconButton>
                    <IconButton onClick={handleLinkClick}>
                      <InsertLinkIcon />
                    </IconButton>
                    <IconButton onClick={handleNumberedListClick}>
                      <FormatListNumberedIcon />
                    </IconButton>
                    <IconButton onClick={handleBulletedListClick}>
                      <ListIcon />
                    </IconButton>
                    <IconButton onClick={handleWarningClick}>
                      <WarningAmberIcon />
                    </IconButton>
                  </Box>
                </Box>
                <TextField
                  placeholder="Enter Topic Content"
                  variant="outlined"
                  value={topicContent}
                  onChange={handleTopicContentChange}
                  sx={{ width: '100%', mt: '-30px', height: '50px' }}
                  multiline
                />
              </Box>
              <label style={{marginTop:'70px'}}>Topic Path (Max 2 MB, PDF only)</label>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '0px', mt: '20px',}}>
               <Button
                  variant="outlined"
                  component="label"
                  sx={{ textTransform: 'none', fontSize: '1.1rem',height:'57px', }}
                >
                  Choose File
                  <input
                    type="file"
                    accept=".pdf"
                    hidden
                    onChange={handleFileChange}
                  />
                </Button>
                <TextField
                  // variant="outlined"
                  value={fileName}
                  InputProps={{
                    readOnly: true,
                  }}
                  sx={{ flex: 1,border:'none' }}
                />
              </Box>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: '20px', alignItems: 'flex-start' }}>
              <Button
                variant="contained"
                sx={{ bgcolor: '#06853dff', color: 'white', width: '200px', height: '55px' }}
              >
                Save
              </Button>
              <Button
                variant="contained"
                sx={{ bgcolor: '#e7353bff', color: 'white', width: '200px', height: '55px' }}
              >
                Cancel
              </Button>
            </Box>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}