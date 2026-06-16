describe("Grade Calculator Function", () => {

    it('should return valid GWA when the input is a valid score number', () => {

        const prelimsGrade = 15
        const midtermsGrade = 10
        const finalsGrade = 50
        const projectGrade = 20

        const score = (prelimsGrade + midtermsGrade + finalsGrade + projectGrade)

        const result = gradeCalculator(score)
        expect(result).toBe(1.0)
    })

})

export function gradeCalculator(score) {

    if (score >= 90 && score <= 100) {
        return 1.0
    }
    if (score >= 80 && score < 90) {
        return 1.25
    }
    if (score >= 70 && score < 80) {
        return 1.5
    }
    if (score >= 60 && score < 70) {
        return 1.75
    }
    return 'INC'

}
