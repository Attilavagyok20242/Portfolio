import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { WeatherData, ForecastDay } from '../models/weather.model';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private weatherConditions = [
    { description: 'Napos', icon: '☀️' },
    { description: 'Részben felhős', icon: '⛅' },
    { description: 'Felhős', icon: '☁️' },
    { description: 'Esős', icon: '🌧️' },
    { description: 'Zivatar', icon: '⛈️' },
    { description: 'Havas', icon: '🌨️' },
    { description: 'Ködös', icon: '🌫️' },
    { description: 'Derült', icon: '🌤️' },
  ];

  private cities: Record<string, { country: string; baseTemp: number }> = {
    'budapest': { country: 'HU', baseTemp: 18 },
    'debrecen': { country: 'HU', baseTemp: 17 },
    'szeged': { country: 'HU', baseTemp: 19 },
    'pécs': { country: 'HU', baseTemp: 18 },
    'győr': { country: 'HU', baseTemp: 17 },
    'miskolc': { country: 'HU', baseTemp: 16 },
    'nyíregyháza': { country: 'HU', baseTemp: 16 },
    'kecskemét': { country: 'HU', baseTemp: 18 },
    'székesfehérvár': { country: 'HU', baseTemp: 17 },
    'dunaújváros': { country: 'HU', baseTemp: 18 },
    'nyáregyháza': { country: 'HU', baseTemp: 17 },
    'london': { country: 'GB', baseTemp: 14 },
    'paris': { country: 'FR', baseTemp: 16 },
    'berlin': { country: 'DE', baseTemp: 15 },
    'new york': { country: 'US', baseTemp: 20 },
    'tokyo': { country: 'JP', baseTemp: 22 },
    'rome': { country: 'IT', baseTemp: 21 },
    'vienna': { country: 'AT', baseTemp: 16 },
    'prague': { country: 'CZ', baseTemp: 15 },
    'warsaw': { country: 'PL', baseTemp: 14 },
  };

  private recentSearches: string[] = [];

  constructor() {
    const saved = localStorage.getItem('weather_recent');
    if (saved) {
      this.recentSearches = JSON.parse(saved);
    }
  }

  getWeather(city: string): Observable<WeatherData | null> {
    const key = city.toLowerCase().trim();
    const cityData = this.cities[key];

    if (!cityData) {
      return of(null).pipe(delay(500));
    }

    const seed = this.hashCode(key + new Date().toDateString());
    const condition = this.weatherConditions[Math.abs(seed) % this.weatherConditions.length];
    const tempVariation = (Math.abs(seed) % 10) - 5;

    const weather: WeatherData = {
      city: city.charAt(0).toUpperCase() + city.slice(1),
      country: cityData.country,
      temperature: cityData.baseTemp + tempVariation,
      feelsLike: cityData.baseTemp + tempVariation - 2,
      description: condition.description,
      icon: condition.icon,
      humidity: 40 + (Math.abs(seed) % 40),
      wind: 5 + (Math.abs(seed) % 25),
      pressure: 1000 + (Math.abs(seed) % 30),
      visibility: 5 + (Math.abs(seed) % 15),
    };

    this.addToRecent(city);
    return of(weather).pipe(delay(600));
  }

  getForecast(city: string): Observable<ForecastDay[]> {
    const key = city.toLowerCase().trim();
    const cityData = this.cities[key];
    const baseTemp = cityData ? cityData.baseTemp : 18;
    const days = ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat', 'Vasárnap'];
    const today = new Date().getDay();

    const forecast: ForecastDay[] = [];
    for (let i = 1; i <= 5; i++) {
      const dayIndex = (today + i) % 7;
      const seed = this.hashCode(key + i.toString());
      const condition = this.weatherConditions[Math.abs(seed) % this.weatherConditions.length];
      const variation = (Math.abs(seed) % 8) - 4;

      forecast.push({
        day: days[dayIndex],
        temperature: baseTemp + variation,
        tempMin: baseTemp + variation - 3,
        tempMax: baseTemp + variation + 3,
        description: condition.description,
        icon: condition.icon,
      });
    }

    return of(forecast).pipe(delay(400));
  }

  getRecentSearches(): string[] {
    return [...this.recentSearches];
  }

  private addToRecent(city: string): void {
    const name = city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();
    this.recentSearches = [name, ...this.recentSearches.filter(c => c !== name)].slice(0, 5);
    localStorage.setItem('weather_recent', JSON.stringify(this.recentSearches));
  }

  private hashCode(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash |= 0;
    }
    return hash;
  }
}
