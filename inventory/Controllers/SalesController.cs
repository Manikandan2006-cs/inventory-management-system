using inventory.Models;
using inventory.repository;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace inventory.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SalesController : ControllerBase
    {
        private readonly Iinventoryrepo<Sales> _repo;

        public SalesController(Iinventoryrepo<Sales> repo)
        {
            _repo = repo;
        }

        // GET: api/sales
        [HttpGet]
        public IActionResult GetAll()
        {
            var sales = _repo.GetAll();
            return Ok(sales);
        }

        // GET: api/sales/5
        [HttpGet("{id:int}")]
        public IActionResult GetById(int id)
        {
            var sale = _repo.GetById(id);
            if (sale == null) return NotFound("Sale not found");
            return Ok(sale);
        }

        // POST: api/sales
        [HttpPost]
        public IActionResult Create([FromBody] Sales sale)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            try
            {
                _repo.Add(sale);
                return CreatedAtAction(nameof(GetById), new { id = sale.SalesId }, sale);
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

        // PUT: api/sales/5
        [HttpPut("{id:int}")]
        public IActionResult Update(int id, [FromBody] Sales sale)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            if (id != sale.SalesId)
                return BadRequest("Id mismatch");

            var existing = _repo.GetById(id);
            if (existing == null) return NotFound("Sale not found");

            try
            {
                // Copy updated values into existing entity
                existing.CustomerName = sale.CustomerName;
                existing.ProductId = sale.ProductId;
                existing.Quantity = sale.Quantity;
                existing.Discount = sale.Discount;
                existing.SellingPrice = sale.SellingPrice;
                existing.SaleDate = sale.SaleDate;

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

        // DELETE: api/sales/5
        [HttpDelete("{id:int}")]
        public IActionResult Delete(int id)
        {
            var sale = _repo.GetById(id);
            if (sale == null) return NotFound("Sale not found");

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