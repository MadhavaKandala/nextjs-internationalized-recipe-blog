const recipes = [
    {
        id: '1',
        slug: 'classic-spanish-paella',
        title: {
            en: 'Classic Spanish Paella',
            es: 'Paella Española Clásica',
            fr: 'Paella Espagnole Classique'
        },
        description: {
            en: 'A traditional saffron-infused rice dish with seafood and vegetables.',
            es: 'Un plato de arroz tradicional con azafrán, mariscos y verduras.',
            fr: 'Un plat de riz traditionnel à l\'art de safran avec des fruits de mer et des légumes.'
        },
        ingredients: {
            en: ['2 cups bomba rice', '4 cups chicken broth', '1 tsp saffron threads', '1/2 lb shrimp', '1/2 lb mussels'],
            es: ['2 tazas de arroz bomba', '4 tazas de caldo de pollo', '1 cucharadita de hebras de azafrán', '1/2 lb de camarones', '1/2 lb de mejillones'],
            fr: ['2 tasses de riz bomba', '4 tasses de bouillon de poulet', '1 cuillère à café de safran', '250g de crevettes', '250g de moules']
        },
        instructions: {
            en: '1. Heat oil in a paella pan. 2. Sauté vegetables. 3. Add rice and saffron. 4. Pour in broth and simmer. 5. Add seafood and cook until done.',
            es: '1. Calentar aceite en una paellera. 2. Saltear verduras. 3. Añadir arroz y azafrán. 4. Verter el caldo y cocinar a fuego lento. 5. Añadir mariscos y cocinar hasta que estén listos.',
            fr: '1. Faire chauffer l\'huile dans une poêle à paella. 2. Faire sauter les légumes. 3. Ajouter le riz et le safran. 4. Verser le bouillon et laisser mijoter. 5. Ajouter les fruits de mer et cuire jusqu\'à ce qu\'ils soient cuits.'
        },
        featuredImage: 'https://images.unsplash.com/photo-1534080564607-6e773ee2f47a?auto=format&fit=crop&w=800&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=kYI9C7zY6wU',
        cuisine: 'Spanish',
        category: 'Main Course',
        difficulty: 'Medium',
        cookingTime: 45,
        tags: ['Seafood', 'Rice', 'Traditional'],
        isFeatured: true
    },
    {
        id: '2',
        slug: 'french-onion-soup',
        title: {
            en: 'French Onion Soup',
            es: 'Sopa de Cebolla Francesa',
            fr: 'Soupe à l\'Oignon Française'
        },
        description: {
            en: 'Rich, caramelized onion broth topped with crusty bread and melted Gruyère.',
            es: 'Rico caldo de cebolla caramelizada con pan crujiente y queso Gruyère derretido.',
            fr: 'Riche bouillon d\'oignons caramélisés garni de pain croustillant et de Gruyère fondu.'
        },
        ingredients: {
            en: ['4 large onions', '6 cups beef stock', 'Gruyère cheese', 'Baguette slices'],
            es: ['4 cebollas grandes', '6 tazas de caldo de res', 'Queso Gruyère', 'Rebanadas de baguette'],
            fr: ['4 gros oignons', '1.5L de bouillon de bœuf', 'Fromage Gruyère', 'Tranches de baguette']
        },
        instructions: {
            en: '1. Caramelize onions. 2. Add beef stock and simmer. 3. Place baguette on top. 4. Cover with cheese and broil.',
            es: '1. Caramelizar cebollas. 2. Añadir caldo de res y cocinar a fuego lento. 3. Colocar baguette encima. 4. Cubrir con queso y gratinar.',
            fr: '1. Caraméliser les oignons. 2. Ajouter le bouillon de bœuf et laisser mijoter. 3. Placer la baguette dessus. 4. Couvrir de fromage et gratiner.'
        },
        featuredImage: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=800&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=S-tS_70Togk',
        cuisine: 'French',
        category: 'Soup',
        difficulty: 'Medium',
        cookingTime: 60,
        tags: ['Onion', 'Soup', 'Cheese'],
        isFeatured: true
    }
];

export const getRecipes = async (locale = 'en') => {
    return recipes.map(recipe => ({
        ...recipe,
        title: recipe.title[locale] || recipe.title['en'],
        description: recipe.description[locale] || recipe.description['en'],
        ingredients: recipe.ingredients[locale] || recipe.ingredients['en'],
        instructions: recipe.instructions[locale] || recipe.instructions['en']
    }));
};

export const getRecipeBySlug = async (slug, locale = 'en') => {
    const recipe = recipes.find(r => r.slug === slug);
    if (!recipe) return null;
    return {
        ...recipe,
        title: recipe.title[locale] || recipe.title['en'],
        description: recipe.description[locale] || recipe.description['en'],
        ingredients: recipe.ingredients[locale] || recipe.ingredients['en'],
        instructions: recipe.instructions[locale] || recipe.instructions['en']
    };
};

export const getFeaturedRecipes = async (locale = 'en') => {
    const allLocalized = await getRecipes(locale);
    return allLocalized.filter(r => r.isFeatured);
};

export const getCategories = async () => {
    return ['Main Course', 'Soup', 'Dessert', 'Appetizer'];
};
