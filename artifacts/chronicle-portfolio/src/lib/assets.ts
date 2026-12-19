function getCleanBase(): string {
  const raw = import.meta.env.BASE_URL || '/';
  if (raw === './' || raw === '.') return '/';
  return raw.endsWith('/') ? raw : `${raw}/`;
}

const baseUrl = getCleanBase();

export function assetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${baseUrl}${clean}`;
}
