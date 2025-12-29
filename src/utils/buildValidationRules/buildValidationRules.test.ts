import type { RuleObject } from 'antd/es/form'
import { buildValidationRules } from './buildValidationRules'

// Helper to find rule by property
const findRuleWith = <K extends keyof RuleObject>(rules: RuleObject[], key: K): RuleObject | undefined =>
  rules.find((r) => key in r)

describe('buildValidationRules', () => {
  describe('required rule', () => {
    it('should add required rule when field is in required array', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
        required: ['name'],
      })

      expect(rules).toContainEqual(
        expect.objectContaining({ required: true })
      )
    })

    it('should not add required rule when field is not in required array', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
        required: ['other'],
      })

      expect(rules).not.toContainEqual(
        expect.objectContaining({ required: true })
      )
    })

    it('should not add required rule when forceNonRequired is true', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
        required: ['name'],
        forceNonRequired: true,
      })

      expect(rules).not.toContainEqual(
        expect.objectContaining({ required: true })
      )
    })
  })

  describe('pattern rule', () => {
    it('should add pattern rule when pattern is provided', () => {
      const pattern = '^[a-z]([-a-z0-9]*[a-z0-9])?$'
      const rules = buildValidationRules({
        fieldName: 'name',
        pattern,
      }) as RuleObject[]

      const patternRule = findRuleWith(rules, 'pattern')
      expect(patternRule).toBeDefined()
      expect(patternRule?.pattern).toBeInstanceOf(RegExp)
      expect((patternRule?.pattern as RegExp)?.source).toBe(pattern)
    })

    it('should not add pattern rule when pattern is not provided', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
      }) as RuleObject[]

      expect(findRuleWith(rules, 'pattern')).toBeUndefined()
    })

    it('should include default message for pattern rule', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
        pattern: '^[a-z]+$',
      }) as RuleObject[]

      const patternRule = findRuleWith(rules, 'pattern')
      expect(patternRule?.message).toBe('Value does not match the required format')
    })

    it('should use custom patternMessage when provided', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
        pattern: '^[a-z]+$',
        patternMessage: 'Must be lowercase letters only',
      }) as RuleObject[]

      const patternRule = findRuleWith(rules, 'pattern')
      expect(patternRule?.message).toBe('Must be lowercase letters only')
    })

    it('should skip pattern rule for invalid regex', () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation()
      const rules = buildValidationRules({
        fieldName: 'name',
        pattern: '[invalid(',
      }) as RuleObject[]

      expect(findRuleWith(rules, 'pattern')).toBeUndefined()
      expect(consoleSpy).toHaveBeenCalled()
      consoleSpy.mockRestore()
    })
  })

  describe('maxLength rule', () => {
    it('should add max rule when maxLength is provided', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
        maxLength: 40,
      }) as RuleObject[]

      const maxRule = findRuleWith(rules, 'max')
      expect(maxRule).toBeDefined()
      expect(maxRule?.max).toBe(40)
    })

    it('should not add max rule when maxLength is not provided', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
      }) as RuleObject[]

      expect(findRuleWith(rules, 'max')).toBeUndefined()
    })

    it('should include message with length for max rule', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
        maxLength: 40,
      }) as RuleObject[]

      const maxRule = findRuleWith(rules, 'max')
      expect(maxRule?.message).toContain('40')
    })
  })

  describe('minLength rule', () => {
    it('should add min rule when minLength is provided', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
        minLength: 3,
      }) as RuleObject[]

      const minRule = findRuleWith(rules, 'min')
      expect(minRule).toBeDefined()
      expect(minRule?.min).toBe(3)
    })

    it('should not add min rule when minLength is not provided', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
      }) as RuleObject[]

      expect(findRuleWith(rules, 'min')).toBeUndefined()
    })

    it('should include message with length for min rule', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
        minLength: 3,
      }) as RuleObject[]

      const minRule = findRuleWith(rules, 'min')
      expect(minRule?.message).toContain('3')
    })
  })

  describe('combined rules', () => {
    it('should combine multiple rules', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
        required: ['name'],
        pattern: '^[a-z]+$',
        maxLength: 40,
        minLength: 1,
      }) as RuleObject[]

      expect(rules.length).toBe(4)
      expect(findRuleWith(rules, 'required')).toBeDefined()
      expect(findRuleWith(rules, 'pattern')).toBeDefined()
      expect(findRuleWith(rules, 'max')).toBeDefined()
      expect(findRuleWith(rules, 'min')).toBeDefined()
    })

    it('should return empty array when no constraints', () => {
      const rules = buildValidationRules({
        fieldName: 'name',
      })

      expect(rules).toEqual([])
    })
  })
})
