using Backend.Repositories;
using Backend.Responses;

namespace Backend.Services;

public class ConfrontoService(FutebolService api, IRepositorioUtilizador repositorio)
{
    /// <summary>Requisição 3: confrontos anteriores e futuros de uma equipa que o utilizador segue.</summary>
    public async Task<ConfrontosEquipaDto> ConfrontosDaEquipaAsync(string utilizadorId, int equipaId)
    {
        var equipa = (await repositorio.ListarEquipasSeguidasAsync(utilizadorId)).FirstOrDefault(e => e.Id == equipaId)
            ?? throw new RegraDeNegocioException(StatusCodes.Status409Conflict, "Siga a equipa para ver os confrontos.");

        var assistidos = (await repositorio.ListarJogosAssistidosAsync(utilizadorId)).Select(j => j.ConfrontoId).ToHashSet();
        var confrontos = (await api.ConsultarConfrontosPorEquipaAsync(equipaId)).Resposta()
            .Select(Mapeador.ParaConfronto)
            .Select(c => c with { Assistido = assistidos.Contains(c.Id) })
            .ToList();

        // Qualquer jogo que não terminou (agendado, a decorrer, adiado) fica nos futuros.
        return new ConfrontosEquipaDto(
            Mapeador.ParaResumo(equipa),
            Anteriores: confrontos.Where(c => c.Terminado).OrderByDescending(c => c.Data).ToList(),
            Futuros: confrontos.Where(c => !c.Terminado).OrderBy(c => c.Data).ToList());
    }

    /// <summary>Requisição 4: marcar como assistido. Só jogos terminados de equipas seguidas.</summary>
    public async Task<HistoricoItemDto> MarcarAssistidoAsync(string utilizadorId, int confrontoId)
    {
        var item = (await api.ConsultarConfrontoPorIdAsync(confrontoId)).Resposta().FirstOrDefault();
        if (item.ValueKind != System.Text.Json.JsonValueKind.Object)
            throw new RegraDeNegocioException(StatusCodes.Status404NotFound, "Confronto não encontrado.");

        var confronto = Mapeador.ParaConfronto(item);
        if (!confronto.Terminado)
            throw new RegraDeNegocioException(StatusCodes.Status409Conflict, "O jogo ainda não terminou.");

        var seguidas = (await repositorio.ListarEquipasSeguidasAsync(utilizadorId)).Select(e => e.Id).ToHashSet();
        if (!seguidas.Contains(confronto.Casa.Id) && !seguidas.Contains(confronto.Fora.Id))
            throw new RegraDeNegocioException(StatusCodes.Status409Conflict, "Siga uma das equipas deste jogo primeiro.");

        var registro = Mapeador.ParaRegistro(item, DateTimeOffset.UtcNow);
        await repositorio.AdicionarJogoAssistidoAsync(utilizadorId, registro);
        return Mapeador.ParaHistorico(registro);
    }
}
