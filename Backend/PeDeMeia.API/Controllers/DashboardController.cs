using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PeDeMeia.API.Interfaces;
using System.Security.Claims;

namespace PeDeMeia.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DashboardController : ControllerBase
{
    private readonly IDashboardService _dashboardService;

    public DashboardController(IDashboardService dashboardService)
    {
        _dashboardService = dashboardService;
    }

    [HttpGet("resumo")]
    public async Task<ActionResult> GetResumo([FromQuery] int? mes, [FromQuery] int? ano)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var resumo = await _dashboardService.GetResumoAsync(userId, mes, ano);
        return Ok(resumo);
    }

    [HttpGet("categorias")]
    public async Task<ActionResult> GetPorCategoria([FromQuery] int? mes, [FromQuery] int? ano)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var categorias = await _dashboardService.GetPorCategoriaAsync(userId, mes, ano);
        return Ok(categorias);
    }
}
