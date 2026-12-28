// TODO: <owner> - auth owner: extend validation rules if the team agrees on more (e.g. password strength).

export type Role = "student" | "teacher";

export type FieldErrors = Record<string, string | undefined>;

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: Role | "";
}

export interface LoginInput {
  email: string;
  password: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_PASSWORD_LENGTH = 8;

export function validateRegister(input: RegisterInput): FieldErrors {
  const errors: FieldErrors = {};
  if (!input.name.trim()) {
    errors.name = "Name is required.";
  }
  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (input.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (input.role !== "student" && input.role !== "teacher") {
    errors.role = "Choose either student or teacher.";
  }
  return errors;
}

export function validateLogin(input: LoginInput): FieldErrors {
  const errors: FieldErrors = {};
  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!input.password) {
    errors.password = "Password is required.";
  }
  return errors;
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.values(errors).some(Boolean);
}
