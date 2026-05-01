export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  description: string;
  icon: string;
  humidity: number;
  wind: number;
  pressure: number;
  visibility: number;
}

export interface ForecastDay {
  day: string;
  temperature: number;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
}
