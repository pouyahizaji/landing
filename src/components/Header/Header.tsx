'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/navigation';
import { useLocale } from 'next-intl';
import Button from '../Button/Button';

export default function Header() {
  const t = useTranslations('Header');
  const pathname = usePathname();
  const locale = useLocale();

  const otherLocale = locale === 'en' ? 'fa' : 'en';
  const isAboutPage = pathname === '/about';

  return (
    <header className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between p-4 bg-black bg-opacity-25 text-white">
      <h1 className="text-3xl font-bold">{t('brand')}</h1>
      <nav className="flex flex-row items-center gap-4">
        <Link href={isAboutPage ? '/' : '/about'}>
            <Button className="bg-white hover:opacity-90 text-gray-700">
                {isAboutPage ? t('home') : t('aboutUs')}
            </Button>
        </Link>
        <Link href={pathname} locale={otherLocale}>
          <Button className="bg-white hover:opacity-90 text-gray-700">
            {t('changeLang')}
          </Button>
        </Link>
      </nav>
    </header>
  );
}
