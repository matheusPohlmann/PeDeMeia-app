namespace PeDeMeia.API.Interfaces;

public interface IDinheiroGuardadoRepository
{
    Task<decimal> GetDinheiroGuardadoAsync(string userId);
    Task<bool> UpdateDinheiroGuardadoAsync(string userId, decimal valor);
}
