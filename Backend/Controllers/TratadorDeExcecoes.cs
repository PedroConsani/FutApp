using Backend.Services;
using Microsoft.AspNetCore.Diagnostics;

namespace Backend.Controllers;

/// <summary>Transforma falhas esperadas em respostas HTTP claras (JSON "problem details").</summary>
public class TratadorDeExcecoes(IProblemDetailsService problemas, ILogger<TratadorDeExcecoes> log) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext contexto, Exception ex, CancellationToken ct)
    {
        (int estado, string titulo)? resposta = ex switch
        {
            RegraDeNegocioException r => (r.Estado, "Pedido não permitido"),
            ApiFootballException or HttpRequestException => (StatusCodes.Status502BadGateway, "Falha ao consultar a API-FOOTBALL"),
            TaskCanceledException when !contexto.RequestAborted.IsCancellationRequested
                => (StatusCodes.Status504GatewayTimeout, "A API-FOOTBALL demorou demasiado a responder"),
            _ => null
        };
        if (resposta is null) return false;

        if (resposta.Value.estado >= 500) log.LogError(ex, "{Titulo}", resposta.Value.titulo);
        contexto.Response.StatusCode = resposta.Value.estado;
        return await problemas.TryWriteAsync(new ProblemDetailsContext
        {
            HttpContext = contexto,
            ProblemDetails = { Status = resposta.Value.estado, Title = resposta.Value.titulo, Detail = ex.Message }
        });
    }
}
