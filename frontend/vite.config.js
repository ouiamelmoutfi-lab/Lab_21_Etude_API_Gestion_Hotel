import {defineConfig} from 'vite';
export default defineConfig({
    server: {port: 5173, proxy: {"/reservations": "http://127.0.0.1:8120", "/graphql": "http://127.0.0.1:8122"}}
});
