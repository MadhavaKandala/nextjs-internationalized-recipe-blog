import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { NextSeo } from 'next-seo';

import { getFeaturedRecipes } from '../services/cms';
import RecipeCard from '../components/RecipeCard';
import LanguageSwitcher from '../components/LanguageSwitcher';
import NewsletterForm from '../components/NewsletterForm';

export default function Home({ featuredRecipes }) {
    const { t } = useTranslation('common');

    return (
        <div className="min-h-screen">
            <NextSeo
                title={t('featured_recipes') + " | Partnr Recipe Blog"}
                description="Discover delicious recipes from around the world."
            />

            <header className="glass-header sticky top-0 z-50 print:hidden">
                <div className="container mx-auto px-6 py-5 flex justify-between items-center">
                    <h1 className="text-3xl font-black text-gray-900 tracking-tighter">
                        PARTNR<span className="text-accent">.</span>
                    </h1>
                    <LanguageSwitcher />
                </div>
            </header>

            <main className="container mx-auto px-6 py-16">
                <section className="mb-20">
                    <header className="max-w-2xl mx-auto text-center mb-16">
                        <h2 className="text-5xl font-black mb-4 text-gray-900" data-testid="featured-recipes">
                            {t('featured_recipes')}
                        </h2>
                        <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
                        <p className="text-gray-600 text-lg italic">
                            Handpicked culinary inspirations for your next meal.
                        </p>
                    </header>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {featuredRecipes.map((recipe) => (
                            <RecipeCard key={recipe.id} recipe={recipe} />
                        ))}
                    </div>
                </section>

                <section className="max-w-4xl mx-auto bg-warm-kitchen p-12 rounded-3xl shadow-2xl border border-white/50 relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-accent/5 rounded-full blur-3xl"></div>
                    <NewsletterForm />
                </section>
            </main>

            <footer className="bg-gray-900 text-gray-400 py-16 mt-20 print:hidden">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-white text-2xl font-bold mb-4">PARTNR.</h2>
                    <p className="mb-8">&copy; 2026 Partnr Recipe Blog. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

export async function getStaticProps({ locale }) {
    const featuredRecipes = await getFeaturedRecipes(locale);
    return {
        props: {
            featuredRecipes,
            ...(await serverSideTranslations(locale, ['common'])),
        },
    };
}
