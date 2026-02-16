using Microsoft.AspNetCore.Identity;

namespace PeDeMeia.API.Models;

public class Usuario : IdentityUser
{
    public string NomeCompleto { get; set; } = string.Empty;
    public DateTime DataCriacao { get; set; } = DateTime.UtcNow;
    public bool TutorialConcluido { get; set; } = false;
    public int? MetaAnualId { get; set; }
    public int AnoMetaAtual { get; set; } = 0;
    public decimal DinheiroGuardado { get; set; } = 0;
    public ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();
    public ICollection<MetaEconomia> Metas { get; set; } = new List<MetaEconomia>();
    public ICollection<CategoriaPersonalizada> CategoriasPersonalizadas { get; set; } = new List<CategoriaPersonalizada>();
}
