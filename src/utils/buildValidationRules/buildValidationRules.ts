import type { Rule } from 'antd/es/form'

export type BuildValidationRulesOptions = {
  fieldName: string
  required?: string[]
  forceNonRequired?: boolean
  pattern?: string
  maxLength?: number
  minLength?: number
}

/**
 * Builds Ant Design Form validation rules from OpenAPI schema constraints.
 *
 * @param options - Validation options from OpenAPI schema
 * @returns Array of Ant Design Form rules
 */
export const buildValidationRules = ({
  fieldName,
  required,
  forceNonRequired,
  pattern,
  maxLength,
  minLength,
}: BuildValidationRulesOptions): Rule[] => {
  const rules: Rule[] = []

  // Required rule
  if (!forceNonRequired && required?.includes(fieldName)) {
    rules.push({
      required: true,
      message: 'This field is required',
    })
  }

  // Pattern rule (DNS-1035, etc.)
  if (pattern) {
    rules.push({
      pattern: new RegExp(pattern),
      message: 'Must start with a letter, contain only lowercase letters, numbers, and hyphens',
    })
  }

  // MaxLength rule
  if (maxLength !== undefined) {
    rules.push({
      max: maxLength,
      message: `Maximum ${maxLength} characters`,
    })
  }

  // MinLength rule
  if (minLength !== undefined) {
    rules.push({
      min: minLength,
      message: `Minimum ${minLength} characters`,
    })
  }

  return rules
}
