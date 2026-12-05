using System;
using System.Net.Http;
using System.Net.Http.Json;
using System.Text.Json;

public class FutebolService
{
	private readonly HttpClient _httpClient;
	private readonly IConfiguration _configuration;

	public FutebolService(IHttpClientFactory httpClientFactory, IConfiguration configuration)
	{
        _httpClient = httpClientFactory.CreateClient("ApiFootball"); 
        _configuration = configuration;
    }

    public async Task<JsonElement> ConsultarEquipasAsync()
    {
        int leagueId = _configuration.GetValue<int>("ApiFootball:LeagueId");
        int season = _configuration.GetValue<int>("ApiFootball:Season");

        string endpoint = $"teams?league={leagueId}&season={season}";

        HttpResponseMessage response = await _httpClient.GetAsync(endpoint);

        response.EnsureSuccessStatusCode();

        JsonElement resultado = await response.Content.ReadFromJsonAsync<JsonElement>();

        Console.WriteLine("Resultado da API Football:" + resultado.ToString());

        return resultado;
    }

    public async Task<JsonElement> ConsultarConfrontosAsync()
    {
        int leagueId = _configuration.GetValue<int>("ApiFootball:LeagueId");
        int season = _configuration.GetValue<int>("ApiFootball:Season");

        string endpoint = $"fixtures?league={leagueId}&season={season}";

        HttpResponseMessage response = await _httpClient.GetAsync(endpoint);

        response.EnsureSuccessStatusCode();

        JsonElement resultado = await response.Content.ReadFromJsonAsync<JsonElement>();

        return resultado;
    }

    public async Task<JsonElement> ConsultarConfrontosPorEquipaAsync(int equipaId)
    {
        int leagueId = _configuration.GetValue<int>("ApiFootball:LeagueId");
        int season = _configuration.GetValue<int>("ApiFootball:Season");

        string endpoint = $"fixtures?league={leagueId}&season={season}&team={equipaId}";

        HttpResponseMessage response = await _httpClient.GetAsync(endpoint);

        response.EnsureSuccessStatusCode();

        JsonElement resultado = await response.Content.ReadFromJsonAsync<JsonElement>();

        return resultado;
    }

}
