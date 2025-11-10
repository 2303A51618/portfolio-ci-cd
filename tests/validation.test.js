const validateEmail = require("../assets/js/script");

test("valid email", () => {
    expect(validateEmail("student@gmail.com")).toBe(true);
});

test("invalid email", () => {
    expect(validateEmail("hello.gmail.com")).toBe(false);
});
