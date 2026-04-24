export type UTMFields = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
};

export type ContactFormValues = {
  name: string;
  email: string;
  company: string;
  message: string;
} & UTMFields;

export type BookFormValues = {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  useCase: string;
} & UTMFields;

export type FormErrors<T extends Record<string, string>> = Partial<Record<keyof T, string>>;

export type ValidationResult<T extends Record<string, string>> =
  | {
      success: true;
      data: T;
      errors: FormErrors<T>;
    }
  | {
      success: false;
      data: T;
      errors: FormErrors<T>;
    };

