using PeDeMeia.API.DTOs;

namespace PeDeMeia.API.Interfaces;

public interface IMetaService
{
    Task<IEnumerable<MetaResponse>> GetAllByUserIdAsync(string userId);
    Task<MetaResponse?> GetByIdAsync(int id, string userId);
    Task<MetaResponse> CreateAsync(MetaRequest request, string userId);
    Task<bool> UpdateAsync(int id, MetaRequest request, string userId);
    Task<bool> DeleteAsync(int id, string userId);
}
