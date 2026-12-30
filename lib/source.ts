// Reads the utm tags on the current address, so a saved email shows which video or ad it came from.
// Nothing is stored in the visitor's browser.
export function visitSource(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  const source: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
    const value = params.get(key);
    if (value) source[key] = value.slice(0, 100);
  }
  return source;
}
