'use client';

import Link from 'next/link';
import { Globe, Moon, Sun } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { usePathname, useRouter } from 'next/navigation';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

export default function Header() {
  const t = useTranslations();
  const locale = useLocale();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  // true on the client, false during SSR – avoids theme hydration mismatch
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  const switchLocale = () => {
    const newLocale = locale === 'de' ? 'en' : 'de';
    const currentPath = pathname.replace(`/${locale}`, '');
    router.push(`/${newLocale}${currentPath}`);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="header">
      <div className="container">
        <Link href={`/${locale}/projects`} className="logo">
          {t('home.title')}
        </Link>
        
        <nav className="nav">
          <Link href={`/${locale}/projects`} className="nav-link">
            {t('nav.projects')}
          </Link>
          <Link href={`/${locale}/cv`} className="nav-link">
            {t('nav.cv')}
          </Link>
        </nav>

        <div className="controls">
          <button
            onClick={switchLocale}
            className="control-btn"
            aria-label="Toggle Language"
          >
            <Globe size={20} />
          </button>
          
          {mounted && (
            <button
              onClick={toggleTheme}
              className="control-btn"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
