using inventory.Models;
using inventory.repository;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace inventory.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SupplierController : ControllerBase
    {
        private readonly Iinventoryrepo<Supplier> _repo;

        public SupplierController(Iinventoryrepo<Supplier> repo)
        {
            _repo = repo;
        }

        // GET: api/supplier
        [HttpGet]
        public IActionResult GetAll()
        {
            var suppliers = _repo.GetAll();
            return Ok(suppliers);
        }

        // GET: api/supplier/5
        [HttpGet("{id:int}")]
        public IActionResult GetById(int id)
        {
            var supplier = _repo.GetById(id);
            if (supplier == null) return NotFound("Supplier not found");
            return Ok(supplier);
        }

        // POST: api/supplier
        [HttpPost]
        public IActionResult Create([FromBody] Supplier supplier)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            try
            {
                _repo.Add(supplier);
                return CreatedAtAction(nameof(GetById), new { id = supplier.SupplierId }, supplier);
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

        // PUT: api/supplier/5
        [HttpPut("{id:int}")]
        public IActionResult Update(int id, [FromBody] Supplier supplier)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            if (id != supplier.SupplierId)
                return BadRequest("Id mismatch");

            var existing = _repo.GetById(id);
            if (existing == null) return NotFound("Supplier not found");

            try
            {
                // Copy updated values into existing entity
                existing.SupplierName = supplier.SupplierName;
                existing.PhoneNumber = supplier.PhoneNumber;
                existing.Email = supplier.Email;
                existing.Address = supplier.Address;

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

        // DELETE: api/supplier/5
        [HttpDelete("{id:int}")]
        public IActionResult Delete(int id)
        {
            var supplier = _repo.GetById(id);
            if (supplier == null) return NotFound("Supplier not found");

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