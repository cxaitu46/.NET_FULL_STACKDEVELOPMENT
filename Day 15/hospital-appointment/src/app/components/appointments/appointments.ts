import { Component, ViewChild } from '@angular/core';
import { Appointment, AppointmentBooking } from '../../models/appointment';
import { AppointmentForm } from '../appointment-form/appointment-form';
import { AppointmentList } from '../appointment-list/appointment-list';
import { AppointmentSummary } from '../appointment-summary/appointment-summary';

@Component({
  selector: 'app-appointments',
  imports: [AppointmentForm, AppointmentList, AppointmentSummary],
  templateUrl: './appointments.html',
})
export class Appointments {
  @ViewChild(AppointmentForm) appointmentForm?: AppointmentForm;

  appointments: Appointment[] = [
    {
      id: 'APT-1001',
      patientName: 'Jordan Lee',
      email: 'jordan.lee@example.com',
      phone: '5550101001',
      age: 34,
      gender: 'Other',
      department: 'Cardiology',
      doctorName: 'Dr. Maya Chen',
      appointmentDate: '2026-12-26',
      appointmentTime: '09:30',
      reason: 'Annual heart health check',
      status: 'Confirmed',
    },
    {
      id: 'APT-1002',
      patientName: 'Avery Patel',
      email: 'avery.patel@example.com',
      phone: '5550101002',
      age: 47,
      gender: 'Female',
      department: 'Dermatology',
      doctorName: 'Dr. Sofia Reyes',
      appointmentDate: '2026-12-28',
      appointmentTime: '11:00',
      reason: 'Skin consultation and follow-up',
      status: 'Confirmed',
    },
    {
      id: 'APT-1003',
      patientName: 'Morgan Brooks',
      email: 'morgan.brooks@example.com',
      phone: '5550101003',
      age: 29,
      gender: 'Male',
      department: 'General Medicine',
      doctorName: 'Dr. Ethan Park',
      appointmentDate: '2027-01-04',
      appointmentTime: '14:15',
      reason: 'Routine wellness consultation',
      status: 'Cancelled',
    },
  ];

  private nextAppointmentNumber = 1004;

  addAppointment(booking: AppointmentBooking): void {
    const appointment: Appointment = {
      ...booking,
      id: `APT-${this.nextAppointmentNumber++}`,
      status: 'Confirmed',
    };
    this.appointments = [appointment, ...this.appointments];
  }

  cancelAppointment(appointmentId: string): void {
    this.appointments = this.appointments.map((appointment) =>
      appointment.id === appointmentId ? { ...appointment, status: 'Cancelled' } : appointment,
    );
  }

  clearAppointmentForm(): void {
    this.appointmentForm?.resetAppointmentForm();
  }

  focusPatientName(): void {
    this.appointmentForm?.focusPatientName();
  }
}
