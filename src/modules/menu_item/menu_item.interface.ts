export interface IMenuItem {
    name: string;
    description?: string;
    restaurantId?: string;
    categoryName?: string;
    imageUrl?: string;
    price?: number;
    isAvailable?: boolean;
    preparationTime?: number;
};