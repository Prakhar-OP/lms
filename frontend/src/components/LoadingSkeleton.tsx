import React from 'react';
import { Skeleton, Box, Card, CardContent, Grid } from '@mui/material';

interface LoadingSkeletonProps {
  variant?: 'card' | 'list' | 'table';
  count?: number;
}

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  variant = 'card',
  count = 1,
}) => {
  const renderCardSkeleton = () => (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Skeleton variant="text" width="60%" height={32} />
        <Skeleton variant="text" width="40%" height={24} sx={{ mt: 1 }} />
        <Skeleton variant="text" width="80%" height={20} sx={{ mt: 1 }} />
        <Skeleton variant="text" width="70%" height={20} sx={{ mt: 0.5 }} />
      </CardContent>
    </Card>
  );

  const renderListSkeleton = () => (
    <Box sx={{ width: '100%' }}>
      <Skeleton variant="text" width="100%" height={40} />
      <Skeleton variant="text" width="100%" height={40} />
      <Skeleton variant="text" width="100%" height={40} />
      <Skeleton variant="text" width="100%" height={40} />
    </Box>
  );

  const renderTableSkeleton = () => (
    <Box sx={{ width: '100%' }}>
      <Grid container spacing={2}>
        {[...Array(6)].map((_, index) => (
          <Grid item xs={12} key={index}>
            <Skeleton variant="rectangular" height={48} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  const renderSkeletons = () => {
    switch (variant) {
      case 'card':
        return [...Array(count)].map((_, index) => (
          <Box key={index}>{renderCardSkeleton()}</Box>
        ));
      case 'list':
        return renderListSkeleton();
      case 'table':
        return renderTableSkeleton();
      default:
        return renderCardSkeleton();
    }
  };

  return <Box sx={{ width: '100%' }}>{renderSkeletons()}</Box>;
};

export default LoadingSkeleton; 