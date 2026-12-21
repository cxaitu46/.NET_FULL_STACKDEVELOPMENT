import { TestBed } from '@angular/core/testing';
import { Appointment } from '../../models/appointment';
import { AppointmentCard } from './appointment-card';

const appointment: Appointment = {
  id: 'APT-1',
  patientName: 'Jordan Lee',
  email: 'jordan@example.com',
  phone: '5550101001',
  age: 34,
  gender: 'Other',
  department: 'Cardiology',
  doctorName: 'Dr. Maya Chen',
  appointmentDate: '2027-01-15',
  appointmentTime: '09:30',
  reason: 'Annual check-up',
  status: 'Confirmed',
};

describe('AppointmentCard', () => {
  it('displays the exact date and prevents cancelling an already cancelled visit', async () => {
    await TestBed.configureTestingModule({
      imports: [AppointmentCard],
    }).compileComponents();

    const fixture = TestBed.createComponent(AppointmentCard);
    fixture.componentRef.setInput('appointment', appointment);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('15-01-2027');
    const emittedIds: string[] = [];
    fixture.componentInstance.cancelled.subscribe((id) => emittedIds.push(id));
    fixture.componentInstance.cancelAppointment();
    expect(emittedIds).toEqual(['APT-1']);

    fixture.componentRef.setInput('appointment', { ...appointment, status: 'Cancelled' });
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('button')?.disabled).toBe(true);
    fixture.componentInstance.cancelAppointment();
    expect(emittedIds).toEqual(['APT-1']);
  });
});
