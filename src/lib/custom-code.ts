export const CUSTOM_CODE_FIELD_LIMIT = 50 * 1024;
export const CUSTOM_CODE_TOTAL_LIMIT = 150 * 1024;

export function getCustomCodeBytes(value: string): number {
  return new TextEncoder().encode(String(value ?? "")).length;
}

export function buildCustomCodeDocument(content: Record<string, string>): string {
  const html = String(content.html ?? "");
  const css = String(content.css ?? "").replace(/<\\/style/gi, "<\\\\/style");
  const js = String(content.js ?? "").replace(/<\\/script/gi, "<\\\\/script");
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src https: data: blob:; media-src https: data: blob:; style-src 'unsafe-inline' https:; font-src https: data:; script-src 'unsafe-inline'; connect-src 'none'; form-action 'none'; base-uri 'none'"><style>${css}</style></head><body>${html}<script>${js}<\\/script></body></html>`;
}
