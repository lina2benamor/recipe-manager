import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MealPlan } from '../models/meal-plan.model';
import { Observable } from 'rxjs';
import { AuthService } from './auth';

@Injectable({
    providedIn: 'root',
})
export class MealPlanService {
    private apiUrl = 'http://localhost:3000/mealPlans';
    private http = inject(HttpClient);
    private authService = inject(AuthService);

    getMealPlans(): Observable<MealPlan[]> {
        const userId = this.authService.currentUser()?.id;
        return this.http.get<MealPlan[]>(`${this.apiUrl}?userId=${userId}`);
    }

    addMealPlan(mealPlan: Omit<MealPlan, 'id'>): Observable<MealPlan> {
        return this.http.post<MealPlan>(this.apiUrl, mealPlan);
    }

    removeMealPlan(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
