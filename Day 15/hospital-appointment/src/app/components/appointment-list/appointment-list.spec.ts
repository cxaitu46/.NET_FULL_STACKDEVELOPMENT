import { TestBed } from '@angular/core/testing';
import { Appointment } from '../../models/appointment';
import { AppointmentList } from './appointment-list';

const sampleAppointments: Appointment[] = [
  {
    id: 'APT-1',
    patientName: 'Jordan Lee',
    email: 'jordan@example.com',
    phone: '5550101001',
    age: 34,
    gender: 'Other',
    department: 'Cardiology',
    doctorName: 'Dr. Maya Chen',
    appointmentDate: '2027-01-10',
    appointmentTime: '09:30',
    reason: 'Annual check-up',
    status: 'Confirmed',
  },
  {
    id: 'APT-2',
    patientName: 'Avery Patel',
    email: 'avery@example.com',
    phone: '5550101002',
    age: 47,
    gender: 'Female',
    department: 'Dermatology',
    doctorName: 'Dr. Sofia Reyes',
    appointmentDate: '2027-01-12',
    appointmentTime: '11:00',
    reason: 'Skin consultation',
    status: 'Confirmed',
  },
];

describe('AppointmentList', () => {
  it('filters appointments by patient name and department', async () => {
    await TestBed.configureTestingModule({
      imports: [AppointmentList],
    }).compileComponents();

    const fixture = TestBed.createComponent(AppointmentList);
    fixture.componentRef.setInput('appointments', sampleAppointments);
    fixture.detectChanges();
    const component = fixture.componentInstance;

    component.searchTerm = 'jordan';
    component.selectedDepartment = 'Cardiology';
    expect(component.filteredAppointments.map((item) => item.id)).toEqual(['APT-1']);

    component.selectedDepartment = 'Neurology';
    expect(component.filteredAppointments).toEqual([]);
  });
});
