// Toast Notifications
const Toast = {
  container: null,

  init() {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      document.body.appendChild(this.container);
    }
  },

  show(message, type = 'info', duration = 3500) {
    this.init();
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const icons = { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' };
    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || icons.info}</span>
      <span class="toast-message">${message}</span>
    `;

    this.container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
      toast.classList.remove('show');
      toast.addEventListener('transitionend', () => toast.remove());
    }, duration);
  },

  success: (msg) => Toast.show(msg, 'success'),
  error: (msg) => Toast.show(msg, 'error'),
  info: (msg) => Toast.show(msg, 'info'),
  warning: (msg) => Toast.show(msg, 'warning'),
};

// Skeleton loader
const Skeleton = {
  postCard: () => `
    <div class="post-card skeleton-card">
      <div class="post-header">
        <div class="skeleton skeleton-avatar"></div>
        <div class="skeleton-info">
          <div class="skeleton skeleton-text short"></div>
          <div class="skeleton skeleton-text shorter"></div>
        </div>
      </div>
      <div class="skeleton skeleton-text full"></div>
      <div class="skeleton skeleton-text full"></div>
      <div class="skeleton skeleton-text medium"></div>
      <div class="skeleton skeleton-image"></div>
    </div>
  `,

  userCard: () => `
    <div class="user-card skeleton-card">
      <div class="skeleton skeleton-avatar"></div>
      <div class="skeleton-info">
        <div class="skeleton skeleton-text medium"></div>
        <div class="skeleton skeleton-text short"></div>
      </div>
    </div>
  `,
};

// Loading spinner
const showSpinner = (el) => {
  el.disabled = true;
  el.dataset.originalText = el.textContent;
  el.innerHTML = '<span class="spinner"></span>';
};

const hideSpinner = (el) => {
  el.disabled = false;
  el.textContent = el.dataset.originalText || 'Submit';
};

// Empty state
const emptyState = (message, icon = '📭') => `
  <div class="empty-state">
    <div class="empty-icon">${icon}</div>
    <p>${message}</p>
  </div>
`;
