import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecipeService } from '../../services/recipe';
import { Recipe } from '../../models/recipe.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {
  recipeService = inject(RecipeService);
  fb = inject(FormBuilder);

  recipes$ = this.recipeService.getRecipes();

  // Store base64 string
  imageBase64: string | null = null;

  recipeForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    ingredients: ['', Validators.required],
  });

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imageBase64 = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  addRecipe() {
    if (this.recipeForm.valid && this.imageBase64) {
      const formVal = this.recipeForm.value;
      const newRecipe: Omit<Recipe, 'id'> = {
        title: formVal.title!,
        description: formVal.description!,
        ingredients: formVal.ingredients!.split(',').map(s => s.trim()),
        image: this.imageBase64
      };

      this.recipeService.addRecipe(newRecipe).subscribe(() => {
        this.recipeForm.reset();
        this.imageBase64 = null;
        // Reset file input manually if needed or via ViewChild
        this.recipes$ = this.recipeService.getRecipes();
      });
    } else if (!this.imageBase64) {
      alert('Please upload an image');
    }
  }

  deleteRecipe(id: string) {
    if (confirm('Are you sure?')) {
      this.recipeService.deleteRecipe(id).subscribe(() => {
        this.recipes$ = this.recipeService.getRecipes();
      });
    }
  }
}
