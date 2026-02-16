using PeDeMeia.API.DTOs;
using PeDeMeia.API.Interfaces;
using PeDeMeia.API.Models;

namespace PeDeMeia.API.Services;

public class DashboardService : IDashboardService
{
    private readonly IDashboardRepository _repository;

    public DashboardService(IDashboardRepository repository)
    {
        _repository = repository;
    }

    public async Task<ResumoFinanceiroResponse> GetResumoAsync(string userId, int? mes, int? ano)
    {
        var mesConsulta = mes ?? DateTime.Now.Month;
        var anoConsulta = ano ?? DateTime.Now.Year;

        var transacoes = await _repository.GetTransacoesByMonthYearAsync(userId, mesConsulta, anoConsulta);

        decimal totalReceitas = 0;
        decimal totalDespesas = 0;
        decimal totalGuardado = 0;

        foreach (var transacao in transacoes)
        {
            // Verificar se é categoria personalizada
            if (transacao.CategoriaPersonalizadaId.HasValue && transacao.CategoriaPersonalizada != null)
            {
                if (transacao.CategoriaPersonalizada.Tipo == TipoCategoria.Receita)
                {
                    totalReceitas += transacao.Valor;
                }
                else
                {
                    totalDespesas += transacao.Valor;
                }
            }
            // Categorias padrão
            else if (transacao.Categoria.HasValue)
            {
                // Categorias de receita (0-4: Salario, FreelanceTrabalhoExtra, Investimentos, OutrasReceitas, ResgateDinheiroGuardado)
                if ((int)transacao.Categoria.Value >= 0 && (int)transacao.Categoria.Value <= 4)
                {
                    totalReceitas += transacao.Valor;
                }
                // Categoria 25 (DinheiroGuardado) é tipo "guardado" - subtrai do saldo mas não é despesa
                else if ((int)transacao.Categoria.Value == 25)
                {
                    totalGuardado += transacao.Valor;
                }
                // Categorias de despesa (5-24)
                else if ((int)transacao.Categoria.Value >= 5 && (int)transacao.Categoria.Value <= 24)
                {
                    totalDespesas += transacao.Valor;
                }
            }
        }

        // Saldo = Receitas do mês - Despesas do mês - Guardado do mês
        // Guardado subtrai do saldo mas não conta como despesa
        var saldo = totalReceitas - totalDespesas - totalGuardado;

        return new ResumoFinanceiroResponse(
            totalReceitas,
            totalDespesas,
            saldo,
            mesConsulta,
            anoConsulta
        );
    }

    public async Task<IEnumerable<GastoPorCategoriaResponse>> GetPorCategoriaAsync(string userId, int? mes, int? ano)
    {
        var mesConsulta = mes ?? DateTime.Now.Month;
        var anoConsulta = ano ?? DateTime.Now.Year;

        var transacoes = await _repository.GetTransacoesByMonthYearAsync(userId, mesConsulta, anoConsulta);

        var resultado = new List<GastoPorCategoriaResponse>();

        // Agrupar por categoria padrão
        var porCategoriaEnum = transacoes
            .Where(t => t.Categoria.HasValue)
            .GroupBy(t => t.Categoria)
            .Select(g => new GastoPorCategoriaResponse(
                g.Key.ToString()!,
                (int)g.Key! >= 0 && (int)g.Key! <= 4 ? 0 : ((int)g.Key! == 25 ? 2 : 1), // 0 = Receita, 1 = Despesa, 2 = Guardado
                g.Sum(t => t.Valor)
            ));

        resultado.AddRange(porCategoriaEnum);

        // Agrupar por categoria personalizada
        var porCategoriaPersonalizada = transacoes
            .Where(t => t.CategoriaPersonalizadaId.HasValue && t.CategoriaPersonalizada != null)
            .GroupBy(t => new { t.CategoriaPersonalizada!.Nome, t.CategoriaPersonalizada.Tipo })
            .Select(g => new GastoPorCategoriaResponse(
                g.Key.Nome,
                (int)g.Key.Tipo,
                g.Sum(t => t.Valor)
            ));

        resultado.AddRange(porCategoriaPersonalizada);

        return resultado;
    }
}
