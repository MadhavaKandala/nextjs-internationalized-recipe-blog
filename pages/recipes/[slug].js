import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import Image from 'next/image';
import { NextSeo } from 'next-seo';
import dynamic from 'next/dynamic';

const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

import { getRecipeBySlug, getRecipes } from '../../services/cms';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import SocialSharingButtons from '../../components/SocialSharingButtons';

export default function RecipeDetail({ recipe }) {
    const { t } = useTranslation('common');

    if (!recipe) return null;

    return (
        <div className="min-h-screen">
            <NextSeo
                title={`${recipe.title} | Partnr Recipe Blog`}
                description={recipe.description}
                openGraph={{
                    title: recipe.title,
                    description: recipe.description,
                    images: [
                        {
                            url: recipe.featuredImage,
                            width: 800,
                            height: 600,
                            alt: recipe.title,
                        },
                    ],
                }}
            />

            <header className="glass-header sticky top-0 z-50 print:hidden">
                <div className="container mx-auto px-6 py-5 flex justify-between items-center">
                    <h1 className="text-3xl font-black text-gray-900 tracking-tighter cursor-pointer" onClick={() => window.location.href = '/'}>
                        PARTNR<span className="text-accent">.</span>
                    </h1>
                    <LanguageSwitcher />
                </div>
            </header>

            <main className="container mx-auto px-6 py-12">
                <article className="max-w-5xl mx-auto">
                    <header className="mb-16 text-center">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-accent-light text-accent text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                            {recipe.cuisine} • {recipe.difficulty}
                        </div>
                        <h1 data-testid="recipe-title" className="text-5xl md:text-7xl font-black mb-8 text-gray-900 leading-[1.1] tracking-tighter">
                            {recipe.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-500 italic font-medium max-w-3xl mx-auto leading-relaxed">
                            "{recipe.description}"
                        </p>
                    </header>

                    <div className="relative h-[60vh] w-full mb-16 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                        <Image
                            src={recipe.featuredImage}
                            alt={recipe.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    <div className="grid lg:grid-cols-[1fr_2fr] gap-16 mb-20 items-start">
                        <aside className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 lg:sticky lg:top-32">
                            <h2 className="text-3xl mb-8 flex items-center gap-3">
                                {t('ingredients_heading')}
                            </h2>
                            <ul data-testid="recipe-ingredients" className="space-y-6">
                                {recipe.ingredients.map((ing, index) => (
                                    <li key={index} className="text-gray-700 flex items-start gap-4 group">
                                        <span className="w-2 h-2 rounded-full bg-accent mt-2.5 group-hover:scale-150 transition-transform"></span>
                                        <span className="text-lg font-medium">{ing}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col gap-6 text-gray-400 font-black text-[10px] tracking-widest uppercase">
                                <div className="flex justify-between">
                                    <span>Time</span>
                                    <span className="text-gray-900">{recipe.cookingTime}m</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Difficulty</span>
                                    <span className="text-gray-900">{recipe.difficulty}</span>
                                </div>
                            </div>
                        </aside>

                        <div className="space-y-16">
                            <section>
                                <h2 className="text-3xl mb-8 flex items-center gap-3">
                                    {t('instructions_heading')}
                                </h2>
                                <div data-testid="recipe-instructions" className="text-gray-700 leading-[1.8] text-xl font-medium space-y-8">
                                    {recipe.instructions.split('\n').map((para, i) => para.trim() && (
                                        <p key={i} className="pl-8 border-l-4 border-accent-light hover:border-accent transition-colors">
                                            {para}
                                        </p>
                                    ))}
                                </div>
                            </section>

                            {recipe.videoUrl && (
                                <section className="print-hidden">
                                    <h2 className="text-3xl mb-8 leading-tight">Video Masterclass</h2>
                                    <div className="aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white ring-1 ring-gray-100">
                                        <ReactPlayer
                                            url={recipe.videoUrl}
                                            width="100%"
                                            height="100%"
                                            controls
                                        />
                                    </div>
                                </section>
                            )}

                            <div className="pt-12 border-t border-gray-100 print-hidden">
                                <SocialSharingButtons title={recipe.title} />
                            </div>
                        </div>
                    </div>
                </article>
            </main>

            <footer className="bg-gray-900 text-gray-500 py-20 mt-20 print-hidden">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-white text-3xl font-black mb-4 tracking-tighter">PARTNR.</h2>
                    <p className="mb-12">&copy; 2026 Partnr Recipe Blog. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

export async function getStaticPaths({ locales }) {
    const recipes = await getRecipes('en');

    const paths = [];
    locales.forEach((locale) => {
        recipes.forEach((recipe) => {
            paths.push({
                params: { slug: recipe.slug },
                locale,
            });
        });
    });

    return {
        paths,
        fallback: false,
    };
}

export async function getStaticProps({ params, locale }) {
    const recipe = await getRecipeBySlug(params.slug, locale);

    if (!recipe) {
        return { notFound: true };
    }

    return {
        props: {
            recipe,
            ...(await serverSideTranslations(locale, ['common'])),
        },
    };
}
