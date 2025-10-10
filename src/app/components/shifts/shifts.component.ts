import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Shift } from '../../models/shift-case.model';
import { ShiftCaseService } from '../../services/shift-case.service';
import { ShiftDialogComponent } from './shift-dialog/shift-dialog.component';

@Component({
  selector: 'app-shifts',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatDialogModule
  ],
  templateUrl: './shifts.component.html',
  styleUrl: './shifts.component.scss'
})
export class ShiftsComponent implements OnInit {
  shifts: Shift[] = [];
  displayedColumns: string[] = ['date', 'shift_type', 'requirements', 'competences', 'priority', 'actions'];

  constructor(
    private shiftCaseService: ShiftCaseService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadShifts();
  }

  loadShifts(): void {
    this.shifts = this.shiftCaseService.getShifts();
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(ShiftDialogComponent, {
      width: '800px',
      data: {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.shiftCaseService.addShift(result.shift);
        this.snackBar.open('Turno aggiunto con successo', 'Chiudi', { duration: 3000 });
        this.loadShifts();
      }
    });
  }

  editShift(shift: Shift, index: number): void {
    const dialogRef = this.dialog.open(ShiftDialogComponent, {
      width: '800px',
      data: { shift, index }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.shiftCaseService.updateShift(result.index, result.shift);
        this.snackBar.open('Turno aggiornato con successo', 'Chiudi', { duration: 3000 });
        this.loadShifts();
      }
    });
  }

  deleteShift(index: number): void {
    if (confirm('Sei sicuro di voler eliminare questo turno?')) {
      this.shiftCaseService.deleteShift(index);
      this.snackBar.open('Turno eliminato con successo', 'Chiudi', { duration: 3000 });
      this.loadShifts();
    }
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
