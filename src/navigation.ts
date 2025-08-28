import {createNavigation} from 'next-intl/navigation';
 
export const {Link, redirect, usePathname, useRouter} = createNavigation({
  locales: ['en', 'fa'],
  localePrefix: 'always'
});
