using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PeDeMeia.API.DTOs;
using PeDeMeia.API.Interfaces;
using System.Security.Claims;

namespace PeDeMeia.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DinheiroGuardadoController : ControllerBase
{
    private readonly IDinheiroGuardadoService _dinheiroGuardadoService;

    public DinheiroGuardadoController(IDinheiroGuardadoService dinheiroGuardadoService)
    {
        _dinheiroGuardadoService = dinheiroGuardadoService;
    }

    [HttpGet]
    public async Task<ActionResult> Get()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var response = await _dinheiroGuardadoService.GetAsync(userId);
        return Ok(response);
    }

    [HttpPost("guardar")]
    public async Task<ActionResult> Guardar([FromBody] GuardarDinheiroRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;

        try
        {
            var response = await _dinheiroGuardadoService.GuardarAsync(userId, request.Valor, request.Mes, request.Ano);
            return Ok(response);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
    }

    [HttpPost("retirar")]
    public async Task<ActionResult> Retirar([FromBody] RetirarDinheiroRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;

        try
        {
            var response = await _dinheiroGuardadoService.RetirarAsync(userId, request.Valor, request.Mes, request.Ano);
            return Ok(response);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
    }
}
