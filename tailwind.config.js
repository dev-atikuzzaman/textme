module.exports = {
  content: ['./app/**/*.{js,jsx}'],
  theme: { extend: {
    colors: {
      surface: 'var(--bg-surface)', alt: 'var(--bg-surface-alt)', header: 'var(--bg-header)',
      main: 'var(--text-primary)', sub: 'var(--text-secondary)', inverse: 'var(--text-inverse)',
      line: 'var(--border)', accent: 'var(--accent)', 'accent-soft': 'var(--accent-soft)',
      warn: 'var(--warning)', 'warn-soft': 'var(--warning-soft)', danger: 'var(--danger)', 'danger-soft': 'var(--danger-soft)',
    },
    backgroundImage: { 'accent-grad': 'var(--accent-gradient)' },
  } },
  plugins: [],
};
