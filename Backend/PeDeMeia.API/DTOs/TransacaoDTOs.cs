using PeDeMeia.API.Models;

namespace PeDeMeia.API.DTOs;

public record TransacaoRequest(
    string Descricao,
    decimal Valor,
    DateTime Data,
    CategoriaTransacao? Categoria,
    int? CategoriaPersonalizadaId
);

public record TransacaoResponse(
    int Id,
    string Descricao,
    decimal Valor,
    DateTime Data,
    CategoriaTransacao? Categoria,
    int? CategoriaPersonalizadaId,
    string? CategoriaPersonalizadaNome,
    string? CategoriaPersonalizadaIcone
);
