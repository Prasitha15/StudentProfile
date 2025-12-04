import React, { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Chip
} from '@mui/material';
import './styles/Home.css';

const Home = () => {
  const [studentData, setStudentData] = useState({
    name: 'Prasitha',
    degree: 'B.Tech',
    branch: 'Information Technology',
    semesterGPA: { sem1: 8.5, sem2: 9.0, sem3: 8.7, sem4: 9.2 },
    schoolName: 'S.B.O.A Matriculation and Higher Secondary School',
    class11Percent: 75,
    class12Percent: 76
  });

  useEffect(() => {
    const savedData = localStorage.getItem('studentProfile');
    if (savedData) {
      setStudentData(JSON.parse(savedData));
    }
  }, []);

  const tableData = [
    { field: 'Name', value: studentData.name },
    { field: 'Degree', value: studentData.degree },
    { field: 'Branch', value: studentData.branch },
    { 
      field: 'Semester GPA', 
      value: (
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label={`Sem1: ${studentData.semesterGPA.sem1}`} color="primary" variant="outlined" />
          <Chip label={`Sem2: ${studentData.semesterGPA.sem2}`} color="primary" variant="outlined" />
          <Chip label={`Sem3: ${studentData.semesterGPA.sem3}`} color="primary" variant="outlined" />
          <Chip label={`Sem4: ${studentData.semesterGPA.sem4}`} color="primary" variant="outlined" />
        </Box>
      )
    },
    { field: 'School Name', value: studentData.schoolName },
    { field: 'Class 11 %', value: `${studentData.class11Percent}%` },
    { field: 'Class 12 %', value: `${studentData.class12Percent}%` }
  ];

  return (
    <div className="home-page">
      <Typography variant="h4" gutterBottom align="center" sx={{ color: '#1976d2', mb: 4 }}>
        Student Profile Dashboard
      </Typography>
      
      <Card sx={{ maxWidth: 900, margin: '0 auto', boxShadow: 3 }}>
        <CardContent>
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                
              </TableHead>
              <TableBody>
                {tableData.map((row, index) => (
                  <TableRow 
                    key={row.field}
                    sx={{ 
                      '&:nth-of-type(odd)': { backgroundColor: '#f9f9f9' },
                      '&:last-child td, &:last-child th': { border: 0 }
                    }}
                  >
                    <TableCell 
                      component="th" 
                      scope="row"
                      sx={{ fontWeight: 'bold', width: '40%' }}
                    >
                      {row.field}
                    </TableCell>
                    <TableCell>{row.value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          
          <Typography 
            variant="body2" 
            sx={{ 
              mt: 3, 
              textAlign: 'center', 
              color: '#666',
              fontStyle: 'italic'
            }}
          >
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
};

export default Home;