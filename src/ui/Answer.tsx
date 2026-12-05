/** The one "reveal the answer" block for React views. HTML-string content uses the same `details.model` > `.ma` markup. */
export default function Answer({ html, label = 'Model answer', open }: { html: string; label?: string; open?: boolean }) {
  return <details className="model" open={open}><summary>{label}</summary><div className="ma" dangerouslySetInnerHTML={{ __html: html }} /></details>;
}
