namespace aura.DTOs;

public record CategoryResponse(int Id, string Name, string? ImageUrl);

public record CreateCategoryRequest(string Name, string? ImageUrl);

public record UpdateCategoryRequest(string Name, string? ImageUrl);