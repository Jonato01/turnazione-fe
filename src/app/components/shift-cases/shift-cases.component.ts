import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ShiftCase } from '../../models/shift-case.model';
import { ShiftCaseService } from '../../services/shift-case.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-shift-cases',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  templateUrl: './shift-cases.component.html',
  styleUrl: './shift-cases.component.scss'
})
export class ShiftCasesComponent implements OnInit {
  shiftCases$: Observable<ShiftCase[]>;
  displayedColumns: string[] = ['case_name', 'difficulty', 'department', 'period', 'employees', 'shifts', 'actions'];

  constructor(
    private shiftCaseService: ShiftCaseService,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.shiftCases$ = this.shiftCaseService.getShiftCases();
  }

  ngOnInit(): void {}

  viewDetails(caseName: string): void {
    this.router.navigate(['/shift-cases', caseName, 'details']);
  }

  manageEmployees(caseName: string): void {
    this.router.navigate(['/shift-cases', caseName, 'employees']);
  }

  manageShifts(caseName: string): void {
    this.router.navigate(['/shift-cases', caseName, 'shifts']);
  }

  deleteCase(caseName: string): void {
    if (confirm(`Sei sicuro di voler eliminare il caso "${caseName}"?`)) {
      this.shiftCaseService.deleteShiftCase(caseName);
      this.snackBar.open('Caso eliminato con successo', 'Chiudi', {
        duration: 3000
      });
    }
  }

  getDifficultyColor(difficulty: string): string {
    switch (difficulty.toLowerCase()) {
      case 'facile': return 'primary';
      case 'medio': return 'accent';
      case 'difficile': return 'warn';
      case 'estremo': return 'warn';
      default: return 'primary';
    }
  }
}
