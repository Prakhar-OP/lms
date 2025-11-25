import { logger } from './logger';

/**
 * Documentation metadata interface
 */
export interface DocMetadata {
  name: string;
  description: string;
  version: string;
  author: string;
  lastUpdated: string;
  tags: string[];
}

/**
 * Component documentation interface
 */
export interface ComponentDoc {
  name: string;
  description: string;
  props: {
    name: string;
    type: string;
    required: boolean;
    description: string;
    defaultValue?: any;
  }[];
  examples: {
    title: string;
    code: string;
    description: string;
  }[];
  notes?: string[];
}

/**
 * Hook documentation interface
 */
export interface HookDoc {
  name: string;
  description: string;
  parameters: {
    name: string;
    type: string;
    required: boolean;
    description: string;
  }[];
  returns: {
    type: string;
    description: string;
  };
  examples: {
    title: string;
    code: string;
    description: string;
  }[];
}

/**
 * Documentation manager class
 */
export class DocumentationManager {
  private static instance: DocumentationManager;
  private components: Map<string, ComponentDoc> = new Map();
  private hooks: Map<string, HookDoc> = new Map();
  private metadata: DocMetadata;

  private constructor(metadata: DocMetadata) {
    this.metadata = metadata;
  }

  /**
   * Get singleton instance
   */
  public static getInstance(metadata?: DocMetadata): DocumentationManager {
    if (!DocumentationManager.instance && metadata) {
      DocumentationManager.instance = new DocumentationManager(metadata);
    }
    return DocumentationManager.instance;
  }

  /**
   * Register a component documentation
   */
  public registerComponent(doc: ComponentDoc): void {
    this.components.set(doc.name, doc);
    logger.info('Component documentation registered', { component: doc.name });
  }

  /**
   * Register a hook documentation
   */
  public registerHook(doc: HookDoc): void {
    this.hooks.set(doc.name, doc);
    logger.info('Hook documentation registered', { hook: doc.name });
  }

  /**
   * Get component documentation
   */
  public getComponentDoc(name: string): ComponentDoc | undefined {
    return this.components.get(name);
  }

  /**
   * Get hook documentation
   */
  public getHookDoc(name: string): HookDoc | undefined {
    return this.hooks.get(name);
  }

  /**
   * Generate markdown documentation
   */
  public generateMarkdown(): string {
    let markdown = `# ${this.metadata.name}\n\n`;
    markdown += `${this.metadata.description}\n\n`;
    markdown += `Version: ${this.metadata.version}\n`;
    markdown += `Author: ${this.metadata.author}\n`;
    markdown += `Last Updated: ${this.metadata.lastUpdated}\n\n`;

    // Components section
    markdown += '## Components\n\n';
    this.components.forEach((doc) => {
      markdown += `### ${doc.name}\n\n`;
      markdown += `${doc.description}\n\n`;
      markdown += '#### Props\n\n';
      markdown += '| Name | Type | Required | Description | Default |\n';
      markdown += '|------|------|----------|-------------|--------|\n';
      doc.props.forEach((prop) => {
        markdown += `| ${prop.name} | ${prop.type} | ${prop.required} | ${prop.description} | ${prop.defaultValue || '-'} |\n`;
      });
      markdown += '\n';
    });

    // Hooks section
    markdown += '## Hooks\n\n';
    this.hooks.forEach((doc) => {
      markdown += `### ${doc.name}\n\n`;
      markdown += `${doc.description}\n\n`;
      markdown += '#### Parameters\n\n';
      markdown += '| Name | Type | Required | Description |\n';
      markdown += '|------|------|----------|-------------|\n';
      doc.parameters.forEach((param) => {
        markdown += `| ${param.name} | ${param.type} | ${param.required} | ${param.description} |\n`;
      });
      markdown += '\n';
    });

    return markdown;
  }
}

/**
 * Documentation decorator for components
 */
export function DocumentComponent(doc: ComponentDoc) {
  return function (target: any) {
    const manager = DocumentationManager.getInstance();
    manager.registerComponent(doc);
    return target;
  };
}

/**
 * Documentation decorator for hooks
 */
export function DocumentHook(doc: HookDoc) {
  return function (target: any) {
    const manager = DocumentationManager.getInstance();
    manager.registerHook(doc);
    return target;
  };
}

// Example usage:
/*
@DocumentComponent({
  name: 'Form',
  description: 'A reusable form component with validation',
  props: [
    {
      name: 'fields',
      type: 'FormField[]',
      required: true,
      description: 'Form field configurations',
    },
    {
      name: 'onSubmit',
      type: '(data: any) => Promise<void>',
      required: true,
      description: 'Form submission handler',
    },
  ],
  examples: [
    {
      title: 'Basic Usage',
      code: '<Form fields={fields} onSubmit={handleSubmit} />',
      description: 'Basic form implementation',
    },
  ],
})
export const Form: React.FC<FormProps> = ({ ... }) => { ... };

@DocumentHook({
  name: 'useFormValidation',
  description: 'Custom hook for form validation',
  parameters: [
    {
      name: 'schema',
      type: 'z.ZodSchema',
      required: true,
      description: 'Validation schema',
    },
  ],
  returns: {
    type: 'FormValidationResult',
    description: 'Form validation state and handlers',
  },
  examples: [
    {
      title: 'Basic Usage',
      code: 'const { values, errors, handleSubmit } = useFormValidation(schema, initialValues);',
      description: 'Basic hook implementation',
    },
  ],
})
export const useFormValidation = <T extends z.ZodType>(...) => { ... };
*/ 