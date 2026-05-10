import { createSignal, Component } from 'solid-js';

interface LayoutProps {
  currentView: () => string;
  onNavigate: (view: string) => void;
  children: any;
}

const Layout: Component<LayoutProps> = (props) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'patients', label: 'Pacientes', icon: '👤' },
    { id: 'doctors', label: 'Médicos', icon: '🩺' },
    { id: 'appointments', label: 'Citas', icon: '📅' }
  ];

  const getPageTitle = () => {
    const item = navItems.find(i => i.id === props.currentView());
    return item?.label || 'Clínica Piedra Azul';
  };

  return (
    <div class="app-container">
      <aside class="sidebar">
        <div class="sidebar-header">
          <div class="nav-icon" style="font-size: 2.5rem;">💙</div>
          <h1 class="clinic-name">Piedra Azul</h1>
          <p class="clinic-subtitle">Clínica de Salud</p>
        </div>

        <nav class="sidebar-nav">
          {navItems.map(item => (
            <button
              class={`nav-item ${props.currentView() === item.id ? 'active' : ''}`}
              onClick={() => props.onNavigate(item.id)}
              style={{ width: '100%', 'text-align': 'left' }}
            >
              <span class="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div style="padding-top: 1rem; border-top: 1px solid rgba(255, 255, 255, 0.2); font-size: 0.875rem; opacity: 0.7;">
          <p>© 2026 Piedra Azul</p>
        </div>
      </aside>

      <div class="main-content">
        <header class="header">
          <h1>{getPageTitle()}</h1>
        </header>

        <div class="content-area">
          {props.children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
