import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

try {
    const rootElement = document.getElementById("root");
    if (!rootElement) throw new Error("Root element not found");
    createRoot(rootElement).render(<App />);
} catch (error) {
    console.error("Critical render error:", error);
    const root = document.getElementById("root");
    if (root) {
        root.innerHTML = `
      <div style="padding: 20px; color: red; font-family: sans-serif;">
        <h1>Render Error</h1>
        <pre>${error instanceof Error ? error.message : String(error)}</pre>
        <pre>${error instanceof Error ? error.stack : ''}</pre>
      </div>
    `;
    }
}
