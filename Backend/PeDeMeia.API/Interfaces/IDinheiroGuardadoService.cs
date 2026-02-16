using PeDeMeia.API.DTOs;

namespace PeDeMeia.API.Interfaces;

public interface IDinheiroGuardadoService
{
    Task<DinheiroGuardadoResponse> GetAsync(string userId);
    Task<DinheiroGuardadoResponse> GuardarAsync(string userId, decimal valor, int mes, int ano);
    Task<DinheiroGuardadoResponse> RetirarAsync(string userId, decimal valor, int mes, int ano);
}
