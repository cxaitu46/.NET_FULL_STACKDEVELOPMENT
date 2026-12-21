import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AppointmentBooking, DEPARTMENTS, Department, Gender } from '../../models/appointment';

interface AppointmentFormModel extends Partial<AppointmentBooking> {
  termsAccepted?: boolean;
}

@Component({
  selector: 'app-appointment-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-form.html',
})
export class AppointmentForm {
  @Output() appointmentBooked = new EventEmitter<AppointmentBooking>();
  @ViewChild('appointmentForm') appointmentForm?: NgForm;
  @ViewChild('patientNameInput') patientNameInput?: ElementRef<HTMLInputElement>;

  readonly departments = DEPARTMENTS;
  readonly today = this.getToday();
  readonly genders: Gender[] = ['Female', 'Male', 'Other'];
  readonly doctorsByDepartment: Record<Department, string[]> = {
    'General Medicine': ['Dr. Ethan Park', 'Dr. Olivia James'],
    Cardiology: ['Dr. Maya Chen', 'Dr. Lucas Bennett'],
    Dermatology: ['Dr. Sofia Reyes', 'Dr. Noah Williams'],
    Orthopedics: ['Dr. Amelia Grant', 'Dr. Daniel Kim'],
    Neurology: ['Dr. Priya Shah', 'Dr. Gabriel Torres'],
  };

  model: AppointmentFormModel = {};
  genderTouched = false;

  submitAppointment(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    const booking = this.toAppointmentBooking(this.model);
    this.appointmentBooked.emit(booking);
    this.resetAppointmentForm();
  }

  resetAppointmentForm(): void {
    this.model = {};
    this.genderTouched = false;
    this.appointmentForm?.resetForm(this.model);
  }

  focusPatientName(): void {
    this.patientNameInput?.nativeElement.focus();
  }

  onDepartmentChange(): void {
    this.model.doctorName = '';
  }

  private getToday(): string {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
    return localDate.toISOString().slice(0, 10);
  }

  private toAppointmentBooking(model: AppointmentFormModel): AppointmentBooking {
    const requiredFields: (keyof AppointmentBooking)[] = [
      'patientName',
      'email',
      'phone',
      'age',
      'gender',
      'department',
      'doctorName',
      'appointmentDate',
      'appointmentTime',
      'reason',
    ];

    if (requiredFields.some((field) => model[field] === undefined || model[field] === '')) {
      throw new Error('A valid appointment form is required before submitting.');
    }

    return {
      patientName: model.patientName!,
      email: model.email!,
      phone: model.phone!,
      age: model.age!,
      gender: model.gender!,
      department: model.department!,
      doctorName: model.doctorName!,
      appointmentDate: model.appointmentDate!,
      appointmentTime: model.appointmentTime!,
      reason: model.reason!,
    };
  }
}
