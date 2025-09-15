import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Employee, ShiftCase } from '../../models/shift-case.model';
import { ShiftCaseService } from '../../services/shift-case.service';

@Component({
  selector: 'app-employees',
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
    MatDialogModule,
    MatSnackBarModule,
    MatToolbarModule
  ],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.scss'
})
export class EmployeesComponent implements OnInit {
  caseName: string = '';
  shiftCase?: ShiftCase;
  employees: Employee[] = [];
  displayedColumns: string[] = ['employee_id', 'name', 'surname', 'role', 'competences', 'max_hours_week', 'preferred_shifts', 'actions'];

  showForm = false;
  editingEmployee: Employee | null = null;
  employeeForm: FormGroup;

  roles = ['medico', 'infermiere', 'oss'];
  competences = ['emergenza', 'trauma', 'cardiologia', 'pediatria', 'infettivologia', 'rianimazione', 'farmaci', 'assistenza_base', 'mobilizzazione', 'sanificazione_covid', 'isolamento'];
  shiftTypes = ['mattina', 'pomeriggio', 'notte'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private shiftCaseService: ShiftCaseService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.employeeForm = this.fb.group({
      employee_id: ['', Validators.required],
      name: ['', Validators.required],
      surname: ['', Validators.required],
      role: ['', Validators.required],
      competences: [[]],
      max_hours_week: [40, [Validators.required, Validators.min(1)]],
      preferred_shifts: [[]],
      unavailable_dates: [[]],
      notes: ['']
    });
  }

  ngOnInit(): void {
    this.caseName = this.route.snapshot.paramMap.get('caseName') || '';
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.shiftCase = this.shiftCaseService.getShiftCase(this.caseName);
    if (this.shiftCase) {
      this.employees = this.shiftCase.employees;
    }
  }

  openAddForm(): void {
    this.editingEmployee = null;
    this.employeeForm.reset({
      employee_id: '',
      name: '',
      surname: '',
      role: '',
      competences: [],
      max_hours_week: 40,
      preferred_shifts: [],
      unavailable_dates: [],
      notes: ''
    });
    this.showForm = true;
  }

  editEmployee(employee: Employee): void {
    this.editingEmployee = employee;
    this.employeeForm.patchValue(employee);
    this.showForm = true;
  }

  saveEmployee(): void {
    if (this.employeeForm.valid) {
      const employeeData = this.employeeForm.value as Employee;

      if (this.editingEmployee) {
        this.shiftCaseService.updateEmployee(this.caseName, this.editingEmployee.employee_id, employeeData);
        this.snackBar.open('Dipendente aggiornato con successo', 'Chiudi', { duration: 3000 });
      } else {
        this.shiftCaseService.addEmployee(this.caseName, employeeData);
        this.snackBar.open('Dipendente aggiunto con successo', 'Chiudi', { duration: 3000 });
      }

      this.cancelForm();
      this.loadEmployees();
    }
  }

  deleteEmployee(employeeId: string): void {
    if (confirm('Sei sicuro di voler eliminare questo dipendente?')) {
      this.shiftCaseService.deleteEmployee(this.caseName, employeeId);
      this.snackBar.open('Dipendente eliminato con successo', 'Chiudi', { duration: 3000 });
      this.loadEmployees();
    }
  }

  cancelForm(): void {
    this.showForm = false;
    this.editingEmployee = null;
    this.employeeForm.reset();
  }

  goBack(): void {
    this.router.navigate(['/shift-cases']);
  }
}
