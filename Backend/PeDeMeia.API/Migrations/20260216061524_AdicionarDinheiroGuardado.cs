using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PeDeMeia.API.Migrations
{
    /// <inheritdoc />
    public partial class AdicionarDinheiroGuardado : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "DinheiroGuardado",
                table: "Usuarios",
                type: "TEXT",
                nullable: false,
                defaultValue: 0m);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "DinheiroGuardado",
                table: "Usuarios");
        }
    }
}
