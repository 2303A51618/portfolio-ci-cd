function validateEmail(email) {
    return /[^@]+@[^@]+\.[^@]+/.test(email);
}

module.exports = validateEmail;
