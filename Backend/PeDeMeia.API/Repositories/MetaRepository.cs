using Dapper;
using Microsoft.Data.Sqlite;
using PeDeMeia.API.Interfaces;
using PeDeMeia.API.Models;

namespace PeDeMeia.API.Repositories;

public class MetaRepository : IMetaRepository
{
    private readonly string _connectionString;

    public MetaRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection") 
            ?? throw new ArgumentNullException(nameof(configuration));
    }

    public async Task<IEnumerable<MetaEconomia>> GetAllByUserIdAsync(string userId)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            SELECT * FROM Metas 
            WHERE UsuarioId = @UserId
            ORDER BY DataInicio DESC";

        return await connection.QueryAsync<MetaEconomia>(sql, new { UserId = userId });
    }

    public async Task<MetaEconomia?> GetByIdAsync(int id, string userId)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            SELECT * FROM Metas 
            WHERE Id = @Id AND UsuarioId = @UserId";

        return await connection.QueryFirstOrDefaultAsync<MetaEconomia>(sql, new { Id = id, UserId = userId });
    }

    public async Task<int> CreateAsync(MetaEconomia meta)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            INSERT INTO Metas (Descricao, ValorAlvo, ValorAtual, DataInicio, DataFim, UsuarioId)
            VALUES (@Descricao, @ValorAlvo, @ValorAtual, @DataInicio, @DataFim, @UsuarioId);
            SELECT last_insert_rowid();";

        return await connection.ExecuteScalarAsync<int>(sql, meta);
    }

    public async Task<bool> UpdateAsync(MetaEconomia meta)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            UPDATE Metas 
            SET Descricao = @Descricao,
                ValorAlvo = @ValorAlvo,
                ValorAtual = @ValorAtual,
                DataInicio = @DataInicio,
                DataFim = @DataFim
            WHERE Id = @Id AND UsuarioId = @UsuarioId";

        var rowsAffected = await connection.ExecuteAsync(sql, meta);
        return rowsAffected > 0;
    }

    public async Task<bool> DeleteAsync(int id, string userId)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = "DELETE FROM Metas WHERE Id = @Id AND UsuarioId = @UserId";
        
        var rowsAffected = await connection.ExecuteAsync(sql, new { Id = id, UserId = userId });
        return rowsAffected > 0;
    }
}
