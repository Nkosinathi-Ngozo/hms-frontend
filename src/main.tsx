import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import logger from "./utils/logger";

logger.info("Application initialized", { timestamp: new Date().toISOString() }, "Main");

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
