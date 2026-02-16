using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PeDeMeia.API.DTOs;
using PeDeMeia.API.Interfaces;
using System.Security.Claims;

namespace PeDeMeia.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TransacoesController : ControllerBase
{
    private readonly ITransacaoService _service;

    public TransacoesController(ITransacaoService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<TransacaoResponse>>> GetTransacoes()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var transacoes = await _service.GetAllByUserIdAsync(userId);
        return Ok(transacoes);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<TransacaoResponse>> GetTransacao(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var transacao = await _service.GetByIdAsync(id, userId);

        if (transacao == null) 
            return NotFound();

        return Ok(transacao);
    }

    [HttpPost]
    public async Task<ActionResult<TransacaoResponse>> CreateTransacao(TransacaoRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var response = await _service.CreateAsync(request, userId);
        return CreatedAtAction(nameof(GetTransacao), new { id = response.Id }, response);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateTransacao(int id, TransacaoRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var success = await _service.UpdateAsync(id, request, userId);

        if (!success) 
            return NotFound();

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTransacao(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var success = await _service.DeleteAsync(id, userId);

        if (!success) 
            return NotFound();

        return NoContent();
    }
}
