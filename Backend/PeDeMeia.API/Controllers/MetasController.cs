using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PeDeMeia.API.DTOs;
using PeDeMeia.API.Interfaces;
using System.Security.Claims;

namespace PeDeMeia.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class MetasController : ControllerBase
{
    private readonly IMetaService _metaService;

    public MetasController(IMetaService metaService)
    {
        _metaService = metaService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<MetaResponse>>> GetMetas()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var metas = await _metaService.GetAllByUserIdAsync(userId);
        return Ok(metas);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<MetaResponse>> GetMeta(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var meta = await _metaService.GetByIdAsync(id, userId);

        if (meta == null) return NotFound();

        return Ok(meta);
    }

    [HttpPost]
    public async Task<ActionResult<MetaResponse>> CreateMeta(MetaRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var meta = await _metaService.CreateAsync(request, userId);

        return CreatedAtAction(nameof(GetMeta), new { id = meta.Id }, meta);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateMeta(int id, MetaRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var success = await _metaService.UpdateAsync(id, request, userId);

        if (!success) return NotFound();

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteMeta(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var meta = await _metaService.GetByIdAsync(id, userId);

        if (meta == null) return NotFound();

        // Verificar se o ano da meta já terminou
        var anoMeta = meta.DataFim.Year;
        var anoAtual = DateTime.Now.Year;

        if (anoAtual < anoMeta)
        {
            return BadRequest(new { message = $"Esta meta só poderá ser excluída após o término do ano {anoMeta}." });
        }

        await _metaService.DeleteAsync(id, userId);
        return NoContent();
    }
}
