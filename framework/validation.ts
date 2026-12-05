const correctEmail = "test@test.com";
const correctPassword = "12345678";

export function validateEmail(email: HTMLInputElement): boolean {
    return email.validity.valid;
}

export function validatePassword(password: string): boolean {
    return password.length >= 8;
}

export function checkCredentials(email: string, password: string): boolean {
    return email === correctEmail && password === correctPassword;
}
