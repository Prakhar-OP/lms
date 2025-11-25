import { useCallback, useRef, useEffect } from 'react';
import { logger } from '../utils/logger';
import { useApiQuery } from '../hooks/useApiQuery.ts';

// Debounce hook
export function useDebounce<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  return useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  );
}

// Throttle hook
export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  limit: number
): (...args: Parameters<T>) => void {
  const lastRun = useRef<number>(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  return useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now();

      if (now - lastRun.current >= limit) {
        callback(...args);
        lastRun.current = now;
      } else {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
          callback(...args);
          lastRun.current = Date.now();
        }, limit - (now - lastRun.current));
      }
    },
    [callback, limit]
  );
}

// Event delegation hook
export function useEventDelegation<T extends HTMLElement>(
  eventType: string,
  selector: string,
  handler: (event: Event, element: Element) => void,
  options?: AddEventListenerOptions
) {
  const containerRef = useRef<T>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleEvent = (event: Event) => {
      const target = event.target as Element;
      const element = target.closest(selector);
      
      if (element && container.contains(element)) {
        handler(event, element);
      }
    };

    container.addEventListener(eventType, handleEvent, options);
    
    return () => {
      container.removeEventListener(eventType, handleEvent, options);
    };
  }, [eventType, selector, handler, options]);

  return containerRef;
}

// Click outside hook
export function useClickOutside<T extends HTMLElement>(
  handler: (event: MouseEvent) => void
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        handler(event);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [handler]);

  return ref;
}

// Keyboard event hook
export function useKeyboardEvent(
  key: string,
  handler: (event: KeyboardEvent) => void,
  options?: {
    ctrlKey?: boolean;
    shiftKey?: boolean;
    altKey?: boolean;
    metaKey?: boolean;
  }
) {
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (
        event.key === key &&
        (!options?.ctrlKey || event.ctrlKey) &&
        (!options?.shiftKey || event.shiftKey) &&
        (!options?.altKey || event.altKey) &&
        (!options?.metaKey || event.metaKey)
      ) {
        handler(event);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [key, handler, options]);
}

// Resize observer hook
export function useResizeObserver<T extends HTMLElement>(
  callback: (entries: ResizeObserverEntry[]) => void
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new ResizeObserver((entries) => {
      callback(entries);
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [callback]);

  return ref;
}

// Intersection observer hook
export function useIntersectionObserver<T extends HTMLElement>(
  callback: (entries: IntersectionObserverEntry[]) => void,
  options?: IntersectionObserverInit
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver((entries) => {
      callback(entries);
    }, options);

    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [callback, options]);

  return ref;
} 