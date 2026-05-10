import type { Component } from 'solid-js';
import { createSignal, Switch, Match } from 'solid-js';
import Layout from './layouts/Layout';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Doctors from './pages/Doctors';
import Appointments from './pages/Appointments';
import { ToastContainer } from './components/Toast';

const App: Component = () => {
  const [currentView, setCurrentView] = createSignal('dashboard');

  const renderView = () => {
    switch (currentView()) {
      case 'dashboard':
        return <Dashboard />;
      case 'patients':
        return <Patients />;
      case 'doctors':
        return <Doctors />;
      case 'appointments':
        return <Appointments />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <Layout currentView={currentView} onNavigate={setCurrentView}>
        {renderView()}
      </Layout>
      <ToastContainer />
    </>
  );
};

export default App;
