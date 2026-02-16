using PeDeMeia.API.Models;

namespace PeDeMeia.API.Interfaces;

public interface ICategoriaRepository
{
    Task<IEnumerable<CategoriaPersonalizada>> GetAllByUserIdAsync(string userId);
    Task<CategoriaPersonalizada?> GetByIdAsync(int id, string userId);
    Task<int> CreateAsync(CategoriaPersonalizada categoria);
    Task<bool> UpdateAsync(CategoriaPersonalizada categoria);
    Task<bool> DeleteAsync(int id, string userId);
    Task<bool> IsUsedInTransactionsAsync(int id, string userId);
}
