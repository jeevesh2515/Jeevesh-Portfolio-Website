// Writes the rendered page into dist/index.html so crawlers that don't run JavaScript can read it.
// The browser still mounts the app with createRoot, so visitors get the same page as before.
import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx')
  const html = await readFile('dist/index.html', 'utf8')
  const root = '<div id="root"></div>'
  if (!html.includes(root)) throw new Error('dist/index.html has no empty #root to fill')
  const app = renderToString(createElement(App))
  if (!app.includes('<h1')) throw new Error('prerendered page has no h1')
  await writeFile('dist/index.html', html.replace(root, () => `<div id="root" data-prerendered>${app}</div>`))
} finally {
  await vite.close()
}
