namespace PeDeMeia.API.Models;

public class CategoriaPersonalizada
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string Icone { get; set; } = "📌";
    public TipoCategoria Tipo { get; set; }
    public string? UsuarioId { get; set; }
    public Usuario? Usuario { get; set; }
}

public enum TipoCategoria
{
    Receita = 0,
    Despesa = 1
}
