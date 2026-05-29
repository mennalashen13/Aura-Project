using aura.DTOs;
using aura.Models;
using aura.Repositories;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace aura.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController : ControllerBase
{
    private readonly ICategoryRepository _repo;
    public CategoriesController(ICategoryRepository repo) => _repo = repo;

    // Public
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var cats = await _repo.GetAllAsync();
        var result = cats.Select(c => new CategoryResponse(c.Id, c.Name, c.ImageUrl));
        return Ok(result);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var cat = await _repo.GetByIdAsync(id);
        if (cat == null) return NotFound();
        return Ok(new CategoryResponse(cat.Id, cat.Name, cat.ImageUrl));
    }

    // Admin only
    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateCategoryRequest request)
    {
        var category = new Category { Name = request.Name, ImageUrl = request.ImageUrl };
        var created = await _repo.CreateAsync(category);
        return CreatedAtAction(nameof(GetById), new { id = created.Id },
            new CategoryResponse(created.Id, created.Name, created.ImageUrl));
    }

    [Authorize]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateCategoryRequest request)
    {
        var existing = await _repo.GetByIdAsync(id);
        if (existing == null) return NotFound();
        existing.Name = request.Name;
        existing.ImageUrl = request.ImageUrl;
        await _repo.UpdateAsync(existing);
        return Ok(new CategoryResponse(existing.Id, existing.Name, existing.ImageUrl));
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