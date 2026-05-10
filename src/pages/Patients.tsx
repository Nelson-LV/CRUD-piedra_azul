import { Component, createSignal, Show, For } from 'solid-js';
import { store, addPatient, updatePatient, deletePatient, getPatientById, getAppointmentsByPatient, Patient } from '../store/store';
import { showToast } from '../components/Toast';

interface FormData {
  nombre: string;
  apellido: string;
  fechaNacimiento: string;
  documento: string;
  telefono: string;
  email: string;
  direccion: string;
}

const Patients: Component = () => {
  const [showForm, setShowForm] = createSignal(false);
  const [editingId, setEditingId] = createSignal<string | null>(null);
  const [errors, setErrors] = createSignal<Record<string, string>>({});
  const [formData, setFormData] = createSignal<FormData>({
    nombre: '',
    apellido: '',
    fechaNacimiento: '',
    documento: '',
    telefono: '',
    email: '',
    direccion: ''
  });

  const validateForm = (data: FormData) => {
    const newErrors: Record<string, string> = {};

    if (!data.nombre.trim()) newErrors.nombre = 'Nombre requerido';
    if (!data.apellido.trim()) newErrors.apellido = 'Apellido requerido';
    if (!data.fechaNacimiento) newErrors.fechaNacimiento = 'Fecha de nacimiento requerida';
    if (!data.documento.trim()) newErrors.documento = 'Documento requerido';
    if (!data.telefono.trim()) newErrors.telefono = 'Teléfono requerido';
    if (!data.email.trim()) newErrors.email = 'Email requerido';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) newErrors.email = 'Email inválido';
    if (!data.direccion.trim()) newErrors.direccion = 'Dirección requerida';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      apellido: '',
      fechaNacimiento: '',
      documento: '',
      telefono: '',
      email: '',
      direccion: ''
    });
    setErrors({});
    setEditingId(null);
  };

  const handleOpenForm = (patientId?: string) => {
    if (patientId) {
      const patient = getPatientById(patientId);
      if (patient) {
        setFormData({
          nombre: patient.nombre,
          apellido: patient.apellido,
          fechaNacimiento: patient.fechaNacimiento,
          documento: patient.documento,
          telefono: patient.telefono,
          email: patient.email,
          direccion: patient.direccion
        });
        setEditingId(patientId);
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
      updatePatient(editId, data);
      showToast('Paciente actualizado correctamente', 'success');
    } else {
      addPatient(data);
      showToast('Paciente creado correctamente', 'success');
    }

    handleCloseForm();
  };

  const handleDelete = (patientId: string) => {
    if (confirm('¿Está seguro de eliminar este paciente?')) {
      const appointments = getAppointmentsByPatient(patientId);
      if (appointments.length > 0) {
        showToast('No se puede eliminar un paciente con citas asociadas', 'error');
        return;
      }
      deletePatient(patientId);
      showToast('Paciente eliminado correctamente', 'success');
    }
  };

  return (
    <div>
      <div class="card">
        <div class="card-header flex-between">
          <h2 class="card-title">Gestión de Pacientes</h2>
          <button class="btn btn-primary" onClick={() => handleOpenForm()}>
            ➕ Nuevo Paciente
          </button>
        </div>

        <div class="card-body">
          {store.patients.length === 0 ? (
            <div class="empty-state">
              <div class="empty-state-icon">👤</div>
              <div class="empty-state-title">Sin Pacientes</div>
              <div class="empty-state-text">No hay pacientes registrados. Crea uno para comenzar.</div>
              <button class="btn btn-primary" onClick={() => handleOpenForm()}>
                ➕ Crear Paciente
              </button>
            </div>
          ) : (
            <div class="table-wrapper">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Documento</th>
                    <th>Teléfono</th>
                    <th>Email</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  <For each={store.patients}>
                    {(patient) => (
                      <tr>
                        <td>{patient.nombre} {patient.apellido}</td>
                        <td>{patient.documento}</td>
                        <td>{patient.telefono}</td>
                        <td>{patient.email}</td>
                        <td>
                          <div class="btn-group">
                            <button
                              class="btn btn-secondary btn-sm"
                              onClick={() => handleOpenForm(patient.id)}
                            >
                              ✏️ Editar
                            </button>
                            <button
                              class="btn btn-danger btn-sm"
                              onClick={() => handleDelete(patient.id)}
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
        </div>
      </div>

      <Show when={showForm()}>
        <div class="modal-overlay" onClick={handleCloseForm}>
          <div class="modal" onClick={(e) => e.stopPropagation()}>
            <div class="modal-header">
              <h2 class="modal-title">
                {editingId() ? 'Editar Paciente' : 'Nuevo Paciente'}
              </h2>
              <button class="modal-close" onClick={handleCloseForm}>✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">
                    Nombre <span class="form-required">*</span>
                  </label>
                  <input
                    type="text"
                    class={`form-input ${errors().nombre ? 'error-input' : ''}`}
                    value={formData().nombre}
                    onChange={(e) => setFormData({ ...formData(), nombre: e.currentTarget.value })}
                  />
                  <Show when={errors().nombre}>
                    <div class="form-error">{errors().nombre}</div>
                  </Show>
                </div>

                <div class="form-group">
                  <label class="form-label">
                    Apellido <span class="form-required">*</span>
                  </label>
                  <input
                    type="text"
                    class={`form-input ${errors().apellido ? 'error-input' : ''}`}
                    value={formData().apellido}
                    onChange={(e) => setFormData({ ...formData(), apellido: e.currentTarget.value })}
                  />
                  <Show when={errors().apellido}>
                    <div class="form-error">{errors().apellido}</div>
                  </Show>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">
                    Fecha de Nacimiento <span class="form-required">*</span>
                  </label>
                  <input
                    type="date"
                    class={`form-input ${errors().fechaNacimiento ? 'error-input' : ''}`}
                    value={formData().fechaNacimiento}
                    onChange={(e) => setFormData({ ...formData(), fechaNacimiento: e.currentTarget.value })}
                  />
                  <Show when={errors().fechaNacimiento}>
                    <div class="form-error">{errors().fechaNacimiento}</div>
                  </Show>
                </div>

                <div class="form-group">
                  <label class="form-label">
                    Documento <span class="form-required">*</span>
                  </label>
                  <input
                    type="text"
                    class={`form-input ${errors().documento ? 'error-input' : ''}`}
                    value={formData().documento}
                    onChange={(e) => setFormData({ ...formData(), documento: e.currentTarget.value })}
                  />
                  <Show when={errors().documento}>
                    <div class="form-error">{errors().documento}</div>
                  </Show>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">
                    Teléfono <span class="form-required">*</span>
                  </label>
                  <input
                    type="tel"
                    class={`form-input ${errors().telefono ? 'error-input' : ''}`}
                    value={formData().telefono}
                    onChange={(e) => setFormData({ ...formData(), telefono: e.currentTarget.value })}
                  />
                  <Show when={errors().telefono}>
                    <div class="form-error">{errors().telefono}</div>
                  </Show>
                </div>

                <div class="form-group">
                  <label class="form-label">
                    Email <span class="form-required">*</span>
                  </label>
                  <input
                    type="email"
                    class={`form-input ${errors().email ? 'error-input' : ''}`}
                    value={formData().email}
                    onChange={(e) => setFormData({ ...formData(), email: e.currentTarget.value })}
                  />
                  <Show when={errors().email}>
                    <div class="form-error">{errors().email}</div>
                  </Show>
                </div>
              </div>

              <div class="form-group form-row full">
                <label class="form-label">
                  Dirección <span class="form-required">*</span>
                </label>
                <input
                  type="text"
                  class={`form-input ${errors().direccion ? 'error-input' : ''}`}
                  value={formData().direccion}
                  onChange={(e) => setFormData({ ...formData(), direccion: e.currentTarget.value })}
                />
                <Show when={errors().direccion}>
                  <div class="form-error">{errors().direccion}</div>
                </Show>
              </div>

              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" onClick={handleCloseForm}>
                  Cancelar
                </button>
                <button type="submit" class="btn btn-primary">
                  {editingId() ? 'Actualizar' : 'Crear'} Paciente
                </button>
              </div>
            </form>
          </div>
        </div>
      </Show>
    </div>
  );
};

export default Patients;
