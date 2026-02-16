using PeDeMeia.API.DTOs;

namespace PeDeMeia.API.Interfaces;

public interface ICategoriaService
{
    Task<IEnumerable<CategoriaResponse>> GetAllByUserIdAsync(string userId);
    Task<CategoriaResponse?> GetByIdAsync(int id, string userId);
    Task<CategoriaResponse> CreateAsync(CategoriaRequest request, string userId);
    Task<bool> UpdateAsync(int id, CategoriaRequest request, string userId);
    Task<bool> DeleteAsync(int id, string userId);
}
