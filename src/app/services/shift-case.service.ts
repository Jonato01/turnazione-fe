import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Employee, Shift, ShiftCase } from '../models/shift-case.model';

@Injectable({
  providedIn: 'root'
})
export class ShiftCaseService {
  private employeesSubject = new BehaviorSubject<Employee[]>(this.getInitialEmployees());
  private shiftsSubject = new BehaviorSubject<Shift[]>(this.getInitialShifts());

  public employees$ = this.employeesSubject.asObservable();
  public shifts$ = this.shiftsSubject.asObservable();

  constructor() { }

  // Employee operations
  getEmployees(): Employee[] {
    return this.employeesSubject.value;
  }

  addEmployee(employee: Employee): void {
    const currentEmployees = this.employeesSubject.value;
    this.employeesSubject.next([...currentEmployees, employee]);
  }

  updateEmployee(employeeId: string, updatedEmployee: Employee): void {
    const currentEmployees = this.employeesSubject.value;
    const index = currentEmployees.findIndex(emp => emp.employee_id === employeeId);
    if (index !== -1) {
      currentEmployees[index] = updatedEmployee;
      this.employeesSubject.next([...currentEmployees]);
    }
  }

  deleteEmployee(employeeId: string): void {
    const currentEmployees = this.employeesSubject.value;
    const filteredEmployees = currentEmployees.filter(emp => emp.employee_id !== employeeId);
    this.employeesSubject.next(filteredEmployees);
  }

  // Shift operations
  getShifts(): Shift[] {
    return this.shiftsSubject.value;
  }

  addShift(shift: Shift): void {
    const currentShifts = this.shiftsSubject.value;
    this.shiftsSubject.next([...currentShifts, shift]);
  }

  updateShift(shiftIndex: number, updatedShift: Shift): void {
    const currentShifts = this.shiftsSubject.value;
    if (shiftIndex >= 0 && shiftIndex < currentShifts.length) {
      currentShifts[shiftIndex] = updatedShift;
      this.shiftsSubject.next([...currentShifts]);
    }
  }

  deleteShift(shiftIndex: number): void {
    const currentShifts = this.shiftsSubject.value;
    if (shiftIndex >= 0 && shiftIndex < currentShifts.length) {
      currentShifts.splice(shiftIndex, 1);
      this.shiftsSubject.next([...currentShifts]);
    }
  }

  // Legacy methods for compatibility - these components should be removed
  getShiftCases(): Observable<ShiftCase[]> {
    // Return empty array as we don't use cases anymore
    return of([]);
  }

  deleteShiftCase(caseName: string): void {
    // No-op as we don't use cases anymore
    console.warn('deleteShiftCase called but cases are no longer used');
  }

  private getInitialEmployees(): Employee[] {
    return [
      {
        employee_id: "MED001",
        name: "Anna",
        surname: "Ferrari",
        role: "medico",
        competences: ["emergenza", "trauma"],
        max_hours_week: 40,
        preferred_shifts: ["mattina"],
        unavailable_dates: []
      },
      {
        employee_id: "MED002",
        name: "Paolo",
        surname: "Nero",
        role: "medico",
        competences: ["emergenza", "cardiologia"],
        max_hours_week: 36,
        preferred_shifts: ["notte"],
        unavailable_dates: []
      },
      {
        employee_id: "INF001",
        name: "Maria",
        surname: "Gialli",
        role: "infermiere",
        competences: ["emergenza", "trauma", "farmaci"],
        max_hours_week: 36,
        preferred_shifts: ["mattina", "pomeriggio"],
        unavailable_dates: []
      },
      {
        employee_id: "INF002",
        name: "Carla",
        surname: "Blu",
        role: "infermiere",
        competences: ["emergenza", "pediatria"],
        max_hours_week: 32,
        preferred_shifts: ["pomeriggio"],
        unavailable_dates: []
      },
      {
        employee_id: "OSS001",
        name: "Roberto",
        surname: "Grigio",
        role: "oss",
        competences: ["assistenza_base", "mobilizzazione"],
        max_hours_week: 40,
        preferred_shifts: ["mattina", "pomeriggio"],
        unavailable_dates: []
      }
    ];
  }

  private getInitialShifts(): Shift[] {
    return [
      {
        date: "2024-08-26",
        shift_type: "mattina",
        min_medici: 1,
        min_infermieri: 2,
        min_oss: 1,
        required_competences: ["emergenza"]
      },
      {
        date: "2024-08-26",
        shift_type: "pomeriggio",
        min_medici: 1,
        min_infermieri: 2,
        min_oss: 1,
        required_competences: ["emergenza"]
      },
      {
        date: "2024-08-26",
        shift_type: "notte",
        min_medici: 1,
        min_infermieri: 1,
        min_oss: 1,
        required_competences: ["emergenza", "trauma"]
      }
    ];
  }
}
