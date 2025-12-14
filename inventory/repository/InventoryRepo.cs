using inventory.Models;
using inventory.repository;
using Microsoft.EntityFrameworkCore;

namespace inventory.Repository
{
    public class InventoryRepo<T> : Iinventoryrepo<T> where T : class
    {
        private readonly ApplicationDBcontext _context;
        private readonly DbSet<T> _dbSet;

        public InventoryRepo(ApplicationDBcontext context)
        {
            _context = context;
            _dbSet = _context.Set<T>();
        }

        public IEnumerable<T> GetAll() => _dbSet.ToList();

        public T? GetById(int id) => _dbSet.Find(id);

        public void Add(T entity)
        {
            _dbSet.Add(entity);
            _context.SaveChanges();
        }

        public void Update(T entity)
        {
            _dbSet.Update(entity);
            _context.SaveChanges();
        }

        public void Delete(int id)
        {
            var entity = _dbSet.Find(id);
            if (entity != null)
            {
                _dbSet.Remove(entity);
                _context.SaveChanges();
            }
            else
            {
                throw new ArgumentException("Entity not found");
            }
        }
    }
}
