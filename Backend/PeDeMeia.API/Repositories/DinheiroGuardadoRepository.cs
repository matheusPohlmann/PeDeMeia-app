using Dapper;
using Microsoft.Data.Sqlite;
using PeDeMeia.API.Interfaces;

namespace PeDeMeia.API.Repositories;

public class DinheiroGuardadoRepository : IDinheiroGuardadoRepository
{
    private readonly string _connectionString;

    public DinheiroGuardadoRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection") 
            ?? throw new ArgumentNullException(nameof(configuration));
    }

    public async Task<decimal> GetDinheiroGuardadoAsync(string userId)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = "SELECT DinheiroGuardado FROM Usuarios WHERE Id = @UserId";
        
        var result = await connection.QueryFirstOrDefaultAsync<string>(sql, new { UserId = userId });
        
        return result != null ? decimal.Parse(result) : 0;
    }

    public async Task<bool> UpdateDinheiroGuardadoAsync(string userId, decimal valor)
    {
        using var connection = new SqliteConnection(_connectionString);
        
        const string sql = @"
            UPDATE Usuarios 
            SET DinheiroGuardado = @Valor
            WHERE Id = @UserId";

        var rowsAffected = await connection.ExecuteAsync(sql, new { Valor = valor.ToString(), UserId = userId });
        return rowsAffected > 0;
    }
}
