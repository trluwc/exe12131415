import { useState, useEffect } from 'react';

export default function DataFetching() {
  const [userId, setUserId] = useState(1);
  const [inputId, setInputId] = useState(1);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function fetchPosts() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.statusText}`);
        }
        const data = await response.json();
        if (active) {
          setPosts(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    return () => {
      active = false;
    };
  }, [userId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsedId = parseInt(inputId, 10);
    if (!isNaN(parsedId) && parsedId > 0 && parsedId <= 10) {
      setUserId(parsedId);
    } else {
      setError('Please enter a valid User ID between 1 and 10');
    }
  };

  return (
    <div className="card-content">
      <form onSubmit={handleSubmit} className="todo-form">
        <div className="input-group" style={{ flexGrow: 1 }}>
          <label htmlFor="user-id-input" className="input-label">
            Filter by User ID (1-10):
          </label>
          <input
            id="user-id-input"
            type="number"
            min="1"
            max="10"
            className="text-input"
            value={inputId}
            onChange={(e) => setInputId(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-end', height: '45px' }}>
          Fetch Posts
        </button>
      </form>

      {loading && (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <span>Fetching posts...</span>
        </div>
      )}

      {error && <div className="error-message">⚠️ {error}</div>}

      {!loading && !error && (
        <ul className="posts-list">
          {posts.map((post) => (
            <li key={post.id} className="post-item">
              <span className="post-id-badge">#{post.id}</span>
              <h4 className="post-title">{post.title}</h4>
              <p className="post-body">{post.body}</p>
            </li>
          ))}
          {posts.length === 0 && (
            <li className="posts-empty">No posts found for this user.</li>
          )}
        </ul>
      )}
    </div>
  );
}
