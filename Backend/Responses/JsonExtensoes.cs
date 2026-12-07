using System.Text.Json;

namespace Backend.Responses;

/// <summary>Leitura segura do JSON da API-FOOTBALL: se o caminho não existir devolve null, nunca lança exceção.</summary>
public static class JsonExtensoes
{
    private static JsonElement? Navegar(JsonElement e, string[] caminho)
    {
        foreach (var chave in caminho)
            if (e.ValueKind != JsonValueKind.Object || !e.TryGetProperty(chave, out e)) return null;
        return e.ValueKind == JsonValueKind.Null ? null : e;
    }

    public static string? Texto(this JsonElement e, params string[] caminho) =>
        Navegar(e, caminho) is { ValueKind: JsonValueKind.String } v ? v.GetString() : null;

    public static int? Inteiro(this JsonElement e, params string[] caminho) =>
        Navegar(e, caminho) is { ValueKind: JsonValueKind.Number } v && v.TryGetInt32(out var n) ? n : null;

    /// <summary>Os itens do campo "response" que a API-FOOTBALL devolve.</summary>
    public static List<JsonElement> Resposta(this JsonElement raiz) =>
        raiz.TryGetProperty("response", out var r) && r.ValueKind == JsonValueKind.Array
            ? r.EnumerateArray().ToList()
            : [];
}
