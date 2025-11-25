import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { logger } from '../utils/logger';

export const validateRequest = (schema: z.ZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // Validate request body
      if (Object.keys(req.body).length > 0) {
        req.body = await schema.parseAsync(req.body);
      }

      // Validate request query
      if (Object.keys(req.query).length > 0) {
        req.query = await schema.parseAsync(req.query);
      }

      // Validate request params
      if (Object.keys(req.params).length > 0) {
        req.params = await schema.parseAsync(req.params);
      }

      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = error.errors.map((err) => ({
          path: err.path.join('.'),
          message: err.message,
        }));

        logger.warn('Validation failed', { errors });
        
        res.status(400).json({
          success: false,
          errors,
        });
        return;
      }

      logger.error('Validation error', { error });
      next(error);
    }
  };
};

// Common validation schemas
export const commonSchemas = {
  id: z.string().uuid(),
  email: z.string().email(),
  password: z.string().min(8).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
  date: z.string().datetime(),
  pagination: z.object({
    page: z.number().int().min(1).default(1),
    limit: z.number().int().min(1).max(100).default(10),
  }),
};

// User validation schemas
export const userSchemas = {
  create: z.object({
    email: commonSchemas.email,
    password: commonSchemas.password,
    firstName: z.string().min(2),
    lastName: z.string().min(2),
    phone: z.string().regex(/^\+?[\d\s-]{10,}$/).optional(),
    role: z.enum(['student', 'teacher', 'admin']),
  }),
  update: z.object({
    firstName: z.string().min(2).optional(),
    lastName: z.string().min(2).optional(),
    phone: z.string().regex(/^\+?[\d\s-]{10,}$/).optional(),
    role: z.enum(['student', 'teacher', 'admin']).optional(),
  }),
  login: z.object({
    email: commonSchemas.email,
    password: z.string(),
  }),
};

// Course validation schemas
export const courseSchemas = {
  create: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    startDate: commonSchemas.date,
    endDate: commonSchemas.date,
    maxStudents: z.number().int().min(1).max(100),
    price: z.number().min(0),
  }),
  update: z.object({
    title: z.string().min(3).optional(),
    description: z.string().min(10).optional(),
    startDate: commonSchemas.date.optional(),
    endDate: commonSchemas.date.optional(),
    maxStudents: z.number().int().min(1).max(100).optional(),
    price: z.number().min(0).optional(),
  }),
};

// Assignment validation schemas
export const assignmentSchemas = {
  create: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    dueDate: commonSchemas.date,
    maxScore: z.number().min(0).max(100),
    courseId: commonSchemas.id,
  }),
  update: z.object({
    title: z.string().min(3).optional(),
    description: z.string().min(10).optional(),
    dueDate: commonSchemas.date.optional(),
    maxScore: z.number().min(0).max(100).optional(),
  }),
};

// Event validation schemas
export const eventSchemas = {
  create: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    startTime: commonSchemas.date,
    endTime: commonSchemas.date,
    location: z.string().min(3),
    maxAttendees: z.number().int().min(1).optional(),
  }),
  update: z.object({
    title: z.string().min(3).optional(),
    description: z.string().min(10).optional(),
    startTime: commonSchemas.date.optional(),
    endTime: commonSchemas.date.optional(),
    location: z.string().min(3).optional(),
    maxAttendees: z.number().int().min(1).optional(),
  }),
}; 