using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PeDeMeia.API.Migrations
{
    /// <inheritdoc />
    public partial class AdicionarMetaAnualUsuario : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "AnoMetaAtual",
                table: "Usuarios",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "MetaAnualId",
                table: "Usuarios",
                type: "INTEGER",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "AnoMetaAtual",
                table: "Usuarios");

            migrationBuilder.DropColumn(
                name: "MetaAnualId",
                table: "Usuarios");
        }
    }
}
