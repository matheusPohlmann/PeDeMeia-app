using Dapper;
using Microsoft.Data.Sqlite;
using PeDeMeia.API.Interfaces;
using PeDeMeia.API.Models;

namespace PeDeMeia.API.Repositories;

public class TransacaoRepository : ITransacaoRepository
{
    private readonly string _connectionString;

    public TransacaoRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection") 
            ?? throw new ArgumentNullException(nameof(configuration));
    }

    public async Task<IEnumerable<Transacao>> GetAllByUserIdAsync(string userId)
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
            ORDER BY t.Data DESC";

        var transacoes = await connection.QueryAsync<Transacao, CategoriaPersonalizada, Transacao>(
            sql,
            (transacao, categoria) =>
            {
                transacao.CategoriaPersonalizada = categoria;
                return transacao;
            },
            new { UserId = userId },
            splitOn: "CategoriaPersonalizada_Id"
        );

        return transacoes;
    }

    public async Task<Transacao?> GetByIdAsync(int id, string userId)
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
            WHERE t.Id = @Id AND t.UsuarioId = @UserId";

        var transacoes = await connection.QueryAsync<Transacao, CategoriaPersonalizada, Transacao>(
            sql,
            (transacao, categoria) =>
            {
                transacao.CategoriaPersonalizada = categoria;
                return transacao;
            },
            new { Id = id, UserId = userId },
            splitOn: "CategoriaPersonalizada_Id"
        );

        return transacoes.FirstOrDefault();
    }

    public async Task<int> CreateAsync(Transacao transacao)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            INSERT INTO Transacoes (Descricao, Valor, Data, Categoria, CategoriaPersonalizadaId, UsuarioId)
            VALUES (@Descricao, @Valor, @Data, @Categoria, @CategoriaPersonalizadaId, @UsuarioId);
            SELECT last_insert_rowid();";

        return await connection.ExecuteScalarAsync<int>(sql, transacao);
    }

    public async Task<bool> UpdateAsync(Transacao transacao)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            UPDATE Transacoes 
            SET Descricao = @Descricao,
                Valor = @Valor,
                Data = @Data,
                Categoria = @Categoria,
                CategoriaPersonalizadaId = @CategoriaPersonalizadaId
            WHERE Id = @Id AND UsuarioId = @UsuarioId";

        var rowsAffected = await connection.ExecuteAsync(sql, transacao);
        return rowsAffected > 0;
    }

    public async Task<bool> DeleteAsync(int id, string userId)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = "DELETE FROM Transacoes WHERE Id = @Id AND UsuarioId = @UserId";
        
        var rowsAffected = await connection.ExecuteAsync(sql, new { Id = id, UserId = userId });
        return rowsAffected > 0;
    }

    public async Task<IEnumerable<Transacao>> GetByMonthYearAsync(string userId, int month, int year)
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
              AND CAST(strftime('%m', t.Data) AS INTEGER) = @Month
              AND CAST(strftime('%Y', t.Data) AS INTEGER) = @Year
            ORDER BY t.Data DESC";

        var transacoes = await connection.QueryAsync<Transacao, CategoriaPersonalizada, Transacao>(
            sql,
            (transacao, categoria) =>
            {
                transacao.CategoriaPersonalizada = categoria;
                return transacao;
            },
            new { UserId = userId, Month = month, Year = year },
            splitOn: "CategoriaPersonalizada_Id"
        );

        return transacoes;
    }
}
