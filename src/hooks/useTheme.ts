import { useSite } from '../lib/site-context';

export const useTheme = () => {
  const { theme, toggleTheme } = useSite();
  return { theme, toggleTheme };
};
