import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatBadgeModule } from '@angular/material/badge';

interface CalendarDay {
  date: Date;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  shifts: ShiftAssignment[];
}

interface ShiftAssignment {
  shift_type: 'mattina' | 'pomeriggio' | 'notte';
  employees: {
    medici: string[];
    infermieri: string[];
    oss: string[];
  };
}

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MatChipsModule,
    MatTooltipModule,
    MatBadgeModule
  ],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.scss'
})
export class CalendarComponent implements OnInit {
  currentDate = new Date();
  currentMonth: string = '';
  currentYear: number = 0;
  calendarDays: CalendarDay[] = [];
  weekDays = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];

  ngOnInit(): void {
    this.generateCalendar();
    this.generateMockShifts();
  }

  generateCalendar(): void {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    this.currentMonth = this.currentDate.toLocaleString('it-IT', { month: 'long' });
    this.currentYear = year;

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const prevLastDay = new Date(year, month, 0);

    const firstDayOfWeek = firstDay.getDay() || 7;
    const daysInMonth = lastDay.getDate();
    const daysInPrevMonth = prevLastDay.getDate();

    this.calendarDays = [];

    // Previous month days
    for (let i = firstDayOfWeek - 2; i >= 0; i--) {
      this.calendarDays.push({
        date: new Date(year, month - 1, daysInPrevMonth - i),
        dayNumber: daysInPrevMonth - i,
        isCurrentMonth: false,
        isToday: false,
        shifts: []
      });
    }

    // Current month days
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      this.calendarDays.push({
        date: date,
        dayNumber: day,
        isCurrentMonth: true,
        isToday: date.toDateString() === today.toDateString(),
        shifts: []
      });
    }

    // Next month days
    const remainingDays = 42 - this.calendarDays.length;
    for (let day = 1; day <= remainingDays; day++) {
      this.calendarDays.push({
        date: new Date(year, month + 1, day),
        dayNumber: day,
        isCurrentMonth: false,
        isToday: false,
        shifts: []
      });
    }
  }

  generateMockShifts(): void {
    // Genera turni fittizi per alcuni giorni del mese corrente
    this.calendarDays.forEach(day => {
      if (day.isCurrentMonth && Math.random() > 0.3) {
        const shifts: ShiftAssignment[] = [];

        // Turno mattina
        if (Math.random() > 0.2) {
          shifts.push({
            shift_type: 'mattina',
            employees: {
              medici: ['Dr. Ferrari', 'Dr. Rossi'],
              infermieri: ['Gialli', 'Verdi'],
              oss: ['Grigio']
            }
          });
        }

        // Turno pomeriggio
        if (Math.random() > 0.2) {
          shifts.push({
            shift_type: 'pomeriggio',
            employees: {
              medici: ['Dr. Nero'],
              infermieri: ['Blu', 'Gialli'],
              oss: ['Bianco']
            }
          });
        }

        // Turno notte
        if (Math.random() > 0.5) {
          shifts.push({
            shift_type: 'notte',
            employees: {
              medici: ['Dr. Bianchi'],
              infermieri: ['Rossi'],
              oss: ['Grigio']
            }
          });
        }

        day.shifts = shifts;
      }
    });
  }

  previousMonth(): void {
    this.currentDate.setMonth(this.currentDate.getMonth() - 1);
    this.generateCalendar();
    this.generateMockShifts();
  }

  nextMonth(): void {
    this.currentDate.setMonth(this.currentDate.getMonth() + 1);
    this.generateCalendar();
    this.generateMockShifts();
  }

  goToToday(): void {
    this.currentDate = new Date();
    this.generateCalendar();
    this.generateMockShifts();
  }

  getShiftColor(shiftType: string): string {
    switch (shiftType) {
      case 'mattina': return 'primary';
      case 'pomeriggio': return 'accent';
      case 'notte': return 'warn';
      default: return 'primary';
    }
  }

  getShiftIcon(shiftType: string): string {
    switch (shiftType) {
      case 'mattina': return 'wb_sunny';
      case 'pomeriggio': return 'wb_twilight';
      case 'notte': return 'nights_stay';
      default: return 'schedule';
    }
  }

  getShiftTime(shiftType: string): string {
    switch (shiftType) {
      case 'mattina': return '6-14';
      case 'pomeriggio': return '14-22';
      case 'notte': return '22-6';
      default: return '';
    }
  }
}
