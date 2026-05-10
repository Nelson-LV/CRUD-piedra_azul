import { Component } from 'solid-js';
import { store, getTodayAppointments, getPendingAppointments } from '../store/store';

const Dashboard: Component = () => {
  return (
    <div>
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Total de Pacientes</div>
          <div class="stat-value">{store.patients.length}</div>
        </div>

        <div class="stat-card" style={{ 'border-left-color': '#F59E0B' }}>
          <div class="stat-label">Total de Médicos</div>
          <div class="stat-value">{store.doctors.length}</div>
        </div>

        <div class="stat-card" style={{ 'border-left-color': '#38BDF8' }}>
          <div class="stat-label">Citas de Hoy</div>
          <div class="stat-value">{getTodayAppointments().length}</div>
        </div>

        <div class="stat-card" style={{ 'border-left-color': '#EF4444' }}>
          <div class="stat-label">Citas Pendientes</div>
          <div class="stat-value">{getPendingAppointments().length}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Últimas Citas</h2>
        </div>
        <div class="card-body">
          {store.appointments.length === 0 ? (
            <div class="empty-state">
              <div class="empty-state-icon">📅</div>
              <div class="empty-state-title">Sin Citas</div>
              <div class="empty-state-text">No hay citas registradas</div>
            </div>
          ) : (
            <div class="table-wrapper">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Paciente</th>
                    <th>Médico</th>
                    <th>Fecha</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {store.appointments.slice(0, 5).map(apt => {
                    const patient = store.patients.find(p => p.id === apt.pacienteId);
                    const doctor = store.doctors.find(d => d.id === apt.medicoId);
                    const statusClass = apt.estado === 'Completada' ? 'success' : 
                                       apt.estado === 'Pendiente' ? 'warning' :
                                       apt.estado === 'Cancelada' ? 'danger' : 'info';
                    
                    return (
                      <tr>
                        <td>{patient?.nombre} {patient?.apellido}</td>
                        <td>{doctor?.nombre} {doctor?.apellido}</td>
                        <td>{apt.fecha}</td>
                        <td>
                          <span class={`badge badge-${statusClass}`}>
                            {apt.estado}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Médicos</h2>
        </div>
        <div class="card-body">
          {store.doctors.length === 0 ? (
            <div class="empty-state">
              <div class="empty-state-icon">🩺</div>
              <div class="empty-state-title">Sin Médicos</div>
              <div class="empty-state-text">No hay médicos registrados</div>
            </div>
          ) : (
            <div class="table-wrapper">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Especialidad</th>
                    <th>Email</th>
                  </tr>
                </thead>
                <tbody>
                  {store.doctors.map(doctor => (
                    <tr>
                      <td>{doctor.nombre} {doctor.apellido}</td>
                      <td>{doctor.especialidad}</td>
                      <td>{doctor.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
