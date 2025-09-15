import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/shift-cases', pathMatch: 'full' },
  {
    path: 'shift-cases',
    loadComponent: () => import('./components/shift-cases/shift-cases.component').then(m => m.ShiftCasesComponent)
  },
  {
    path: 'shift-cases/:caseName/employees',
    loadComponent: () => import('./components/employees/employees.component').then(m => m.EmployeesComponent)
  },
  {
    path: 'shift-cases/:caseName/shifts',
    loadComponent: () => import('./components/shifts/shifts.component').then(m => m.ShiftsComponent)
  },
  {
    path: 'shift-cases/:caseName/details',
    loadComponent: () => import('./components/shift-case-details/shift-case-details.component').then(m => m.ShiftCaseDetailsComponent)
  },
  { path: '**', redirectTo: '/shift-cases' }
];
