using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace inventory.Models
{
    public class Category
    {
        public int CategoryId { get; set; }

        [Required(ErrorMessage = "CategoryName is mandatory.")]
        public string CategoryName { get; set; } = string.Empty;

        public string? CategoryDescription { get; set; }

        // Prevent circular reference when serializing
        [JsonIgnore]
        public ICollection<Product> Products { get; set; } = new List<Product>();
    }
}
