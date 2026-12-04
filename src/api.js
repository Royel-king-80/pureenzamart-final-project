// Live করার সময় .env-এ VITE_API_URL=https://আপনার-backend দিন
export const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:5000" : "");
