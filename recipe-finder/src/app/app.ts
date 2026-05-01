import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MealService } from './services/meal.service';
import { MealSummary, MealDetail, Category } from './models/meal.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  searchQuery = '';
  meals: MealSummary[] = [];
  categories: Category[] = [];
  activeCategory = '';
  selectedMeal: MealDetail | null = null;
  isLoading = false;
  showFavoritesOnly = false;
  favorites: string[] = [];

  constructor(private mealService: MealService) {}

  ngOnInit(): void {
    this.favorites = this.mealService.getFavorites();
    this.mealService.getCategories().subscribe({
      next: (cats) => this.categories = cats.slice(0, 10)
    });
    this.loadRandom();
  }

  loadRandom(): void {
    this.isLoading = true;
    this.mealService.searchByName('').subscribe({
      next: (meals) => {
        this.meals = meals.slice(0, 12);
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
  }

  onSearch(): void {
    if (!this.searchQuery.trim()) { this.loadRandom(); return; }
    this.isLoading = true;
    this.activeCategory = '';
    this.showFavoritesOnly = false;
    this.mealService.searchByName(this.searchQuery.trim()).subscribe({
      next: (meals) => { this.meals = meals; this.isLoading = false; },
      error: () => { this.meals = []; this.isLoading = false; }
    });
  }

  filterByCategory(cat: string): void {
    this.activeCategory = this.activeCategory === cat ? '' : cat;
    this.showFavoritesOnly = false;
    if (!this.activeCategory) { this.loadRandom(); return; }
    this.isLoading = true;
    this.searchQuery = '';
    this.mealService.getByCategory(this.activeCategory).subscribe({
      next: (meals) => { this.meals = meals; this.isLoading = false; },
      error: () => { this.meals = []; this.isLoading = false; }
    });
  }

  loadRandomMeal(): void {
    this.isLoading = true;
    this.mealService.getRandomMeal().subscribe({
      next: (meal) => {
        if (meal) {
          this.openDetail(meal.idMeal);
        }
        this.isLoading = false;
      }
    });
  }

  openDetail(id: string): void {
    this.mealService.getMealById(id).subscribe({
      next: (detail) => this.selectedMeal = detail
    });
  }

  closeDetail(): void {
    this.selectedMeal = null;
  }

  toggleFavorite(id: string, event?: Event): void {
    if (event) event.stopPropagation();
    this.mealService.toggleFavorite(id);
    this.favorites = this.mealService.getFavorites();
  }

  isFavorite(id: string): boolean {
    return this.favorites.includes(id);
  }

  toggleFavoritesView(): void {
    this.showFavoritesOnly = !this.showFavoritesOnly;
    if (this.showFavoritesOnly) {
      this.activeCategory = '';
      this.searchQuery = '';
    }
  }

  get displayedMeals(): MealSummary[] {
    if (this.showFavoritesOnly) {
      return this.meals.filter(m => this.isFavorite(m.idMeal));
    }
    return this.meals;
  }
}
