import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({ providedIn: 'root' })
export class StudentService {
  readonly students: Student[] = [
    {
      id: 101,
      name: 'Aditi Sharma',
      department: 'CSE',
      profileImage: 'https://i.pravatar.cc/240?img=47',
      email: 'aditi.sharma@example.edu',
      year: 'Third Year',
    },
    {
      id: 102,
      name: 'Rohan Verma',
      department: 'ECE',
      profileImage: 'https://i.pravatar.cc/240?img=12',
      email: 'rohan.verma@example.edu',
      year: 'Second Year',
    },
    {
      id: 103,
      name: 'Meera Patel',
      department: 'IT',
      profileImage: 'https://i.pravatar.cc/240?img=44',
      email: 'meera.patel@example.edu',
      year: 'Fourth Year',
    },
    {
      id: 104,
      name: 'Arjun Nair',
      department: 'CSE',
      profileImage: 'https://i.pravatar.cc/240?img=13',
      email: 'arjun.nair@example.edu',
      year: 'First Year',
    },
    {
      id: 105,
      name: 'Sara Khan',
      department: 'ECE',
      profileImage: 'https://i.pravatar.cc/240?img=49',
      email: 'sara.khan@example.edu',
      year: 'Third Year',
    },
    {
      id: 106,
      name: 'Dev Shah',
      department: 'IT',
      profileImage: 'https://i.pravatar.cc/240?img=60',
      email: 'dev.shah@example.edu',
      year: 'Second Year',
    },
  ];

  getStudentById(id: number): Student | undefined {
    return this.students.find((student) => student.id === id);
  }
}
