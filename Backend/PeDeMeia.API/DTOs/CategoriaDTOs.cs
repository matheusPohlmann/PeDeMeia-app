namespace PeDeMeia.API.DTOs;

public record CategoriaRequest(
    string Nome,
    string? Icone,
    int Tipo
);

public record CategoriaResponse(
    int Id,
    string Nome,
    string Icone,
    int Tipo
);
