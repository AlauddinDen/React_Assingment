import { useState, useEffect } from 'react';
import axios from 'axios';
import TodoItem from '../components/TodoItem';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [filteredTodos, setFilteredTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newTodo, setNewTodo] = useState('');
  const [showCompleted, setShowCompleted] = useState('all');

  // Modern Styles
  const containerStyle = {
    backgroundColor: '#0a0a0a',
    color: '#ffffff',
    minHeight: '100vh',
    padding: '4rem 2rem',
    fontFamily: "'Inter', sans-serif"
  };

  const addBoxStyle = {
    background: '#141414',
    border: '1px solid #222',
    padding: '1.5rem',
    borderRadius: '16px',
    margin: '2rem auto',
    maxWidth: '700px',
    display: 'flex',
    gap: '10px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
  };

  const inputStyle = {
    flex: 1,
    background: '#000',
    border: '1px solid #333',
    color: '#fff',
    padding: '12px 20px',
    borderRadius: '8px',
    outline: 'none',
    fontSize: '1rem'
  };

  const filterBtnStyle = (active) => ({
    background: active ? '#ffffff' : 'transparent',
    color: active ? '#000' : '#888',
    border: active ? '1px solid #fff' : '1px solid #333',
    padding: '8px 20px',
    borderRadius: '50px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    transition: 'all 0.2s ease'
  });

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/todos');
      const todosWithFavorites = response.data.map(todo => ({
        ...todo,
        isFavorite: JSON.parse(localStorage.getItem('favoriteTodos') || '[]').includes(todo.id)
      }));
      setTodos(todosWithFavorites);
      setFilteredTodos(todosWithFavorites);
      setLoading(false);
    } catch (err) {
      setError('Unable to load tasks.');
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    let filtered = todos.filter(todo =>
      todo.title.toLowerCase().includes(query.toLowerCase())
    );
    if (showCompleted === 'completed') filtered = filtered.filter(t => t.completed);
    else if (showCompleted === 'pending') filtered = filtered.filter(t => !t.completed);
    setFilteredTodos(filtered);
  };

  const toggleTodo = (id) => {
    const updated = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    setTodos(updated);
    // Re-apply filter after toggle
    filterByStatus(showCompleted, updated);
  };

  const addTodo = () => {
    if (!newTodo.trim()) return;
    const newTodoItem = { id: Date.now(), title: newTodo, completed: false, userId: 1, isFavorite: false };
    const updated = [newTodoItem, ...todos];
    setTodos(updated);
    setFilteredTodos(updated);
    setNewTodo('');
  };

  const filterByStatus = (status, currentTodos = todos) => {
    setShowCompleted(status);
    let filtered = currentTodos;
    if (status === 'completed') filtered = currentTodos.filter(t => t.completed);
    else if (status === 'pending') filtered = currentTodos.filter(t => !t.completed);
    setFilteredTodos(filtered);
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div style={{ color: '#ff3b30', textAlign: 'center', paddingTop: '4rem' }}>{error}</div>;

  return (
    <div style={containerStyle}>
      <header style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '0.5rem' }}>Workspace</h1>
        <p style={{ color: '#666', marginBottom: '3rem' }}>Organize your daily workflow and track milestones.</p>
        
        <SearchBar onSearch={handleSearch} />
      </header>

      {/* Filter Section */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '2rem' }}>
        <button style={filterBtnStyle(showCompleted === 'all')} onClick={() => filterByStatus('all')}>All</button>
        <button style={filterBtnStyle(showCompleted === 'completed')} onClick={() => filterByStatus('completed')}>Completed</button>
        <button style={filterBtnStyle(showCompleted === 'pending')} onClick={() => filterByStatus('pending')}>Pending</button>
      </div>

      {/* Add Todo Input */}
      <div style={addBoxStyle}>
        <input
          type="text"
          style={inputStyle}
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Create a new task..."
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button 
          onClick={addTodo}
          style={{ background: '#fff', color: '#000', border: 'none', padding: '0 20px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}
        >
          Add
        </button>
      </div>

      {/* List Display */}
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: '#444', fontSize: '0.9rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
          <span>Tasks</span>
          <span>{filteredTodos.length} Items</span>
        </div>

        <div className="list-wrapper">
          {filteredTodos.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: '#333', border: '2px dashed #111', borderRadius: '16px' }}>
              No tasks found.
            </div>
          ) : (
            filteredTodos.map(todo => (
              <TodoItem key={todo.id} todo={todo} toggleTodo={toggleTodo} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Todos;