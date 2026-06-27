// ─── API Configuration ────────────────────────────────────────────────────────
// During local development: set this to http://localhost:5000
// After deploying to Render: replace with your Render URL, e.g.:
//   const API_BASE_URL = 'https://your-app-name.onrender.com';
const API_BASE_URL = 'https://nexus-api-ock6.onrender.com';

const API = {
  BASE: API_BASE_URL,
  AUTH: {
    REGISTER: `${API_BASE_URL}/api/auth/register`,
    LOGIN:    `${API_BASE_URL}/api/auth/login`,
  },
  USERS: {
    PROFILE: `${API_BASE_URL}/api/users/profile`,
    SEARCH:  `${API_BASE_URL}/api/users/search`,
    BY_ID:   (id) => `${API_BASE_URL}/api/users/${id}`,
    FOLLOW:  (id) => `${API_BASE_URL}/api/users/${id}/follow`,
    POSTS:   (id) => `${API_BASE_URL}/api/posts/user/${id}`,
  },
  POSTS: {
    ALL:   `${API_BASE_URL}/api/posts`,
    BY_ID: (id) => `${API_BASE_URL}/api/posts/${id}`,
    LIKE:  (id) => `${API_BASE_URL}/api/posts/${id}/like`,
  },
  COMMENTS: {
    ADD:    (postId) => `${API_BASE_URL}/api/comments/${postId}`,
    DELETE: (id)     => `${API_BASE_URL}/api/comments/${id}`,
  },
};

// ─── Path helper (works whether served from a server OR opened as file://) ────
const getBasePath = () => {
  const loc = window.location;
  // If opened as a local file, use relative paths
  if (loc.protocol === 'file:') {
    // Find the frontend root by looking for the folder containing index.html
    const path = loc.pathname;
    const frontendIndex = path.lastIndexOf('/frontend/');
    if (frontendIndex !== -1) return 'file://' + path.substring(0, frontendIndex + '/frontend/'.length);
    // Fallback: go up until we find index.html level
    return path.substring(0, path.lastIndexOf('/') + 1);
  }
  // If served via HTTP, use root-relative paths from the frontend root
  const path = loc.pathname;
  // Strip everything after /frontend/ prefix if present
  const match = path.match(/^(.*\/frontend\/)/);
  return match ? match[1] : '/';
};

// Navigate to a path relative to the frontend root
const navigateTo = (relativePath) => {
  const base = getBasePath();
  if (window.location.protocol === 'file:') {
    // For file:// protocol, build an absolute file path
    window.location.href = base + relativePath.replace(/^\//, '');
  } else {
    window.location.href = base + relativePath.replace(/^\//, '');
  }
};

// ─── Auth Helpers ─────────────────────────────────────────────────────────────
const Auth = {
  getToken: () => localStorage.getItem('sm_token'),
  getUser: () => {
    try {
      const u = localStorage.getItem('sm_user');
      return u ? JSON.parse(u) : null;
    } catch { return null; }
  },
  setSession: (data) => {
    localStorage.setItem('sm_token', data.token);
    localStorage.setItem('sm_user', JSON.stringify({
      _id:          data._id,
      username:     data.username,
      email:        data.email,
      profileImage: data.profileImage,
      bio:          data.bio,
    }));
  },
  clearSession: () => {
    localStorage.removeItem('sm_token');
    localStorage.removeItem('sm_user');
  },
  isLoggedIn: () => !!localStorage.getItem('sm_token'),

  redirectIfNotLoggedIn: () => {
    if (!localStorage.getItem('sm_token')) {
      navigateTo('pages/login.html');
      return true;
    }
    return false;
  },

  redirectIfLoggedIn: () => {
    if (localStorage.getItem('sm_token')) {
      navigateTo('index.html');
      return true;
    }
    return false;
  },
};

// ─── Fetch Wrapper ────────────────────────────────────────────────────────────
const request = async (url, options = {}) => {
  const token = Auth.getToken();
  const headers = { ...options.headers };

  if (token) headers['Authorization'] = `Bearer ${token}`;

  // Let the browser set Content-Type for FormData (it adds the boundary)
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  let res;
  try {
    res = await fetch(url, { ...options, headers, mode: 'cors', credentials: 'omit' });
  } catch (networkErr) {
    // Network-level failure (server down, wrong URL, CORS preflight blocked, etc.)
    throw new Error(
      'Cannot reach the server. Make sure the backend is running on ' +
      API_BASE_URL + ' and that CORS is enabled.'
    );
  }

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error(`Server returned non-JSON response (status ${res.status})`);
  }

  if (res.status === 401) {
    Auth.clearSession();
    navigateTo('pages/login.html');
    return;
  }

  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }

  return data;
};

// ─── UI Helpers ───────────────────────────────────────────────────────────────
const getAvatarUrl = (profileImage, username) => {
  if (profileImage) return profileImage;
  const name = encodeURIComponent(username || 'U');
  return `https://ui-avatars.com/api/?name=${name}&background=6366f1&color=fff&size=100`;
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const diff = (Date.now() - date) / 1000;
  if (diff < 60)     return 'just now';
  if (diff < 3600)   return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400)  return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
