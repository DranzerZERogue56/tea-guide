import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { fileURLToPath } from 'node:url';

const dataDir = fileURLToPath(new URL('../data/', import.meta.url)).replace(/\\/g, '/');

// The tea data files in ../data are plain <script> files: `const TEAS_HIGH = [...]` creates a global.
// ES modules cannot see globals, so this 6-line plugin adds `export { TEAS_HIGH }` to the end of each
// one while Vite loads it. The original files are NOT edited, so the live site keeps working.
const dataAsModules = () => ({
  name: 'data-as-modules',
  transform(code, id) {
    if (!id.replace(/\\/g, '/').startsWith(dataDir) || !id.endsWith('.js')) return;
    const names = [...code.matchAll(/^const (\w+)\s*=/gm)].map(m => m[1]);
    return `${code}\nexport { ${names.join(', ')} };`;
  }
});

export default defineConfig({
  base: './',   // relative paths, so the build works under github.io/tea-guide/ too
  plugins: [dataAsModules(), svelte()],
  server: { fs: { allow: ['..'] } }   // lets the dev server read ../data
});
