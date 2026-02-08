import { Link } from 'react-router-dom';

const Home = () => {
  // Enhanced Styles
  const cardStyle = {
    background: '#1a1a1a',
    border: '1px solid #333',
    borderRadius: '16px',
    padding: '2.5rem 1.5rem',
    textAlign: 'center',
    flex: '1',
    minWidth: '280px',
    margin: '1rem',
    transition: 'all 0.3s ease',
    cursor: 'default'
  };

  const btnPrimary = {
    backgroundColor: '#ffffff',
    color: '#000000',
    padding: '12px 32px',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
    textDecoration: 'none',
    display: 'inline-block',
    transition: 'transform 0.2s ease'
  };

  const btnSecondary = {
    backgroundColor: 'transparent',
    color: '#ffffff',
    padding: '12px 32px',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
    textDecoration: 'none',
    display: 'inline-block',
    border: '1px solid #444',
    marginLeft: '1rem'
  };

  return (
    <div className="home-container" style={{ 
      backgroundColor: '#0a0a0a', 
      color: '#ffffff', 
      minHeight: '100vh', 
      fontFamily: "'Inter', sans-serif" 
    }}>
      {/* Hero Section */}
      <div className="hero-wrapper" style={{ 
        maxWidth: '1000px', 
        margin: '0 auto', 
        padding: '8rem 2rem 4rem', 
        textAlign: 'center' 
      }}>
        <h1 style={{ 
          fontSize: '4rem', 
          fontWeight: '800', 
          letterSpacing: '-2px',
          marginBottom: '1.5rem',
          lineHeight: '1.1'
        }}>
          Manage Tasks. <br />
          <span style={{ color: '#888' }}>Explore Content.</span>
        </h1>
        
        <p style={{ 
          fontSize: '1.25rem', 
          color: '#888', 
          maxWidth: '650px', 
          margin: '0 auto 3rem',
          lineHeight: '1.6'
        }}>
          A minimalist React dashboard powered by JSONPlaceholder. 
          Organize your daily routine and browse community insights in one seamless interface.
        </p>

        <div className="actions">
          <Link to="/todos" style={btnPrimary}>Get Started</Link>
          <Link to="/posts" style={btnSecondary}>Read Posts</Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-grid" style={{ 
        display: 'flex', 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '4rem 1rem',
        gap: '10px'
      }}>
        <div className="card" style={cardStyle} onMouseEnter={(e) => e.currentTarget.style.borderColor = '#666'}>
          <div style={{ color: '#007AFF', fontSize: '2rem', marginBottom: '1.2rem' }}>✦</div>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem' }}>Task Tracker</h3>
          <p style={{ color: '#777', fontSize: '0.95rem' }}>Streamlined todo management with persistent local storage.</p>
        </div>

        <div className="card" style={cardStyle}>
          <div style={{ color: '#34C759', fontSize: '2rem', marginBottom: '1.2rem' }}>⚲</div>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem' }}>Data Sync</h3>
          <p style={{ color: '#777', fontSize: '0.95rem' }}>Real-time fetching from external APIs with instant UI updates.</p>
        </div>

        <div className="card" style={cardStyle}>
          <div style={{ color: '#FF3B30', fontSize: '2rem', marginBottom: '1.2rem' }}>◈</div>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem' }}>Fast Search</h3>
          <p style={{ color: '#777', fontSize: '0.95rem' }}>Find exactly what you need with optimized filtering logic.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;