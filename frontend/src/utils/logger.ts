import { ErrorLog } from './errorMiddleware';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  context?: Record<string, any>;
  stack?: string;
}

class Logger {
  private static instance: Logger;
  private logs: LogEntry[] = [];
  private readonly MAX_LOGS = 1000;

  private constructor() {}

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public debug(message: string, context?: Record<string, any>): void {
    this.log('debug', message, context);
  }

  public info(message: string, context?: Record<string, any>): void {
    this.log('info', message, context);
  }

  public warn(message: string, context?: Record<string, any>): void {
    this.log('warn', message, context);
  }

  public error(message: string, context?: Record<string, any>, stack?: string): void {
    this.log('error', message, context, stack);
  }

  public logError(errorLog: ErrorLog): void {
    this.error(
      errorLog.error instanceof Error ? errorLog.error.message : errorLog.error.message,
      errorLog.context,
      errorLog.stack
    );
  }

  private log(
    level: LogLevel,
    message: string,
    context?: Record<string, any>,
    stack?: string
  ): void {
    const logEntry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      context,
      stack,
    };

    this.addLog(logEntry);
    this.consoleLog(logEntry);
    this.sendToLoggingService(logEntry);
  }

  private addLog(logEntry: LogEntry): void {
    this.logs.push(logEntry);
    if (this.logs.length > this.MAX_LOGS) {
      this.logs.shift();
    }
  }

  private consoleLog(logEntry: LogEntry): void {
    const { level, message, context, stack } = logEntry;
    const logMessage = `[${level.toUpperCase()}] ${message}`;

    switch (level) {
      case 'debug':
        console.debug(logMessage, context || '');
        break;
      case 'info':
        console.info(logMessage, context || '');
        break;
      case 'warn':
        console.warn(logMessage, context || '');
        break;
      case 'error':
        console.error(logMessage, context || '', stack || '');
        break;
    }
  }

  private sendToLoggingService(logEntry: LogEntry): void {
    if (process.env.NODE_ENV === 'production') {
      // Example implementation for sending logs to a logging service
      // You would typically use a service like Sentry, LogRocket, or your own backend
      try {
        // Example: fetch('/api/logs', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(logEntry),
        // });
      } catch (error) {
        console.error('Failed to send log to logging service:', error);
      }
    }
  }

  public getLogs(): LogEntry[] {
    return [...this.logs];
  }

  public clearLogs(): void {
    this.logs = [];
  }

  public getLogsByLevel(level: LogLevel): LogEntry[] {
    return this.logs.filter(log => log.level === level);
  }
}

export const logger = Logger.getInstance(); 