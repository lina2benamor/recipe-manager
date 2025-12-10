import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MealPlanService } from '../../services/meal-plan';
import { RecipeService } from '../../services/recipe';
import { MealPlan } from '../../models/meal-plan.model';
import { AuthService } from '../../services/auth';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-meal-planner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './meal-planner.html',
  styleUrl: './meal-planner.css'
})
export class MealPlanner implements OnInit {
  mealPlanService = inject(MealPlanService);
  recipeService = inject(RecipeService);
  authService = inject(AuthService);

  days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  types: ('Breakfast' | 'Lunch' | 'Dinner')[] = ['Breakfast', 'Lunch', 'Dinner'];

  mealPlans: MealPlan[] = [];
  recipes$!: Observable<Recipe[]>;
  recipes: Recipe[] = [];

  // Selection state
  selectedDay = 'Monday';
  selectedType: 'Breakfast' | 'Lunch' | 'Dinner' = 'Breakfast';
  selectedRecipeId = '';

  ngOnInit() {
    this.refreshPlans();
    this.recipes$ = this.recipeService.getRecipes();
    this.recipes$.subscribe(r => this.recipes = r);
  }

  refreshPlans() {
    this.mealPlanService.getMealPlans().subscribe(plans => this.mealPlans = plans);
  }

  getPlan(day: string, type: string): MealPlan | undefined {
    return this.mealPlans.find(p => p.day === day && p.type === type);
  }

  getRecipeName(id: string): string {
    return this.recipes.find(r => r.id === id)?.title || 'Unknown Recipe';
  }

  addPlan() {
    if (this.selectedRecipeId) {
      const newPlan: Omit<MealPlan, 'id'> = {
        userId: this.authService.currentUser()!.id,
        day: this.selectedDay,
        type: this.selectedType,
        recipeId: this.selectedRecipeId
      };

      // Check if exists and delete first? Or just simple append for demo (json-server appends)
      // Ideally remove existing for that slot first
      const existing = this.getPlan(this.selectedDay, this.selectedType);
      if (existing) {
        this.mealPlanService.removeMealPlan(existing.id).subscribe(() => {
          this.mealPlanService.addMealPlan(newPlan).subscribe(() => this.refreshPlans());
        });
      } else {
        this.mealPlanService.addMealPlan(newPlan).subscribe(() => this.refreshPlans());
      }
    }
  }

  removePlan(id: string) {
    this.mealPlanService.removeMealPlan(id).subscribe(() => this.refreshPlans());
  }
}
