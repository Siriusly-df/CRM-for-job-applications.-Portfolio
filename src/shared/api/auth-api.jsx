import { readSession, writeSession} from "./mock-db"

const DEMO_EMAIL = "demo@gmail.com"; 
const DEMO_PASSWORD = "frontend"

function wait(ms = 500) {
    return new Promise((resolve) => window.setTimeout(resolve,ms));
}

export async function loginRequest (payload) {
    await wait();
    
    if(payload.email !== DEMO_EMAIL || payload.password !== DEMO_PASSWORD) {
        throw new Error("Неправильна пошта або пароль")
    }

    const user = {
        email: payload.email,
        name: "Evgeniy Valerievich" 
    }

    writeSession(user) 
    return user
}

export async function logoutRequest() {
   await wait(300)
   writeSession(null);
} 

export function readStoredSession() {
    return readSession();
}

export const demoCredentials = {
  email: DEMO_EMAIL,
  password: DEMO_PASSWORD,
};