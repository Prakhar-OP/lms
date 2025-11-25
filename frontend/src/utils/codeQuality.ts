import { logger } from './logger';

/**
 * Performance metrics interface
 */
export interface PerformanceMetrics {
  renderTime: number;
  memoryUsage: number;
  componentSize: number;
  reRenderCount: number;
}

/**
 * Code quality metrics interface
 */
export interface CodeQualityMetrics {
  complexity: number;
  maintainability: number;
  testCoverage: number;
  documentation: number;
}

/**
 * Code quality manager class
 */
export class CodeQualityManager {
  private static instance: CodeQualityManager;
  private metrics: Map<string, PerformanceMetrics> = new Map();
  private qualityMetrics: Map<string, CodeQualityMetrics> = new Map();

  private constructor() {}

  /**
   * Get singleton instance
   */
  public static getInstance(): CodeQualityManager {
    if (!CodeQualityManager.instance) {
      CodeQualityManager.instance = new CodeQualityManager();
    }
    return CodeQualityManager.instance;
  }

  /**
   * Measure component performance
   */
  public measurePerformance(
    componentName: string,
    startTime: number,
    endTime: number
  ): void {
    const renderTime = endTime - startTime;
    const currentMetrics = this.metrics.get(componentName) || {
      renderTime: 0,
      memoryUsage: 0,
      componentSize: 0,
      reRenderCount: 0,
    };

    this.metrics.set(componentName, {
      ...currentMetrics,
      renderTime: (currentMetrics.renderTime + renderTime) / 2,
      reRenderCount: currentMetrics.reRenderCount + 1,
    });

    logger.debug('Performance metrics updated', {
      component: componentName,
      metrics: this.metrics.get(componentName),
    });
  }

  /**
   * Update code quality metrics
   */
  public updateQualityMetrics(
    componentName: string,
    metrics: Partial<CodeQualityMetrics>
  ): void {
    const currentMetrics = this.qualityMetrics.get(componentName) || {
      complexity: 0,
      maintainability: 0,
      testCoverage: 0,
      documentation: 0,
    };

    this.qualityMetrics.set(componentName, {
      ...currentMetrics,
      ...metrics,
    });

    logger.debug('Quality metrics updated', {
      component: componentName,
      metrics: this.qualityMetrics.get(componentName),
    });
  }

  /**
   * Get performance report
   */
  public getPerformanceReport(): Record<string, PerformanceMetrics> {
    return Object.fromEntries(this.metrics);
  }

  /**
   * Get quality report
   */
  public getQualityReport(): Record<string, CodeQualityMetrics> {
    return Object.fromEntries(this.qualityMetrics);
  }
}

/**
 * Performance measurement decorator
 */
export function MeasurePerformance() {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
      const startTime = performance.now();
      const result = originalMethod.apply(this, args);
      const endTime = performance.now();

      const manager = CodeQualityManager.getInstance();
      manager.measurePerformance(
        target.constructor.name,
        startTime,
        endTime
      );

      return result;
    };

    return descriptor;
  };
}

/**
 * Code quality decorator
 */
export function EnforceQuality(metrics: Partial<CodeQualityMetrics>) {
  return function (target: any) {
    const manager = CodeQualityManager.getInstance();
    manager.updateQualityMetrics(target.name, metrics);
    return target;
  };
}

/**
 * Performance monitoring hook
 */
export function usePerformanceMonitoring(componentName: string) {
  const startTime = React.useRef(performance.now());
  const renderCount = React.useRef(0);

  React.useEffect(() => {
    const endTime = performance.now();
    const manager = CodeQualityManager.getInstance();
    manager.measurePerformance(componentName, startTime.current, endTime);
    renderCount.current += 1;
    startTime.current = performance.now();
  });
}

/**
 * Code quality monitoring hook
 */
export function useCodeQualityMonitoring(
  componentName: string,
  metrics: Partial<CodeQualityMetrics>
) {
  React.useEffect(() => {
    const manager = CodeQualityManager.getInstance();
    manager.updateQualityMetrics(componentName, metrics);
  }, [componentName, metrics]);
}

// Example usage:
/*
@EnforceQuality({
  complexity: 0.8,
  maintainability: 0.9,
  testCoverage: 0.85,
  documentation: 0.95,
})
class MyComponent extends React.Component {
  @MeasurePerformance()
  render() {
    // Component rendering logic
  }
}

function FunctionalComponent() {
  usePerformanceMonitoring('FunctionalComponent');
  useCodeQualityMonitoring('FunctionalComponent', {
    complexity: 0.9,
    maintainability: 0.95,
  });
  
  return <div>Component content</div>;
}
*/ 