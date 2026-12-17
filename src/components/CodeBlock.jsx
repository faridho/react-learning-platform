import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export default function CodeBlock({ code, filename = 'Contoh.jsx' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="code-block-wrap">
      <div className="code-block-header">
        <span>{filename}</span>
        <button type="button" className="copy-btn" onClick={handleCopy}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? 'Tersalin' : 'Salin Kode'}</span>
        </button>
      </div>
      <pre className="code-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}
