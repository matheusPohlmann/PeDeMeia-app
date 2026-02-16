using PeDeMeia.API.DTOs;
using PeDeMeia.API.Interfaces;
using PeDeMeia.API.Models;

namespace PeDeMeia.API.Services;

public class MetaService : IMetaService
{
    private readonly IMetaRepository _repository;

    public MetaService(IMetaRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<MetaResponse>> GetAllByUserIdAsync(string userId)
    {
        var metas = await _repository.GetAllByUserIdAsync(userId);
        return metas.Select(MapToResponse);
    }

    public async Task<MetaResponse?> GetByIdAsync(int id, string userId)
    {
        var meta = await _repository.GetByIdAsync(id, userId);
        return meta != null ? MapToResponse(meta) : null;
    }

    public async Task<MetaResponse> CreateAsync(MetaRequest request, string userId)
    {
        var meta = new MetaEconomia
        {
            Descricao = request.Descricao,
            ValorAlvo = request.ValorAlvo,
            ValorAtual = 0,
            DataInicio = request.DataInicio,
            DataFim = request.DataFim,
            UsuarioId = userId
        };

        var id = await _repository.CreateAsync(meta);
        meta.Id = id;

        return MapToResponse(meta);
    }

    public async Task<bool> UpdateAsync(int id, MetaRequest request, string userId)
    {
        var existing = await _repository.GetByIdAsync(id, userId);
        if (existing == null) return false;

        existing.Descricao = request.Descricao;
        existing.ValorAlvo = request.ValorAlvo;
        existing.DataInicio = request.DataInicio;
        existing.DataFim = request.DataFim;

        return await _repository.UpdateAsync(existing);
    }

    public async Task<bool> DeleteAsync(int id, string userId)
    {
        return await _repository.DeleteAsync(id, userId);
    }

    private static MetaResponse MapToResponse(MetaEconomia meta)
    {
        return new MetaResponse(
            meta.Id,
            meta.Descricao,
            meta.ValorAlvo,
            meta.ValorAtual,
            meta.DataInicio,
            meta.DataFim
        );
    }
}
