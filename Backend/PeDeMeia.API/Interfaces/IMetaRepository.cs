using PeDeMeia.API.Models;

namespace PeDeMeia.API.Interfaces;

public interface IMetaRepository
{
    Task<IEnumerable<MetaEconomia>> GetAllByUserIdAsync(string userId);
    Task<MetaEconomia?> GetByIdAsync(int id, string userId);
    Task<int> CreateAsync(MetaEconomia meta);
    Task<bool> UpdateAsync(MetaEconomia meta);
    Task<bool> DeleteAsync(int id, string userId);
}
