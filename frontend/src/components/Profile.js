import React from 'react';
import { Box, Typography, Paper, Avatar, List, ListItem, ListItemText, ListItemIcon, Divider, Button, IconButton } from '@mui/material';
import { useAuth } from './AuthContext';
import EditIcon from '@mui/icons-material/Edit';
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import BadgeIcon from '@mui/icons-material/Badge';

const mockProfileData = {
  personalInfo: {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 9876543210',
    address: '123 College Street, City',
    dateOfBirth: '2000-01-01',
    studentId: 'STU2024001'
  },
  academicInfo: {
    course: 'B.Tech Computer Science',
    semester: '6th Semester',
    batch: '2022-2026',
    department: 'Computer Science & Engineering',
    cgpa: '8.5'
  }
};

export default function Profile() {
  const { user, logout } = useAuth();

  return (
    <Box sx={{ p: 2 }}>
      {/* Profile Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <Avatar
          sx={{
            width: 100,
            height: 100,
            bgcolor: '#7b2ff2',
            fontSize: '2rem',
            mr: 3
          }}
        >
          {mockProfileData.personalInfo.name.split(' ').map(n => n[0]).join('')}
        </Avatar>
        <Box>
          <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
            {mockProfileData.personalInfo.name}
          </Typography>
          <Typography variant="body1" sx={{ color: '#bbb' }}>
            {mockProfileData.academicInfo.course}
          </Typography>
          <Typography variant="body2" sx={{ color: '#7b2ff2' }}>
            {mockProfileData.personalInfo.studentId}
          </Typography>
          <Typography variant="body2" sx={{ color: '#fff', mt: 1 }}>
            Role: {user?.role ? user.role.replace('ROLE_', '') : 'N/A'}
          </Typography>
          <Button variant="outlined" color="secondary" sx={{ mt: 2 }} onClick={logout}>
            Logout
          </Button>
        </Box>
      </Box>

      {/* Personal Information */}
      <Typography variant="h6" sx={{ color: '#fff', mb: 2, display: 'flex', alignItems: 'center' }}>
        <PersonIcon sx={{ mr: 1 }} />
        Personal Information
      </Typography>
      <Paper sx={{ bgcolor: '#23222a', borderRadius: 4, mb: 3 }}>
        <List>
          <ListItem>
            <ListItemIcon>
              <EmailIcon sx={{ color: '#7b2ff2' }} />
            </ListItemIcon>
            <ListItemText
              primary="Email"
              secondary={mockProfileData.personalInfo.email}
              primaryTypographyProps={{ color: '#fff' }}
              secondaryTypographyProps={{ color: '#bbb' }}
            />
          </ListItem>
          <Divider component="li" sx={{ bgcolor: '#444' }} />
          <ListItem>
            <ListItemIcon>
              <PhoneIcon sx={{ color: '#7b2ff2' }} />
            </ListItemIcon>
            <ListItemText
              primary="Phone"
              secondary={mockProfileData.personalInfo.phone}
              primaryTypographyProps={{ color: '#fff' }}
              secondaryTypographyProps={{ color: '#bbb' }}
            />
          </ListItem>
          <Divider component="li" sx={{ bgcolor: '#444' }} />
          <ListItem>
            <ListItemIcon>
              <LocationOnIcon sx={{ color: '#7b2ff2' }} />
            </ListItemIcon>
            <ListItemText
              primary="Address"
              secondary={mockProfileData.personalInfo.address}
              primaryTypographyProps={{ color: '#fff' }}
              secondaryTypographyProps={{ color: '#bbb' }}
            />
          </ListItem>
          <Divider component="li" sx={{ bgcolor: '#444' }} />
          <ListItem>
            <ListItemIcon>
              <CalendarTodayIcon sx={{ color: '#7b2ff2' }} />
            </ListItemIcon>
            <ListItemText
              primary="Date of Birth"
              secondary={new Date(mockProfileData.personalInfo.dateOfBirth).toLocaleDateString()}
              primaryTypographyProps={{ color: '#fff' }}
              secondaryTypographyProps={{ color: '#bbb' }}
            />
          </ListItem>
        </List>
      </Paper>

      {/* Academic Information */}
      <Typography variant="h6" sx={{ color: '#fff', mb: 2, display: 'flex', alignItems: 'center' }}>
        <SchoolIcon sx={{ mr: 1 }} />
        Academic Information
      </Typography>
      <Paper sx={{ bgcolor: '#23222a', borderRadius: 4, mb: 3 }}>
        <List>
          <ListItem>
            <ListItemIcon>
              <BadgeIcon sx={{ color: '#7b2ff2' }} />
            </ListItemIcon>
            <ListItemText
              primary="Course"
              secondary={mockProfileData.academicInfo.course}
              primaryTypographyProps={{ color: '#fff' }}
              secondaryTypographyProps={{ color: '#bbb' }}
            />
          </ListItem>
          <Divider component="li" sx={{ bgcolor: '#444' }} />
          <ListItem>
            <ListItemIcon>
              <SchoolIcon sx={{ color: '#7b2ff2' }} />
            </ListItemIcon>
            <ListItemText
              primary="Department"
              secondary={mockProfileData.academicInfo.department}
              primaryTypographyProps={{ color: '#fff' }}
              secondaryTypographyProps={{ color: '#bbb' }}
            />
          </ListItem>
          <Divider component="li" sx={{ bgcolor: '#444' }} />
          <ListItem>
            <ListItemIcon>
              <CalendarTodayIcon sx={{ color: '#7b2ff2' }} />
            </ListItemIcon>
            <ListItemText
              primary="Semester"
              secondary={mockProfileData.academicInfo.semester}
              primaryTypographyProps={{ color: '#fff' }}
              secondaryTypographyProps={{ color: '#bbb' }}
            />
          </ListItem>
          <Divider component="li" sx={{ bgcolor: '#444' }} />
          <ListItem>
            <ListItemIcon>
              <BadgeIcon sx={{ color: '#7b2ff2' }} />
            </ListItemIcon>
            <ListItemText
              primary="Batch"
              secondary={mockProfileData.academicInfo.batch}
              primaryTypographyProps={{ color: '#fff' }}
              secondaryTypographyProps={{ color: '#bbb' }}
            />
          </ListItem>
          <Divider component="li" sx={{ bgcolor: '#444' }} />
          <ListItem>
            <ListItemIcon>
              <SchoolIcon sx={{ color: '#7b2ff2' }} />
            </ListItemIcon>
            <ListItemText
              primary="CGPA"
              secondary={mockProfileData.academicInfo.cgpa}
              primaryTypographyProps={{ color: '#fff' }}
              secondaryTypographyProps={{ color: '#bbb' }}
            />
          </ListItem>
        </List>
      </Paper>

      {/* Settings */}
      <Typography variant="h6" sx={{ color: '#fff', mb: 2, display: 'flex', alignItems: 'center' }}>
        <SettingsIcon sx={{ mr: 1 }} />
        Settings
      </Typography>
      <Paper sx={{ bgcolor: '#23222a', borderRadius: 4 }}>
        <List>
          <ListItem>
            <ListItemText
              primary="Edit Profile"
              primaryTypographyProps={{ color: '#fff' }}
            />
            <IconButton color="secondary">
              <EditIcon />
            </IconButton>
          </ListItem>
          <Divider component="li" sx={{ bgcolor: '#444' }} />
          <ListItem>
            <ListItemText
              primary="Change Password"
              primaryTypographyProps={{ color: '#fff' }}
            />
            <IconButton color="secondary">
              <EditIcon />
            </IconButton>
          </ListItem>
          <Divider component="li" sx={{ bgcolor: '#444' }} />
          <ListItem>
            <ListItemText
              primary="Notification Settings"
              primaryTypographyProps={{ color: '#fff' }}
            />
            <IconButton color="secondary">
              <EditIcon />
            </IconButton>
          </ListItem>
        </List>
      </Paper>
    </Box>
  );
} 