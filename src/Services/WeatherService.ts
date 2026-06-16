import axios from "axios";
import { CityModel } from "../Models/CityModel";
import { WeatherModel } from "../Models/WeatherModel";
import { appConfig } from "../Utils/AppConfig";

class WeatherService {

    // --- State (History) ---
    // Stores successful searches locally
    private searchHistory: WeatherModel[] = [];

    // --- Methods ---

    /**
     * Retrieves all cities from the Government API.
     * Filters out invalid entries, removes duplicates, and cleans up names.
     */
    public async getAllCities(): Promise<CityModel[]> {
        
        // Fetch raw data from Gov API
        const response = await axios.get(appConfig.citiesUrl);
        const rawCities = response.data.result.records;

        // Use a Map to prevent duplicate cities 
        const uniqueCitiesMap = new Map<string, CityModel>();

        rawCities.forEach((c: any) => {
            // 1. Extract raw names 
            const hebrew = c.city_name_he ? c.city_name_he.trim() : "";
            let english = c.city_name_en ? c.city_name_en.trim() : "";

            // 2. Fallback: If English name is missing, use Hebrew
            if (!english) {
                english = hebrew;
            }

            // 3. Clean up: Remove text inside parentheses (e.g., "Modi'in (Maccabim)" -> "Modi'in")
            // This prevents 400 Bad Request errors from WeatherAPI
            if (english.includes("(")) {
                english = english.split("(")[0].trim();
            }

            // 4. Validation: Only add if the name is valid
            if (english.length > 2 && english !== "LO RASHUM") {
                
                // Add to Map (automatically handles duplicates)
                if (!uniqueCitiesMap.has(english)) {
                    uniqueCitiesMap.set(english, {
                        hebrewName: hebrew,
                        englishName: english
                    });
                }
            }
        });

        // Convert Map values to Array and sort alphabetically by English name
        return Array.from(uniqueCitiesMap.values()).sort((a, b) => a.englishName.localeCompare(b.englishName));
    }

    /**
     * Fetches current weather data for a specific city.
     * Adds the result to the search history.
     */
    public async getWeather(cityEnglish: string): Promise<WeatherModel> {
        
        // Encode city name to handle spaces safely in URL
        const encodedCity = encodeURIComponent(cityEnglish);
        
        // Construct API URL
        const url = `${appConfig.weatherBaseUrl}?key=${appConfig.apiKey}&q=${encodedCity}`;
        
        try {
            const response = await axios.get(url);
            const data = response.data;

            // Map API response to local model
            const weather: WeatherModel = {
                id: Date.now(), 
                city: data.location.name,
                country: data.location.country,
                description: data.current.condition.text,
                temperature: data.current.temp_c,
                windSpeed: data.current.wind_kph,
                icon: data.current.condition.icon,
                
                timestamp: new Date().toLocaleString() 
            };

            // Add to History (Newest first)
            this.searchHistory.unshift(weather);

            return weather;

        } catch (err: any) {
            // Handle specific API errors
            if (err.response && err.response.status === 400) {
                throw new Error(`Weather data not found for "${cityEnglish}". Please try another city.`);
            }
            throw err;
        }
    }

    /**
     * Returns the list of past successful searches.
     */
    public getHistory(): WeatherModel[] {
        return this.searchHistory;
    }
}
export const weatherService = new WeatherService();
