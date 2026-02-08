import { useState, useEffect } from 'react';

const TodoItem = ({ todo, toggleTodo }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favoriteTodos')) || [];
    setIsFavorite(favorites.includes(todo.id));
  }, [todo.id]);

  const handleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favoriteTodos')) || [];
    const newFavorites = isFavorite 
      ? favorites.filter(id => id !== todo.id) 
      : [...favorites, todo.id];
    
    localStorage.setItem('favoriteTodos', JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);
  };

  // 1. Sleek Row Container
  const rowStyle = {
    backgroundColor: '#141414',
    borderRadius: '12px',
    padding: '16px 20px',
    marginBottom: '12px',
    border: '1px solid #222',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    transition: 'all 0.3s ease',
    opacity: todo.completed ? 0.6 : 1, // Dim completed tasks
    transform: todo.completed ? 'scale(0.98)' : 'scale(1)',
  };

  const titleStyle = {
    fontSize: '1rem',
    fontWeight: '500',
    color: todo.completed ? '#444' : '#eee',
    textDecoration: todo.completed ? 'line-through' : 'none',
    margin: 0,
    transition: 'color 0.3s ease',
    cursor: 'pointer',
    flex: 1,
    paddingRight: '15px'
  };

  // 2. Icon-based Actions
  const iconBtnStyle = (active, activeColor) => ({
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1.2rem',
    padding: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8px',
    transition: 'background 0.2s',
    color: active ? activeColor : '#333'
  });

  return (
    <div 
      style={rowStyle}
      onMouseEnter={(e) => {
        if (!todo.completed) e.currentTarget.style.borderColor = '#444';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#222';
      }}
    >
      {/* Custom Checkbox Circle */}
      <div 
        onClick={() => toggleTodo(todo.id)}
        style={{
          width: '22px',
          height: '22px',
          borderRadius: '50%',
          border: `2px solid ${todo.completed ? '#34C759' : '#333'}`,
          marginRight: '15px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          backgroundColor: todo.completed ? '#34C759' : 'transparent',
          transition: 'all 0.2s ease'
        }}
      >
        {todo.completed && <span style={{ color: '#000', fontSize: '12px', fontWeight: 'bold' }}>✓</span>}
      </div>

      <h3 style={titleStyle} onClick={() => toggleTodo(todo.id)}>
        {todo.title}
      </h3>
      
      <div style={{ display: 'flex', gap: '5px' }}>
        {/* Favorite Action */}
        <button 
          style={iconBtnStyle(isFavorite, '#FF3B30')}
          onClick={handleFavorite}
          title="Favorite"
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>

        {/* Status indicator for PENDING */}
        {!todo.completed && (
          <div style={{
            fontSize: '10px',
            color: '#FF9500',
            border: '1px solid #FF9500',
            padding: '2px 8px',
            borderRadius: '4px',
            height: 'fit-content',
            marginTop: '6px',
            fontWeight: '600'
          }}>
            UP NEXT
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoItem;