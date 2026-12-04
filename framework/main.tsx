import { createRoot } from "react-dom/client";
import App from "./app";

const root = document.querySelector("#root");

if (root === null) {
    throw new Error("Корневой элемент не найден");
}

createRoot(root).render(<App />);
