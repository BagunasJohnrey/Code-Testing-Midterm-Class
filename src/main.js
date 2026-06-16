// Password Validator Function (isValidPassword)

//Test Cases
// 1. If the length of the input is greater than or equal to 8, return true.
// 2. If the length of the input is less than 8, return false.
// 3. If no input, return false.
// 4. If the input contains uppercase letters, return true.
// 5. If the input does not have uppercase letters, return false.


export function isValidPassword(password) {
    if (password.length >= 8 && (password.toLowerCase() !== password)) {
        return true;
    }
    return false;
}

// export function isValidPassword(password){
//     if (!password){
//         return false;
//     } 

//     if (password.length < 8) {
//         return false;
//     }

//     if (password === password.toLowerCase()){
//         return false;
//     }

//     return true;
// }


export function gradeCalculator(score) {

    // Return 'Invalid Input' if the score is not a number
    if (typeof score !== 'number') {
        return 'Invalid Input'
    }

    // Return 'Invalid Score Value' if the score is greater than 100 or less than 0
    if (score > 100 || score < 0) {
        return 'Invalid Score Value'
    }

    if (score >= 97) {
        return 1.0
    }
    if (score >= 94) {
        return 1.25
    }
    if (score >= 91) {
        return 1.5
    }
    if (score >= 88) {
        return 1.75
    }
    if (score >= 85) {
        return 2.0
    }
    if (score >= 82) {
        return 2.25
    }
    if (score >= 79) {
        return 2.5
    }
    if (score >= 76) {
        return 2.75
    }
    if (score >= 75) {
        return 3.0
    }

    // Return 'INC' if the score is less than 75 and greater than or equal to 0

    return 'INC'
}
