import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
import { MealSummary, MealDetail, Category } from '../models/meal.model';

@Injectable({ providedIn: 'root' })
export class MealService {
  private baseUrl = 'https://www.themealdb.com/api/json/v1/1';
  private favoritesKey = 'recipe_favorites';

  constructor(private http: HttpClient) {}

  searchByName(query: string): Observable<MealSummary[]> {
    return this.http.get<any>(`${this.baseUrl}/search.php?s=${query}`).pipe(
      map(res => res.meals || [])
    );
  }

  getByCategory(category: string): Observable<MealSummary[]> {
    return this.http.get<any>(`${this.baseUrl}/filter.php?c=${category}`).pipe(
      map(res => res.meals || [])
    );
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<any>(`${this.baseUrl}/list.php?c=list`).pipe(
      map(res => res.meals || [])
    );
  }

  getMealById(id: string): Observable<MealDetail | null> {
    return this.http.get<any>(`${this.baseUrl}/lookup.php?i=${id}`).pipe(
      map(res => {
        if (!res.meals || res.meals.length === 0) return null;
        const m = res.meals[0];
        const ingredients: { ingredient: string; measure: string }[] = [];
        for (let i = 1; i <= 20; i++) {
          const ing = m[`strIngredient${i}`];
          const meas = m[`strMeasure${i}`];
          if (ing && ing.trim()) {
            ingredients.push({ ingredient: ing.trim(), measure: meas?.trim() || '' });
          }
        }
        return {
          idMeal: m.idMeal, strMeal: m.strMeal, strCategory: m.strCategory,
          strArea: m.strArea, strInstructions: m.strInstructions,
          strMealThumb: m.strMealThumb, strYoutube: m.strYoutube, ingredients
        } as MealDetail;
      })
    );
  }

  getRandomMeal(): Observable<MealSummary | null> {
    return this.http.get<any>(`${this.baseUrl}/random.php`).pipe(
      map(res => res.meals?.[0] || null)
    );
  }

  getFavorites(): string[] {
    const saved = localStorage.getItem(this.favoritesKey);
    return saved ? JSON.parse(saved) : [];
  }

  toggleFavorite(id: string): boolean {
    const favs = this.getFavorites();
    const index = favs.indexOf(id);
    if (index === -1) { favs.push(id); } else { favs.splice(index, 1); }
    localStorage.setItem(this.favoritesKey, JSON.stringify(favs));
    return index === -1;
  }

  isFavorite(id: string): boolean {
    return this.getFavorites().includes(id);
  }
}
