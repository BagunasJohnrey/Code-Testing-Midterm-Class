import {test, expect, it, describe} from 'vitest'
import {gradeCalculator, isValidPassword} from '../src/main.js'

describe("Password Validator Function", () => {

    it('should return true if the length of the input is greater than or equal to 8', () => {
    const password = 'Password123'
    const result = isValidPassword(password)
    expect(result).toBe(true)
    })

    it('should return false if the length of the input is less than 8', () => {
    const password = 'pass'
    const result = isValidPassword(password)
    expect(result).toBe(false)
    })

    it('should return false if no input', () => {
    const password = ''
    const result = isValidPassword(password)
    expect(result).toBe(false)
    })

    it('should return true if the input contains uppercase letters', () => {
    const password = 'Password123'
    const result = isValidPassword(password)
    expect(result).toBe(true)
    })

    it('should return false if the input does not have uppercase letters', () => {
    const password = 'password123'
    const result = isValidPassword(password)
    expect(result).toBe(false)
    })

})


describe("Grade Calculator Function", () => {

    it('should return valid GWA when the input is a valid score number', () => {

    const prelimsGrade = 15
    const midtermsGrade = 10
    const finalsGrade = 50
    const labGrade = 20

    const score = (prelimsGrade + midtermsGrade + finalsGrade + labGrade)

    const result = gradeCalculator(score)
    expect(result).toBe(1.25)
    })

    it ('should return INC when the input is less than 75', () => {
    const prelimsGrade = 6
    const midtermsGrade = 7
    const finalsGrade = 6
    const labGrade = 7

    const score = (prelimsGrade + midtermsGrade + finalsGrade + labGrade)

    const result = gradeCalculator(score)
    expect(result).toBe('INC')
    })

    it ('should return Invalid Input if the input is not a number', () => {
    const prelimsGrade = 'fifteen'
    const midtermsGrade = 'ten'
    const finalsGrade = 'fifty'
    const labGrade = 'twenty'

    const score = (prelimsGrade + midtermsGrade + finalsGrade + labGrade)

    const result = gradeCalculator(score)
    expect(result).toBe('Invalid Input')
    })

    it ('should return Invalid Score Value if the input is greater than 100', () => {
    const prelimsGrade = 100
    const midtermsGrade = 100
    const finalsGrade = 100
    const labGrade = 100

    const score = (prelimsGrade + midtermsGrade + finalsGrade + labGrade)

    const result = gradeCalculator(score)
    expect(result).toBe('Invalid Score Value')
    })

    it ('should return Invalid Score Value if the input is less than 0', () => {
    const prelimsGrade = -10
    const midtermsGrade = -20
    const finalsGrade = -30
    const labGrade = -40

    const score = (prelimsGrade + midtermsGrade + finalsGrade + labGrade)

    const result = gradeCalculator(score)
    expect(result).toBe('Invalid Score Value')
    })

})

