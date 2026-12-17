import { defineConfig, loadEnv, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

/** Ejecuta api/chat.ts en desarrollo; en producción lo hace Vercel. */
function devApi(): Plugin {
  return {
    name: 'dev-api',
    configureServer(server) {
      Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), ''))
      server.middlewares.use('/api/chat', async (req, res, next) => {
        if (req.method !== 'POST') return next()
        try {
          const chunks: Buffer[] = []
          for await (const chunk of req) chunks.push(chunk)
          const { POST } = await server.ssrLoadModule('/api/chat.ts')
          const response: Response = await POST(new Request('http://localhost/api/chat', { method: 'POST', body: Buffer.concat(chunks) }))
          res.writeHead(response.status, Object.fromEntries(response.headers))
          res.end(await response.text())
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

export default defineConfig({ plugins: [vue(), tailwindcss(), devApi()] })
