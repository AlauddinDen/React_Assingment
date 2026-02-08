import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);

  // Reusable Styles
  const pageStyles = {
    backgroundColor: '#0a0a0a',
    color: '#ffffff',
    minHeight: '100vh',
    padding: '4rem 2rem',
    fontFamily: "'Inter', sans-serif"
  };

  const articleCard = {
    background: '#141414',
    border: '1px solid #222',
    padding: '3rem',
    borderRadius: '24px',
    maxWidth: '800px',
    margin: '0 auto',
    boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
  };

  const navBtn = {
    background: 'transparent',
    color: '#888',
    border: '1px solid #333',
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textDecoration: 'none',
    fontSize: '0.9rem'
  };

  const favoriteBtn = (active) => ({
    background: active ? '#ff3b30' : 'transparent',
    color: active ? '#fff' : '#ff3b30',
    border: `1px solid ${active ? '#ff3b30' : '#333'}`,
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600'
  });

  useEffect(() => {
    fetchPostDetails();
    checkIfFavorite();
  }, [id]);

  const fetchPostDetails = async () => {
    setLoading(true);
    try {
      const [postResponse, commentsResponse] = await Promise.all([
        axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`),
        axios.get(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
      ]);
      setPost(postResponse.data);
      setComments(commentsResponse.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch post details.');
      setLoading(false);
    }
  };

  const checkIfFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favoritePosts')) || [];
    setIsFavorite(favorites.includes(Number(id)));
  };

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favoritePosts')) || [];
    const newFavorites = isFavorite 
      ? favorites.filter(favId => favId !== Number(id)) 
      : [...favorites, Number(id)];
    
    localStorage.setItem('favoritePosts', JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div style={{ color: '#ff3b30', textAlign: 'center', marginTop: '50px' }}>{error}</div>;
  if (!post) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Post not found</div>;

  return (
    <div className="post-detail-page" style={pageStyles}>
      {/* Top Navigation */}
      <div style={{ maxWidth: '800px', margin: '0 auto 2rem', display: 'flex', justifyContent: 'space-between' }}>
        <button style={navBtn} onClick={() => navigate('/posts')}>
          ← Back
        </button>
        <button style={favoriteBtn(isFavorite)} onClick={toggleFavorite}>
          {isFavorite ? '❤️ Saved' : '🤍 Save Post'}
        </button>
      </div>

      <article style={articleCard}>
        <header style={{ marginBottom: '2rem' }}>
          <div style={{ color: '#007AFF', fontWeight: 'bold', marginBottom: '0.5rem', letterSpacing: '1px' }}>
            POST #{post.id}
          </div>
          <h1 style={{ fontSize: '2.8rem', fontWeight: '800', lineHeight: '1.2', marginBottom: '1.5rem' }}>
            {post.title}
          </h1>
          <div style={{ display: 'flex', gap: '20px', color: '#555', fontSize: '0.9rem' }}>
            <span>👤 Author ID: {post.userId}</span>
            <span>💬 {comments.length} Comments</span>
          </div>
        </header>

        <div style={{ fontSize: '1.2rem', lineHeight: '1.8', color: '#ccc', marginBottom: '3rem' }}>
          {post.body}
        </div>

        {/* Comments Section */}
        <section style={{ borderTop: '1px solid #222', paddingTop: '2rem' }}>
          <button 
            onClick={() => setShowComments(!showComments)}
            style={{ 
              background: '#ffffff', 
              color: '#000', 
              border: 'none', 
              padding: '12px 24px', 
              borderRadius: '8px', 
              fontWeight: '600',
              cursor: 'pointer',
              marginBottom: '2rem'
            }}
          >
            {showComments ? 'Hide Comments' : `View ${comments.length} Comments`}
          </button>

          {showComments && (
            <div className="comments-list">
              {comments.map(comment => (
                <div key={comment.id} style={{ 
                  background: '#1a1a1a', 
                  padding: '1.5rem', 
                  borderRadius: '12px', 
                  marginBottom: '1rem',
                  border: '1px solid #222'
                }}>
                  <h4 style={{ color: '#fff', marginBottom: '0.2rem' }}>{comment.name}</h4>
                  <div style={{ color: '#007AFF', fontSize: '0.8rem', marginBottom: '1rem' }}>{comment.email}</div>
                  <p style={{ color: '#888', fontSize: '0.95rem', lineHeight: '1.5' }}>{comment.body}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </article>

      {/* Pagination Bottom */}
      <div style={{ maxWidth: '800px', margin: '3rem auto 0', display: 'flex', justifyContent: 'space-between' }}>
        <Link 
          to={`/posts/${Number(id) - 1}`} 
          style={{ ...navBtn, pointerEvents: Number(id) <= 1 ? 'none' : 'auto', opacity: Number(id) <= 1 ? 0.3 : 1 }}
        >
          Previous Article
        </Link>
        <Link to={`/posts/${Number(id) + 1}`} style={navBtn}>
          Next Article
        </Link>
      </div>
    </div>
  );
};

export default PostDetail;