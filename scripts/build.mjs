import { build, context } from 'esbuild'
import { cp, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const options = {
  absWorkingDir: fileURLToPath(root),
  entryPoints: ['src/app.jsx'],
  bundle: true,
  minify: true,
  sourcemap: true,
  jsx: 'automatic',
  target: 'es2020',
  outfile: 'Asset/dist/app.js',
  define: { 'process.env.NODE_ENV': '"production"' },
}

if (process.argv.includes('--serve')) {
  const dev = await context(options)
  await dev.watch()
  const { port } = await dev.serve({ servedir: fileURLToPath(root), host: '127.0.0.1', port: 5000 })
  console.log('Portfolio preview at http://127.0.0.1:' + port)
} else {
  await build(options)
  console.log('Portfolio built: index.html + Asset/dist/app.js + Asset/dist/app.css')
  if (process.argv.includes('--stage')) {
    await mkdir(new URL('dist/', root), { recursive: true })
    await cp(new URL('index.html', root), new URL('dist/index.html', root))
    await cp(new URL('Asset/', root), new URL('dist/Asset/', root), { recursive: true })
  }
}
