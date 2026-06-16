class AppConfig {
    // Gov API for Cities 
    public readonly citiesUrl = "https://data.gov.il/api/3/action/datastore_search?resource_id=8f714b6f-c35c-4b40-a0e7-547b675eee0e&limit=3000";

    // Weather API Base URL
    public readonly weatherBaseUrl = "http://api.weatherapi.com/v1/current.json";

    // Weather API Key
    public readonly apiKey = "a226bd4b626446fb839140802251312"; 
}

export const appConfig = new AppConfig();
