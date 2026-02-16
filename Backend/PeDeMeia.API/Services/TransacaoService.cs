using PeDeMeia.API.DTOs;
using PeDeMeia.API.Interfaces;
using PeDeMeia.API.Models;

namespace PeDeMeia.API.Services;

public class TransacaoService : ITransacaoService
{
    private readonly ITransacaoRepository _repository;

    public TransacaoService(ITransacaoRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<TransacaoResponse>> GetAllByUserIdAsync(string userId)
    {
        var transacoes = await _repository.GetAllByUserIdAsync(userId);
        return transacoes.Select(MapToResponse);
    }

    public async Task<TransacaoResponse?> GetByIdAsync(int id, string userId)
    {
        var transacao = await _repository.GetByIdAsync(id, userId);
        return transacao != null ? MapToResponse(transacao) : null;
    }

    public async Task<TransacaoResponse> CreateAsync(TransacaoRequest request, string userId)
    {
        var transacao = new Transacao
        {
            Descricao = request.Descricao,
            Valor = request.Valor,
            Data = request.Data,
            Categoria = request.Categoria,
            CategoriaPersonalizadaId = request.CategoriaPersonalizadaId,
            UsuarioId = userId
        };

        var id = await _repository.CreateAsync(transacao);
        transacao.Id = id;

        // Recarregar para pegar categoria personalizada se houver
        var created = await _repository.GetByIdAsync(id, userId);
        return MapToResponse(created!);
    }

    public async Task<bool> UpdateAsync(int id, TransacaoRequest request, string userId)
    {
        var existing = await _repository.GetByIdAsync(id, userId);
        if (existing == null) return false;

        existing.Descricao = request.Descricao;
        existing.Valor = request.Valor;
        existing.Data = request.Data;
        existing.Categoria = request.Categoria;
        existing.CategoriaPersonalizadaId = request.CategoriaPersonalizadaId;

        return await _repository.UpdateAsync(existing);
    }

    public async Task<bool> DeleteAsync(int id, string userId)
    {
        return await _repository.DeleteAsync(id, userId);
    }

    private static TransacaoResponse MapToResponse(Transacao transacao)
    {
        return new TransacaoResponse(
            transacao.Id,
            transacao.Descricao,
            transacao.Valor,
            transacao.Data,
            transacao.Categoria,
            transacao.CategoriaPersonalizadaId,
            transacao.CategoriaPersonalizada?.Nome,
            transacao.CategoriaPersonalizada?.Icone
        );
    }
}
