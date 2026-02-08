import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  // 1. Floating Dark Dock Style
  const navContainerStyle = {
    position: 'fixed',
    bottom: '30px', // Moved to bottom for a "Mobile Dock" feel, or keep at 'top: 20px'
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 1000,
    backgroundColor: 'rgba(20, 20, 20, 0.8)', // Darker background
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    padding: '6px',
    borderRadius: '24px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    width: 'fit-content'
  };

  const ulStyle = {
    display: 'flex',
    listStyle: 'none',
    margin: 0,
    padding: 0,
    gap: '4px'
  };

  // 2. High-Contrast Active States
  const getLinkStyle = (path) => {
    const isActive = location.pathname === path;
    return {
      textDecoration: 'none',
      display: 'flex',
      flexDirection: 'column', // Stacked icon and text for a modern look
      alignItems: 'center',
      justifyContent: 'center',
      gap: '4px',
      padding: '10px 24px',
      borderRadius: '18px',
      fontSize: '12px',
      fontWeight: '600',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      backgroundColor: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
      color: isActive ? '#ffffff' : '#666666',
      border: isActive ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid transparent',
      transform: isActive ? 'scale(1.05)' : 'scale(1)'
    };
  };

  const menuItems = [
    { path: '/', label: 'Home', icon: '✦' },
    { path: '/todos', label: 'Tasks', icon: '◈' },
    { path: '/posts', label: 'Feed', icon: '⚲' }
  ];

  return (
    <nav style={navContainerStyle}>
      <ul style={ulStyle}>
        {menuItems.map((item) => (
          <li key={item.path}>
            <Link to={item.path} style={getLinkStyle(item.path)}>
              <span style={{ 
                fontSize: '18px', 
                color: location.pathname === item.path ? '#fff' : '#444' 
              }}>
                {item.icon}
              </span>
              <span style={{ 
                fontSize: '11px', 
                textTransform: 'uppercase', 
                letterSpacing: '1px' 
              }}>
                {item.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;