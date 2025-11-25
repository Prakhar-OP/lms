import { QueryClient } from 'react-query';
import { errorMiddleware } from './errorMiddleware';
import { logger } from './logger';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        if (failureCount < 3) {
          return true;
        }
        return false;
      },
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      onError: (error) => {
        errorMiddleware.handleError(error, { source: 'react-query' });
      },
    },
    mutations: {
      onError: (error) => {
        errorMiddleware.handleError(error, { source: 'react-query-mutation' });
      },
    },
  },
});

// Query keys
export const queryKeys = {
  auth: {
    user: 'auth-user',
    profile: 'auth-profile',
  },
  students: {
    all: 'students',
    details: (id: string) => ['student', id],
    courses: (id: string) => ['student-courses', id],
  },
  courses: {
    all: 'courses',
    details: (id: string) => ['course', id],
    students: (id: string) => ['course-students', id],
  },
  assignments: {
    all: 'assignments',
    details: (id: string) => ['assignment', id],
    submissions: (id: string) => ['assignment-submissions', id],
  },
  events: {
    all: 'events',
    details: (id: string) => ['event', id],
    calendar: 'events-calendar',
  },
} as const;

// Cache invalidation helpers
export const invalidateQueries = {
  auth: () => {
    queryClient.invalidateQueries(queryKeys.auth.user);
    queryClient.invalidateQueries(queryKeys.auth.profile);
  },
  student: (id?: string) => {
    if (id) {
      queryClient.invalidateQueries(queryKeys.students.details(id));
      queryClient.invalidateQueries(queryKeys.students.courses(id));
    }
    queryClient.invalidateQueries(queryKeys.students.all);
  },
  course: (id?: string) => {
    if (id) {
      queryClient.invalidateQueries(queryKeys.courses.details(id));
      queryClient.invalidateQueries(queryKeys.courses.students(id));
    }
    queryClient.invalidateQueries(queryKeys.courses.all);
  },
  assignment: (id?: string) => {
    if (id) {
      queryClient.invalidateQueries(queryKeys.assignments.details(id));
      queryClient.invalidateQueries(queryKeys.assignments.submissions(id));
    }
    queryClient.invalidateQueries(queryKeys.assignments.all);
  },
  event: (id?: string) => {
    if (id) {
      queryClient.invalidateQueries(queryKeys.events.details(id));
    }
    queryClient.invalidateQueries(queryKeys.events.all);
    queryClient.invalidateQueries(queryKeys.events.calendar);
  },
}; 