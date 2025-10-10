import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { Employee } from '../../../models/shift-case.model';

@Component({
  selector: 'app-employee-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule
  ],
  templateUrl: './employee-dialog.component.html',
  styleUrl: './employee-dialog.component.scss'
})
export class EmployeeDialogComponent {
  employeeForm: FormGroup;
  isEditMode: boolean;

  roles = ['medico', 'infermiere', 'oss'];
  competences = ['emergenza', 'trauma', 'cardiologia', 'pediatria', 'infettivologia', 'rianimazione', 'farmaci', 'assistenza_base', 'mobilizzazione', 'sanificazione_covid', 'isolamento'];
  shiftTypes = ['mattina', 'pomeriggio', 'notte'];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<EmployeeDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { employee?: Employee }
  ) {
    this.isEditMode = !!data.employee;

    this.employeeForm = this.fb.group({
      employee_id: [data.employee?.employee_id || '', Validators.required],
      name: [data.employee?.name || '', Validators.required],
      surname: [data.employee?.surname || '', Validators.required],
      role: [data.employee?.role || '', Validators.required],
      competences: [data.employee?.competences || []],
      max_hours_week: [data.employee?.max_hours_week || 40, [Validators.required, Validators.min(1)]],
      preferred_shifts: [data.employee?.preferred_shifts || []],
      unavailable_dates: [data.employee?.unavailable_dates || []],
      notes: [data.employee?.notes || '']
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.employeeForm.valid) {
      this.dialogRef.close(this.employeeForm.value);
    }
  }
}
