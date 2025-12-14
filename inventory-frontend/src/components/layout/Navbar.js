import { NavLink } from 'react-router-dom';

const linkStyle = ({ isActive }) => ({
  marginRight: 12,
  textDecoration: 'none',
  color: isActive ? '#1976d2' : '#333',
  fontWeight: isActive ? '600' : '500'
});

export default function Navbar() {
  return (
    <nav style={{ padding: 12, borderBottom: '1px solid #ddd', marginBottom: 16 }}>
      <NavLink to="/categories" style={linkStyle}>Categories</NavLink>
      <NavLink to="/suppliers" style={linkStyle}>Suppliers</NavLink>
      <NavLink to="/products" style={linkStyle}>Products</NavLink>
      <NavLink to="/purchases" style={linkStyle}>Purchases</NavLink>
      <NavLink to="/sales" style={linkStyle}>Sales</NavLink>
    </nav>
  );
}