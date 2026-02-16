namespace PeDeMeia.API.DTOs;

public record ResumoFinanceiroResponse(
    decimal TotalReceitas,
    decimal TotalDespesas,
    decimal Saldo,
    int Mes,
    int Ano
);

public record GastoPorCategoriaResponse(
    string Categoria,
    int Tipo,
    decimal Total
);
