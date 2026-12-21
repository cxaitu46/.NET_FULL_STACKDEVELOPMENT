import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { StudentService } from '../../services/student';

@Component({
  imports: [RouterLink],
  selector: 'app-student-details',
  styleUrl: './student-details.css',
  templateUrl: './student-details.html',
})
export class StudentDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly studentService = inject(StudentService);

  readonly student = toSignal(
    this.route.paramMap.pipe(
      map((params) => Number(params.get('id'))),
      map((id) => this.studentService.getStudentById(id) ?? null),
    ),
    { initialValue: null },
  );
}
