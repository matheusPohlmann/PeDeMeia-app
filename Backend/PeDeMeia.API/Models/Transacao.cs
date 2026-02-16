namespace PeDeMeia.API.Models;

public class Transacao
{
    public int Id { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public decimal Valor { get; set; }
    public DateTime Data { get; set; }
    public CategoriaTransacao? Categoria { get; set; }
    public int? CategoriaPersonalizadaId { get; set; }
    public CategoriaPersonalizada? CategoriaPersonalizada { get; set; }
    public string? UsuarioId { get; set; }
    public Usuario? Usuario { get; set; }
}

public enum CategoriaTransacao
{
    // Receitas
    Salario,
    FreelanceTrabalhoExtra,
    Investimentos,
    OutrasReceitas,
    ResgateDinheiroGuardado,
    
    // Gastos Fixos
    Moradia,
    ContasConsumo,
    Educacao,
    Saude,
    
    // Transporte
    Combustivel,
    TransportePublico,
    AplicativosViagem,
    ManutencaoVeicular,
    
    // Alimentação
    Supermercado,
    RestaurantesDelivery,
    
    // Estilo de Vida
    Assinaturas,
    CuidadosPessoais,
    HobbiesEntretenimento,
    Compras,
    
    // Imprevistos
    SaudeOcasional,
    PresentesDoacoes,
    TarifasBancarias,
    
    // Futuro
    ReservaEmergencia,
    InvestimentosFuturo,
    Previdencia,
    DinheiroGuardado
}
