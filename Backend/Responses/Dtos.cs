namespace Backend.Responses;

// ===========================================================================
//  O JSON QUE O FRONTEND RECEBE É EXATAMENTE ESTE.
//  Acrescente, remova ou renomeie campos aqui e ajuste o Mapeador.cs.
// ===========================================================================

public record EquipaResumoDto(int Id, string Nome, string? Logo);

public record EquipaDto(
    int Id, string Nome, string? Codigo, string? Pais, int? Fundacao,
    string? Logo, string? Estadio, string? Cidade, bool Seguida);

public record ConfrontoDto(
    int Id, DateTimeOffset? Data, int? Jornada,
    string Estado, string EstadoCodigo, bool Terminado,
    EquipaResumoDto Casa, EquipaResumoDto Fora,
    int? GolosCasa, int? GolosFora,
    string? Estadio, bool Assistido);

public record ConfrontosEquipaDto(
    EquipaResumoDto Equipa, List<ConfrontoDto> Anteriores, List<ConfrontoDto> Futuros);

public record HistoricoItemDto(
    int ConfrontoId, DateTimeOffset? Data, int? Jornada,
    EquipaResumoDto Casa, EquipaResumoDto Fora,
    int? GolosCasa, int? GolosFora,
    string? Estadio, DateTimeOffset MarcadoEm);
