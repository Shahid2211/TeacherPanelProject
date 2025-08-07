
import React, { useState } from 'react';
import { Box, Button, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TextField } from '@mui/material';
import LeftSidebar from './LeftSidebar';
import Header from './Header';
import { useNavigate } from 'react-router-dom';

export default function Lession() {
  const [hoveredColumn, setHoveredColumn] = useState(null);

  const handleMouseEnter = (columnIndex) => {
    setHoveredColumn(columnIndex);
  };

  const handleMouseLeave = () => {
    setHoveredColumn(null);
  };
  const navigation = useNavigate();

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
          overflowX: 'hidden', // Remove horizontal scrollbar
        }}
      >
        <Header />
        <Box
          sx={{
            width: { xs: '100%', sm: '940px' },
            // background: 'rgb(229, 231, 235)',
            p: { xs: 2, sm: 4 },
            height: '100%',
            mt: '-10px',
          }}
        >
          <Box
            sx={{
              width: { xs: '100%', sm: '900px' },
              height: '500px',
              bgcolor: 'white',
              boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
              p: { xs: 2, sm: 3 },
              borderRadius: '8px',
              overflowX: 'hidden',
            }}
          >
            <Box sx={{ display: 'flex', gap: 2, mb: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
              <TextField
                placeholder="Search Lessons..."
                variant="outlined"
                size="small"
                sx={{ flex: 1, maxWidth: { xs: '100%', sm: '300px' } }}
              />
              <Button variant="contained" color="secondary" sx={{bgcolor:'#4caf50'}} onClick={() => { navigation('/addLession') }}>
                Add Lesson
              </Button>
            </Box>

            <TableContainer
              component={Paper}
              sx={{
                boxShadow: '0px 6px 12px rgba(0, 0, 0, 0.15)',
                borderRadius: '8px',
                maxWidth: '100%',
                overflowX: 'hidden',
              }}
            >
              <Table sx={{ tableLayout: 'fixed', width: '100%' }}>
                <TableHead>
                  <TableRow>
                    {['Lesson', 'Class', 'Content', 'File', 'Action'].map((header, index) => (
                      <TableCell
                        key={header}
                        sx={{
                          border: '1px solid rgba(0, 0, 0, 0.12)',
                          background: 'linear-gradient(135deg, #a1c98e, teal)',
                          color: 'white',
                          fontWeight: 'bold',
                          width: { xs: index === 4 ? '30%' : '17.5%', sm: index === 4 ? '20%' : '20%' },
                          
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        onMouseEnter={() => index !== 4 && handleMouseEnter(index)}
                        onMouseLeave={handleMouseLeave}
                      >
                        <Typography variant="h6">{header}</Typography>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {[
                    {
                      lesson: 'English Chapter 1',
                      class: '1',
                      content: 'xyz',
                      file: 'View',
                    },
                    {
                      lesson: 'Logical Thinking',
                      class: '1',
                      content: 'test',
                      file: 'View',
                    },
                  ].map((row, rowIndex) => (
                    <TableRow
                      key={rowIndex}
                      sx={{
                        '&:hover': {
                          bgcolor: 'rgba(0, 0, 0, 0.04)',
                        },
                      }}
                    >
                      <TableCell
                        sx={{
                          border: '1px solid rgba(0, 0, 0, 0.12)',
                          width: { xs: '17.5%', sm: '20%' },
                         
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        onMouseEnter={() => handleMouseEnter(0)}
                        onMouseLeave={handleMouseLeave}
                      >
                        {row.lesson}
                      </TableCell>
                      <TableCell
                        sx={{
                          border: '1px solid rgba(0, 0, 0, 0.12)',
                          width: { xs: '17.5%', sm: '20%' },
                        
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        onMouseEnter={() => handleMouseEnter(1)}
                        onMouseLeave={handleMouseLeave}
                      >
                        {row.class}
                      </TableCell>
                      <TableCell
                        sx={{
                          border: '1px solid rgba(0, 0, 0, 0.12)',
                          width: { xs: '17.5%', sm: '20%' },
                          
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        onMouseEnter={() => handleMouseEnter(2)}
                        onMouseLeave={handleMouseLeave}
                      >
                        {row.content}
                      </TableCell>
                      <TableCell
                        sx={{
                          border: '1px solid rgba(0, 0, 0, 0.12)',
                          width: { xs: '17.5%', sm: '20%' },
                          
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        onMouseEnter={() => handleMouseEnter(3)}
                        onMouseLeave={handleMouseLeave}
                      >
                        <Button variant="text" sx={{ 
                          // bgcolor: '#06923E',
                          bgcolor:'#2196f3',
                           color: 'white' }}>
                          {row.file}
                        </Button>
                      </TableCell>
                      <TableCell
                        sx={{
                          border: '1px solid rgba(0, 0, 0, 0.12)',
                          width: { xs: '30%', sm: '80%' },
                          display: 'flex',
                          direction: 'row',
                          gap: '5px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <Button variant="outlined" color="white" size="small" sx={{ background: '#2196f3', color: 'white' }}>
                          Edit
                        </Button>
                        <Button variant="outlined" color="white" size="small" sx={{ background: '#f44336', color: 'white' }}>
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}