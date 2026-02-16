using PeDeMeia.API.Models;

namespace PeDeMeia.API.Interfaces;

public interface IDashboardRepository
{
    Task<IEnumerable<Transacao>> GetTransacoesByMonthYearAsync(string userId, int mes, int ano);
    Task<decimal> GetDinheiroGuardadoAsync(string userId);
}
