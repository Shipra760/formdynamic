export type ConditionFn = (data: Record<string, any>) => boolean;

export type BaseField = {
  name: string;
  label: string;
  required?: boolean;
  condition?: ConditionFn;
};

export type TextField = BaseField & {
  type: "text" | "number";
  min?: number;
};

export type SelectField = BaseField & {
  type: "select";
  options?: string[];
  asyncOptions?: () => Promise<string[]>;
};

export type CheckboxField = BaseField & {
  type: "checkbox";
};

export type ArrayField = BaseField & {
  type: "array";
  fields: FieldSchema[];
};

export type FieldSchema =
  | TextField
  | SelectField
  | CheckboxField
  | ArrayField;
