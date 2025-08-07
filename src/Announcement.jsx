

import { Box, Button, Typography, Modal, IconButton, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import LeftSidebar from './LeftSidebar';
import Header from './Header';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
// import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { useNavigate } from 'react-router-dom';
import { FaTimes } from 'react-icons/fa';
import img from './imgage/warning.jpg'

const ModalComponent = ({ open, handleClose, title, message, onDelete }) => {
  // Split message to style "Announcement" separately
  const messageParts = message.split('Announcement');
  const beforeAnnouncement = messageParts[0] || '';
  const afterAnnouncement = messageParts[1] || '';

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '470px',
         
          borderRadius: '25px',
          p: 4,
        }}
      >
        <Box
          className="dialoge"
          sx={{
            
            bgcolor: '#B6B09F',
            
            borderRadius: '25px',
            // boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.2)',
            // p: 2,
            // border: '2px solid #B6B09F',
          }}
        >
          <Box sx={{ bgcolor: '#1B3C53', p: 2, borderTopLeftRadius: '15px', borderTopRightRadius: '15px', position: 'relative' }}>
            <Typography
              id="modal-title"
              variant="h6"
              component="h2"
              sx={{
                color: 'white',
                textTransform: 'capitalize',
                fontFamily: 'Nunito',
                fontSize: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'left',
                gap: 1,
              }}
            >
              {title}
              ⚠️
              {/* <WarningAmberIcon sx={{ color: '#FF9B45', fontSize: '1.5rem' }} /> */}
              {/* <img
                src={img}
                alt="warning"
                style={{ width: '70px', height: '50px', marginBottom: '0px', marginLeft: '0px',backgroundColor:'red' }}
              /> */}
            </Typography>
            {/* <FaTimes
              onClick={handleClose}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'white',
                border: '2px solid white',
                borderRadius: '50%',
                fontSize: '20px',
                cursor: 'pointer',
                width: '30px',
                height: '30px',
              }}
            /> */}
          </Box>
          <Box sx={{ bgcolor: 'white', p: 2, borderBottomLeftRadius: '15px', borderBottomRightRadius: '15px' }}>
            <Typography
              id="modal-description"
              sx={{ color: 'black', mb: 2, textAlign: 'left' }}
              component="span"
            >
              {beforeAnnouncement}
              <Typography
                component="span"
                sx={{ fontWeight: 'bold', color: 'black' }}
              >
                Announcement
              </Typography>
              {afterAnnouncement}
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1,mt:2}}>
              <Button
                variant="contained"
                color="error"
                onClick={onDelete}
                sx={{ width: '20%', bgcolor: '#FE5D26', borderRadius: '25px' }}
              >
                Delete
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                onClick={handleClose}
                sx={{ width: '20%', borderRadius: '25px' }}
              >
                Cancel
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};

export default function Announcement() {
  const [openModal, setOpenModal] = useState(false);
  const navigate = useNavigate();

  const handleOpenModal = () => setOpenModal(true);
  const handleCloseModal = () => setOpenModal(false);
  const handleDelete = () => {
    // Implement delete functionality here
    setOpenModal(false);
  };

  const handleEdit = () => {
    navigate('/editAnnouncement');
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
        <Box
          className="announcement"
          sx={{
            background: 'linear-gradient(135deg, #f9f9f9, #f1f1f1)',
            width: '1000px',
            height: '600px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Box
            className="heading"
            sx={{
              background: 'linear-gradient(135deg, #f9f9f9, #f1f1f1)',
              display: 'flex',
              justifyContent: 'space-between',
              position: 'absolute',
              top: '70px',
              gap: '500px',
            }}
          >
            <Typography variant="h5" sx={{ color: 'black', textAlign: 'left' }}>
              View Announcements
            </Typography>
            <Button
              sx={{ color: 'white', bgcolor: 'blue', height: '40px' }}
              onClick={() => navigate('/createAnnouncement')}
            >
              Create Announcement
            </Button>
          </Box>
          <Box
            sx={{
              width: '900px',
              p: 3,
              bgcolor: 'white',
              boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
              borderRadius: '8px',
              textAlign: 'left',
              position: 'relative',
            }}
          >
            <Typography variant="h6" sx={{ color: 'black', mb: 1 }}>
              Class: Class 10
            </Typography>
            <Typography variant="h6" sx={{ color: 'black', mb: 1 }}>
              String
            </Typography>
            <Box sx={{ width: '900px', height: '2px', bgcolor: 'blue', mb: 2 }} />
            <Typography variant="body1" sx={{ color: 'black', mb: 1 }}>
              Created On: 13/08/2024
            </Typography>
            <Typography variant="body1" sx={{ color: 'black', mb: 1 }}>
              Created By: ROSHNI
            </Typography>
            <Typography variant="body1" sx={{ color: 'black', mb: 1 }}>
              Created For: Student
            </Typography>
            <Box sx={{ position: 'absolute', top: 16, right: 16, display: 'flex', gap: 1 }}>
              <Tooltip title="Edit Announcement">
                <IconButton
                  onClick={handleEdit}
                  sx={{
                    color: 'primary.main',
                    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.15)',
                    bgcolor: 'white',
                    '&:hover': {
                      bgcolor: 'grey.100',
                      boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.2)',
                    },
                  }}
                >
                  <EditIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete Announcement">
                <IconButton
                  onClick={handleOpenModal}
                  sx={{
                    color: 'error.main',
                    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.15)',
                    bgcolor: 'white',
                    '&:hover': {
                      bgcolor: 'grey.100',
                      boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.2)',
                    },
                  }}
                >
                  <DeleteIcon />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </Box>

        <ModalComponent
          open={openModal}
          handleClose={handleCloseModal}
          title="Delete Confirmation"
          message="Are you sure you want to delete Announcement?"
          onDelete={handleDelete}
        />
      </Box>
    </Box>
  );
}
