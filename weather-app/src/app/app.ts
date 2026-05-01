import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from './services/weather.service';
import { WeatherData, ForecastDay } from './models/weather.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  searchQuery = '';
  currentWeather: WeatherData | null = null;
  forecast: ForecastDay[] = [];
  recentSearches: string[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(private weatherService: WeatherService) {
    this.recentSearches = this.weatherService.getRecentSearches();
  }

  onSearch(): void {
    if (!this.searchQuery.trim()) return;
    this.loadWeather(this.searchQuery.trim());
  }

  loadWeather(city: string): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.searchQuery = city;

    this.weatherService.getWeather(city).subscribe({
      next: (data) => {
        if (data) {
          this.currentWeather = data;
          this.weatherService.getForecast(city).subscribe({
            next: (fc) => {
              this.forecast = fc;
              this.isLoading = false;
              this.recentSearches = this.weatherService.getRecentSearches();
            }
          });
        } else {
          this.currentWeather = null;
          this.forecast = [];
          this.isLoading = false;
          this.errorMessage = `"${city}" város nem található. Próbálj magyar vagy nemzetközi nagyvárosokat!`;
        }
      }
    });
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.currentWeather = null;
    this.forecast = [];
    this.errorMessage = '';
  }
}
