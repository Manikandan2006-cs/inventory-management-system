using inventory.Models;
using inventory.repository;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace inventory.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        private readonly Iinventoryrepo<Product> _repo;

        public ProductController(Iinventoryrepo<Product> repo)
        {
            _repo = repo;
        }

        // GET: api/product
        [HttpGet]
        public IActionResult GetAll()
        {
            var products = _repo.GetAll();
            return Ok(products);
        }

        // GET: api/product/5
        [HttpGet("{id:int}")]
        public IActionResult GetById(int id)
        {
            var product = _repo.GetById(id);
            if (product == null) return NotFound("Product not found");
            return Ok(product);
        }

        // GET: api/product/byname/Keyboard
        [HttpGet("byname/{name}")]
        public IActionResult GetByName(string name)
        {
            var product = _repo.GetAll().FirstOrDefault(p => p.ProductName == name);
            if (product == null) return NotFound("Product not found");
            return Ok(product);
        }

        // POST: api/product
        [HttpPost]
        public IActionResult Create([FromBody] Product product)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            try
            {
                _repo.Add(product);
                return CreatedAtAction(nameof(GetById), new { id = product.ProductId }, product);
            }
            catch (DbUpdateException ex)
            {
                return BadRequest($"Database error: {ex.InnerException?.Message ?? ex.Message}");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal error: {ex.Message}");
            }
        }

        // PUT: api/product/5
        [HttpPut("{id:int}")]
        public IActionResult Update(int id, [FromBody] Product product)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            if (id != product.ProductId)
                return BadRequest("Id mismatch");

            var existing = _repo.GetById(id);
            if (existing == null) return NotFound("Product not found");

            try
            {
                // Copy updated values into existing entity
                existing.ProductName = product.ProductName;
                existing.StockKeepingUnit = product.StockKeepingUnit;
                existing.Price = product.Price;
                existing.Quantity = product.Quantity;
                existing.CategoryId = product.CategoryId;
                existing.SupplierId = product.SupplierId;

                _repo.Update(existing);
                return NoContent();
            }
            catch (DbUpdateException ex)
            {
                return BadRequest($"Database error: {ex.InnerException?.Message ?? ex.Message}");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal error: {ex.Message}");
            }
        }

        // DELETE: api/product/5
        [HttpDelete("{id:int}")]
        public IActionResult Delete(int id)
        {
            var product = _repo.GetById(id);
            if (product == null) return NotFound("Product not found");

            try
            {
                _repo.Delete(id);
                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal error: {ex.Message}");
            }
        }
    }
}