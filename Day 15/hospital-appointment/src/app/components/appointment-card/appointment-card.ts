import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-card',
  imports: [CommonModule],
  templateUrl: './appointment-card.html',
})
export class AppointmentCard {
  @Input({ required: true }) appointment!: Appointment;
  @Output() cancelled = new EventEmitter<string>();

  get formattedAppointmentDate(): string {
    const [year, month, day] = this.appointment.appointmentDate.split('-');
    return `${day}-${month}-${year}`;
  }

  cancelAppointment(): void {
    if (this.appointment.status !== 'Cancelled') {
      this.cancelled.emit(this.appointment.id);
    }
  }
}
