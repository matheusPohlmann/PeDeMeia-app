using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using PeDeMeia.API.DTOs;
using PeDeMeia.API.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace PeDeMeia.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly UserManager<Usuario> _userManager;
    private readonly IConfiguration _configuration;

    public AuthController(UserManager<Usuario> userManager, IConfiguration configuration)
    {
        _userManager = userManager;
        _configuration = configuration;
    }

    [HttpPost("register")]
    public async Task<ActionResult<AuthResponse>> Register(RegisterRequest request)
    {
        var usuario = new Usuario
        {
            UserName = request.Email,
            Email = request.Email,
            NomeCompleto = request.NomeCompleto,
            TutorialConcluido = false
        };

        var result = await _userManager.CreateAsync(usuario, request.Senha);

        if (!result.Succeeded)
            return BadRequest(result.Errors);

        var token = GenerateJwtToken(usuario);
        return Ok(new AuthResponse(token, usuario.Email!, usuario.NomeCompleto, usuario.TutorialConcluido));
    }

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponse>> Login(LoginRequest request)
    {
        var usuario = await _userManager.FindByEmailAsync(request.Email);
        if (usuario == null || !await _userManager.CheckPasswordAsync(usuario, request.Senha))
            return Unauthorized();

        var token = GenerateJwtToken(usuario);
        return Ok(new AuthResponse(token, usuario.Email!, usuario.NomeCompleto, usuario.TutorialConcluido));
    }

    [HttpPut("perfil")]
    [Authorize]
    public async Task<ActionResult<AuthResponse>> AtualizarPerfil(AtualizarPerfilRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var usuario = await _userManager.FindByIdAsync(userId!);

        if (usuario == null)
            return NotFound();

        usuario.NomeCompleto = request.NomeCompleto;
        usuario.Email = request.Email;
        usuario.UserName = request.Email;

        var result = await _userManager.UpdateAsync(usuario);

        if (!result.Succeeded)
            return BadRequest(result.Errors);

        var token = GenerateJwtToken(usuario);
        return Ok(new AuthResponse(token, usuario.Email!, usuario.NomeCompleto, usuario.TutorialConcluido));
    }

    [HttpPost("alterar-senha")]
    [Authorize]
    public async Task<IActionResult> AlterarSenha(AlterarSenhaRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var usuario = await _userManager.FindByIdAsync(userId!);

        if (usuario == null)
            return NotFound();

        var result = await _userManager.ChangePasswordAsync(usuario, request.SenhaAtual, request.NovaSenha);

        if (!result.Succeeded)
            return BadRequest(result.Errors);

        return Ok(new { message = "Senha alterada com sucesso" });
    }

    [HttpPost("concluir-tutorial")]
    [Authorize]
    public async Task<IActionResult> ConcluirTutorial(ConcluirTutorialRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var usuario = await _userManager.FindByIdAsync(userId!);

        if (usuario == null)
            return NotFound();

        usuario.TutorialConcluido = request.TutorialConcluido;
        var result = await _userManager.UpdateAsync(usuario);

        if (!result.Succeeded)
            return BadRequest(result.Errors);

        return Ok(new { message = "Tutorial atualizado com sucesso", tutorialConcluido = usuario.TutorialConcluido });
    }

    [HttpGet("verificar-meta-anual")]
    [Authorize]
    public async Task<IActionResult> VerificarMetaAnual()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var usuario = await _userManager.FindByIdAsync(userId!);

        if (usuario == null)
            return NotFound();

        var anoAtual = DateTime.Now.Year;
        var precisaConfigurar = usuario.AnoMetaAtual != anoAtual;

        return Ok(new { 
            precisaConfigurar, 
            anoMetaAtual = usuario.AnoMetaAtual,
            metaAnualId = usuario.MetaAnualId 
        });
    }

    [HttpPost("atualizar-meta-anual")]
    [Authorize]
    public async Task<IActionResult> AtualizarMetaAnual([FromBody] AtualizarMetaAnualRequest request)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var usuario = await _userManager.FindByIdAsync(userId!);

        if (usuario == null)
            return NotFound();

        usuario.MetaAnualId = request.MetaAnualId;
        usuario.AnoMetaAtual = DateTime.Now.Year;
        
        var result = await _userManager.UpdateAsync(usuario);

        if (!result.Succeeded)
            return BadRequest(result.Errors);

        return Ok(new { message = "Meta anual atualizada com sucesso" });
    }

    private string GenerateJwtToken(Usuario usuario)
    {
        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, usuario.Id),
            new Claim(ClaimTypes.Email, usuario.Email!),
            new Claim(ClaimTypes.Name, usuario.NomeCompleto)
        };

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: _configuration["Jwt:Issuer"],
            audience: _configuration["Jwt:Audience"],
            claims: claims,
            expires: DateTime.Now.AddDays(7),
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
