import type { FormEvent } from "react";

interface LoginFormProps {
    email: string;
    password: string;
    remember: boolean;
    message: string;
    color: string;
    onEmailChange: (value: string) => void;
    onPasswordChange: (value: string) => void;
    onRememberChange: (value: boolean) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export default function LoginForm(props: LoginFormProps) {
    return (
        <main>
            <form aria-labelledby="login-title" noValidate onSubmit={props.onSubmit}>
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
                    value={props.email}
                    onChange={(event) => props.onEmailChange(event.target.value)}
                    required
                />

                <label htmlFor="password">Пароль</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    autoComplete="current-password"
                    value={props.password}
                    onChange={(event) => props.onPasswordChange(event.target.value)}
                    required
                />

                <label>
                    <input
                        type="checkbox"
                        id="remember"
                        checked={props.remember}
                        onChange={(event) => props.onRememberChange(event.target.checked)}
                    />
                    Запомнить меня
                </label>

                <button type="submit">Войти</button>

                <p id="message" aria-live="polite" style={{ color: props.color }}>
                    {props.message}
                </p>
            </form>
        </main>
    );
}
