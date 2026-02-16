using Dapper;
using Microsoft.Data.Sqlite;
using PeDeMeia.API.Interfaces;
using PeDeMeia.API.Models;

namespace PeDeMeia.API.Repositories;

public class DashboardRepository : IDashboardRepository
{
    private readonly string _connectionString;

    public DashboardRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection") 
            ?? throw new ArgumentNullException(nameof(configuration));
    }

    public async Task<IEnumerable<Transacao>> GetTransacoesByMonthYearAsync(string userId, int mes, int ano)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            SELECT t.*, 
                   c.Id as CategoriaPersonalizada_Id,
                   c.Nome as CategoriaPersonalizada_Nome,
                   c.Icone as CategoriaPersonalizada_Icone,
                   c.Tipo as CategoriaPersonalizada_Tipo
            FROM Transacoes t
            LEFT JOIN CategoriasPersonalizadas c ON t.CategoriaPersonalizadaId = c.Id
            WHERE t.UsuarioId = @UserId 
              AND CAST(strftime('%m', t.Data) AS INTEGER) = @Mes
              AND CAST(strftime('%Y', t.Data) AS INTEGER) = @Ano";

        var transacoes = await connection.QueryAsync<Transacao, CategoriaPersonalizada, Transacao>(
            sql,
            (transacao, categoria) =>
            {
                transacao.CategoriaPersonalizada = categoria;
                return transacao;
            },
            new { UserId = userId, Mes = mes, Ano = ano },
            splitOn: "CategoriaPersonalizada_Id"
        );

        return transacoes;
    }

    public async Task<decimal> GetDinheiroGuardadoAsync(string userId)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            SELECT DinheiroGuardado 
            FROM Usuarios 
            WHERE Id = @UserId";

        var dinheiroGuardado = await connection.QueryFirstOrDefaultAsync<decimal>(sql, new { UserId = userId });
        return dinheiroGuardado;
    }
}
