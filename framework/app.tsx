import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { validateEmail, validatePassword, checkCredentials } from "./validation";

export default function App() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const [message, setMessage] = useState("");
    const [color, setColor] = useState("");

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
    }, []);

    return (
        <>
            <header>
                <h1 id="login-title">Вход в аккаунт</h1>
            </header>

            <main>
                <form aria-labelledby="login-title" noValidate onSubmit={login}>
                    <button type="button" className="social-button">
                        Войти через Google
                    </button>

                    <button type="button" className="social-button">
                        Войти через GitHub
                    </button>

                    <label htmlFor="email">Электронная почта</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="username"
                        value={email}
                        onChange={(event) => {
                            setEmail(event.target.value);
                            setMessage("");
                        }}
                        required
                    />

                    <label htmlFor="password">Пароль</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => {
                            setPassword(event.target.value);
                            setMessage("");
                        }}
                        required
                    />

                    <label>
                        <input
                            type="checkbox"
                            id="remember"
                            checked={remember}
                            onChange={(event) => setRemember(event.target.checked)}
                        />
                        Запомнить меня
                    </label>

                    <button type="submit">Войти</button>

                    <p id="message" aria-live="polite" style={{ color: color }}>
                        {message}
                    </p>
                </form>
            </main>

            <footer>
                <p>Помогите с реактом..</p>
            </footer>
        </>
    );
}
