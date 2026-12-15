import { WebContainer } from '@webcontainer/api';
import './style.css';

const envEl = document.getElementById('env-diagnostics');
const limitationEl = document.getElementById('boot-limitation');
const bootBtn = document.getElementById('boot-btn') as HTMLButtonElement | null;
const outputEl = document.getElementById('boot-output');

const isInsideWebContainerPreview =
  window.location.hostname.includes('webcontainer') ||
  window.location.hostname.includes('local-corp');
const isCrossOriginIsolated = Boolean(window.crossOriginIsolated);
const hasSharedArrayBuffer = typeof SharedArrayBuffer !== 'undefined';
const isNestedSupported = isCrossOriginIsolated && hasSharedArrayBuffer && !isInsideWebContainerPreview;

if (envEl) {
  envEl.textContent = JSON.stringify(
    {
      crossOriginIsolated: isCrossOriginIsolated,
      sharedArrayBuffer: hasSharedArrayBuffer,
      insideWebContainerPreview: isInsideWebContainerPreview,
      nestedBootSupported: isNestedSupported,
    },
    null,
    2,
  );
}

if (limitationEl) {
  limitationEl.textContent = isInsideWebContainerPreview
    ? 'Nested WebContainer execution inside GB Coder preview is unsupported: WebContainer requires a top-level COOP/COEP origin and single-instance runtime ownership. Export this starter and run npm run dev locally to boot @webcontainer/api.'
    : isCrossOriginIsolated
      ? 'Top-level cross-origin isolation detected. Click Boot WebContainer to mount files and run node -v.'
      : 'Cross-origin isolation (COOP/COEP) is missing. Serve with COOP: same-origin and COEP: require-corp.';
}

if (bootBtn && !isNestedSupported) {
  bootBtn.disabled = true;
}

bootBtn?.addEventListener('click', async () => {
  if (!outputEl || !isNestedSupported) return;
  bootBtn.disabled = true;
  outputEl.textContent = 'Booting @webcontainer/api...';

  try {
    const wc = await WebContainer.boot();
    await wc.mount({
      'hello.js': {
        file: { contents: 'console.log("Hello from WebContainer", process.version);' },
      },
    });
    const proc = await wc.spawn('node', ['hello.js']);
    let logs = '';
    await proc.output.pipeTo(
      new WritableStream({
        write(chunk) {
          logs += chunk;
          outputEl.textContent = logs;
        },
      }),
    );
    await proc.exit;
  } catch (err) {
    outputEl.textContent = err instanceof Error ? err.message : String(err);
  } finally {
    bootBtn.disabled = false;
  }
});
