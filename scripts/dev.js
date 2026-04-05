import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');

console.log('🚀 Starting development servers...\n');

// Start the Express server with tsx
const serverProcess = spawn('npx', ['tsx', 'server.ts'], {
  cwd: rootDir,
  stdio: 'inherit',
  shell: true
});

// Wait a bit for the server to start, then start Vite
setTimeout(() => {
  const viteProcess = spawn('vite', [], {
    cwd: rootDir,
    stdio: 'inherit',
    shell: true
  });

  viteProcess.on('error', (err) => {
    console.error('Vite error:', err);
    process.exit(1);
  });
}, 1000);

serverProcess.on('error', (err) => {
  console.error('Server error:', err);
  process.exit(1);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n👋 Shutting down servers...');
  serverProcess.kill();
  process.exit(0);
});
