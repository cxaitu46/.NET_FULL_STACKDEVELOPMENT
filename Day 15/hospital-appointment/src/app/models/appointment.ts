export const DEPARTMENTS = [
  'General Medicine',
  'Cardiology',
  'Dermatology',
  'Orthopedics',
  'Neurology',
] as const;

export type Department = (typeof DEPARTMENTS)[number];
export type Gender = 'Female' | 'Male' | 'Other';
export type AppointmentStatus = 'Confirmed' | 'Cancelled';

export interface AppointmentBooking {
  patientName: string;
  email: string;
  phone: string;
  age: number;
  gender: Gender;
  department: Department;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
}

export interface Appointment extends AppointmentBooking {
  id: string;
  status: AppointmentStatus;
}
