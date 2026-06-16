import { useEffect, useState } from "react";
import { CityModel } from "../../../Models/CityModel";
import { WeatherModel } from "../../../Models/WeatherModel";
import { weatherService } from "../../../Services/WeatherService";
import "./Home.css";

export function Home() {

    // State for the cities list (for the select box)
    const [cities, setCities] = useState<CityModel[]>([]);
    
    // State for the current weather to display
    const [weather, setWeather] = useState<WeatherModel | null>(null);

    // 1. Load cities once when component mounts
    useEffect(() => {
        weatherService.getAllCities()
            .then(data => setCities(data))
            .catch(err => alert("Error loading cities: " + err.message));
    }, []);

    // 2. Handle city selection
    async function handleCityChange(args: React.ChangeEvent<HTMLSelectElement>) {
        const cityEnglishName = args.target.value;
        
        // Validation: If user selected the default "Choose City" option
        if (!cityEnglishName) return;

        try {
            // Get weather from service
            const data = await weatherService.getWeather(cityEnglishName);
            setWeather(data);
        } catch (err: any) {
            alert("Error getting weather: " + err.message);
        }
    }

    return (
        <div className="Home">
            <h2>Check Weather</h2>

            {/* City Selection */}
            <div className="select-container">
                <select onChange={handleCityChange} defaultValue="">
                    <option value="" disabled>Select a City...</option>
                    {cities.map(c => (
                        <option key={c.englishName} value={c.englishName}>
                            {c.hebrewName}
                        </option>
                    ))}
                </select>
            </div>

            {/* Weather Display Card */}
            {weather && (
                <div className="weather-card">
                    <h3>{weather.city}, {weather.country}</h3>
                    
                    <div className="weather-info">
                        <img src={weather.icon} alt="weather icon" />
                        <span className="temp">{weather.temperature}°C</span>
                    </div>

                    <div className="weather-details">
                        <p className="desc">{weather.description}</p>
                        <p className="wind">💨 Wind: {weather.windSpeed} km/h</p>
                    </div>

                    <small>Last Updated: {weather.timestamp}</small>
                </div>
            )}
        </div>
    );
}
