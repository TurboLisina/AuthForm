import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { validateEmail, validatePassword, checkCredentials } from "./validation";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LoginForm from "./components/LoginForm";
import { useLoginStore } from "./store";

export default function App() {
    const { email, remember, message, color, setEmail, setRemember, setMessage, setColor } =
        useLoginStore();

    const [password, setPassword] = useState("");

    function showMessage(text: string, color: string): void {
        setMessage(text);
        setColor(color);
    }
    function saveSession(): void {
        localStorage.removeItem("email");
        sessionStorage.removeItem("email");

        if (remember) {
            localStorage.setItem("email", email);
        } else {
            sessionStorage.setItem("email", email);
        }
    }

    function login(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();

        const emailInput = event.currentTarget.querySelector("#email");
        const passwordInput = event.currentTarget.querySelector("#password");

        if (
            !(emailInput instanceof HTMLInputElement) ||
            !(passwordInput instanceof HTMLInputElement)
        ) {
            return;
        }

        if (!validateEmail(emailInput)) {
            showMessage("Введите корректную почту", "#cc0000");
            emailInput.focus();
            return;
        }

        if (!validatePassword(password)) {
            showMessage("Пароль должен содержать минимум 8 символов", "#cc0000");
            passwordInput.focus();
            return;
        }

        if (checkCredentials(email, password)) {
            showMessage("Вход выполнен успешно", "#008000");
            saveSession();
        } else {
            showMessage("Неверная почта или пароль", "#cc0000");
        }
    }
    useEffect(() => {
        const localEmail = localStorage.getItem("email");
        const sessionEmail = sessionStorage.getItem("email");

        if (localEmail !== null) {
            setEmail(localEmail);
            setRemember(true);
        } else if (sessionEmail !== null) {
            setEmail(sessionEmail);
            setRemember(false);
        } else {
            return;
        }

        setMessage("Сессия восстановлена");
        setColor("#008000");
    }, [setEmail, setRemember, setMessage, setColor]);

    return (
        <>
            <Header />

            <LoginForm
                email={email}
                password={password}
                remember={remember}
                message={message}
                color={color}
                onEmailChange={(value) => {
                    setEmail(value);
                    setMessage("");
                }}
                onPasswordChange={(value) => {
                    setPassword(value);
                    setMessage("");
                }}
                onRememberChange={setRemember}
                onSubmit={login}
            />

            <Footer />
        </>
    );
}
