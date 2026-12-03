import type { FieldErrors, FieldValues, Resolver } from "react-hook-form";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: unknown): boolean {
  return typeof value === "string" && EMAIL_REGEX.test(value.trim());
}

export function createFormResolver<T extends FieldValues>(
  validate: (values: T) => Partial<Record<keyof T, string>>
): Resolver<T> {
  return async (values) => {
    const messages = validate(values);
    const errors: FieldErrors<T> = {};

    for (const [field, message] of Object.entries(messages)) {
      if (message) {
        (errors as Record<string, { type: string; message: string }>)[field] = {
          type: "validation",
          message,
        };
      }
    }

    if (Object.keys(errors).length > 0) {
      return { values: {} as Record<string, never>, errors };
    }

    return { values, errors: {} };
  };
}
