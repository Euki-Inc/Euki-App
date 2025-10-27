//TODO: Find a way to store tokens better
const token = 'b65cfd40-675e-41db-a490-8fb12d09f4d2';

const LANGUAGE_API = {
    es: 'es',
    en: 'en-US',
};

const API_URL = 'https://www.ineedana.com/api/v2';

// const HEADERS = new Headers({
//   Accept: 'application/json',
//   'Content-Type': 'application/json',
//   Authorization: `Bearer ${token}`,
// });

const HEADERS = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
};

export { API_URL, HEADERS, LANGUAGE_API };
