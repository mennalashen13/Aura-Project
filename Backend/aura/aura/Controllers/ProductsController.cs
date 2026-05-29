using aura.DTOs;
using aura.Models;
using aura.Repositories;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace aura.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly IProductRepository _repo;
    public ProductsController(IProductRepository repo) => _repo = repo;

    private static ProductResponse MapToResponse(Product p) => new(
        p.Id, p.Name, p.Description, p.Price, p.CategoryId,
        p.Category?.Name ?? "",
        p.Images.Select(i => new ProductImageResponse(i.Id, i.ImageUrl)).ToList());

    // Public
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var products = await _repo.GetAllAsync();
        return Ok(products.Select(MapToResponse));
    }

    [HttpGet("category/{categoryId}")]
    public async Task<IActionResult> GetByCategory(int categoryId)
    {
        var products = await _repo.GetByCategoryAsync(categoryId);
        return Ok(products.Select(MapToResponse));
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var product = await _repo.GetByIdAsync(id);
        if (product == null) return NotFound();
        return Ok(MapToResponse(product));
    }

    [HttpGet("search")]
    public async Task<IActionResult> Search([FromQuery] string keyword)
    {
        if (string.IsNullOrWhiteSpace(keyword)) return BadRequest();
        var products = await _repo.SearchAsync(keyword);
        return Ok(products.Select(MapToResponse));
    }

    // Admin only
    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateProductRequest request)
    {
        var product = new Product
        {
            Name = request.Name,
            Description = request.Description,
            Price = request.Price,
            CategoryId = request.CategoryId,
            Images = request.ImageUrls.Select(url => new ProductImage { ImageUrl = url }).ToList()
        };
        var created = await _repo.CreateAsync(product);
        var full = await _repo.GetByIdAsync(created.Id);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, MapToResponse(full!));
    }

    [Authorize]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateProductRequest request)
    {
        var existing = await _repo.GetByIdAsync(id);
        if (existing == null) return NotFound();

        existing.Name = request.Name;
        existing.Description = request.Description;
        existing.Price = request.Price;
        existing.CategoryId = request.CategoryId;
        existing.Images = request.ImageUrls
            .Select(url => new ProductImage { ImageUrl = url, ProductId = id }).ToList();

        await _repo.UpdateAsync(existing);
        var updated = await _repo.GetByIdAsync(id);
        return Ok(MapToResponse(updated!));
    }

    [Authorize]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var existing = await _repo.GetByIdAsync(id);
        if (existing == null) return NotFound();
        await _repo.DeleteAsync(id);
        return NoContent();
    }
}