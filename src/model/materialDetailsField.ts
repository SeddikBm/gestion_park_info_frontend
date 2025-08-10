export interface MaterialDetailsField {
  key: string;
  label: string;
  placeholder: string;
  type: 'text' | 'number' | 'select';
  required?: boolean;
  options?: string[];
}

