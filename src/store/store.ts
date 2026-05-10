import { createStore } from 'solid-js/store';

// Types
export type PatientStatus = 'active' | 'inactive';

export interface Patient {
  id: string;
  nombre: string;
  apellido: string;
  fechaNacimiento: string;
  documento: string;
  telefono: string;
  email: string;
  direccion: string;
}

export interface Doctor {
  id: string;
  nombre: string;
  apellido: string;
  especialidad: string;
  documento: string;
  telefono: string;
  email: string;
  numeroColegiado: string;
}

export type AppointmentStatus = 'Pendiente' | 'Confirmada' | 'Cancelada' | 'Completada';

export interface Appointment {
  id: string;
  pacienteId: string;
  medicoId: string;
  fecha: string;
  hora: string;
  motivo: string;
  estado: AppointmentStatus;
  notas: string;
}

export interface ClinicStore {
  patients: Patient[];
  doctors: Doctor[];
  appointments: Appointment[];
}

// Seed data
const seedPatients: Patient[] = [
  {
    id: 'PAC-001',
    nombre: 'Carlos',
    apellido: 'Rodríguez',
    fechaNacimiento: '1985-03-15',
    documento: '12345678',
    telefono: '+57 300 111 2222',
    email: 'carlos.rodriguez@email.com',
    direccion: 'Cra 15 #45-67, Bogotá'
  },
  {
    id: 'PAC-002',
    nombre: 'María',
    apellido: 'González',
    fechaNacimiento: '1990-07-22',
    documento: '87654321',
    telefono: '+57 300 333 4444',
    email: 'maria.gonzalez@email.com',
    direccion: 'Calle 50 #15-30, Medellín'
  },
  {
    id: 'PAC-003',
    nombre: 'Juan',
    apellido: 'Martínez',
    fechaNacimiento: '1978-11-08',
    documento: '11223344',
    telefono: '+57 300 555 6666',
    email: 'juan.martinez@email.com',
    direccion: 'Av Paseo Peatonal #100-50, Cali'
  },
  {
    id: 'PAC-004',
    nombre: 'Ana',
    apellido: 'López',
    fechaNacimiento: '1995-05-19',
    documento: '44332211',
    telefono: '+57 300 777 8888',
    email: 'ana.lopez@email.com',
    direccion: 'Carrera 7 #120-45, Barranquilla'
  },
  {
    id: 'PAC-005',
    nombre: 'Pedro',
    apellido: 'Sánchez',
    fechaNacimiento: '1988-12-03',
    documento: '55667788',
    telefono: '+57 300 999 1010',
    email: 'pedro.sanchez@email.com',
    direccion: 'Calle 19 #8-75, Santa Marta'
  }
];

const seedDoctors: Doctor[] = [
  {
    id: 'DOC-001',
    nombre: 'Roberto',
    apellido: 'Cardona',
    especialidad: 'Cardiología',
    documento: '99887766',
    telefono: '+57 300 2222 3333',
    email: 'r.cardona@clinicapiedraazul.com',
    numeroColegiado: 'CC-0001'
  },
  {
    id: 'DOC-002',
    nombre: 'Patricia',
    apellido: 'Vélez',
    especialidad: 'Pediatría',
    documento: '88776655',
    telefono: '+57 300 4444 5555',
    email: 'p.velez@clinicapiedraazul.com',
    numeroColegiado: 'CC-0002'
  },
  {
    id: 'DOC-003',
    nombre: 'Luis',
    apellido: 'Ramírez',
    especialidad: 'Medicina General',
    documento: '77665544',
    telefono: '+57 300 6666 7777',
    email: 'l.ramirez@clinicapiedraazul.com',
    numeroColegiado: 'CC-0003'
  }
];

const seedAppointments: Appointment[] = [
  {
    id: 'CIT-001',
    pacienteId: 'PAC-001',
    medicoId: 'DOC-001',
    fecha: '2026-05-10',
    hora: '09:30',
    motivo: 'Revisión cardíaca anual',
    estado: 'Confirmada',
    notas: 'Paciente sin síntomas'
  },
  {
    id: 'CIT-002',
    pacienteId: 'PAC-002',
    medicoId: 'DOC-002',
    fecha: '2026-05-12',
    hora: '10:00',
    motivo: 'Control de niño sano',
    estado: 'Pendiente',
    notas: 'Primera revisión del año'
  },
  {
    id: 'CIT-003',
    pacienteId: 'PAC-003',
    medicoId: 'DOC-003',
    fecha: '2026-05-08',
    hora: '14:30',
    motivo: 'Consulta general',
    estado: 'Completada',
    notas: 'Prescribió medicamentos'
  },
  {
    id: 'CIT-004',
    pacienteId: 'PAC-004',
    medicoId: 'DOC-001',
    fecha: '2026-05-15',
    hora: '11:00',
    motivo: 'Evaluación cardiaca',
    estado: 'Pendiente',
    notas: ''
  },
  {
    id: 'CIT-005',
    pacienteId: 'PAC-005',
    medicoId: 'DOC-002',
    fecha: '2026-04-30',
    hora: '15:00',
    motivo: 'Seguimiento pediátrico',
    estado: 'Cancelada',
    notas: 'Cancelado por el paciente'
  },
  {
    id: 'CIT-006',
    pacienteId: 'PAC-001',
    medicoId: 'DOC-003',
    fecha: '2026-05-20',
    hora: '09:00',
    motivo: 'Revisión de resultados',
    estado: 'Pendiente',
    notas: 'Seguimiento'
  }
];

// Create store
export const [store, setStore] = createStore<ClinicStore>({
  patients: seedPatients,
  doctors: seedDoctors,
  appointments: seedAppointments
});

// Patient operations
export const addPatient = (patient: Omit<Patient, 'id'>) => {
  const id = `PAC-${String(store.patients.length + 1).padStart(3, '0')}`;
  setStore('patients', patients => [...patients, { ...patient, id }]);
};

export const updatePatient = (id: string, patient: Omit<Patient, 'id'>) => {
  setStore('patients', p => p.id === id, patient);
};

export const deletePatient = (id: string) => {
  setStore('patients', p => p.filter(patient => patient.id !== id));
};

export const getPatientById = (id: string) => {
  return store.patients.find(p => p.id === id);
};

// Doctor operations
export const addDoctor = (doctor: Omit<Doctor, 'id'>) => {
  const id = `DOC-${String(store.doctors.length + 1).padStart(3, '0')}`;
  setStore('doctors', doctors => [...doctors, { ...doctor, id }]);
};

export const updateDoctor = (id: string, doctor: Omit<Doctor, 'id'>) => {
  setStore('doctors', d => d.id === id, doctor);
};

export const deleteDoctor = (id: string) => {
  setStore('doctors', d => d.filter(doctor => doctor.id !== id));
};

export const getDoctorById = (id: string) => {
  return store.doctors.find(d => d.id === id);
};

// Appointment operations
export const addAppointment = (appointment: Omit<Appointment, 'id'>) => {
  const id = `CIT-${String(store.appointments.length + 1).padStart(3, '0')}`;
  setStore('appointments', appointments => [...appointments, { ...appointment, id }]);
};

export const updateAppointment = (id: string, appointment: Omit<Appointment, 'id'>) => {
  setStore('appointments', a => a.id === id, appointment);
};

export const deleteAppointment = (id: string) => {
  setStore('appointments', a => a.filter(apt => apt.id !== id));
};

export const getAppointmentById = (id: string) => {
  return store.appointments.find(a => a.id === id);
};

// Helper functions
export const getDoctorName = (doctorId: string) => {
  const doctor = getDoctorById(doctorId);
  return doctor ? `${doctor.nombre} ${doctor.apellido}` : 'Desconocido';
};

export const getPatientName = (patientId: string) => {
  const patient = getPatientById(patientId);
  return patient ? `${patient.nombre} ${patient.apellido}` : 'Desconocido';
};

export const getTodayAppointments = () => {
  const today = new Date().toISOString().split('T')[0];
  return store.appointments.filter(a => a.fecha === today);
};

export const getPendingAppointments = () => {
  return store.appointments.filter(a => a.estado === 'Pendiente');
};

export const getAppointmentsByDoctor = (doctorId: string) => {
  return store.appointments.filter(a => a.medicoId === doctorId);
};

export const getAppointmentsByPatient = (patientId: string) => {
  return store.appointments.filter(a => a.pacienteId === patientId);
};
