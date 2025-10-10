import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Employee } from '../../models/shift-case.model';
import { ShiftCaseService } from '../../services/shift-case.service';
import { EmployeeDialogComponent } from './employee-dialog/employee-dialog.component';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule
  ],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.scss'
})
export class EmployeesComponent implements OnInit {
  employees: Employee[] = [];
  displayedColumns: string[] = ['employee_id', 'name', 'surname', 'role', 'competences', 'max_hours_week', 'preferred_shifts', 'actions'];

  constructor(
    private shiftCaseService: ShiftCaseService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employees = this.shiftCaseService.getEmployees();
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(EmployeeDialogComponent, {
      width: '800px',
      data: {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.shiftCaseService.addEmployee(result);
        this.snackBar.open('Dipendente aggiunto con successo', 'Chiudi', { duration: 3000 });
        this.loadEmployees();
      }
    });
  }

  editEmployee(employee: Employee): void {
    const dialogRef = this.dialog.open(EmployeeDialogComponent, {
      width: '800px',
      data: { employee }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.shiftCaseService.updateEmployee(employee.employee_id, result);
        this.snackBar.open('Dipendente aggiornato con successo', 'Chiudi', { duration: 3000 });
        this.loadEmployees();
      }
    });
  }

  deleteEmployee(employeeId: string): void {
    if (confirm('Sei sicuro di voler eliminare questo dipendente?')) {
      this.shiftCaseService.deleteEmployee(employeeId);
      this.snackBar.open('Dipendente eliminato con successo', 'Chiudi', { duration: 3000 });
      this.loadEmployees();
    }
  }
}
