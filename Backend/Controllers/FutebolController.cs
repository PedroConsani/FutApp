using Backend.Repositories;
using Backend.Services;
using Backend.Responses;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

/// <summary>
/// Endpoints INTERNOS (o que o frontend chama). Cada um decide o destino do pedido:
///   SERVICE    -> precisa de regras e/ou da API-FOOTBALL (EquipaService / ConfrontoService)
///   REPOSITORY -> só lê ou apaga o que está guardado (IRepositorioUtilizador)
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class FutebolController(
    EquipaService equipas,
    ConfrontoService confrontos,
    IRepositorioUtilizador repositorio) : ControllerBase
{
    // Sem login: o utilizador vem no cabeçalho X-Utilizador-Id (por omissão "demo").
    // Quando houver autenticação, troque só esta propriedade.
    private string UtilizadorId =>
        Request.Headers["X-Utilizador-Id"].FirstOrDefault() is { Length: > 0 and <= 64 } id ? id : "demo";

    // 1. Busca de equipas ........................................ SERVICE    (-> API: teams)
    [HttpGet("equipas")]
    public async Task<IActionResult> ConsultarEquipas([FromQuery] string? nome) =>
        Ok(await equipas.PesquisarAsync(UtilizadorId, nome));

    // 2a. Seguir ................................................. SERVICE    (-> API: teams, depois dados)
    [HttpPost("equipas/{equipaId:int}/seguir")]
    public async Task<IActionResult> SeguirEquipa(int equipaId) =>
        Ok(await equipas.SeguirAsync(UtilizadorId, equipaId));

    // 2b. Deixar de seguir ....................................... REPOSITORY
    [HttpDelete("equipas/{equipaId:int}/seguir")]
    public async Task<IActionResult> DeixarDeSeguirEquipa(int equipaId) =>
        await repositorio.DeixarDeSeguirEquipaAsync(UtilizadorId, equipaId) ? NoContent() : NotFound();

    // 2c. Equipas que o utilizador segue ......................... REPOSITORY
    [HttpGet("equipas/seguidas")]
    public async Task<IActionResult> ConsultarEquipasSeguidas() =>
        Ok((await repositorio.ListarEquipasSeguidasAsync(UtilizadorId)).Select(Mapeador.ParaEquipa));

    // 3. Confrontos anteriores e futuros ......................... SERVICE    (-> API: fixtures?team=)
    [HttpGet("equipas/{equipaId:int}/confrontos")]
    public async Task<IActionResult> ConsultarConfrontos(int equipaId) =>
        Ok(await confrontos.ConfrontosDaEquipaAsync(UtilizadorId, equipaId));

    // 4a. Marcar como assistido .................................. SERVICE    (-> API: fixtures?id=, depois dados)
    [HttpPost("confrontos/{confrontoId:int}/assistido")]
    public async Task<IActionResult> MarcarAssistido(int confrontoId) =>
        Ok(await confrontos.MarcarAssistidoAsync(UtilizadorId, confrontoId));

    // 4b. Desmarcar .............................................. REPOSITORY
    [HttpDelete("confrontos/{confrontoId:int}/assistido")]
    public async Task<IActionResult> DesmarcarAssistido(int confrontoId) =>
        await repositorio.RemoverJogoAssistidoAsync(UtilizadorId, confrontoId) ? NoContent() : NotFound();

    // 5. Histórico de jogos assistidos ........................... REPOSITORY
    [HttpGet("historico")]
    public async Task<IActionResult> ConsultarHistorico() =>
        Ok((await repositorio.ListarJogosAssistidosAsync(UtilizadorId)).Select(Mapeador.ParaHistorico));
}
