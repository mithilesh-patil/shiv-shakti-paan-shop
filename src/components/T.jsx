// Bilingual text. Both versions are rendered; CSS in globals.css shows Gujarati
// unless <html data-lang="hi">, so this works in Server and Client Components alike
// and switching language never re-renders anything.
export function T({ hi, gu }) {
  if (!gu) return hi;
  return (
    <>
      <span className="lang-hi">{hi}</span>
      <span className="lang-gu" lang="gu">
        {gu}
      </span>
    </>
  );
}
