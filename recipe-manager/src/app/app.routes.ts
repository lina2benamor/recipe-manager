import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { RecipeList } from './components/recipe-list/recipe-list';
import { MealPlanner } from './components/meal-planner/meal-planner';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { RecipeDetail } from './components/recipe-detail/recipe-detail';
import { inject } from '@angular/core';
import { AuthService } from './services/auth';
import { Router } from '@angular/router';

const adminGuard = () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    return auth.isAdmin() ? true : router.parseUrl('/login');
};

export const routes: Routes = [
    { path: '', redirectTo: 'recipes', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'recipes', component: RecipeList },
    { path: 'recipes/:id', component: RecipeDetail },
    { path: 'planner', component: MealPlanner },
    { path: 'admin', component: AdminDashboard, canActivate: [adminGuard] },
];
