import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Appointment, DEPARTMENTS } from '../../models/appointment';
import { AppointmentCard } from '../appointment-card/appointment-card';

@Component({
  selector: 'app-appointment-list',
  imports: [CommonModule, FormsModule, AppointmentCard],
  templateUrl: './appointment-list.html',
})
export class AppointmentList {
  @Input() appointments: Appointment[] = [];
  @Output() appointmentCancelled = new EventEmitter<string>();

  readonly departments = DEPARTMENTS;
  searchTerm = '';
  selectedDepartment = 'All';

  get filteredAppointments(): Appointment[] {
    const query = this.searchTerm.trim().toLocaleLowerCase();
    return this.appointments.filter((appointment) => {
      const matchesName = appointment.patientName.toLocaleLowerCase().includes(query);
      const matchesDepartment =
        this.selectedDepartment === 'All' || appointment.department === this.selectedDepartment;
      return matchesName && matchesDepartment;
    });
  }

  trackAppointment(_index: number, appointment: Appointment): string {
    return appointment.id;
  }
}
