import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { StudentCard } from '../student-card/student-card';
import { StudentService } from '../../services/student';

@Component({
  imports: [RouterLink, StudentCard],
  selector: 'app-students',
  styleUrl: './students.css',
  templateUrl: './students.html',
})
export class Students {
  private readonly route = inject(ActivatedRoute);
  private readonly studentService = inject(StudentService);

  readonly departments = ['CSE', 'ECE', 'IT'];
  readonly selectedDepartment = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('department'))),
    { initialValue: null },
  );
  readonly filteredStudents = computed(() => {
    const department = this.selectedDepartment();
    return department
      ? this.studentService.students.filter((student) => student.department === department)
      : this.studentService.students;
  });
}
