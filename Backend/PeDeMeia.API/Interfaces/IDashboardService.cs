using PeDeMeia.API.DTOs;

namespace PeDeMeia.API.Interfaces;

public interface IDashboardService
{
    Task<ResumoFinanceiroResponse> GetResumoAsync(string userId, int? mes, int? ano);
    Task<IEnumerable<GastoPorCategoriaResponse>> GetPorCategoriaAsync(string userId, int? mes, int? ano);
}
