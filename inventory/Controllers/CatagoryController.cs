using inventory.Models;
using inventory.repository;
using Microsoft.AspNetCore.Mvc;

namespace inventory.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoryController : ControllerBase
    {
        private readonly Iinventoryrepo<Category> _repo;

        public CategoryController(Iinventoryrepo<Category> repo)
        {
            _repo = repo;
        }

        // GET: api/category
        [HttpGet]
        public IActionResult GetAll()
        {
            var categories = _repo.GetAll();
            return Ok(categories);
        }

        // GET: api/category/5
        [HttpGet("{id:int}")]
        public IActionResult GetById(int id)
        {
            var category = _repo.GetById(id);
            if (category == null) return NotFound("Category not found");
            return Ok(category);
        }

        // POST: api/category
        [HttpPost]
        public IActionResult Create([FromBody] Category category)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            _repo.Add(category);
            return CreatedAtAction(nameof(GetById), new { id = category.CategoryId }, category);
        }

        // PUT: api/category/5
        [HttpPut("{id:int}")]
        public IActionResult Update(int id, [FromBody] Category category)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            if (id != category.CategoryId)
                return BadRequest("Id mismatch");

            var existing = _repo.GetById(id);
            if (existing == null) return NotFound("Category not found");

            // Update values
            existing.CategoryName = category.CategoryName;
            existing.CategoryDescription = category.CategoryDescription;

            _repo.Update(existing);
            return NoContent();
        }

        // DELETE: api/category/5
        [HttpDelete("{id:int}")]
        public IActionResult Delete(int id)
        {
            var category = _repo.GetById(id);
            if (category == null) return NotFound("Category not found");

            _repo.Delete(id);
            return NoContent();
        }
    }
}