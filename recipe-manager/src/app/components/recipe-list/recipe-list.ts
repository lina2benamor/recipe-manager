import { Component, inject } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { RecipeService } from '../../services/recipe';
import { RouterLink } from '@angular/router';
import { Recipe } from '../../models/recipe.model';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { combineLatest, debounceTime, map, startWith } from 'rxjs';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css'
})
export class RecipeList {
  recipeService = inject(RecipeService);
  searchControl = new FormControl('');

  recipes$ = combineLatest([
    this.recipeService.getRecipes(),
    this.searchControl.valueChanges.pipe(startWith(''), debounceTime(300))
  ]).pipe(
    map(([recipes, searchTerm]) => {
      if (!searchTerm) return recipes;
      const lowerTerm = searchTerm.toLowerCase();
      return recipes.filter(recipe =>
        recipe.ingredients.some(ing => ing.toLowerCase().includes(lowerTerm)) ||
        recipe.title.toLowerCase().includes(lowerTerm)
      );
    })
  );
}
