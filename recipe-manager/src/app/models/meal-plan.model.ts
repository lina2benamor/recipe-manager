export interface MealPlan {
    id: string;
    userId: string;
    day: string; // 'Monday', 'Tuesday', etc.
    type: 'Breakfast' | 'Lunch' | 'Dinner';
    recipeId: string;
}
