import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Shift, ShiftCase } from '../../models/shift-case.model';
import { ShiftCaseService } from '../../services/shift-case.service';

@Component({
  selector: 'app-shifts',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatChipsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule,
    MatToolbarModule,
    MatTooltipModule
  ],
  templateUrl: './shifts.component.html',
  styleUrl: './shifts.component.scss'
})
export class ShiftsComponent implements OnInit {
  caseName: string = '';
  shiftCase?: ShiftCase;
  shifts: Shift[] = [];
  displayedColumns: string[] = ['date', 'shift_type', 'requirements', 'competences', 'priority', 'actions'];

  showForm = false;
  editingIndex: number = -1;
  shiftForm: FormGroup;

  shiftTypes = ['mattina', 'pomeriggio', 'notte'];
  priorities = ['LOW', 'NORMAL', 'HIGH', 'CRITICAL'];
  competences = ['emergenza', 'trauma', 'cardiologia', 'pediatria', 'infettivologia', 'rianimazione', 'farmaci'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private shiftCaseService: ShiftCaseService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.shiftForm = this.fb.group({
      date: ['', Validators.required],
      shift_type: ['', Validators.required],
      min_medici: [1, [Validators.required, Validators.min(0)]],
      min_infermieri: [1, [Validators.required, Validators.min(0)]],
      min_oss: [1, [Validators.required, Validators.min(0)]],
      required_competences: [[]],
      priority: ['NORMAL'],
      special_requirements: [[]]
    });
  }

  ngOnInit(): void {
    this.caseName = this.route.snapshot.paramMap.get('caseName') || '';
    this.loadShifts();
  }

  loadShifts(): void {
    this.shiftCase = this.shiftCaseService.getShiftCase(this.caseName);
    if (this.shiftCase) {
      this.shifts = this.shiftCase.shifts;
    }
  }

  openAddForm(): void {
    this.editingIndex = -1;
    this.shiftForm.reset({
      date: '',
      shift_type: '',
      min_medici: 1,
      min_infermieri: 1,
      min_oss: 1,
      required_competences: [],
      priority: 'NORMAL',
      special_requirements: []
    });
    this.showForm = true;
  }

  editShift(shift: Shift, index: number): void {
    this.editingIndex = index;
    this.shiftForm.patchValue({
      ...shift,
      special_requirements: shift.special_requirements || []
    });
    this.showForm = true;
  }

  saveShift(): void {
    if (this.shiftForm.valid) {
      const shiftData = this.shiftForm.value as Shift;

      if (this.editingIndex >= 0) {
        this.shiftCaseService.updateShift(this.caseName, this.editingIndex, shiftData);
        this.snackBar.open('Turno aggiornato con successo', 'Chiudi', { duration: 3000 });
      } else {
        this.shiftCaseService.addShift(this.caseName, shiftData);
        this.snackBar.open('Turno aggiunto con successo', 'Chiudi', { duration: 3000 });
      }

      this.cancelForm();
      this.loadShifts();
    }
  }

  deleteShift(index: number): void {
    if (confirm('Sei sicuro di voler eliminare questo turno?')) {
      this.shiftCaseService.deleteShift(this.caseName, index);
      this.snackBar.open('Turno eliminato con successo', 'Chiudi', { duration: 3000 });
      this.loadShifts();
    }
  }

  cancelForm(): void {
    this.showForm = false;
    this.editingIndex = -1;
    this.shiftForm.reset();
  }

  goBack(): void {
    this.router.navigate(['/shift-cases']);
  }

  getPriorityColor(priority?: string): string {
    switch (priority?.toLowerCase()) {
      case 'critical': return 'warn';
      case 'high': return 'accent';
      case 'normal': return 'primary';
      case 'low': return 'primary';
      default: return 'primary';
    }
  }
}
