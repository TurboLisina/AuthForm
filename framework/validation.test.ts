// @vitest-environment jsdom

import { test, expect } from "vitest";
import { validateEmail, validatePassword, checkCredentials } from "./validation";

test("Корректная почта", () => {
    const email = document.createElement("input");
    email.type = "email";
    email.required = true;
    email.value = "test@test.com";

    expect(validateEmail(email)).toBe(true);
});

test("Некорректная почта", () => {
    const email = document.createElement("input");
    email.type = "email";
    email.required = true;
    email.value = "test";

    expect(validateEmail(email)).toBe(false);
});

test("Корректная длина пароля", () => {
    expect(validatePassword("12345678")).toBe(true);
});

test("Слишком короткий пароль", () => {
    expect(validatePassword("1234567")).toBe(false);
});

test("Правильные данные авторизации", () => {
    expect(checkCredentials("test@test.com", "12345678")).toBe(true);
});

test("Неверный пароль", () => {
    expect(checkCredentials("test@test.com", "87654321")).toBe(false);
});
