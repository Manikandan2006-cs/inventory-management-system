using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace inventory.Models
{
    public class Product
    {
        public int ProductId { get; set; }

        [Required(ErrorMessage = "ProductName is mandatory.")]
        public string ProductName { get; set; } = string.Empty;

        [Required(ErrorMessage = "SKU is mandatory.")]
        public string StockKeepingUnit { get; set; } = string.Empty;

        [Range(0, double.MaxValue, ErrorMessage = "Price must be non-negative.")]
        public decimal Price { get; set; }

        [Range(0, int.MaxValue, ErrorMessage = "Quantity must be non-negative.")]
        public int Quantity { get; set; }

        // Foreign keys
        public int CategoryId { get; set; }
        public int SupplierId { get; set; }

        // Navigation properties
        [JsonIgnore]
        public Category? Category { get; set; }

        [JsonIgnore]
        public Supplier? Supplier { get; set; }
    }
}