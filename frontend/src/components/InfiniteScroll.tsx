import React, { useCallback, useEffect, useRef } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useThrottle, useIntersectionObserver } from '../hooks/useEventHandlers';
import { logger } from '../utils/logger';

interface InfiniteScrollProps {
  onLoadMore: () => Promise<void>;
  hasMore: boolean;
  isLoading: boolean;
  children: React.ReactNode;
  threshold?: number;
  throttleTime?: number;
}

export const InfiniteScroll: React.FC<InfiniteScrollProps> = ({
  onLoadMore,
  hasMore,
  isLoading,
  children,
  threshold = 0.5,
  throttleTime = 200,
}) => {
  const loadingRef = useRef<HTMLDivElement>(null);
  const isInitialLoad = useRef(true);

  // Throttled load more handler
  const throttledLoadMore = useThrottle(
    useCallback(async () => {
      if (!hasMore || isLoading) return;

      try {
        logger.debug('Loading more items');
        await onLoadMore();
      } catch (error) {
        logger.error('Error loading more items', { error });
      }
    }, [hasMore, isLoading, onLoadMore]),
    throttleTime
  );

  // Intersection observer callback
  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (entry.isIntersecting && hasMore && !isLoading) {
        throttledLoadMore();
      }
    },
    [hasMore, isLoading, throttledLoadMore]
  );

  // Setup intersection observer
  const observerRef = useIntersectionObserver(handleIntersection, {
    threshold,
    rootMargin: '100px',
  });

  // Initial load
  useEffect(() => {
    if (isInitialLoad.current && hasMore && !isLoading) {
      isInitialLoad.current = false;
      throttledLoadMore();
    }
  }, [hasMore, isLoading, throttledLoadMore]);

  return (
    <Box sx={{ width: '100%' }}>
      {children}
      {hasMore && (
        <Box
          ref={(el) => {
            observerRef.current = el;
            loadingRef.current = el;
          }}
          sx={{
            display: 'flex',
            justifyContent: 'center',
            padding: 2,
            minHeight: 60,
          }}
        >
          {isLoading && <CircularProgress size={24} />}
        </Box>
      )}
    </Box>
  );
}; 