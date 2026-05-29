using aura.Models;

namespace aura.Data;

public static class DataSeeder
{
    public static void Seed(AppDbContext context)
    {
        if (!context.Admins.Any())
        {
            context.Admins.Add(new Admin
            {
                Email = "admin@auraaccessories.com",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123")
            });
            context.SaveChanges();
        }
    }
}