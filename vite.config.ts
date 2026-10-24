import { defineConfig } from 'vite';

// Multi-page: the homepage plus one case-study template.
// base './' keeps every link relative, so the build works on any host or sub-path.
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: { main: 'index.html', case: 'work/case.html' },
    },
  },
});
