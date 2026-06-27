// Inject the navbar into any page
const initNavbar = () => {
  const user = Auth.getUser();
  const currentPath = window.location.pathname;
  const isActive = (path) => currentPath.endsWith(path) ? 'class="active"' : '';

  // Detect if we're one level deep (inside /pages/) so links point correctly
  const inPagesDir = currentPath.includes('/pages/') ||
                     (window.location.protocol === 'file:' && currentPath.includes('/pages/'));
  const root  = inPagesDir ? '../' : './';
  const pages = inPagesDir ? './' : 'pages/';

  const navbar = document.createElement('nav');
  navbar.className = 'navbar';
  navbar.innerHTML = `
    <div class="nav-container">
      <a href="${root}index.html" class="nav-brand">
        <span class="brand-icon">✦</span>
        <span class="brand-name">Nexus</span>
      </a>

      <div class="nav-search">
        <input type="text" id="searchInput" placeholder="Search users..." autocomplete="off" />
        <div class="search-results" id="searchResults"></div>
      </div>

      <div class="nav-links">
        <a href="${root}index.html" ${isActive('index.html')} title="Feed">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        </a>
        <a href="${pages}create-post.html" ${isActive('create-post.html')} title="New Post">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="16"/>
            <line x1="8" y1="12" x2="16" y2="12"/>
          </svg>
        </a>
        <a href="${pages}profile.html" ${isActive('profile.html')} title="Profile">
          <img src="${getAvatarUrl(user?.profileImage, user?.username || 'U')}"
               alt="Profile" class="nav-avatar" />
        </a>
        <button class="btn-icon" id="logoutBtn" title="Logout">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </button>
      </div>

      <button class="nav-toggle" id="navToggle" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  `;

  document.body.insertBefore(navbar, document.body.firstChild);

  // Logout
  document.getElementById('logoutBtn').addEventListener('click', () => {
    Auth.clearSession();
    navigateTo('pages/login.html');
  });

  // Mobile nav toggle
  document.getElementById('navToggle').addEventListener('click', () => {
    navbar.querySelector('.nav-links').classList.toggle('open');
  });

  // Live user search
  const searchInput   = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  let searchTimeout;

  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    const q = searchInput.value.trim();
    if (!q) {
      searchResults.innerHTML = '';
      searchResults.classList.remove('visible');
      return;
    }

    searchTimeout = setTimeout(async () => {
      try {
        const users = await request(`${API.USERS.SEARCH}?q=${encodeURIComponent(q)}`);
        if (!users || users.length === 0) {
          searchResults.innerHTML = '<div class="search-empty">No users found</div>';
        } else {
          searchResults.innerHTML = users.map(u => `
            <a href="${pages}profile.html?id=${u._id}" class="search-result-item">
              <img src="${getAvatarUrl(u.profileImage, u.username)}" alt="${u.username}" />
              <div>
                <strong>@${u.username}</strong>
                <small>${u.followers?.length || 0} followers</small>
              </div>
            </a>
          `).join('');
        }
        searchResults.classList.add('visible');
      } catch {
        searchResults.classList.remove('visible');
      }
    }, 350);
  });

  // Close search dropdown on outside click
  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      searchResults.classList.remove('visible');
    }
  });
};
