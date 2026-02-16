using PeDeMeia.API.DTOs;
using PeDeMeia.API.Interfaces;
using PeDeMeia.API.Models;

namespace PeDeMeia.API.Services;

public class CategoriaService : ICategoriaService
{
    private readonly ICategoriaRepository _repository;

    public CategoriaService(ICategoriaRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<CategoriaResponse>> GetAllByUserIdAsync(string userId)
    {
        var categorias = await _repository.GetAllByUserIdAsync(userId);
        return categorias.Select(MapToResponse);
    }

    public async Task<CategoriaResponse?> GetByIdAsync(int id, string userId)
    {
        var categoria = await _repository.GetByIdAsync(id, userId);
        return categoria != null ? MapToResponse(categoria) : null;
    }

    public async Task<CategoriaResponse> CreateAsync(CategoriaRequest request, string userId)
    {
        var categoria = new CategoriaPersonalizada
        {
            Nome = request.Nome,
            Icone = string.IsNullOrWhiteSpace(request.Icone) ? "📋" : request.Icone,
            Tipo = (TipoCategoria)request.Tipo,
            UsuarioId = userId
        };

        var id = await _repository.CreateAsync(categoria);
        categoria.Id = id;

        return MapToResponse(categoria);
    }

    public async Task<bool> UpdateAsync(int id, CategoriaRequest request, string userId)
    {
        var existing = await _repository.GetByIdAsync(id, userId);
        if (existing == null) return false;

        existing.Nome = request.Nome;
        existing.Icone = string.IsNullOrWhiteSpace(request.Icone) ? "📋" : request.Icone;
        existing.Tipo = (TipoCategoria)request.Tipo;

        return await _repository.UpdateAsync(existing);
    }

    public async Task<bool> DeleteAsync(int id, string userId)
    {
        // Verificar se a categoria está sendo usada
        var isUsed = await _repository.IsUsedInTransactionsAsync(id, userId);
        if (isUsed)
        {
            throw new InvalidOperationException("Não é possível excluir uma categoria que está sendo utilizada em transações.");
        }

        return await _repository.DeleteAsync(id, userId);
    }

    private static CategoriaResponse MapToResponse(CategoriaPersonalizada categoria)
    {
        return new CategoriaResponse(
            categoria.Id,
            categoria.Nome,
            categoria.Icone,
            (int)categoria.Tipo
        );
    }
}
