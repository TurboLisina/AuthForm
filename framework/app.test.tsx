// @vitest-environment jsdom

import { test, expect, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import App from "./app";
import { useLoginStore } from "./store";

beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    useLoginStore.setState(useLoginStore.getInitialState());
});

afterEach(() => {
    cleanup();
});

test("Форма отображается", () => {
    render(<App />);

    expect(screen.getByLabelText("Электронная почта")).toBeTruthy();
    expect(screen.getByLabelText("Пароль")).toBeTruthy();
});

test("Ошибка при некорректной почте", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("Электронная почта"), {
        target: { value: "test" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Войти" }));

    expect(screen.getByText("Введите корректную почту")).toBeTruthy();
});

test("Успешная авторизация", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("Электронная почта"), {
        target: { value: "test@test.com" },
    });

    fireEvent.change(screen.getByLabelText("Пароль"), {
        target: { value: "12345678" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Войти" }));

    expect(screen.getByText("Вход выполнен успешно")).toBeTruthy();
    expect(sessionStorage.getItem("email")).toBe("test@test.com");
});

test("Запомнить меня", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("Электронная почта"), {
        target: { value: "test@test.com" },
    });

    fireEvent.change(screen.getByLabelText("Пароль"), {
        target: { value: "12345678" },
    });

    fireEvent.click(screen.getByLabelText("Запомнить меня"));
    fireEvent.click(screen.getByRole("button", { name: "Войти" }));

    expect(localStorage.getItem("email")).toBe("test@test.com");
    expect(sessionStorage.getItem("email")).toBeNull();
});

test("Восстановление сессии", () => {
    localStorage.setItem("email", "test@test.com");

    render(<App />);

    expect(screen.getByText("Сессия восстановлена")).toBeTruthy();
});
