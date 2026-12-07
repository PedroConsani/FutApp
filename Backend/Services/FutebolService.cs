using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.Extensions.Caching.Memory;

namespace Backend.Services;

/// <summary>A API-FOOTBALL respondeu com erro (chave inválida, limite diário excedido, parâmetro errado...).</summary>
public class ApiFootballException(string mensagem) : Exception(mensagem);

/// <summary>
/// Endpoints EXTERNOS: cada método chama um recurso da API-FOOTBALL e devolve o JSON original.
/// </summary>
public class FutebolService
{
    // O plano gratuito da API-FOOTBALL tem um limite diário de pedidos, por isso guardamos respostas em memória.
    private static readonly TimeSpan CacheEquipas = TimeSpan.FromHours(6);
    private static readonly TimeSpan CacheConfrontos = TimeSpan.FromMinutes(2);

    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;
    private readonly IMemoryCache _cache;

    public FutebolService(IHttpClientFactory httpClientFactory, IConfiguration configuration, IMemoryCache cache)
    {
        _httpClient = httpClientFactory.CreateClient("ApiFootball");
        _configuration = configuration;
        _cache = cache;
    }

    /// <summary>GET teams?league=&amp;season= (equipas da liga).</summary>
    public Task<JsonElement> ConsultarEquipasAsync()
        => ExecutarRequisicaoAsync("teams", cache: CacheEquipas);

    /// <summary>GET fixtures?league=&amp;season= (todos os confrontos da liga).</summary>
    public Task<JsonElement> ConsultarConfrontosAsync()
        => ExecutarRequisicaoAsync("fixtures", cache: CacheConfrontos);

    /// <summary>GET fixtures?team=&amp;league=&amp;season= (confrontos de uma equipa).</summary>
    public Task<JsonElement> ConsultarConfrontosPorEquipaAsync(int equipaId)
        => ExecutarRequisicaoAsync($"fixtures?team={equipaId}", cache: CacheConfrontos);

    /// <summary>GET fixtures?id= (um confronto).</summary>
    public Task<JsonElement> ConsultarConfrontoPorIdAsync(int confrontoId)
        => ExecutarRequisicaoAsync($"fixtures?id={confrontoId}", filtrarPelaLiga: false, cache: CacheConfrontos);

    // Método auxiliar privado para centralizar a lógica repetitiva de HTTP e JSON
    private async Task<JsonElement> ExecutarRequisicaoAsync(string recurso, bool filtrarPelaLiga = true, TimeSpan? cache = null)
    {
        var endpoint = recurso;
        if (filtrarPelaLiga)
        {
            int leagueId = _configuration.GetValue<int>("ApiFootball:LeagueId");
            int season = _configuration.GetValue<int>("ApiFootball:Season");
            string separador = recurso.Contains('?') ? "&" : "?";
            endpoint = $"{recurso}{separador}league={leagueId}&season={season}";
        }

        if (cache is not null && _cache.TryGetValue(endpoint, out JsonElement guardado)) return guardado;

        using HttpResponseMessage response = await _httpClient.GetAsync(endpoint);
        response.EnsureSuccessStatusCode();
        var json = await response.Content.ReadFromJsonAsync<JsonElement>();

        VerificarErros(json);
        if (cache is not null) _cache.Set(endpoint, json, cache.Value);
        return json;
    }

    // A API-FOOTBALL devolve HTTP 200 mesmo quando falha: o motivo vem no campo "errors".
    private static void VerificarErros(JsonElement json)
    {
        if (!json.TryGetProperty("errors", out var erros)) return;
        var mensagens = erros.ValueKind switch
        {
            JsonValueKind.Object => erros.EnumerateObject().Select(p => $"{p.Name}: {p.Value}"),
            JsonValueKind.Array => erros.EnumerateArray().Select(e => e.ToString()),
            _ => Enumerable.Empty<string>()
        };
        var texto = string.Join("; ", mensagens);
        if (texto.Length > 0) throw new ApiFootballException(texto);
    }
}
