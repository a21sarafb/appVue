export type ValidationRule = (value: unknown) => string | true

export const required =
  (message = 'This field is required'): ValidationRule =>
  (value) => {
    if (value === null || value === undefined || value === '') return message
    if (Array.isArray(value) && value.length === 0) return message
    return true
  }

export const minLength =
  (min: number, message?: string): ValidationRule =>
  (value) => {
    const str = String(value ?? '')
    if (str.length < min) return message ?? `Minimum ${min} characters required`
    return true
  }

export const maxLength =
  (max: number, message?: string): ValidationRule =>
  (value) => {
    const str = String(value ?? '')
    if (str.length > max) return message ?? `Maximum ${max} characters allowed`
    return true
  }

export const isEmail =
  (message = 'Please enter a valid email'): ValidationRule =>
  (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(String(value))) return message
    return true
  }

export const isUrl =
  (message = 'Please enter a valid URL'): ValidationRule =>
  (value) => {
    try {
      new URL(String(value))
      return true
    } catch {
      return message
    }
  }

export const minValue =
  (min: number, message?: string): ValidationRule =>
  (value) => {
    const num = Number(value)
    if (isNaN(num) || num < min) return message ?? `Minimum value is ${min}`
    return true
  }

export const maxValue =
  (max: number, message?: string): ValidationRule =>
  (value) => {
    const num = Number(value)
    if (isNaN(num) || num > max) return message ?? `Maximum value is ${max}`
    return true
  }

export function validate(value: unknown, rules: ValidationRule[]): string[] {
  const errors: string[] = []
  for (const rule of rules) {
    const result = rule(value)
    if (result !== true) errors.push(result)
  }
  return errors
}

export function validateForm(
  fields: Record<string, unknown>,
  schema: Record<string, ValidationRule[]>
): Record<string, string[]> {
  const errors: Record<string, string[]> = {}
  for (const [key, rules] of Object.entries(schema)) {
    const fieldErrors = validate(fields[key], rules)
    if (fieldErrors.length > 0) errors[key] = fieldErrors
  }
  return errors
}

export function isFormValid(errors: Record<string, string[]>): boolean {
  return Object.values(errors).every((e) => e.length === 0)
}
