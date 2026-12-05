export const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000';
export const ROUTES = (process.env.ROUTES ?? '/').split(',').map((r) => r.trim()).filter(Boolean);
