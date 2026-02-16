using PeDeMeia.API.Models;

namespace PeDeMeia.API.Interfaces;

public interface ITransacaoRepository
{
    Task<IEnumerable<Transacao>> GetAllByUserIdAsync(string userId);
    Task<Transacao?> GetByIdAsync(int id, string userId);
    Task<int> CreateAsync(Transacao transacao);
    Task<bool> UpdateAsync(Transacao transacao);
    Task<bool> DeleteAsync(int id, string userId);
    Task<IEnumerable<Transacao>> GetByMonthYearAsync(string userId, int month, int year);
}
