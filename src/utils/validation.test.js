import { validateEmail, validatePassword } from "./validation";

test("valid email", () => {
  expect(validateEmail("test@gmail.com")).toBe(true);
});

test("invalid email", () => {
  expect(validateEmail("abc")).toBe(false);
});

test("valid password", () => {
  expect(validatePassword("password123")).toBe(true);
});

test("invalid password", () => {
  expect(validatePassword("123")).toBe(false);
});