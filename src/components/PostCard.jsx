import { Link } from 'react-router-dom';

const PostCard = ({ post, isFavorite, onToggleFavorite }) => {
  
  // 1. Premium Dark Card Container
  const cardStyle = {
    backgroundColor: '#141414',
    borderRadius: '20px',
    padding: '24px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
    border: '1px solid #222',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    height: '100%',
    textAlign: 'left',
    position: 'relative',
    overflow: 'hidden'
  };

  const titleStyle = {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#ffffff',
    margin: '0',
    textTransform: 'capitalize',
    lineHeight: '1.3',
    letterSpacing: '-0.5px'
  };

  const bodyStyle = {
    fontSize: '0.9rem',
    color: '#888',
    lineHeight: '1.6',
    margin: '0'
  };

  const actionsStyle = {
    display: 'flex',
    gap: '12px',
    marginTop: 'auto',
    paddingTop: '20px'
  };

  // 2. Midnight Button Styles
  const getButtonStyle = (isPrimary) => ({
    padding: '12px 16px',
    borderRadius: '12px',
    border: isPrimary ? 'none' : '1px solid #333',
    fontSize: '0.85rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: isPrimary ? '#ffffff' : 'transparent',
    color: isPrimary ? '#000000' : '#888',
    flex: isPrimary ? '1.5' : '1',
    justifyContent: 'center',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  });

  return (
    <div 
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#444';
        e.currentTarget.style.transform = 'translateY(-5px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#222';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Decorative Accent */}
      <div style={{ 
        position: 'absolute', 
        top: '0', 
        left: '24px', 
        width: '40px', 
        height: '2px', 
        background: isFavorite ? '#ff3b30' : '#007AFF' 
      }} />

      <h3 style={titleStyle}>{post.title}</h3>
      
      <p style={bodyStyle}>
        {post.body.length > 110 ? `${post.body.substring(0, 110)}...` : post.body}
      </p>
      
      <div style={actionsStyle}>
        <Link to={`/posts/${post.id}`} style={{ flex: 1.5, textDecoration: 'none' }}>
          <button style={getButtonStyle(true)}>
            Open Post
          </button>
        </Link>
        
        <button 
          style={getButtonStyle(false)}
          onClick={() => onToggleFavorite(post.id)}
        >
          <span style={{ color: isFavorite ? '#ff3b30' : '#444' }}>
            {isFavorite ? '❤️' : '🤍'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default PostCard;