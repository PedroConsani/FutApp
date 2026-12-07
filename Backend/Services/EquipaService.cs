using Backend.Repositories;
using Backend.Responses;

namespace Backend.Services;

public class EquipaService(FutebolService api, IRepositorioUtilizador repositorio)
{
    /// <summary>Requisição 1: pesquisa por nome (ou cidade) entre as equipas da liga. Sem nome devolve todas.</summary>
    public async Task<List<EquipaDto>> PesquisarAsync(string utilizadorId, string? nome)
    {
        var termo = Texto.Normalizar(nome);
        var seguidas = (await repositorio.ListarEquipasSeguidasAsync(utilizadorId)).Select(e => e.Id).ToHashSet();

        return (await api.ConsultarEquipasAsync()).Resposta()
            .Select(Mapeador.ParaEquipa)
            .Where(e => Texto.Normalizar(e.Nome).Contains(termo) || Texto.Normalizar(e.Cidade).Contains(termo))
            .Select(e => e with { Seguida = seguidas.Contains(e.Id) })
            .OrderBy(e => e.Nome)
            .ToList();
    }

    /// <summary>Requisição 2: seguir. Só aceita equipas da liga (valida na API externa).</summary>
    public async Task<EquipaDto> SeguirAsync(string utilizadorId, int equipaId)
    {
        var equipa = (await api.ConsultarEquipasAsync()).Resposta()
            .Select(Mapeador.ParaEquipa)
            .FirstOrDefault(e => e.Id == equipaId)
            ?? throw new RegraDeNegocioException(StatusCodes.Status404NotFound, "Equipa não encontrada nesta liga.");

        await repositorio.SeguirEquipaAsync(utilizadorId, Mapeador.ParaRegistro(equipa, DateTimeOffset.UtcNow));
        return equipa with { Seguida = true };
    }
}
