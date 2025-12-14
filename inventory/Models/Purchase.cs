using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace inventory.Models
{
    public class Purchase
    {
        public int PurchaseId { get; set; }

        // Foreign keys
        [Required(ErrorMessage = "ProductId is mandatory.")]
        public int ProductId { get; set; }

        [Required(ErrorMessage = "SupplierId is mandatory.")]
        public int SupplierId { get; set; }

        // Business fields
        [Range(1, int.MaxValue, ErrorMessage = "Quantity must be at least 1.")]
        public int Quantity { get; set; }

        [Range(0, 100, ErrorMessage = "Discount must be between 0 and 100.")]
        public int Discount { get; set; } = 0;

        [Column(TypeName = "decimal(18,2)")]
        [Range(0.01, double.MaxValue, ErrorMessage = "PurchasePrice must be greater than 0.")]
        public decimal PurchasePrice { get; set; }

        [DataType(DataType.Date)]
        public DateTime PurchaseDate { get; set; } = DateTime.Now;

        // Navigation properties (ignored in JSON to prevent loops)
        [JsonIgnore]
        public Product? Product { get; set; }

        [JsonIgnore]
        public Supplier? Supplier { get; set; }
    }
}