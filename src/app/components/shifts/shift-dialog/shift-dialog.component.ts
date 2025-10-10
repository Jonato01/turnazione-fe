import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { Shift } from '../../../models/shift-case.model';

@Component({
  selector: 'app-shift-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule
  ],
  templateUrl: './shift-dialog.component.html',
  styleUrl: './shift-dialog.component.scss'
})
export class ShiftDialogComponent {
  shiftForm: FormGroup;
  isEditMode: boolean;

  shiftTypes = ['mattina', 'pomeriggio', 'notte'];
  priorities = ['LOW', 'NORMAL', 'HIGH', 'CRITICAL'];
  competences = ['emergenza', 'trauma', 'cardiologia', 'pediatria', 'infettivologia', 'rianimazione', 'farmaci'];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ShiftDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { shift?: Shift, index?: number }
  ) {
    this.isEditMode = !!data.shift;

    this.shiftForm = this.fb.group({
      date: [data.shift?.date || '', Validators.required],
      shift_type: [data.shift?.shift_type || '', Validators.required],
      min_medici: [data.shift?.min_medici || 1, [Validators.required, Validators.min(0)]],
      min_infermieri: [data.shift?.min_infermieri || 1, [Validators.required, Validators.min(0)]],
      min_oss: [data.shift?.min_oss || 1, [Validators.required, Validators.min(0)]],
      required_competences: [data.shift?.required_competences || []],
      priority: [data.shift?.priority || 'NORMAL'],
      special_requirements: [data.shift?.special_requirements || []]
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.shiftForm.valid) {
      this.dialogRef.close({
        shift: this.shiftForm.value,
        index: this.data.index
      });
    }
  }
}
