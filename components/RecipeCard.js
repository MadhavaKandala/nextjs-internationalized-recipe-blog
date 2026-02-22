import Link from 'next/link';
import Image from 'next/image';
import { useTranslation } from 'next-i18next';

const RecipeCard = ({ recipe }) => {
    const { t } = useTranslation('common');

    return (
        <Link href={`/recipes/${recipe.slug}`} className="group">
            <div data-testid="recipe-card" className="recipe-card-hover bg-white rounded-3xl overflow-hidden shadow-sm h-full flex flex-col border border-gray-100">
                <div className="relative h-72 w-full overflow-hidden">
                    <Image
                        src={recipe.featuredImage}
                        alt={recipe.title}
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-accent shadow-sm border border-accent/10">
                        {recipe.cuisine}
                    </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                    <h3 className="text-2xl font-black mb-3 text-gray-900 leading-[1.1] tracking-tight group-hover:text-accent transition-colors duration-300">
                        {recipe.title}
                    </h3>
                    <p className="text-gray-500 text-sm mb-8 line-clamp-2 leading-relaxed italic font-medium">
                        {recipe.description}
                    </p>
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mt-auto pt-6 border-t border-gray-50">
                        <span className="flex items-center gap-2">
                            {recipe.cookingTime} MIN
                        </span>
                        <span className="flex items-center gap-2">
                            {recipe.difficulty}
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default RecipeCard;
