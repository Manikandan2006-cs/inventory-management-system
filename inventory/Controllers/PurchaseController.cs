using inventory.Models;
using inventory.repository;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace inventory.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PurchaseController : ControllerBase
    {
        private readonly Iinventoryrepo<Purchase> _repo;

        public PurchaseController(Iinventoryrepo<Purchase> repo)
        {
            _repo = repo;
        }

        // GET: api/purchase
        [HttpGet]
        public IActionResult GetAll()
        {
            var purchases = _repo.GetAll();
            return Ok(purchases);
        }

        // GET: api/purchase/5
        [HttpGet("{id:int}")]
        public IActionResult GetById(int id)
        {
            var purchase = _repo.GetById(id);
            if (purchase == null) return NotFound("Purchase not found");
            return Ok(purchase);
        }

        // POST: api/purchase
        [HttpPost]
        public IActionResult Create([FromBody] Purchase purchase)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            try
            {
                _repo.Add(purchase);
                return CreatedAtAction(nameof(GetById), new { id = purchase.PurchaseId }, purchase);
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

        // PUT: api/purchase/5
        [HttpPut("{id:int}")]
        public IActionResult Update(int id, [FromBody] Purchase purchase)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            if (id != purchase.PurchaseId)
                return BadRequest("Id mismatch");

            var existing = _repo.GetById(id);
            if (existing == null) return NotFound("Purchase not found");

            try
            {
                // Copy updated values into existing entity
                existing.ProductId = purchase.ProductId;
                existing.SupplierId = purchase.SupplierId;
                existing.Quantity = purchase.Quantity;
                existing.Discount = purchase.Discount;
                existing.PurchasePrice = purchase.PurchasePrice;
                existing.PurchaseDate = purchase.PurchaseDate;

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

        // DELETE: api/purchase/5
        [HttpDelete("{id:int}")]
        public IActionResult Delete(int id)
        {
            var purchase = _repo.GetById(id);
            if (purchase == null) return NotFound("Purchase not found");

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