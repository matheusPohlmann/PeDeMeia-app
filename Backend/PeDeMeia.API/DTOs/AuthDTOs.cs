namespace PeDeMeia.API.DTOs;

public record LoginRequest(string Email, string Senha);
public record RegisterRequest(string Email, string Senha, string NomeCompleto);
public record AuthResponse(string Token, string Email, string NomeCompleto, bool TutorialConcluido);
public record AtualizarPerfilRequest(string Email, string NomeCompleto);
public record AlterarSenhaRequest(string SenhaAtual, string NovaSenha);
public record ConcluirTutorialRequest(bool TutorialConcluido);
public record AtualizarMetaAnualRequest(int MetaAnualId);
