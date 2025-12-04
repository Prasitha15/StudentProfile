import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Grid,
  Alert,
  Snackbar,
  Divider
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import './styles/Form.css';

const Form = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    degree: '',
    branch: '',
    semesterGPA: { sem1: '', sem2: '', sem3: '', sem4: '' },
    schoolName: '',
    class11Percent: '',
    class12Percent: ''
  });

  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  useEffect(() => {
    const savedData = localStorage.getItem('studentProfile');
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setFormData(parsedData);
    }
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.degree.trim()) newErrors.degree = 'Degree is required';
    if (!formData.branch.trim()) newErrors.branch = 'Branch is required';
    if (!formData.schoolName.trim()) newErrors.schoolName = 'School name is required';

    Object.keys(formData.semesterGPA).forEach(sem => {
      const gpa = formData.semesterGPA[sem];
      if (gpa === '' || isNaN(gpa) || gpa < 0 || gpa > 10) {
        newErrors[`sem${sem.charAt(sem.length-1)}`] = 'GPA must be between 0 and 10';
      }
    });

    
    if (!formData.class11Percent || isNaN(formData.class11Percent) || formData.class11Percent < 0 || formData.class11Percent > 100) {
      newErrors.class11Percent = 'Percentage must be between 0 and 100';
    }
    if (!formData.class12Percent || isNaN(formData.class12Percent) || formData.class12Percent < 0 || formData.class12Percent > 100) {
      newErrors.class12Percent = 'Percentage must be between 0 and 100';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('sem')) {
      setFormData(prev => ({
        ...prev,
        semesterGPA: {
          ...prev.semesterGPA,
          [name]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validatePercentageInput = (e, fieldName) => {
    const { value } = e.target;
        if (value === '' || /^\d*\.?\d*$/.test(value)) {
      return true;
    }
    
    if (/[a-zA-Z]/.test(value)) {
      window.alert(`Invalid input for ${fieldName}!\n\nPlease enter only numbers (0-100).`);
      
      e.target.value = value.replace(/[^0-9.]/g, '');
      return false;
    }
    
    return true;
  };

  const handleClass11Change = (e) => {
    if (validatePercentageInput(e, 'Class 11 Percentage')) {
      handleChange(e);
    }
  };

  const handleClass12Change = (e) => {
    if (validatePercentageInput(e, 'Class 12 Percentage')) {
      handleChange(e);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (/[a-zA-Z]/.test(formData.class11Percent)) {
      window.alert('Invalid input for Class 11 Percentage!\n\nPlease enter only numbers (0-100).');
      return;
    }
    
    if (/[a-zA-Z]/.test(formData.class12Percent)) {
      window.alert('Invalid input for Class 12 Percentage!\n\nPlease enter only numbers (0-100).');
      return;
    }
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSnackbar({
        open: true,
        message: 'Please fix the errors in the form',
        severity: 'error'
      });
      return;
    }

    localStorage.setItem('studentProfile', JSON.stringify(formData));
    
    setSnackbar({
      open: true,
      message: 'Profile updated successfully!',
      severity: 'success'
    });

    setTimeout(() => {
      navigate('/home');
    }, 1500);
  };

  const handleClear = () => {
    setFormData({
      name: '',
      degree: '',
      branch: '',
      semesterGPA: { sem1: '', sem2: '', sem3: '', sem4: '' },
      schoolName: '',
      class11Percent: '',
      class12Percent: ''
    });
    
    setErrors({});
    
    setSnackbar({
      open: true,
      message: 'Form cleared successfully!',
      severity: 'info'
    });
  };

  const handleCancel = () => {
    navigate('/home');
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  return (
    <div className="form-page">
      <Typography 
        variant="h4" 
        gutterBottom 
        align="center" 
        sx={{ color: '#1976d2', mb: 4 }}
      >
        Update Profile Information
      </Typography>

      <Card sx={{ maxWidth: 800, margin: '0 auto', boxShadow: 3 }}>
        <CardContent sx={{ p: 4 }}>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="h6" sx={{ mb: 2, color: '#1976d2' }}>
                  Personal Information
                </Typography>
                <Divider sx={{ mb: 3 }} />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={!!errors.name}
                  helperText={errors.name}
                  required
                  variant="outlined"
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Degree"
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                  error={!!errors.degree}
                  helperText={errors.degree}
                  required
                  variant="outlined"
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Branch"
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  error={!!errors.branch}
                  helperText={errors.branch}
                  required
                  variant="outlined"
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="School Name"
                  name="schoolName"
                  value={formData.schoolName}
                  onChange={handleChange}
                  error={!!errors.schoolName}
                  helperText={errors.schoolName}
                  required
                  variant="outlined"
                />
              </Grid>

              <Grid item xs={12}>
                <Typography variant="h6" sx={{ mt: 2, mb: 2, color: '#1976d2' }}>
                  Semester GPA (Scale: 0-10)
                </Typography>
                <Divider sx={{ mb: 3 }} />
              </Grid>

              {['sem1', 'sem2', 'sem3', 'sem4'].map((sem) => (
                <Grid item xs={12} sm={6} md={3} key={sem}>
                  <TextField
                    fullWidth
                    label={sem.toUpperCase()}
                    name={sem}
                    type="number"
                    value={formData.semesterGPA[sem]}
                    onChange={handleChange}
                    error={!!errors[sem]}
                    helperText={errors[sem]}
                    required
                    inputProps={{ min: 0, max: 10, step: 0.1 }}
                    variant="outlined"
                  />
                </Grid>
              ))}

              <Grid item xs={12}>
                <Typography variant="h6" sx={{ mt: 2, mb: 2, color: '#1976d2' }}>
                  Academic Performance (%)
                </Typography>
                <Divider sx={{ mb: 3 }} />
             
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Class 11 Percentage"
                  name="class11Percent"
                  type="text" // Changed from "number" to "text" for better control
                  value={formData.class11Percent}
                  onChange={handleClass11Change}
                  error={!!errors.class11Percent}
                  helperText={errors.class11Percent}
                  required
                  inputProps={{ 
                    maxLength: 5,
                    pattern: "[0-9.]*",
                    inputMode: "decimal"
                  }}
                  variant="outlined"
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Class 12 Percentage"
                  name="class12Percent"
                  type="text" // Changed from "number" to "text" for better control
                  value={formData.class12Percent}
                  onChange={handleClass12Change}
                  error={!!errors.class12Percent}
                  helperText={errors.class12Percent}
                  required
                  inputProps={{ 
                    maxLength: 5,
                    pattern: "[0-9.]*",
                    inputMode: "decimal"
                  }}
                  variant="outlined"
                />
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3, gap: 2 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    sx={{ 
                      px: 6,
                      py: 1.5,
                      backgroundColor: '#1976d2',
                      '&:hover': {
                        backgroundColor: '#1565c0'
                      }
                    }}
                  >
                    Update Profile
                  </Button>
                  
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={handleCancel}
                    sx={{ 
                      px: 6,
                      py: 1.5 
                    }}
                  >
                    Cancel
                  </Button>

                  <Button
                    variant="outlined"
                    size="large"
                    onClick={handleClear}
                    sx={{ 
                      px: 6,
                      py: 1.5,
                      color: '#d32f2f',
                      borderColor: '#d32f2f',
                      '&:hover': {
                        borderColor: '#b71c1c',
                        backgroundColor: 'rgba(211, 47, 47, 0.04)'
                      }
                    }}
                  >
                    Clear
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity} 
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Form;