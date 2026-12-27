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
  helpText?: string;
};

// API Types 

export type CreateFormType = {
  workspaceId: number;
  channelId: number;
  serviceId?: number;
  name: string;
  autoReply: boolean;
  type: "CONTACT" | "BOOKING";
}

export type User = {
  name: string;
  id: number;
  email: string;
}