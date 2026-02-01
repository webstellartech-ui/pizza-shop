export type Ingredient = {
    id: string;
    image: string; // Path relative to public (e.g., "/assets/Ingredients/...")
};

export type Pizza = {
    id: string;
    name: string;
    image: string; // Path relative to public (e.g., "/assets/Pizzas/...")
    ingredients: string[]; // List of ingredient IDs from the master list
};

export const INGREDIENTS: Record<string, Ingredient> = {
    "fresh-arugula": { id: "fresh-arugula", image: "/assets/Ingredients/ingredients-fresh-arugula.webp" },
    "basil": { id: "basil", image: "/assets/Ingredients/ingredients-basil.webp" },
    "blackolives": { id: "blackolives", image: "/assets/Ingredients/ingredients-blackolives.webp" },
    "fresh-mozzarella": { id: "fresh-mozzarella", image: "/assets/Ingredients/ingredients-fresh-mozzarella.webp" },
    "garlic-cloves": { id: "garlic-cloves", image: "/assets/Ingredients/ingredients-garlic-cloves.webp" },
    "mushroom-slices": { id: "mushroom-slices", image: "/assets/Ingredients/ingredients-mushroom-slices.webp" },
    "olive-oil-drizzle": { id: "olive-oil-drizzle", image: "/assets/Ingredients/ingredients-olive-oil-drizzle.webp" },
    "parmesan-cheese": { id: "parmesan-cheese", image: "/assets/Ingredients/ingredients-parmesan-cheese.webp" },
    "pepperoni-slices": { id: "pepperoni-slices", image: "/assets/Ingredients/ingredients-pepperoni-slices.webp" },
    "red-bell-pepper": { id: "red-bell-pepper", image: "/assets/Ingredients/ingredients-red-bell-pepper.webp" },
    "red-onion": { id: "red-onion", image: "/assets/Ingredients/ingredients-red-onion.webp" },
    "rosemary-springs": { id: "rosemary-springs", image: "/assets/Ingredients/ingredients-rosemary-springs.webp" },
    "tomatoes": { id: "tomatoes", image: "/assets/Ingredients/ingredients-tomatoes.webp" },
    "wheatflour-effect": { id: "wheatflour-effect", image: "/assets/Ingredients/ingredients-wheatflour-effect.webp" },
};

export const PIZZAS: Pizza[] = [
    {
        id: "margherita",
        name: "MARGHERITA",
        image: "/assets/Pizzas/pizza-1.webp",
        ingredients: ["tomatoes", "basil", "fresh-mozzarella"],
    },
    {
        id: "the-blanco",
        name: "THE BLANCO",
        image: "/assets/Pizzas/pizza-2.webp",
        ingredients: ["garlic-cloves", "parmesan-cheese", "olive-oil-drizzle"],
    },
    {
        id: "tuscany",
        name: "TUSCANY",
        image: "/assets/Pizzas/pizza-3.webp",
        ingredients: ["rosemary-springs", "fresh-arugula", "red-onion"],
    },
    {
        id: "mr-potato-head",
        name: "MR. POTATO",
        image: "/assets/Pizzas/pizza-4.webp",
        ingredients: ["mushroom-slices", "red-bell-pepper", "blackolives"],
    },
    {
        id: "the-big-cheesy",
        name: "THE CHEESY",
        image: "/assets/Pizzas/pizza-5.webp",
        ingredients: ["fresh-mozzarella", "parmesan-cheese", "garlic-cloves"],
    },
    {
        id: "the-jerk",
        name: "THE JERK",
        image: "/assets/Pizzas/pizza-6.webp",
        ingredients: ["pepperoni-slices", "red-bell-pepper", "red-onion"],
    },
    {
        id: "old-smokey",
        name: "OLD SMOKEY",
        image: "/assets/Pizzas/pizza-7.webp",
        ingredients: ["blackolives", "mushroom-slices", "rosemary-springs"],
    },
    {
        id: "the-veggie",
        name: "THE VEGGIE",
        image: "/assets/Pizzas/pizza-8.webp",
        ingredients: ["fresh-arugula", "tomatoes", "basil"],
    },
    {
        id: "pizza-9",
        name: "THE MEATY",
        image: "/assets/Pizzas/pizza-9.webp",
        ingredients: ["pepperoni-slices", "fresh-mozzarella", "blackolives"],
    },
    {
        id: "pizza-10",
        name: "THE SUPREME",
        image: "/assets/Pizzas/pizza-10.webp",
        ingredients: ["red-bell-pepper", "red-onion", "mushroom-slices"],
    },
];
