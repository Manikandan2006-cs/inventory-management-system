using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace inventory.Models
{
    public class Sales
    {
        public int SalesId { get; set; }

        [Required(ErrorMessage = "CustomerName is mandatory.")]
        public string CustomerName { get; set; } = string.Empty;

        // Foreign key
        [Required(ErrorMessage = "ProductId is mandatory.")]
        public int ProductId { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Quantity must be at least 1.")]
        public int Quantity { get; set; }

        [Range(0, 100, ErrorMessage = "Discount must be between 0 and 100.")]
        public int Discount { get; set; } = 0;

        [Column(TypeName = "decimal(18,2)")]
        [Range(0.01, double.MaxValue, ErrorMessage = "SellingPrice must be greater than 0.")]
        public decimal SellingPrice { get; set; }

        [DataType(DataType.Date)]
        public DateTime SaleDate { get; set; } = DateTime.Now;

        // Navigation property (ignored in JSON to prevent loops)
        [JsonIgnore]
        public Product? Product { get; set; }
    }
}