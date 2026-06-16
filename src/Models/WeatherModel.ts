export class WeatherModel {
    public id?: number; 
    public city: string = "";
    public country: string = "";
    public description: string = ""; 
    public temperature: number = 0;
    public windSpeed!: number;
    public icon: string = ""; 
    public timestamp: string = ""; 
}
