import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { ShiftCase } from '../../models/shift-case.model';
import { ShiftCaseService } from '../../services/shift-case.service';

@Component({
  selector: 'app-shift-case-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatToolbarModule,
    MatExpansionModule,
    MatListModule,
    MatDividerModule
  ],
  templateUrl: './shift-case-details.component.html',
  styleUrl: './shift-case-details.component.scss'
})
export class ShiftCaseDetailsComponent implements OnInit {
  caseName: string = '';
  shiftCase?: ShiftCase;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private shiftCaseService: ShiftCaseService
  ) {}

  ngOnInit(): void {
    this.caseName = this.route.snapshot.paramMap.get('caseName') || '';
    this.loadShiftCase();
  }

  loadShiftCase(): void {
    this.shiftCase = this.shiftCaseService.getShiftCase(this.caseName);
  }

  goBack(): void {
    this.router.navigate(['/shift-cases']);
  }

  manageEmployees(): void {
    this.router.navigate(['/shift-cases', this.caseName, 'employees']);
  }

  manageShifts(): void {
    this.router.navigate(['/shift-cases', this.caseName, 'shifts']);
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

  getRoleColor(role: string): string {
    switch (role.toLowerCase()) {
      case 'medico': return 'primary';
      case 'infermiere': return 'accent';
      case 'oss': return 'warn';
      default: return 'primary';
    }
  }
}
