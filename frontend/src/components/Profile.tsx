import React from 'react';
import { Box, Typography, Paper, Grid, Avatar, LinearProgress, Chip, List, ListItem, ListItemText, ListItemIcon, Divider, IconButton, Skeleton } from '@mui/material';
import { styled } from '@mui/system';
import { Doughnut, Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler
} from 'chart.js';
import {
  Cake as CakeIcon,
  School as SchoolIcon,
  LocationOn as LocationOnIcon,
  ChevronRight as ChevronRightIcon,
  Settings as SettingsIcon,
  Help as HelpIcon,
  Star as StarIcon,
  EmojiEvents as EmojiEventsIcon,
  CardGiftcard as CardGiftcardIcon,
  Redeem as RedeemIcon,
  MilitaryTech as MilitaryTechIcon,
  Grade as GradeIcon,
  Diamond as DiamondIcon,
  RocketLaunch as RocketLaunchIcon,
  WorkspacePremium as WorkspacePremiumIcon
} from '@mui/icons-material';
import { useApi } from '../hooks/useApi';
import { useNavigate } from 'react-router-dom';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler
);

// Define interfaces for the data structure
interface SoftSkill {
  name: string;
  value: number;
}

interface Interest {
  name: string;
  level: number;
  color: string;
}

interface Course {
  id: string;
  name: string;
  date: string;
}

interface Teacher {
  name: string;
  avatar: string;
}

interface Reward {
  icon: string; // Assuming icon names or URLs
  unlocked: boolean;
}

interface ProfileData {
  user: {
    name: string;
    username: string;
    avatar: string;
    dob: string;
    school: string;
    address: string;
    about: string;
  };
  softSkills: SoftSkill[];
  interests: Interest[];
  studyTime: {
    total: number;
    tatapMuka: number;
    daring: number;
  };
  ongoingCourses: Course[];
  teacherHistory: Teacher[];
  rewards: Reward[];
  guardian?: {
    name: string;
    username: string;
    avatar: string;
  };
}

// Helper function to map icon string to Material-UI icon component
const getRewardIconComponent = (iconName: string | undefined): React.ReactNode => {
  if (!iconName) return null;
  switch (iconName) {
    case 'StarIcon':
      return <StarIcon />;
    case 'EmojiEventsIcon':
      return <EmojiEventsIcon />;
    case 'CardGiftcardIcon':
      return <CardGiftcardIcon />;
    case 'RedeemIcon':
      return <RedeemIcon />;
    case 'MilitaryTechIcon':
      return <MilitaryTechIcon />;
    case 'GradeIcon':
      return <GradeIcon />;
    case 'DiamondIcon':
      return <DiamondIcon />;
    case 'RocketLaunchIcon':
      return <RocketLaunchIcon />;
    case 'WorkspacePremiumIcon':
        return <WorkspacePremiumIcon />;
    // Add more cases for other icon names from your backend
    default:
      return <CardGiftcardIcon />; // Default icon if name is not recognized
  }
};

// Styled components for consistency with the theme
const StyledPaper = styled(Paper)(({ theme }) => ({
  bgcolor: '#23222a', // Example background color matching Dashboard cards
  color: '#fff',
  borderRadius: 16,
  p: 3,
  height: '100%',
}));

const StyledHeader = styled(Typography)({
  color: '#fff',
  fontWeight: 700,
  mb: 2,
});

// Placeholder Data (replace with fetched data)
// const userData = { ... };
// const softSkills = [ ... ];
// const interests = [ ... ];
// const studyTimeData = { ... };
// const ongoingCourses = [ ... ];
// const teacherHistory = [ ... ];
// const rewards = [ ... ];
// const guardianData = { ... };

export default function Profile() {
  const { data, isLoading, error } = useApi<ProfileData>({
    endpoint: '/api/profile',
  });

  const navigate = useNavigate();

  const studyTimeChartData = {
    labels: ['Tatap Muka', 'Daring'],
    datasets: [
      {
        data: [data?.studyTime.tatapMuka || 0, data?.studyTime.daring || 0],
        backgroundColor: ['#7b2ff2', '#ff6b6b'],
        borderColor: ['#7b2ff2', '#ff6b6b'],
        borderWidth: 1,
      },
    ],
  };

  const studyTimeChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: '#fff'
        }
      },
    },
  };

  // Prepare data for Soft Skill Radar Chart
  const softSkillChartData = {
    labels: data?.softSkills.map(skill => skill.name) || [],
    datasets: [
      {
        label: 'Skill Level',
        data: data?.softSkills.map(skill => skill.value) || [],
        backgroundColor: 'rgba(123, 47, 242, 0.5)', // Example color matching theme
        borderColor: '#7b2ff2', // Example color matching theme
        pointBackgroundColor: '#7b2ff2',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#7b2ff2'
      },
    ],
  };

  const softSkillChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        angleLines: {
          color: '#555' // Color for grid lines
        },
        grid: {
          color: '#555' // Color for grid circles
        },
        pointLabels: {
          color: '#fff' // Color for labels (skill names)
        },
        suggestedMin: 0,
        suggestedMax: 100,
        ticks: {
          display: false // Hide numerical ticks
        }
      }
    },
    plugins: {
      legend: {
        display: false // Hide legend
      },
      tooltip: {
         callbacks: {
            label: function(context: any) {
               let label = context.dataset.label || '';
               if (label) {
                   label += ': ';
               }
               label += context.raw;
               return label;
            }
         }
      }
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ p: 2 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <StyledPaper elevation={4}><Skeleton variant="rectangular" height={300} /></StyledPaper>
          </Grid>
          <Grid item xs={12} md={8}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}><StyledPaper elevation={4}><Skeleton variant="rectangular" height={200} /></StyledPaper></Grid>
              <Grid item xs={12} md={6}><StyledPaper elevation={4}><Skeleton variant="rectangular" height={200} /></StyledPaper></Grid>
              <Grid item xs={12} md={6}><StyledPaper elevation={4}><Skeleton variant="rectangular" height={200} /></StyledPaper></Grid>
              <Grid item xs={12} md={6}><StyledPaper elevation={4}><Skeleton variant="rectangular" height={200} /></StyledPaper></Grid>
              <Grid item xs={12} md={6}><StyledPaper elevation={4}><Skeleton variant="rectangular" height={100} /></StyledPaper></Grid>
              <Grid item xs={12} md={6}><StyledPaper elevation={4}><Skeleton variant="rectangular" height={100} /></StyledPaper></Grid>
              <Grid item xs={12} md={6}><StyledPaper elevation={4}><Skeleton variant="rectangular" height={150} /></StyledPaper></Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 2 }}>
        <Typography color="error">Error loading profile data</Typography>
      </Box>
    );
  }

  // Use fetched data instead of placeholder data
  const profileData = data as ProfileData;

  return (
    <Box sx={{ p: 2 }}>
      <Grid container spacing={3}>
        {/* Left Column - User Info */}
        <Grid item xs={12} md={4}>
          <StyledPaper elevation={4}>
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Avatar
                src={profileData.user.avatar}
                alt={profileData.user.name}
                sx={{ width: 100, height: 100, mx: 'auto', mb: 2 }}
              />
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>{profileData.user.name}</Typography>
              <Typography variant="body2" sx={{ color: '#aaa' }}>@{profileData.user.username}</Typography>
            </Box>
            <Divider sx={{ bgcolor: '#555', my: 2 }} />
            <Box>
              <Typography variant="body2" sx={{ color: '#aaa', mb: 1 }}>About Me</Typography>
              <Typography variant="body1" sx={{ color: '#fff' }}>{profileData.user.about}</Typography>
            </Box>
          </StyledPaper>
        </Grid>

        {/* Right Column - Skills, Interests, etc. */}
        <Grid item xs={12} md={8}>
          <Grid container spacing={3}>
            {/* Soft Skill */}
            <Grid item xs={12} md={6}>
              <StyledPaper elevation={4}>
                <StyledHeader variant="h6">Soft Skill</StyledHeader>
                <Box sx={{ height: 200, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  {profileData.softSkills.length > 0 ? (
                     <Radar data={softSkillChartData} options={softSkillChartOptions} />
                  ) : (
                     <Typography>No Soft Skill data available</Typography>
                  )}
                </Box>
              </StyledPaper>
            </Grid>

            {/* Bidang Minat */}
            <Grid item xs={12} md={6}>
              <StyledPaper elevation={4}>
                <StyledHeader variant="h6">Bidang Minat</StyledHeader>
                <Box>
                  {profileData.interests.map((interest) => (
                    <Box key={interest.name} sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ color: '#fff', mb: 0.5 }}>{interest.name}</Typography>
                      <LinearProgress
                        variant="determinate"
                        value={interest.level}
                        sx={{
                          height: 10,
                          borderRadius: 5,
                          '& .MuiLinearProgress-bar': {
                            bgcolor: interest.color,
                          },
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              </StyledPaper>
            </Grid>

            {/* Waktu Belajar */}
            <Grid item xs={12} md={6}>
              <StyledPaper elevation={4}>
                <StyledHeader variant="h6">Waktu Belajar</StyledHeader>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box sx={{ width: 120, height: 120, mr: 3 }}>
                    <Doughnut data={studyTimeChartData} options={studyTimeChartOptions} />
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ color: '#fff' }}>Total: {profileData.studyTime.total} jam</Typography>
                    <Chip label={`Tatap Muka: ${profileData.studyTime.tatapMuka} jam`} sx={{ bgcolor: '#7b2ff2', color: '#fff', mt: 1 }} />
                    <Chip label={`Daring: ${profileData.studyTime.daring} jam`} sx={{ bgcolor: '#ff6b6b', color: '#fff', mt: 1, ml: 1 }} />
                  </Box>
                </Box>
              </StyledPaper>
            </Grid>

            {/* Sedang Berlangsung */}
            <Grid item xs={12} md={6}>
              <StyledPaper elevation={4}>
                <StyledHeader variant="h6">Sedang Berlangsung</StyledHeader>
                <List dense>
                  {profileData.ongoingCourses.map((course) => (
                    <ListItem
                      key={course.id}
                      secondaryAction={
                        <IconButton edge="end" aria-label="detail">
                          <ChevronRightIcon sx={{ color: '#fff' }} />
                        </IconButton>
                      }
                      onClick={() => navigate(`/courses/${course.id}`)}
                    >
                      <ListItemText primary={course.name} />
                    </ListItem>
                  ))}
                </List>
              </StyledPaper>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}