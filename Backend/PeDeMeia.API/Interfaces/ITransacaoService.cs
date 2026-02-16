using PeDeMeia.API.DTOs;

namespace PeDeMeia.API.Interfaces;

public interface ITransacaoService
{
    Task<IEnumerable<TransacaoResponse>> GetAllByUserIdAsync(string userId);
    Task<TransacaoResponse?> GetByIdAsync(int id, string userId);
    Task<TransacaoResponse> CreateAsync(TransacaoRequest request, string userId);
    Task<bool> UpdateAsync(int id, TransacaoRequest request, string userId);
    Task<bool> DeleteAsync(int id, string userId);
}
