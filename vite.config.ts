import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), {
    name: "case-study-preview",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split("?")[0]
        if (!path?.startsWith("/case-studies/") && path !== "/sitemap.xml") return next()
        try {
          const { renderStudies } = await server.ssrLoadModule("/src/pages/CaseStudy.tsx")
          const { pages, sitemap } = renderStudies()
          const xml = path === "/sitemap.xml"
          const content = xml ? sitemap : pages.get(path)
          if (!content) return next()
          res.setHeader("Content-Type", xml ? "application/xml" : "text/html; charset=utf-8")
          res.end(content)
        } catch (error) {
          next(error)
        }
      })
    },
  }],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
