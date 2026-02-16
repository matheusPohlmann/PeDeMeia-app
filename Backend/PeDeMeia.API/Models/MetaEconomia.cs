namespace PeDeMeia.API.Models;

public class MetaEconomia
{
    public int Id { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public decimal ValorAlvo { get; set; }
    public decimal ValorAtual { get; set; }
    public DateTime DataInicio { get; set; }
    public DateTime DataFim { get; set; }
    public string? UsuarioId { get; set; }
    public Usuario? Usuario { get; set; }
}
