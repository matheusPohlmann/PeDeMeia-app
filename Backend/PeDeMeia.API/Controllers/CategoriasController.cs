using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PeDeMeia.API.DTOs;
using PeDeMeia.API.Interfaces;
using System.Security.Claims;

namespace PeDeMeia.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class CategoriasController : ControllerBase
{
    private readonly ICategoriaService _categoriaService;

    public CategoriasController(ICategoriaService categoriaService)
    {
        _categoriaService = categoriaService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<CategoriaResponse>>> GetCategorias()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var categorias = await _categoriaService.GetAllByUserIdAsync(userId);
        return Ok(categorias);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<CategoriaResponse>> GetCategoria(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var categoria = await _categoriaService.GetByIdAsync(id, userId);

        if (categoria == null) return NotFound();

        return Ok(categoria);
    }

    [HttpPost]
    public async Task<ActionResult<CategoriaResponse>> CreateCategoria(CategoriaRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var categoria = await _categoriaService.CreateAsync(request, userId);

        return CreatedAtAction(nameof(GetCategoria), new { id = categoria.Id }, categoria);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateCategoria(int id, CategoriaRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var success = await _categoriaService.UpdateAsync(id, request, userId);

        if (!success) return NotFound();

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteCategoria(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        
        try
        {
            var success = await _categoriaService.DeleteAsync(id, userId);
            if (!success) return NotFound();

            return NoContent();
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }
}
