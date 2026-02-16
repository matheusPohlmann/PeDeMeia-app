namespace PeDeMeia.API.DTOs;

public record MetaRequest(
    string Descricao,
    decimal ValorAlvo,
    DateTime DataInicio,
    DateTime DataFim
);

public record MetaResponse(
    int Id,
    string Descricao,
    decimal ValorAlvo,
    decimal ValorAtual,
    DateTime DataInicio,
    DateTime DataFim
);
