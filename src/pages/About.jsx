import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Container
} from '@mui/material';
import './styles/About.css';

const About = () => {
  const profileImage = "/images/Me.jpg";

  const bioText = `I am Prasitha, a passionate B.Tech Information Technology student with a strong interest in software development, system design, and emerging technologies. Throughout my academic journey, I have maintained consistent performance and continuously worked toward expanding my technical skills and practical knowledge.

I believe technology has the power to transform ideas into meaningful solutions, and I enjoy applying my learning to real-world problems. I take part in coding activities, projects, and learning-based challenges that allow me to collaborate, innovate, and grow.

Beyond academics, I enjoy exploring tech blogs, learning new tools, and participating in activities that sharpen my analytical thinking. Outside the technical space, I love playing chess, engaging in outdoor experiences, and maintaining a balanced lifestyle that fuels both creativity and productivity.

My goal is to continue developing my technical expertise and contribute to impactful projects that add value to society.`;

  return (
    <div className="about-page">
      <Container maxWidth="md">
        <Typography 
          variant="h4" 
          gutterBottom 
          align="center" 
          sx={{ color: '#1976d2', mb: 4 }}
        >
          About Me
        </Typography>
        
        <Card sx={{ boxShadow: 3, borderRadius: 3 }}>
          <CardContent sx={{ p: 4 }}>
            <Box 
              sx={{ 
                display: 'flex', 
                flexDirection: 'column',
                alignItems: 'center',
                mb: 4
              }}
            >
              <Avatar
                src={profileImage}
                alt="Prasitha's Profile"
                sx={{ 
                  width: 180, 
                  height: 180,
                  border: '4px solid #1976d2',
                  boxShadow: 3
                }}
                imgProps={{
                  onError: (e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80";
                  }
                }}
              />
              
              <Typography 
                variant="h5" 
                sx={{ 
                  mt: 3, 
                  fontWeight: 'bold',
                  color: '#333'
                }}
              >
                Prasitha
              </Typography>
              
              <Typography 
                variant="subtitle1" 
                sx={{ 
                  color: '#666',
                  mb: 3
                }}
              >
                B.Tech Information Technology Student
              </Typography>
            </Box>
            
            <Box 
              sx={{ 
                backgroundColor: '#f8f9fa',
                p: 3,
                borderRadius: 2,
                borderLeft: '4px solid #1976d2'
              }}
            >
              <Typography 
                variant="body1" 
                paragraph
                sx={{ 
                  lineHeight: 1.8,
                  textAlign: 'justify',
                  color: '#444'
                }}
              >
                {bioText}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
};

export default About;