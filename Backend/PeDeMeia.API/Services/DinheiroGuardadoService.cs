using PeDeMeia.API.DTOs;
using PeDeMeia.API.Interfaces;
using PeDeMeia.API.Models;

namespace PeDeMeia.API.Services;

public class DinheiroGuardadoService : IDinheiroGuardadoService
{
    private readonly IDinheiroGuardadoRepository _repository;
    private readonly ITransacaoRepository _transacaoRepository;

    public DinheiroGuardadoService(
        IDinheiroGuardadoRepository repository,
        ITransacaoRepository transacaoRepository)
    {
        _repository = repository;
        _transacaoRepository = transacaoRepository;
    }

    public async Task<DinheiroGuardadoResponse> GetAsync(string userId)
    {
        var dinheiroGuardado = await _repository.GetDinheiroGuardadoAsync(userId);
        return new DinheiroGuardadoResponse(dinheiroGuardado);
    }

    public async Task<DinheiroGuardadoResponse> GuardarAsync(string userId, decimal valor, int mes, int ano)
    {
        if (valor <= 0)
        {
            throw new ArgumentException("O valor deve ser maior que zero");
        }

        var dinheiroAtual = await _repository.GetDinheiroGuardadoAsync(userId);
        var novoValor = dinheiroAtual + valor;

        await _repository.UpdateDinheiroGuardadoAsync(userId, novoValor);

        // Criar transação do tipo "guardado" com a data do mês/ano selecionado
        var data = new DateTime(ano, mes, 1);
        
        var transacao = new Transacao
        {
            Descricao = "Dinheiro Guardado",
            Valor = valor,
            Data = data,
            Categoria = CategoriaTransacao.DinheiroGuardado,
            UsuarioId = userId
        };

        await _transacaoRepository.CreateAsync(transacao);

        return new DinheiroGuardadoResponse(novoValor);
    }

    public async Task<DinheiroGuardadoResponse> RetirarAsync(string userId, decimal valor, int mes, int ano)
    {
        if (valor <= 0)
        {
            throw new ArgumentException("O valor deve ser maior que zero");
        }

        var dinheiroAtual = await _repository.GetDinheiroGuardadoAsync(userId);

        if (valor > dinheiroAtual)
        {
            throw new InvalidOperationException("Valor maior que o dinheiro guardado disponível");
        }

        var novoValor = dinheiroAtual - valor;

        await _repository.UpdateDinheiroGuardadoAsync(userId, novoValor);

        // Criar transação de receita com a data do mês/ano selecionado
        var data = new DateTime(ano, mes, 1);
        
        var transacao = new Transacao
        {
            Descricao = "Resgate de Dinheiro Guardado",
            Valor = valor,
            Data = data,
            Categoria = CategoriaTransacao.ResgateDinheiroGuardado,
            UsuarioId = userId
        };

        await _transacaoRepository.CreateAsync(transacao);

        return new DinheiroGuardadoResponse(novoValor);
    }
}
