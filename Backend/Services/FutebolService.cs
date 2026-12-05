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

    public Task<JsonElement> ConsultarEquipasAsync()
        => ExecutarRequisicaoAsync("teams");

    public Task<JsonElement> ConsultarConfrontosAsync()
        => ExecutarRequisicaoAsync("fixtures");

    public Task<JsonElement> ConsultarConfrontosPorEquipaAsync(int equipaId)
        => ExecutarRequisicaoAsync($"fixtures?team={equipaId}");

    // Método auxiliar privado para centralizar a lógica repetitiva de HTTP e JSON
    private async Task<JsonElement> ExecutarRequisicaoAsync(string recurso)
    {
        int leagueId = _configuration.GetValue<int>("ApiFootball:LeagueId");
        int season = _configuration.GetValue<int>("ApiFootball:Season");

        string separador = recurso.Contains("?") ? "&" : "?";
        string endpoint = $"{recurso}{separador}league={leagueId}&season={season}";

        HttpResponseMessage response = await _httpClient.GetAsync(endpoint);
        response.EnsureSuccessStatusCode();

        return await response.Content.ReadFromJsonAsync<JsonElement>();
    }
}