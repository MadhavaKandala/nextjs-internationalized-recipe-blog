import { useRouter } from 'next/router';
import Link from 'next/link';

const LanguageSwitcher = () => {
    const router = useRouter();
    const { locales, locale: currentLocale, pathname, query, asPath } = router;

    const localeNames = {
        en: 'English',
        es: 'Español',
        fr: 'Français'
    };

    return (
        <div data-testid="language-switcher" className="flex items-center gap-1 bg-gray-100/50 p-1 rounded-full border border-gray-200/50">
            {locales.map((loc) => (
                <Link
                    key={loc}
                    href={{ pathname, query }}
                    as={asPath}
                    locale={loc}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${currentLocale === loc
                        ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50'
                        : 'text-gray-500 hover:text-gray-900'
                        }`}
                >
                    {loc.toUpperCase()}
                </Link>
            ))}
        </div>
    );
};

export default LanguageSwitcher;
