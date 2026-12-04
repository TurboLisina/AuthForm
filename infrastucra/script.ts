/* Собственные типы */

type LoginData = {
    email: string;
    password: string;
    remember: boolean;
};

/* Получение элементов страницы */

function getFormElements() {
    const form = document.querySelector("form");
    const email = document.querySelector("#email");
    const password = document.querySelector("#password");
    const remember = document.querySelector("#remember");
    const message = document.querySelector("#message");

    if (!(form instanceof HTMLFormElement) ||
        !(email instanceof HTMLInputElement) ||
        !(password instanceof HTMLInputElement) ||
        !(remember instanceof HTMLInputElement) ||
        !(message instanceof HTMLParagraphElement)) {
        throw new Error("Ошибка получения элементов формы");
    }

    return { form, email, password, remember, message };
}

const { form, email, password, remember, message } = getFormElements();

/* тестовые данные */

const correctEmail = "test@test.com";
const correctPassword = "12345678";

/* Собщения */

function showMessage(text: string, color: string): void {
    message.textContent = text;
    message.style.color = color;
}

const clearMessage = () => {
    message.textContent = "";
};

/* Валидация данных */

function validateEmail() {
    return email.validity.valid;
}

function validatePassword() {
    return password.value.length >= 8;
}

function getLoginData(): LoginData {
    return {
        email: email.value,
        password: password.value,
        remember: remember.checked
    };
}

function checkCredentials() {
    return email.value === correctEmail &&
           password.value === correctPassword;
}

/* Сохранение сессии */

function saveSession() {
    const data = getLoginData();

    localStorage.removeItem("email");
    sessionStorage.removeItem("email");

    if (data.remember) {
        localStorage.setItem("email", data.email);
    } else {
        sessionStorage.setItem("email", data.email);
    }
}

function loadSession() {
    const localEmail = localStorage.getItem("email");
    const sessionEmail = sessionStorage.getItem("email");

    if (localEmail !== null) {
        email.value = localEmail;
        remember.checked = true;
    } else if (sessionEmail !== null) {
        email.value = sessionEmail;
        remember.checked = false;
    } else {
        return;
    }

    showMessage("Сессия восстановлена", "#008000");
}

/* Авторизация */

function login(event: SubmitEvent): void {
    event.preventDefault();

    if (!validateEmail()) {
        showMessage("Введите корректную почту", "#cc0000");
        email.focus();
        return;
    }

    if (!validatePassword()) {
        showMessage("Пароль должен содержать минимум 8 символов", "#cc0000");
        password.focus();
        return;
    }

    if (checkCredentials()) {
        showMessage("Вход выполнен успешно", "#008000");
        saveSession();
    } else {
        showMessage("Неверная почта или пароль", "#cc0000");
    }
}

/* Обработчики событий */

form.addEventListener("submit", login);
email.addEventListener("input", clearMessage);
password.addEventListener("input", clearMessage);

/* Восстановление сессии при открытии страницы */

loadSession();