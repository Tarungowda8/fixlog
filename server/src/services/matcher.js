const STOP = new Set(['the','a','an','at','in','of','to','is','on','for']);
export function tokenize(text) {
  const clean = text
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/(?:[A-Za-z]:)?(?:[\\/][\w.@-]+)+(?::\d+)*/g, ' ')
    .replace(/\b[\w.-]+\.[cm]?[jt]sx?(?::\d+)+/g, ' ')
    .replace(/\b[0-9a-f]{24}\b/gi, ' ')
    .replace(/\d{4}-\d{2}-\d{2}[T\d:.Z+-]*/g, ' ')
    .replace(/\b\d{4,}\b/g, ' ')
    .toLowerCase();
  return [...new Set(clean.match(/[a-z_][a-z0-9_]+/g) || [])].filter(w => !STOP.has(w));
}
export function similarity(a, b) {
  const setB = new Set(b);
  const shared = a.filter(w => setB.has(w)).length;
  const total = a.length + b.length - shared;
  return total === 0 ? 0 : shared / total;
}
