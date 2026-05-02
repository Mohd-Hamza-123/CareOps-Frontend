export type FieldType =
  | "TEXT"
  | "EMAIL"
  | "NUMBER"
  | "TEXTAREA"
  | "CHECKBOX"
  | "RADIO";

export type Field = {
  type: FieldType;
  name: string;
  label: string;
  placeholder?: string;
  isRequired: boolean;
  options: string[];
  order: number;
  helpText?:string;
};