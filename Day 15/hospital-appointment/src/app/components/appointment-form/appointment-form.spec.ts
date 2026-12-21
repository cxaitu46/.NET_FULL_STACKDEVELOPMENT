import { TestBed } from '@angular/core/testing';
import { AppointmentForm } from './appointment-form';

describe('AppointmentForm', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppointmentForm],
    }).compileComponents();
  });

  it('disables submission while the template-driven form is invalid', async () => {
    const fixture = TestBed.createComponent(AppointmentForm);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const submitButton = fixture.nativeElement.querySelector(
      'button[type="submit"]',
    ) as HTMLButtonElement;
    expect(submitButton.disabled).toBe(true);
  });

  it('emits valid appointment data and resets the form after submission', () => {
    const fixture = TestBed.createComponent(AppointmentForm);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    component.model = {
      patientName: 'Taylor Morgan',
      email: 'taylor@example.com',
      phone: '5551234567',
      age: 38,
      gender: 'Female',
      department: 'Cardiology',
      doctorName: 'Dr. Maya Chen',
      appointmentDate: '2027-01-10',
      appointmentTime: '10:30',
      reason: 'Annual heart health check',
      termsAccepted: true,
    };
    fixture.detectChanges();

    const emit = vi.spyOn(component.appointmentBooked, 'emit');
    component.submitAppointment(component.appointmentForm!);

    expect(emit).toHaveBeenCalledWith({
      patientName: 'Taylor Morgan',
      email: 'taylor@example.com',
      phone: '5551234567',
      age: 38,
      gender: 'Female',
      department: 'Cardiology',
      doctorName: 'Dr. Maya Chen',
      appointmentDate: '2027-01-10',
      appointmentTime: '10:30',
      reason: 'Annual heart health check',
    });
    expect(component.model.patientName).toBeUndefined();
  });
});
