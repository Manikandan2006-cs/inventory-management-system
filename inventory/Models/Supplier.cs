using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace inventory.Models
{
    public class Supplier
    {
        public int SupplierId { get; set; }

        [Required(ErrorMessage = "SupplierName is mandatory.")]
        public string SupplierName { get; set; } = string.Empty;

        [Required(ErrorMessage = "PhoneNumber is mandatory.")]
        [Phone(ErrorMessage = "Invalid phone number format.")]
        public string PhoneNumber { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email is mandatory.")]
        [EmailAddress(ErrorMessage = "Invalid email format.")]
        public string Email { get; set; } = string.Empty;

        public string? Address { get; set; }

        // Prevent circular reference when serializing
        [JsonIgnore]
        public ICollection<Product> Products { get; set; } = new List<Product>();

        [JsonIgnore]
        public ICollection<Purchase> Purchases { get; set; } = new List<Purchase>();
    }
}