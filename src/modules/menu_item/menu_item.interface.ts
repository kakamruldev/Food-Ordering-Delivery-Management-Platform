export interface IMenuItem {
    category_id:string
    name: string;
    description?: string;
    restaurantId?: string;
    categoryName?: string;
    image_url?: string;
    price?: number;
    is_available?: boolean;
    preparation_time?: number;
};