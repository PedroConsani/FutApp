using System.Globalization;
using System.Text.RegularExpressions;
using System.Text.Json;
using Backend.Repositories;

namespace Backend.Responses;

/// <summary>
/// Converte o JSON da API-FOOTBALL (e os registos guardados) no JSON que o frontend recebe.
/// É aqui que decide o que enviar: mude os campos lidos, calcule valores, junte informação.
/// </summary>
public static partial class Mapeador
{
    // Estados da API-FOOTBALL que significam "jogo terminado".
    private static readonly HashSet<string> EstadosTerminados = ["FT", "AET", "PEN"];

    // ---- API externa -> DTO ------------------------------------------------

    /// <param name="item">Um elemento de "response" de /teams.</param>
    public static EquipaDto ParaEquipa(JsonElement item) => new(
        Id: item.Inteiro("team", "id") ?? 0,
        Nome: item.Texto("team", "name") ?? "",
        Codigo: item.Texto("team", "code"),
        Pais: item.Texto("team", "country"),
        Fundacao: item.Inteiro("team", "founded"),
        Logo: item.Texto("team", "logo"),
        Estadio: item.Texto("venue", "name"),
        Cidade: item.Texto("venue", "city"),
        Seguida: false);

    /// <param name="item">Um elemento de "response" de /fixtures.</param>
    public static ConfrontoDto ParaConfronto(JsonElement item)
    {
        var codigo = item.Texto("fixture", "status", "short") ?? "";
        return new(
            Id: item.Inteiro("fixture", "id") ?? 0,
            Data: LerData(item.Texto("fixture", "date")),
            Jornada: LerJornada(item),
            Estado: item.Texto("fixture", "status", "long") ?? "",
            EstadoCodigo: codigo,
            Terminado: EstadosTerminados.Contains(codigo),
            Casa: Lado(item, "home"),
            Fora: Lado(item, "away"),
            GolosCasa: item.Inteiro("goals", "home"),
            GolosFora: item.Inteiro("goals", "away"),
            Estadio: item.Texto("fixture", "venue", "name"),
            Assistido: false);
    }

    // ---- API externa -> registo a guardar ----------------------------------

    public static RegistroEquipa ParaRegistro(EquipaDto equipa, DateTimeOffset seguidaEm) =>
        new(equipa.Id, equipa.Nome, equipa.Logo, seguidaEm);

    public static RegistroJogoAssistido ParaRegistro(JsonElement item, DateTimeOffset marcadoEm) => new(
        ConfrontoId: item.Inteiro("fixture", "id") ?? 0,
        Data: LerData(item.Texto("fixture", "date")),
        Jornada: LerJornada(item),
        CasaId: item.Inteiro("teams", "home", "id") ?? 0,
        CasaNome: item.Texto("teams", "home", "name") ?? "",
        CasaLogo: item.Texto("teams", "home", "logo"),
        ForaId: item.Inteiro("teams", "away", "id") ?? 0,
        ForaNome: item.Texto("teams", "away", "name") ?? "",
        ForaLogo: item.Texto("teams", "away", "logo"),
        GolosCasa: item.Inteiro("goals", "home"),
        GolosFora: item.Inteiro("goals", "away"),
        Estadio: item.Texto("fixture", "venue", "name"),
        MarcadoEm: marcadoEm);

    // ---- registo guardado -> DTO -------------------------------------------

    public static EquipaDto ParaEquipa(RegistroEquipa r) => new(
        r.Id, r.Nome, Codigo: null, Pais: null, Fundacao: null, r.Logo, Estadio: null, Cidade: null, Seguida: true);

    public static EquipaResumoDto ParaResumo(RegistroEquipa r) => new(r.Id, r.Nome, r.Logo);

    public static HistoricoItemDto ParaHistorico(RegistroJogoAssistido r) => new(
        r.ConfrontoId, r.Data, r.Jornada,
        new EquipaResumoDto(r.CasaId, r.CasaNome, r.CasaLogo),
        new EquipaResumoDto(r.ForaId, r.ForaNome, r.ForaLogo),
        r.GolosCasa, r.GolosFora, r.Estadio, r.MarcadoEm);

    // ---- auxiliares --------------------------------------------------------

    private static EquipaResumoDto Lado(JsonElement item, string lado) => new(
        item.Inteiro("teams", lado, "id") ?? 0,
        item.Texto("teams", lado, "name") ?? "",
        item.Texto("teams", lado, "logo"));

    private static DateTimeOffset? LerData(string? texto) =>
        DateTimeOffset.TryParse(texto, CultureInfo.InvariantCulture, DateTimeStyles.None, out var d) ? d : null;

    // "Regular Season - 12" -> 12
    private static int? LerJornada(JsonElement item) =>
        RegexJornada().Match(item.Texto("league", "round") ?? "") is { Success: true } m ? int.Parse(m.Groups[1].Value) : null;

    [GeneratedRegex(@"(\d+)\s*$")]
    private static partial Regex RegexJornada();
}
