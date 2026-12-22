import { createContext } from 'svelte';
import { en } from './en';
import { ru } from './ru';
import { localizedPath, type Language } from './locale';

const dictionaries = { en, ru };
const [getLanguage, setLanguage] = createContext<() => Language>();

export { setLanguage };
export function useLocale() {
  const language = getLanguage();
  return {
    get language() {
      return language();
    },
    get text() {
      return dictionaries[language()];
    },
    path: (path: string) => localizedPath(language(), path),
  };
}
