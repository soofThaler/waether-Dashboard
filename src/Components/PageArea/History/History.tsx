import { useEffect, useState } from "react";
import "./History.css";
import { WeatherModel } from "../../../Models/WeatherModel";
import { weatherService } from "../../../Services/WeatherService";

export function History() {
    
    const [history, setHistory] = useState<WeatherModel[]>([]);

    useEffect(() => {
        setHistory(weatherService.getHistory());
    }, []);



    return (
        <div className="History">
            <h2>📜 History Log</h2>

            {history.length === 0 ? (
                <p className="no-history">No searches yet...</p>
            ) : (
                <div className="table-container">
                    <table className="history-table">
                        <thead>
                            <tr>
                                <th>Date & Time</th>
                                <th>City</th>
                                <th>Country</th>
                                <th>Weather (Result)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map(item => (
                                <tr key={item.id}>
                                    <td>{item.timestamp}</td>
                                    <td className="city-cell">{item.city}</td>
                                    <td>{item.country}</td>
                                    <td>
                                        <span className="weather-preview">
                                            <img src={item.icon} alt="" width="30" />
                                            {item.temperature}°C, {item.description}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}