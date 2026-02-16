using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using PeDeMeia.API.Models;

namespace PeDeMeia.API.Data;

public class AppDbContext : IdentityDbContext<Usuario>
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Transacao> Transacoes { get; set; }
    public DbSet<MetaEconomia> Metas { get; set; }
    public DbSet<CategoriaPersonalizada> CategoriasPersonalizadas { get; set; }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        // Renomear tabelas do Identity para português
        builder.Entity<Usuario>().ToTable("Usuarios");
        builder.Entity<Microsoft.AspNetCore.Identity.IdentityRole>().ToTable("Perfis");
        builder.Entity<Microsoft.AspNetCore.Identity.IdentityUserRole<string>>().ToTable("UsuarioPerfis");
        builder.Entity<Microsoft.AspNetCore.Identity.IdentityUserClaim<string>>().ToTable("UsuarioPermissoes");
        builder.Entity<Microsoft.AspNetCore.Identity.IdentityUserLogin<string>>().ToTable("UsuarioLogins");
        builder.Entity<Microsoft.AspNetCore.Identity.IdentityUserToken<string>>().ToTable("UsuarioTokens");
        builder.Entity<Microsoft.AspNetCore.Identity.IdentityRoleClaim<string>>().ToTable("PerfilPermissoes");

        // Configuração de Transacao
        builder.Entity<Transacao>(entity =>
        {
            entity.ToTable("Transacoes");
            entity.HasKey(t => t.Id);
            
            entity.Property(t => t.Descricao)
                .IsRequired()
                .HasMaxLength(200);
            
            entity.Property(t => t.Valor)
                .HasPrecision(18, 2)
                .IsRequired();
            
            entity.Property(t => t.Data)
                .IsRequired();
            
            entity.HasIndex(t => t.Data);
            entity.HasIndex(t => t.UsuarioId);
            entity.HasIndex(t => new { t.UsuarioId, t.Data });
            
            entity.HasOne(t => t.Usuario)
                .WithMany(u => u.Transacoes)
                .HasForeignKey(t => t.UsuarioId)
                .OnDelete(DeleteBehavior.Cascade);
                
            entity.HasOne(t => t.CategoriaPersonalizada)
                .WithMany()
                .HasForeignKey(t => t.CategoriaPersonalizadaId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        // Configuração de CategoriaPersonalizada
        builder.Entity<CategoriaPersonalizada>(entity =>
        {
            entity.ToTable("CategoriasPersonalizadas");
            entity.HasKey(c => c.Id);
            
            entity.Property(c => c.Nome)
                .IsRequired()
                .HasMaxLength(100);
            
            entity.Property(c => c.Icone)
                .IsRequired()
                .HasMaxLength(10);
            
            entity.Property(c => c.Tipo)
                .IsRequired();
            
            entity.HasIndex(c => c.UsuarioId);
            
            entity.HasOne(c => c.Usuario)
                .WithMany(u => u.CategoriasPersonalizadas)
                .HasForeignKey(c => c.UsuarioId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // Configuração de MetaEconomia
        builder.Entity<MetaEconomia>(entity =>
        {
            entity.ToTable("Metas");
            entity.HasKey(m => m.Id);
            
            entity.Property(m => m.Descricao)
                .IsRequired()
                .HasMaxLength(200);
            
            entity.Property(m => m.ValorAlvo)
                .HasPrecision(18, 2)
                .IsRequired();
            
            entity.Property(m => m.ValorAtual)
                .HasPrecision(18, 2)
                .HasDefaultValue(0);
            
            entity.Property(m => m.DataInicio)
                .IsRequired();
            
            entity.Property(m => m.DataFim)
                .IsRequired();
            
            entity.HasIndex(m => m.UsuarioId);
            entity.HasIndex(m => new { m.UsuarioId, m.DataFim });
            
            entity.HasOne(m => m.Usuario)
                .WithMany(u => u.Metas)
                .HasForeignKey(m => m.UsuarioId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        // Configuração de Usuario
        builder.Entity<Usuario>(entity =>
        {
            entity.Property(u => u.NomeCompleto)
                .IsRequired()
                .HasMaxLength(150);
            
            entity.Property(u => u.DataCriacao)
                .HasDefaultValueSql("CURRENT_TIMESTAMP");
        });
    }
}
