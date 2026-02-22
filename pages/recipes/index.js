import { useState } from 'react';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { getRecipes, getCategories } from '../../services/cms';
import RecipeCard from '../../components/RecipeCard';
import LanguageSwitcher from '../../components/LanguageSwitcher';

export default function Recipes({ initialRecipes, categories }) {
    const { t } = useTranslation('common');
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');

    const filteredRecipes = initialRecipes.filter((recipe) => {
        const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === '' || recipe.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen">
            <header className="glass-header sticky top-0 z-50 print:hidden">
                <div className="container mx-auto px-6 py-5 flex justify-between items-center">
                    <h1 className="text-3xl font-black text-gray-900 tracking-tighter cursor-pointer" onClick={() => window.location.href = '/'}>
                        PARTNR<span className="text-accent">.</span>
                    </h1>
                    <LanguageSwitcher />
                </div>
            </header>

            <main className="container mx-auto px-6 py-16">
                <header className="mb-16">
                    <h2 className="text-5xl font-black mb-8 text-gray-900 leading-tight tracking-tighter">
                        Find your next <br />
                        <span className="text-accent">culinary adventure.</span>
                    </h2>

                    <div className="flex flex-col md:flex-row gap-4 p-2 bg-white rounded-3xl shadow-xl border border-gray-100 max-w-4xl">
                        <div className="flex-grow flex items-center px-4">
                            <svg className="w-5 h-5 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                type="text"
                                data-testid="search-input"
                                placeholder={t('search_placeholder')}
                                className="w-full py-4 bg-transparent outline-none text-gray-900 font-medium"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="w-full md:w-64 border-t md:border-t-0 md:border-l border-gray-100 flex items-center pr-2">
                            <select
                                data-testid="category-filter"
                                className="w-full p-4 bg-transparent outline-none text-gray-900 font-black uppercase tracking-widest text-[10px] cursor-pointer"
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                            >
                                <option value="">{t('category_filter')}</option>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {filteredRecipes.map((recipe) => (
                        <RecipeCard key={recipe.id} recipe={recipe} />
                    ))}
                </div>

                {filteredRecipes.length === 0 && (
                    <div className="text-center py-32 border-2 border-dashed border-gray-100 rounded-[3rem]">
                        <p className="text-2xl text-gray-400 font-black tracking-tighter italic">
                            No recipes found for your search...
                        </p>
                    </div>
                )}
            </main>

            <footer className="bg-gray-900 text-gray-500 py-20 mt-20 print:hidden">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-white text-3xl font-black mb-4 tracking-tighter">PARTNR.</h2>
                    <p className="mb-12">&copy; 2026 Partnr Recipe Blog. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

export async function getStaticProps({ locale }) {
    const [recipes, categories] = await Promise.all([
        getRecipes(locale),
        getCategories()
    ]);

    return {
        props: {
            initialRecipes: recipes,
            categories,
            ...(await serverSideTranslations(locale, ['common'])),
        },
    };
}
