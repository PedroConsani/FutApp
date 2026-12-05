using Microsoft.AspNetCore.Mvc;
[ApiController]
[Route("api/[controller]")]
public class FutebolController : ControllerBase
{
    private readonly FutebolService _futebolService;

    public FutebolController(FutebolService futebolService)
    {
        _futebolService = futebolService;
    }

    [HttpGet("equipas")]
    public async Task<IActionResult> ConsultarEquipas()
    {
        var resultado = await _futebolService.ConsultarEquipasAsync();

        return Ok(resultado);
    }
}