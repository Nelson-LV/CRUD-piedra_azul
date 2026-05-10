import { Component, createSignal, Show, For, createMemo } from 'solid-js';
import { store, addAppointment, updateAppointment, deleteAppointment, getAppointmentById, getPatientName, getDoctorName, AppointmentStatus } from '../store/store';
import { showToast } from '../components/Toast';

interface FormData {
  pacienteId: string;
  medicoId: string;
  fecha: string;
  hora: string;
  motivo: string;
  estado: AppointmentStatus;
  notas: string;
}

const Appointments: Component = () => {
  const [showForm, setShowForm] = createSignal(false);
  const [editingId, setEditingId] = createSignal<string | null>(null);
  const [filterStatus, setFilterStatus] = createSignal<AppointmentStatus | 'Todas'>('Todas');
  const [filterDoctor, setFilterDoctor] = createSignal<string>('');
  const [errors, setErrors] = createSignal<Record<string, string>>({});
  const [formData, setFormData] = createSignal<FormData>({
    pacienteId: '',
    medicoId: '',
    fecha: '',
    hora: '',
    motivo: '',
    estado: 'Pendiente',
    notas: ''
  });

  const statuses: AppointmentStatus[] = ['Pendiente', 'Confirmada', 'Cancelada', 'Completada'];

  const filteredAppointments = createMemo(() => {
    let filtered = store.appointments;
    
    if (filterStatus() !== 'Todas') {
      filtered = filtered.filter(a => a.estado === filterStatus());
    }
    
    if (filterDoctor()) {
      filtered = filtered.filter(a => a.medicoId === filterDoctor());
    }
    
    return filtered;
  });

  const validateForm = (data: FormData) => {
    const newErrors: Record<string, string> = {};

    if (!data.pacienteId) newErrors.pacienteId = 'Paciente requerido';
    if (!data.medicoId) newErrors.medicoId = 'Médico requerido';
    if (!data.fecha) newErrors.fecha = 'Fecha requerida';
    if (!data.hora) newErrors.hora = 'Hora requerida';
    
    // Check if date is in the past
    const appointmentDateTime = new Date(`${data.fecha}T${data.hora}`);
    const now = new Date();
    if (appointmentDateTime < now) {
      newErrors.fecha = 'La fecha y hora no pueden ser en el pasado';
    }
    
    if (!data.motivo.trim()) newErrors.motivo = 'Motivo requerido';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData({
      pacienteId: '',
      medicoId: '',
      fecha: '',
      hora: '',
      motivo: '',
      estado: 'Pendiente',
      notas: ''
    });
    setErrors({});
    setEditingId(null);
  };

  const handleOpenForm = (appointmentId?: string) => {
    if (appointmentId) {
      const appointment = getAppointmentById(appointmentId);
      if (appointment) {
        setFormData({
          pacienteId: appointment.pacienteId,
          medicoId: appointment.medicoId,
          fecha: appointment.fecha,
          hora: appointment.hora,
          motivo: appointment.motivo,
          estado: appointment.estado,
          notas: appointment.notas
        });
        setEditingId(appointmentId);
      }
    } else {
      resetForm();
    }
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    resetForm();
  };

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    const data = formData();

    if (!validateForm(data)) {
      return;
    }

    const editId = editingId();
    if (editId) {
      updateAppointment(editId, data);
      showToast('Cita actualizada correctamente', 'success');
    } else {
      addAppointment(data);
      showToast('Cita creada correctamente', 'success');
    }

    handleCloseForm();
  };

  const handleDelete = (appointmentId: string) => {
    if (confirm('¿Está seguro de eliminar esta cita?')) {
      deleteAppointment(appointmentId);
      showToast('Cita eliminada correctamente', 'success');
    }
  };

  const getStatusColor = (status: AppointmentStatus) => {
    switch (status) {
      case 'Completada': return 'success';
      case 'Pendiente': return 'warning';
      case 'Cancelada': return 'danger';
      case 'Confirmada': return 'info';
      default: return 'info';
    }
  };

  return (
    <div>
      <div class="card">
        <div class="card-header flex-between">
          <h2 class="card-title">Gestión de Citas</h2>
          <button class="btn btn-primary" onClick={() => handleOpenForm()} disabled={store.patients.length === 0 || store.doctors.length === 0}>
            ➕ Nueva Cita
          </button>
        </div>

        <div class="card-body">
          {store.patients.length === 0 || store.doctors.length === 0 ? (
            <div class="empty-state">
              <div class="empty-state-icon">📅</div>
              <div class="empty-state-title">No se pueden crear citas</div>
              <div class="empty-state-text">
                {store.patients.length === 0 && store.doctors.length === 0 
                  ? 'Necesitas crear pacientes y médicos primero'
                  : store.patients.length === 0
                  ? 'Necesitas crear pacientes primero'
                  : 'Necesitas crear médicos primero'}
              </div>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', gap: '1rem', 'margin-bottom': '1.5rem' }}>
                <div style={{ flex: 1 }}>
                  <label class="form-label">Filtrar por Estado</label>
                  <select
                    class="form-select"
                    value={filterStatus()}
                    onChange={(e) => setFilterStatus(e.currentTarget.value as AppointmentStatus | 'Todas')}
                  >
                    <option value="Todas">Todas</option>
                    {statuses.map(status => (
                      <option value={status}>{status}</option>
                    ))}
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label class="form-label">Filtrar por Médico</label>
                  <select
                    class="form-select"
                    value={filterDoctor()}
                    onChange={(e) => setFilterDoctor(e.currentTarget.value)}
                  >
                    <option value="">Todos</option>
                    {store.doctors.map(doctor => (
                      <option value={doctor.id}>
                        {doctor.nombre} {doctor.apellido}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {filteredAppointments().length === 0 ? (
                <div class="empty-state">
                  <div class="empty-state-icon">📅</div>
                  <div class="empty-state-title">Sin Citas</div>
                  <div class="empty-state-text">No hay citas con los filtros seleccionados.</div>
                </div>
              ) : (
                <div class="table-wrapper">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Paciente</th>
                        <th>Médico</th>
                        <th>Fecha</th>
                        <th>Hora</th>
                        <th>Motivo</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      <For each={filteredAppointments()}>
                        {(appointment) => (
                          <tr>
                            <td>{getPatientName(appointment.pacienteId)}</td>
                            <td>{getDoctorName(appointment.medicoId)}</td>
                            <td>{appointment.fecha}</td>
                            <td>{appointment.hora}</td>
                            <td>{appointment.motivo}</td>
                            <td>
                              <span class={`badge badge-${getStatusColor(appointment.estado)}`}>
                                {appointment.estado}
                              </span>
                            </td>
                            <td>
                              <div class="btn-group">
                                <button
                                  class="btn btn-secondary btn-sm"
                                  onClick={() => handleOpenForm(appointment.id)}
                                >
                                  ✏️ Editar
                                </button>
                                <button
                                  class="btn btn-danger btn-sm"
                                  onClick={() => handleDelete(appointment.id)}
                                >
                                  🗑️ Eliminar
                                </button>
                              </div>
                            </td>
                          </tr>
                        )}
                      </For>
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <Show when={showForm() && store.patients.length > 0 && store.doctors.length > 0}>
        <div class="modal-overlay" onClick={handleCloseForm}>
          <div class="modal" onClick={(e) => e.stopPropagation()}>
            <div class="modal-header">
              <h2 class="modal-title">
                {editingId() ? 'Editar Cita' : 'Nueva Cita'}
              </h2>
              <button class="modal-close" onClick={handleCloseForm}>✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">
                    Paciente <span class="form-required">*</span>
                  </label>
                  <select
                    class={`form-select ${errors().pacienteId ? 'error-input' : ''}`}
                    value={formData().pacienteId}
                    onChange={(e) => setFormData({ ...formData(), pacienteId: e.currentTarget.value })}
                  >
                    <option value="">Selecciona un paciente</option>
                    {store.patients.map(patient => (
                      <option value={patient.id}>
                        {patient.nombre} {patient.apellido}
                      </option>
                    ))}
                  </select>
                  <Show when={errors().pacienteId}>
                    <div class="form-error">{errors().pacienteId}</div>
                  </Show>
                </div>

                <div class="form-group">
                  <label class="form-label">
                    Médico <span class="form-required">*</span>
                  </label>
                  <select
                    class={`form-select ${errors().medicoId ? 'error-input' : ''}`}
                    value={formData().medicoId}
                    onChange={(e) => setFormData({ ...formData(), medicoId: e.currentTarget.value })}
                  >
                    <option value="">Selecciona un médico</option>
                    {store.doctors.map(doctor => (
                      <option value={doctor.id}>
                        {doctor.nombre} {doctor.apellido} - {doctor.especialidad}
                      </option>
                    ))}
                  </select>
                  <Show when={errors().medicoId}>
                    <div class="form-error">{errors().medicoId}</div>
                  </Show>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">
                    Fecha <span class="form-required">*</span>
                  </label>
                  <input
                    type="date"
                    class={`form-input ${errors().fecha ? 'error-input' : ''}`}
                    value={formData().fecha}
                    onChange={(e) => setFormData({ ...formData(), fecha: e.currentTarget.value })}
                  />
                  <Show when={errors().fecha}>
                    <div class="form-error">{errors().fecha}</div>
                  </Show>
                </div>

                <div class="form-group">
                  <label class="form-label">
                    Hora <span class="form-required">*</span>
                  </label>
                  <input
                    type="time"
                    class={`form-input ${errors().hora ? 'error-input' : ''}`}
                    value={formData().hora}
                    onChange={(e) => setFormData({ ...formData(), hora: e.currentTarget.value })}
                  />
                  <Show when={errors().hora}>
                    <div class="form-error">{errors().hora}</div>
                  </Show>
                </div>
              </div>

              <div class="form-group form-row full">
                <label class="form-label">
                  Motivo <span class="form-required">*</span>
                </label>
                <input
                  type="text"
                  class={`form-input ${errors().motivo ? 'error-input' : ''}`}
                  value={formData().motivo}
                  onChange={(e) => setFormData({ ...formData(), motivo: e.currentTarget.value })}
                />
                <Show when={errors().motivo}>
                  <div class="form-error">{errors().motivo}</div>
                </Show>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">
                    Estado <span class="form-required">*</span>
                  </label>
                  <select
                    class="form-select"
                    value={formData().estado}
                    onChange={(e) => setFormData({ ...formData(), estado: e.currentTarget.value as AppointmentStatus })}
                  >
                    {statuses.map(status => (
                      <option value={status}>{status}</option>
                    ))}
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label">Notas</label>
                  <input
                    type="text"
                    class="form-input"
                    value={formData().notas}
                    onChange={(e) => setFormData({ ...formData(), notas: e.currentTarget.value })}
                  />
                </div>
              </div>

              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" onClick={handleCloseForm}>
                  Cancelar
                </button>
                <button type="submit" class="btn btn-primary">
                  {editingId() ? 'Actualizar' : 'Crear'} Cita
                </button>
              </div>
            </form>
          </div>
        </div>
      </Show>
    </div>
  );
};

export default Appointments;
