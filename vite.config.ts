import react from '@vitejs/plugin-react-swc'
import path from 'path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// });
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            src: path.resolve('src/'),
        },
    },
    server: {
        proxy: {
            '/buyselltransaction': {
                target: 'http://15.207.48.230:51900',
                changeOrigin: true,
            },
            '/customer': {
                target: 'http://15.207.48.230:51900',
                changeOrigin: true,
            },
        },
    },
})
