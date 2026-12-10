import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
export default defineConfig({base:process.env.ARVE_EXAMPLE_BASE??'/1.0.0/',plugins:[react(),tailwindcss()],resolve:{alias:{'@':path.resolve(__dirname,'src')}}})
