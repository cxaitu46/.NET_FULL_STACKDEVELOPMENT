import { By } from '@angular/platform-browser';
import { TestBed } from '@angular/core/testing';
import { AppointmentBooking } from '../../models/appointment';
import { AppointmentForm } from '../appointment-form/appointment-form';
import { Appointments } from './appointments';

describe('Appointments', () => {
  it('adds and cancels bookings and exposes the form child methods', async () => {
    await TestBed.configureTestingModule({
      imports: [Appointments],
    }).compileComponents();

    const fixture = TestBed.createComponent(Appointments);
    fixture.detectChanges();
    const parent = fixture.componentInstance;
    const initialTotal = parent.appointments.length;
    const form = fixture.debugElement.query(By.directive(AppointmentForm))
      .componentInstance as AppointmentForm;
    const resetForm = vi.spyOn(form, 'resetAppointmentForm');
    const focusPatientName = vi.spyOn(form, 'focusPatientName');
    const booking: AppointmentBooking = {
      patientName: 'Riley Quinn',
      email: 'riley@example.com',
      phone: '5551234567',
      age: 41,
      gender: 'Other',
      department: 'Neurology',
      doctorName: 'Dr. Priya Shah',
      appointmentDate: '2027-01-12',
      appointmentTime: '13:00',
      reason: 'Follow-up consultation',
    };

    parent.addAppointment(booking);
    const booked = parent.appointments[0];
    expect(parent.appointments).toHaveLength(initialTotal + 1);
    expect(booked.status).toBe('Confirmed');

    parent.cancelAppointment(booked.id);
    expect(parent.appointments[0].status).toBe('Cancelled');
    expect(parent.appointments.filter((item) => item.status === 'Confirmed')).toHaveLength(
      initialTotal - 1,
    );

    parent.clearAppointmentForm();
    parent.focusPatientName();
    expect(resetForm).toHaveBeenCalledOnce();
    expect(focusPatientName).toHaveBeenCalledOnce();
  });
});
