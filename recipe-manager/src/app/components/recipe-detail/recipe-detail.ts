import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RecipeService } from '../../services/recipe';
import { Recipe } from '../../models/recipe.model';
import { Observable, switchMap } from 'rxjs';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.css'
})
export class RecipeDetail implements OnInit {
  route = inject(ActivatedRoute);
  recipeService = inject(RecipeService);

  recipe$!: Observable<Recipe>;

  ngOnInit() {
    this.recipe$ = this.route.paramMap.pipe(
      switchMap(params => this.recipeService.getRecipe(params.get('id')!))
    );
  }
}
