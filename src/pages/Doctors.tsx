import { Component, createSignal, Show, For } from 'solid-js';
import { store, addDoctor, updateDoctor, deleteDoctor, getDoctorById, getAppointmentsByDoctor } from '../store/store';
import { showToast } from '../components/Toast';

interface FormData {
  nombre: string;
  apellido: string;
  especialidad: string;
  documento: string;
  telefono: string;
  email: string;
  numeroColegiado: string;
}

const Doctors: Component = () => {
  const [showForm, setShowForm] = createSignal(false);
  const [editingId, setEditingId] = createSignal<string | null>(null);
  const [errors, setErrors] = createSignal<Record<string, string>>({});
  const [formData, setFormData] = createSignal<FormData>({
    nombre: '',
    apellido: '',
    especialidad: '',
    documento: '',
    telefono: '',
    email: '',
    numeroColegiado: ''
  });

  const specialties = [
    'Cardiología',
    'Pediatría',
    'Medicina General',
    'Dermatología',
    'Oftalmología',
    'Otorrinolaringología',
    'Neurología',
    'Psiquiatría',
    'Ortopedia',
    'Gastroenterología'
  ];

  const validateForm = (data: FormData) => {
    const newErrors: Record<string, string> = {};

    if (!data.nombre.trim()) newErrors.nombre = 'Nombre requerido';
    if (!data.apellido.trim()) newErrors.apellido = 'Apellido requerido';
    if (!data.especialidad) newErrors.especialidad = 'Especialidad requerida';
    if (!data.documento.trim()) newErrors.documento = 'Documento requerido';
    if (!data.telefono.trim()) newErrors.telefono = 'Teléfono requerido';
    if (!data.email.trim()) newErrors.email = 'Email requerido';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) newErrors.email = 'Email inválido';
    if (!data.numeroColegiado.trim()) newErrors.numeroColegiado = 'Número de colegiado requerido';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      apellido: '',
      especialidad: '',
      documento: '',
      telefono: '',
      email: '',
      numeroColegiado: ''
    });
    setErrors({});
    setEditingId(null);
  };

  const handleOpenForm = (doctorId?: string) => {
    if (doctorId) {
      const doctor = getDoctorById(doctorId);
      if (doctor) {
        setFormData({
          nombre: doctor.nombre,
          apellido: doctor.apellido,
          especialidad: doctor.especialidad,
          documento: doctor.documento,
          telefono: doctor.telefono,
          email: doctor.email,
          numeroColegiado: doctor.numeroColegiado
        });
        setEditingId(doctorId);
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
      updateDoctor(editId, data);
      showToast('Médico actualizado correctamente', 'success');
    } else {
      addDoctor(data);
      showToast('Médico creado correctamente', 'success');
    }

    handleCloseForm();
  };

  const handleDelete = (doctorId: string) => {
    if (confirm('¿Está seguro de eliminar este médico?')) {
      const appointments = getAppointmentsByDoctor(doctorId);
      if (appointments.length > 0) {
        showToast('No se puede eliminar un médico con citas asociadas', 'error');
        return;
      }
      deleteDoctor(doctorId);
      showToast('Médico eliminado correctamente', 'success');
    }
  };

  return (
    <div>
      <div class="card">
        <div class="card-header flex-between">
          <h2 class="card-title">Gestión de Médicos</h2>
          <button class="btn btn-primary" onClick={() => handleOpenForm()}>
            ➕ Nuevo Médico
          </button>
        </div>

        <div class="card-body">
          {store.doctors.length === 0 ? (
            <div class="empty-state">
              <div class="empty-state-icon">🩺</div>
              <div class="empty-state-title">Sin Médicos</div>
              <div class="empty-state-text">No hay médicos registrados. Crea uno para comenzar.</div>
              <button class="btn btn-primary" onClick={() => handleOpenForm()}>
                ➕ Crear Médico
              </button>
            </div>
          ) : (
            <div class="table-wrapper">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Especialidad</th>
                    <th>Documento</th>
                    <th>Teléfono</th>
                    <th>Email</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  <For each={store.doctors}>
                    {(doctor) => (
                      <tr>
                        <td>{doctor.nombre} {doctor.apellido}</td>
                        <td>{doctor.especialidad}</td>
                        <td>{doctor.documento}</td>
                        <td>{doctor.telefono}</td>
                        <td>{doctor.email}</td>
                        <td>
                          <div class="btn-group">
                            <button
                              class="btn btn-secondary btn-sm"
                              onClick={() => handleOpenForm(doctor.id)}
                            >
                              ✏️ Editar
                            </button>
                            <button
                              class="btn btn-danger btn-sm"
                              onClick={() => handleDelete(doctor.id)}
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
                {editingId() ? 'Editar Médico' : 'Nuevo Médico'}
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
                    Especialidad <span class="form-required">*</span>
                  </label>
                  <select
                    class={`form-select ${errors().especialidad ? 'error-input' : ''}`}
                    value={formData().especialidad}
                    onChange={(e) => setFormData({ ...formData(), especialidad: e.currentTarget.value })}
                  >
                    <option value="">Selecciona una especialidad</option>
                    {specialties.map(spec => (
                      <option value={spec}>{spec}</option>
                    ))}
                  </select>
                  <Show when={errors().especialidad}>
                    <div class="form-error">{errors().especialidad}</div>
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
                  Número de Colegiado <span class="form-required">*</span>
                </label>
                <input
                  type="text"
                  class={`form-input ${errors().numeroColegiado ? 'error-input' : ''}`}
                  value={formData().numeroColegiado}
                  onChange={(e) => setFormData({ ...formData(), numeroColegiado: e.currentTarget.value })}
                />
                <Show when={errors().numeroColegiado}>
                  <div class="form-error">{errors().numeroColegiado}</div>
                </Show>
              </div>

              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" onClick={handleCloseForm}>
                  Cancelar
                </button>
                <button type="submit" class="btn btn-primary">
                  {editingId() ? 'Actualizar' : 'Crear'} Médico
                </button>
              </div>
            </form>
          </div>
        </div>
      </Show>
    </div>
  );
};

export default Doctors;
