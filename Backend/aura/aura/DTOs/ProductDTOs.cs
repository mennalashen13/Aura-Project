namespace aura.DTOs;

public record ProductImageResponse(int Id, string ImageUrl);

public record ProductResponse(
    int Id,
    string Name,
    string? Description,
    decimal Price,
    int CategoryId,
    string CategoryName,
    List<ProductImageResponse> Images);

public record CreateProductRequest(
    string Name,
    string? Description,
    decimal Price,
    int CategoryId,
    List<string> ImageUrls);

public record UpdateProductRequest(
    string Name,
    string? Description,
    decimal Price,
    int CategoryId,
    List<string> ImageUrls);