using Microsoft.EntityFrameworkCore;
namespace API.Models;
public class AppDataContext : DbContext
{
    public DbSet<Pedido> Pedidos { get; set; }
    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlite("Data Source=pedidos.db");
    }
}