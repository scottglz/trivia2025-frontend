// Origin of the backend API, e.g. https://api.trivia.thatpagethere.com, set at build time.
// Empty means the API is on the same origin as the page (the Vite dev proxy, or a reverse proxy).
export const API_URL: string = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

export function apiUrl(path: string) {
   return API_URL + path;
}
