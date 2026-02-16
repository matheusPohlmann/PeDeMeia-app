using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PeDeMeia.API.Migrations
{
    /// <inheritdoc />
    public partial class AdicionarCategoriasPersonalizadas : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<int>(
                name: "Categoria",
                table: "Transacoes",
                type: "INTEGER",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "INTEGER");

            migrationBuilder.AddColumn<int>(
                name: "CategoriaPersonalizadaId",
                table: "Transacoes",
                type: "INTEGER",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "CategoriasPersonalizadas",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Nome = table.Column<string>(type: "TEXT", maxLength: 100, nullable: false),
                    Icone = table.Column<string>(type: "TEXT", maxLength: 10, nullable: false),
                    Tipo = table.Column<int>(type: "INTEGER", nullable: false),
                    UsuarioId = table.Column<string>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CategoriasPersonalizadas", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CategoriasPersonalizadas_Usuarios_UsuarioId",
                        column: x => x.UsuarioId,
                        principalTable: "Usuarios",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Transacoes_CategoriaPersonalizadaId",
                table: "Transacoes",
                column: "CategoriaPersonalizadaId");

            migrationBuilder.CreateIndex(
                name: "IX_CategoriasPersonalizadas_UsuarioId",
                table: "CategoriasPersonalizadas",
                column: "UsuarioId");

            migrationBuilder.AddForeignKey(
                name: "FK_Transacoes_CategoriasPersonalizadas_CategoriaPersonalizadaId",
                table: "Transacoes",
                column: "CategoriaPersonalizadaId",
                principalTable: "CategoriasPersonalizadas",
                principalColumn: "Id",
                onDelete: ReferentialAction.SetNull);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Transacoes_CategoriasPersonalizadas_CategoriaPersonalizadaId",
                table: "Transacoes");

            migrationBuilder.DropTable(
                name: "CategoriasPersonalizadas");

            migrationBuilder.DropIndex(
                name: "IX_Transacoes_CategoriaPersonalizadaId",
                table: "Transacoes");

            migrationBuilder.DropColumn(
                name: "CategoriaPersonalizadaId",
                table: "Transacoes");

            migrationBuilder.AlterColumn<int>(
                name: "Categoria",
                table: "Transacoes",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "INTEGER",
                oldNullable: true);
        }
    }
}
