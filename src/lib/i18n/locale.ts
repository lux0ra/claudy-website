export const languages = ['en', 'ru'] as const;
export type Language = (typeof languages)[number];

export function languageFromPath(pathname: string): Language {
  return pathname === '/ru' || pathname.startsWith('/ru/') ? 'ru' : 'en';
}

export function localizedPath<T extends string>(language: Language, path: T): T | `/ru${T}` {
  return language === 'ru' ? `/ru${path}` : path;
}

export function basePath(pathname: string): string {
  return (
    (languageFromPath(pathname) === 'ru' ? pathname.slice(3) : pathname).replace(/\/$/, '') || '/'
  );
}
