namespace Backend.Repositories;

// Formato em que os dados são GUARDADOS (independente do JSON enviado ao frontend).

public record RegistroEquipa(int Id, string Nome, string? Logo, DateTimeOffset SeguidaEm);

/// <summary>
/// Cópia do confronto no momento em que foi marcado. Assim o histórico não depende da API externa
/// (e o dashboard futuro pode usar <see cref="ConfrontoId"/> para ir buscar os eventos do jogo).
/// </summary>
public record RegistroJogoAssistido(
    int ConfrontoId,
    DateTimeOffset? Data,
    int? Jornada,
    int CasaId, string CasaNome, string? CasaLogo,
    int ForaId, string ForaNome, string? ForaLogo,
    int? GolosCasa, int? GolosFora,
    string? Estadio,
    DateTimeOffset MarcadoEm);
