using inventory.Models;
using System.Collections.Generic;        
namespace inventory.repository
{
    public interface Iinventoryrepo<T> where T : class
    {
        IEnumerable<T> GetAll();
        T? GetById(int id);
        void Add(T data);
        void Update(T data);
        void Delete(int id);

    }
}
