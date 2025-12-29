import type { Rule } from 'antd/es/form'

export type BuildValidationRulesOptions = {
  fieldName: string
  required?: string[]
  forceNonRequired?: boolean
  pattern?: string
  patternMessage?: string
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
  patternMessage,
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

  // Pattern rule
  if (pattern) {
    try {
      rules.push({
        pattern: new RegExp(pattern),
        message: patternMessage || 'Value does not match the required format',
      })
    } catch {
      // Invalid regex pattern - skip validation rule
      console.warn(`Invalid regex pattern: ${pattern}`)
    }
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
