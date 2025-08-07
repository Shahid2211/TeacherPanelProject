
// import React, { useRef } from 'react';
// import { Box, Button, Typography, TextField, InputLabel, FormControl, Select, MenuItem, Grid } from '@mui/material';
// import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
// import LeftSidebar from './LeftSidebar';
// import Header from './Header';
// import dayjs from 'dayjs';

// export default function CreateAssignment() {
//     const [classValue, setClassValue] = React.useState('');
//     const [sectionValue, setSectionValue] = React.useState('');
//     const [subjectValue, setSubjectValue] = React.useState('');
//     const [creationDate, setCreationDate] = React.useState(dayjs()); // Set to current date
//     const [submissionDate, setSubmissionDate] = React.useState(null);
//     const [file, setFile] = React.useState(null);
//     const fileInputRef = useRef(null);

//     const handleFileChange = (event) => {
//         setFile(event.target.files[0]);
//     };

//     const handleClear = () => {
//         setClassValue('');
//         setSectionValue('');
//         setSubjectValue('');
//         setCreationDate(dayjs()); // Reset to current date
//         setSubmissionDate(null);
//         setFile(null);
//     };

//     const handleFileTextFieldClick = () => {
//         fileInputRef.current.click();
//     };

//     return (
//         <Box sx={{ p: 0, m: 0, width: '100%', height: 'auto', bgcolor: 'white' }}>
//             <LeftSidebar />
//             <Box
//                 className="dashboard"
//                 sx={{
//                        mt: '0px',
//          width: {xs:'100%',lg:'80%'},
//           height: '800px',
//           minHeight: 'calc(100vh - 50px)',
//           bgcolor: '#fdede0',
//           position: 'relative',
//           right: '0px',
//           marginLeft: { xs: 0, lg: '250px' },
//           padding: { xs: '0 10px', lg: '0 20px' },
        
//            overflowY: 'hidden', // Remove vertical scrollbar
//           overflowX: 'hidden',
//                 }}
//             >
//                 <Header />
//                 <Box
//                     sx={{
//                         width: { xs: '90%', sm: '600px' },
//                         height: 'auto',
//                         minHeight: '500px',
//                         background: 'linear-gradient(135deg, #f6d365, #fda085)',
//                         boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
//                         borderRadius: '8px',
//                         p: 3,
//                         mt: 4,
//                         mx: 'auto',
//                         display: 'flex',
//                         flexDirection: 'column',
//                         gap: 2,
//                         overflowY: 'auto',
//                     }}
//                 >
//                     <Typography variant="h5" align="center" sx={{ fontWeight: 'bold', mb: 2 }}>
//                         Create Assignment
//                     </Typography>

//                     {/* Class and Section in One Row */}
//                     <Grid container spacing={2}>
//                         <Grid item xs={12} sm={6}>
//                             <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//                                 <InputLabel sx={{ minWidth: '100px', fontWeight: 'bold', textAlign: 'left' }}>Class:</InputLabel>
//                                 <FormControl fullWidth>
//                                     <Select
//                                         value={classValue}
//                                         onChange={(e) => setClassValue(e.target.value)}
//                                         displayEmpty
//                                         variant="outlined"
//                                         sx={{ bgcolor: 'white', width: '290px' }}
//                                     >
//                                         <MenuItem value="" disabled>
//                                             Select Class
//                                         </MenuItem>
//                                         <MenuItem value="1">Class 1</MenuItem>
//                                         <MenuItem value="2">Class 2</MenuItem>
//                                         <MenuItem value="3">Class 3</MenuItem>
//                                     </Select>
//                                 </FormControl>
//                             </Box>
//                         </Grid>
//                         <Grid item xs={12} sm={6}>
//                             <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//                                 <InputLabel sx={{ minWidth: '100px', fontWeight: 'bold', textAlign: 'left' }}>Section:</InputLabel>
//                                 <FormControl fullWidth>
//                                     <Select
//                                         value={sectionValue}
//                                         onChange={(e) => setSectionValue(e.target.value)}
//                                         displayEmpty
//                                         variant="outlined"
//                                         sx={{ bgcolor: 'white', width: '290px' }}
//                                     >
//                                         <MenuItem value="" disabled>
//                                             Select Section
//                                         </MenuItem>
//                                         <MenuItem value="A">Section A</MenuItem>
//                                         <MenuItem value="B">Section B</MenuItem>
//                                         <MenuItem value="C">Section C</MenuItem>
//                                     </Select>
//                                 </FormControl>
//                             </Box>
//                         </Grid>
//                     </Grid>
//                     <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', direction: 'row' }}>
//                         <InputLabel sx={{ minWidth: '100px', fontWeight: 'bold', textAlign: 'left' }}>Subject:</InputLabel>
//                         <InputLabel sx={{ minWidth: '100px', fontWeight: 'bold', textAlign: 'left', mr: '10px' }}>
//                             Upload Files (PDF, JPEG, PNG, JPG):
//                         </InputLabel>
//                     </Box>
//                     {/* Subject Selection */}
//                     <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
//                         <FormControl fullWidth>
//                             <Select
//                                 value={subjectValue}
//                                 onChange={(e) => setSubjectValue(e.target.value)}
//                                 displayEmpty
//                                 variant="outlined"
//                                 sx={{ bgcolor: 'white' }}
//                             >
//                                 <MenuItem value="" disabled>
//                                     Select Subject
//                                 </MenuItem>
//                                 <MenuItem value="Math">Mathematics</MenuItem>
//                                 <MenuItem value="Science">Science</MenuItem>
//                                 <MenuItem value="English">English</MenuItem>
//                             </Select>
//                         </FormControl>
//                         <TextField
//                             value={file ? file.name : 'No file chosen'}
//                             variant="outlined"
//                             fullWidth
//                             sx={{ bgcolor: 'white' }}
//                             InputProps={{
//                                 readOnly: true,
//                                 startAdornment: (
//                                     <Button
//                                         variant="contained"
//                                         component="label"
//                                         sx={{ textTransform: 'none', bgcolor: '#F0F0F0', color: 'black', '&:hover': { bgcolor: '#E0E0E0' }, mr: 1, ml: '-10px' }}
//                                     >
//                                         Choose File
//                                         <input
//                                             type="file"
//                                             hidden
//                                             accept=".pdf,.jpeg,.png,.jpg"
//                                             onChange={handleFileChange}
//                                             ref={fileInputRef}
//                                         />
//                                     </Button>
//                                 ),
//                             }}
//                             onClick={handleFileTextFieldClick}
//                         />
//                     </Box>

//                     {/* Creation Date and Submission Date in One Row */}
//                     <Grid container spacing={2}>
//                         <Grid item xs={12} sm={6}>
//                             <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//                                 <InputLabel sx={{ minWidth: '290px', fontWeight: 'bold', textAlign: 'left' }}>Creation Date:</InputLabel>
//                                 <LocalizationProvider dateAdapter={AdapterDayjs}>
//                                     <DatePicker
//                                         value={creationDate}
//                                         onChange={(newValue) => setCreationDate(newValue)}
//                                         slotProps={{ textField: { variant: 'outlined', sx: { bgcolor: 'white' } } }}
//                                         format="DD-MM-YYYY"
//                                     />
//                                 </LocalizationProvider>
//                             </Box>
//                         </Grid>
//                         <Grid item xs={12} sm={6}>
//                             <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
//                                 <InputLabel sx={{ minWidth: '290px', fontWeight: 'bold', textAlign: 'left' }}>Submission Date:</InputLabel>
//                                 <LocalizationProvider dateAdapter={AdapterDayjs}>
//                                     <DatePicker
//                                         value={submissionDate}
//                                         onChange={(newValue) => setSubmissionDate(newValue)}
//                                         slotProps={{ textField: { variant: 'outlined', sx: { bgcolor: 'white' } } }}
//                                         format="DD-MM-YYYY"
//                                     />
//                                 </LocalizationProvider>
//                             </Box>
//                         </Grid>
//                     </Grid>

//                     {/* Details Section with Two TextFields in a Row */}
//                     <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//                         <InputLabel sx={{ minWidth: '100px', mt: 1, textAlign: 'left', fontWeight: 'bold' }}>Details:</InputLabel>
//                         <Grid container spacing={2}>
//                             <Grid item xs={12} sm={6}>
//                                 <TextField
//                                     multiline
//                                     rows={3}
//                                     fullWidth
//                                     placeholder="Enter assignment details"
//                                     variant="outlined"
//                                     sx={{ bgcolor: 'white', width: '600px' }}
//                                 />
//                             </Grid>
//                         </Grid>
//                     </Box>

//                     {/* Create Assignment Button */}
//                     <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
//                         <Button variant="contained" color="primary">
//                             Create Assignment
//                         </Button>
//                     </Box>
//                 </Box>
//             </Box>
//         </Box>
//     );
// }

import React, { useRef, useEffect } from 'react';
import { Box, Button, Typography, TextField, InputLabel, FormControl, Select, MenuItem, Grid } from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import LeftSidebar from './LeftSidebar';
import Header from './Header';
import dayjs from 'dayjs';

export default function CreateAssignment() {
    const [classValue, setClassValue] = React.useState('');
    const [sectionValue, setSectionValue] = React.useState('');
    const [subjectValue, setSubjectValue] = React.useState('');
    const [creationDate, setCreationDate] = React.useState(dayjs()); // Set to current date
    const [submissionDate, setSubmissionDate] = React.useState(dayjs().add(7, 'day')); // Set to one week from now
    const [file, setFile] = React.useState(null);
    const fileInputRef = useRef(null);

    // Update submissionDate when creationDate changes
    useEffect(() => {
        if (creationDate) {
            setSubmissionDate(creationDate.add(7, 'day'));
        } else {
            setSubmissionDate(null);
        }
    }, [creationDate]);

    const handleFileChange = (event) => {
        setFile(event.target.files[0]);
    };

    const handleClear = () => {
        setClassValue('');
        setSectionValue('');
        setSubjectValue('');
        setCreationDate(dayjs()); // Reset to current date
        setSubmissionDate(dayjs().add(7, 'day')); // Reset to one week from now
        setFile(null);
    };

    const handleFileTextFieldClick = () => {
        fileInputRef.current.click();
    };

    return (
        <Box sx={{ p: 0, m: 0, width: '100%', minHeight: '100vh', bgcolor: 'white' }}>
            <LeftSidebar />
            <Box
                className="dashboard"
                sx={{
                    mt: '0px', // Match Header height
                    width: { xs: '100%', lg: '80%' }, // Adjust for LeftSidebar
                    height: '800px',
                    minHeight: 'calc(100vh - 50px)', // Match Header height
                    bgcolor: '#fdede0',
                    position: 'relative',
                    right: '0px',
                    marginLeft: { xs: 0, lg: '250px' }, // Match LeftSidebar width
                    padding: { xs: '0 10px', lg: '0 20px' },
                    overflowY: 'auto', // Enable scrolling if needed
                    overflowX: 'hidden',
                    // boxSizing: 'border-box',
                }}
            >
                <Header />
                <Box
                    sx={{
                        width: { xs: '90%', sm: '600px' },
                        height: 'auto',
                        minHeight: '500px',
                        background: 'linear-gradient(135deg, #f6d365, #fda085)',
                        boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
                        borderRadius: '8px',
                        p: 3,
                        mt: 4,
                        mx: 'auto',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                        overflowY: 'auto',
                    }}
                >
                    <Typography variant="h5" align="center" sx={{ fontWeight: 'bold', mb: 2 }}>
                        Create Assignment
                    </Typography>

                    {/* Class and Section in One Row */}
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <InputLabel sx={{ minWidth: '100px', fontWeight: 'bold', textAlign: 'left' }}>Class:</InputLabel>
                                <FormControl fullWidth>
                                    <Select
                                        value={classValue}
                                        onChange={(e) => setClassValue(e.target.value)}
                                        displayEmpty
                                        variant="outlined"
                                        sx={{ bgcolor: 'white', width: '290px' }}
                                    >
                                        <MenuItem value="" disabled>
                                            Select Class
                                        </MenuItem>
                                        <MenuItem value="1">Class 1</MenuItem>
                                        <MenuItem value="2">Class 2</MenuItem>
                                        <MenuItem value="3">Class 3</MenuItem>
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <InputLabel sx={{ minWidth: '100px', fontWeight: 'bold', textAlign: 'left' }}>Section:</InputLabel>
                                <FormControl fullWidth>
                                    <Select
                                        value={sectionValue}
                                        onChange={(e) => setSectionValue(e.target.value)}
                                        displayEmpty
                                        variant="outlined"
                                        sx={{ bgcolor: 'white', width: '290px' }}
                                    >
                                        <MenuItem value="" disabled>
                                            Select Section
                                        </MenuItem>
                                        <MenuItem value="A">Section A</MenuItem>
                                        <MenuItem value="B">Section B</MenuItem>
                                        <MenuItem value="C">Section C</MenuItem>
                                    </Select>
                                </FormControl>
                            </Box>
                        </Grid>
                    </Grid>

                    {/* Subject and File Upload */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', direction: 'row' }}>
                        <InputLabel sx={{ minWidth: '100px', fontWeight: 'bold', textAlign: 'left' }}>Subject:</InputLabel>
                        <InputLabel sx={{ minWidth: '100px', fontWeight: 'bold', textAlign: 'left', mr: '10px' }}>
                            Upload Files (PDF, JPEG, PNG, JPG):
                        </InputLabel>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                        <FormControl fullWidth>
                            <Select
                                value={subjectValue}
                                onChange={(e) => setSubjectValue(e.target.value)}
                                displayEmpty
                                variant="outlined"
                                sx={{ bgcolor: 'white' }}
                            >
                                <MenuItem value="" disabled>
                                    Select Subject
                                </MenuItem>
                                <MenuItem value="Math">Mathematics</MenuItem>
                                <MenuItem value="Science">Science</MenuItem>
                                <MenuItem value="English">English</MenuItem>
                            </Select>
                        </FormControl>
                        <TextField
                            value={file ? file.name : 'No file chosen'}
                            variant="outlined"
                            fullWidth
                            sx={{ bgcolor: 'white' }}
                            InputProps={{
                                readOnly: true,
                                startAdornment: (
                                    <Button
                                        variant="contained"
                                        component="label"
                                        sx={{ textTransform: 'none', bgcolor: '#F0F0F0', color: 'black', '&:hover': { bgcolor: '#E0E0E0' }, mr: 1, ml: '-10px' }}
                                    >
                                        Choose File
                                        <input
                                            type="file"
                                            hidden
                                            accept=".pdf,.jpeg,.png,.jpg"
                                            onChange={handleFileChange}
                                            ref={fileInputRef}
                                        />
                                    </Button>
                                ),
                            }}
                            onClick={handleFileTextFieldClick}
                        />
                    </Box>

                    {/* Creation Date and Submission Date */}
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <InputLabel sx={{ minWidth: '290px', fontWeight: 'bold', textAlign: 'left' }}>Creation Date:</InputLabel>
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DatePicker
                                        value={creationDate}
                                        onChange={(newValue) => setCreationDate(newValue)}
                                        slotProps={{ textField: { variant: 'outlined', sx: { bgcolor: 'white' } } }}
                                        format="DD-MM-YYYY"
                                    />
                                </LocalizationProvider>
                            </Box>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <InputLabel sx={{ minWidth: '290px', fontWeight: 'bold', textAlign: 'left' }}>Submission Date:</InputLabel>
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DatePicker
                                        value={submissionDate}
                                        onChange={(newValue) => setSubmissionDate(newValue)}
                                        slotProps={{ textField: { variant: 'outlined', sx: { bgcolor: 'white' } } }}
                                        format="DD-MM-YYYY"
                                    />
                                </LocalizationProvider>
                            </Box>
                        </Grid>
                    </Grid>

                    {/* Details Section */}
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <InputLabel sx={{ minWidth: '100px', mt: 1, textAlign: 'left', fontWeight: 'bold' }}>Details:</InputLabel>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    multiline
                                    rows={3}
                                    fullWidth
                                    placeholder="Enter assignment details"
                                    variant="outlined"
                                    sx={{ bgcolor: 'white', width: '600px' }}
                                />
                            </Grid>
                        </Grid>
                    </Box>

                    {/* Create Assignment Button */}
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                        <Button variant="contained" color="primary">
                            Create Assignment
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
