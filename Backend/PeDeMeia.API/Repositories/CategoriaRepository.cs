using Dapper;
using Microsoft.Data.Sqlite;
using PeDeMeia.API.Interfaces;
using PeDeMeia.API.Models;

namespace PeDeMeia.API.Repositories;

public class CategoriaRepository : ICategoriaRepository
{
    private readonly string _connectionString;

    public CategoriaRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection") 
            ?? throw new ArgumentNullException(nameof(configuration));
    }

    public async Task<IEnumerable<CategoriaPersonalizada>> GetAllByUserIdAsync(string userId)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            SELECT * FROM CategoriasPersonalizadas 
            WHERE UsuarioId = @UserId
            ORDER BY Nome";

        return await connection.QueryAsync<CategoriaPersonalizada>(sql, new { UserId = userId });
    }

    public async Task<CategoriaPersonalizada?> GetByIdAsync(int id, string userId)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            SELECT * FROM CategoriasPersonalizadas 
            WHERE Id = @Id AND UsuarioId = @UserId";

        return await connection.QueryFirstOrDefaultAsync<CategoriaPersonalizada>(sql, new { Id = id, UserId = userId });
    }

    public async Task<int> CreateAsync(CategoriaPersonalizada categoria)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            INSERT INTO CategoriasPersonalizadas (Nome, Icone, Tipo, UsuarioId)
            VALUES (@Nome, @Icone, @Tipo, @UsuarioId);
            SELECT last_insert_rowid();";

        return await connection.ExecuteScalarAsync<int>(sql, categoria);
    }

    public async Task<bool> UpdateAsync(CategoriaPersonalizada categoria)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            UPDATE CategoriasPersonalizadas 
            SET Nome = @Nome,
                Icone = @Icone,
                Tipo = @Tipo
            WHERE Id = @Id AND UsuarioId = @UsuarioId";

        var rowsAffected = await connection.ExecuteAsync(sql, categoria);
        return rowsAffected > 0;
    }

    public async Task<bool> DeleteAsync(int id, string userId)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = "DELETE FROM CategoriasPersonalizadas WHERE Id = @Id AND UsuarioId = @UserId";
        
        var rowsAffected = await connection.ExecuteAsync(sql, new { Id = id, UserId = userId });
        return rowsAffected > 0;
    }

    public async Task<bool> IsUsedInTransactionsAsync(int id, string userId)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            SELECT COUNT(*) FROM Transacoes 
            WHERE CategoriaPersonalizadaId = @Id AND UsuarioId = @UserId";

        var count = await connection.ExecuteScalarAsync<int>(sql, new { Id = id, UserId = userId });
        return count > 0;
    }
}
