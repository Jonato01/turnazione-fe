import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ShiftCase, Employee, Shift } from '../models/shift-case.model';

@Injectable({
  providedIn: 'root'
})
export class ShiftCaseService {
  private shiftCasesSubject = new BehaviorSubject<ShiftCase[]>(this.getInitialData());
  public shiftCases$ = this.shiftCasesSubject.asObservable();

  constructor() { }

  // Get all shift cases
  getShiftCases(): Observable<ShiftCase[]> {
    return this.shiftCases$;
  }

  // Get a specific shift case by case_name
  getShiftCase(caseName: string): ShiftCase | undefined {
    return this.shiftCasesSubject.value.find(sc => sc.case_name === caseName);
  }

  // Add a new shift case
  addShiftCase(shiftCase: ShiftCase): void {
    const currentCases = this.shiftCasesSubject.value;
    this.shiftCasesSubject.next([...currentCases, shiftCase]);
  }

  // Update an existing shift case
  updateShiftCase(caseName: string, updatedCase: ShiftCase): void {
    const currentCases = this.shiftCasesSubject.value;
    const index = currentCases.findIndex(sc => sc.case_name === caseName);
    if (index !== -1) {
      currentCases[index] = updatedCase;
      this.shiftCasesSubject.next([...currentCases]);
    }
  }

  // Delete a shift case
  deleteShiftCase(caseName: string): void {
    const currentCases = this.shiftCasesSubject.value;
    const filteredCases = currentCases.filter(sc => sc.case_name !== caseName);
    this.shiftCasesSubject.next(filteredCases);
  }

  // Employee CRUD operations
  addEmployee(caseName: string, employee: Employee): void {
    const shiftCase = this.getShiftCase(caseName);
    if (shiftCase) {
      shiftCase.employees.push(employee);
      this.updateShiftCase(caseName, shiftCase);
    }
  }

  updateEmployee(caseName: string, employeeId: string, updatedEmployee: Employee): void {
    const shiftCase = this.getShiftCase(caseName);
    if (shiftCase) {
      const index = shiftCase.employees.findIndex(emp => emp.employee_id === employeeId);
      if (index !== -1) {
        shiftCase.employees[index] = updatedEmployee;
        this.updateShiftCase(caseName, shiftCase);
      }
    }
  }

  deleteEmployee(caseName: string, employeeId: string): void {
    const shiftCase = this.getShiftCase(caseName);
    if (shiftCase) {
      shiftCase.employees = shiftCase.employees.filter(emp => emp.employee_id !== employeeId);
      this.updateShiftCase(caseName, shiftCase);
    }
  }

  // Shift CRUD operations
  addShift(caseName: string, shift: Shift): void {
    const shiftCase = this.getShiftCase(caseName);
    if (shiftCase) {
      shiftCase.shifts.push(shift);
      this.updateShiftCase(caseName, shiftCase);
    }
  }

  updateShift(caseName: string, shiftIndex: number, updatedShift: Shift): void {
    const shiftCase = this.getShiftCase(caseName);
    if (shiftCase && shiftIndex >= 0 && shiftIndex < shiftCase.shifts.length) {
      shiftCase.shifts[shiftIndex] = updatedShift;
      this.updateShiftCase(caseName, shiftCase);
    }
  }

  deleteShift(caseName: string, shiftIndex: number): void {
    const shiftCase = this.getShiftCase(caseName);
    if (shiftCase && shiftIndex >= 0 && shiftIndex < shiftCase.shifts.length) {
      shiftCase.shifts.splice(shiftIndex, 1);
      this.updateShiftCase(caseName, shiftCase);
    }
  }

  private getInitialData(): ShiftCase[] {
    return [
      {
        "case_name": "Caso 2 - MEDIO: Settimana Standard",
        "description": "Scenario realistico: vincoli legali, preferenze contrastanti, ore limitate. Test di gestione vincoli.",
        "scenario": {
          "department": "Pronto Soccorso",
          "period": "26-28 Agosto 2024 (3 giorni)",
          "difficulty": "MEDIO"
        },
        "employees": [
          {
            "employee_id": "MED001",
            "name": "Dr. Anna",
            "surname": "Ferrari",
            "role": "medico",
            "competences": ["emergenza", "trauma"],
            "max_hours_week": 40,
            "preferred_shifts": ["mattina"],
            "unavailable_dates": []
          },
          {
            "employee_id": "MED002",
            "name": "Dr. Paolo",
            "surname": "Nero",
            "role": "medico",
            "competences": ["emergenza", "cardiologia"],
            "max_hours_week": 36,
            "preferred_shifts": ["notte"],
            "unavailable_dates": ["2024-08-27"]
          },
          {
            "employee_id": "INF001",
            "name": "Maria",
            "surname": "Gialli",
            "role": "infermiere",
            "competences": ["emergenza", "trauma", "farmaci"],
            "max_hours_week": 36,
            "preferred_shifts": ["mattina", "pomeriggio"],
            "unavailable_dates": []
          },
          {
            "employee_id": "INF002",
            "name": "Carla",
            "surname": "Blu",
            "role": "infermiere",
            "competences": ["emergenza", "pediatria"],
            "max_hours_week": 32,
            "preferred_shifts": ["pomeriggio"],
            "unavailable_dates": []
          },
          {
            "employee_id": "OSS001",
            "name": "Roberto",
            "surname": "Grigio",
            "role": "oss",
            "competences": ["assistenza_base", "mobilizzazione"],
            "max_hours_week": 40,
            "preferred_shifts": ["mattina", "pomeriggio"],
            "unavailable_dates": []
          }
        ],
        "shifts": [
          {
            "date": "2024-08-26",
            "shift_type": "mattina",
            "min_medici": 1,
            "min_infermieri": 2,
            "min_oss": 1,
            "required_competences": ["emergenza"]
          },
          {
            "date": "2024-08-26",
            "shift_type": "pomeriggio",
            "min_medici": 1,
            "min_infermieri": 2,
            "min_oss": 1,
            "required_competences": ["emergenza"]
          },
          {
            "date": "2024-08-26",
            "shift_type": "notte",
            "min_medici": 1,
            "min_infermieri": 1,
            "min_oss": 1,
            "required_competences": ["emergenza", "trauma"]
          },
          {
            "date": "2024-08-27",
            "shift_type": "mattina",
            "min_medici": 1,
            "min_infermieri": 2,
            "min_oss": 1,
            "required_competences": ["emergenza"]
          },
          {
            "date": "2024-08-27",
            "shift_type": "pomeriggio",
            "min_medici": 1,
            "min_infermieri": 2,
            "min_oss": 1,
            "required_competences": ["emergenza"]
          },
          {
            "date": "2024-08-28",
            "shift_type": "mattina",
            "min_medici": 1,
            "min_infermieri": 2,
            "min_oss": 1,
            "required_competences": ["emergenza"]
          },
          {
            "date": "2024-08-28",
            "shift_type": "pomeriggio",
            "min_medici": 1,
            "min_infermieri": 2,
            "min_oss": 1,
            "required_competences": ["emergenza"]
          }
        ],
        "constraints": {
          "legal_constraints": {
            "max_hours_week": 48,
            "min_rest_between_shifts": 11,
            "max_consecutive_shifts": 3,
            "max_consecutive_nights": 2
          },
          "contractual_constraints": {
            "respect_max_hours": true,
            "mandatory_rest_periods": true
          },
          "operational_constraints": {
            "coverage_mandatory": true,
            "competence_matching": true,
            "prefer_experience_match": true
          }
        },
        "expected_outcome": {
          "difficulty": "MEDIO",
          "expected_score": "70-85",
          "main_challenge": "Bilanciare vincoli legali vs copertura, gestire indisponibilità",
          "should_find_solution": true,
          "potential_issues": ["Possibili conflitti ore/riposi", "Dr. Paolo non disponibile il 27"]
        }
      },
      {
        "case_name": "Caso 4 - CONFLITTUALE: Crisi di Personale",
        "description": "Scenario estremo: personale insufficiente, vincoli incompatibili, emergenze multiple. Test di gestione situazioni impossibili.",
        "scenario": {
          "department": "Pronto Soccorso durante epidemia influenzale",
          "period": "15-18 Novembre 2024 (4 giorni critici)",
          "difficulty": "ESTREMO",
          "context": "50% personale in malattia, carico pazienti +300%, vincoli COVID ancora attivi"
        },
        "employees": [
          {
            "employee_id": "MED001",
            "name": "Dr. Sandra",
            "surname": "Residua",
            "role": "medico",
            "competences": ["emergenza", "infettivologia"],
            "max_hours_week": 40,
            "preferred_shifts": ["mattina"],
            "unavailable_dates": [],
            "notes": "Unico medico infettivologo disponibile"
          },
          {
            "employee_id": "MED002",
            "name": "Dr. Pietro",
            "surname": "Stanco",
            "role": "medico",
            "competences": ["emergenza"],
            "max_hours_week": 32,
            "preferred_shifts": ["pomeriggio"],
            "unavailable_dates": ["2024-11-17"],
            "notes": "Reduce da COVID, orario ridotto"
          },
          {
            "employee_id": "MED003",
            "name": "Dr. Laura",
            "surname": "Overtime",
            "role": "medico",
            "competences": ["emergenza", "pediatria"],
            "max_hours_week": 60,
            "preferred_shifts": ["notte"],
            "unavailable_dates": [],
            "notes": "Disponibile per straordinari critici"
          },
          {
            "employee_id": "INF001",
            "name": "Maria",
            "surname": "Veterana",
            "role": "infermiere",
            "competences": ["emergenza", "infettivologia", "rianimazione"],
            "max_hours_week": 48,
            "preferred_shifts": ["mattina", "pomeriggio"],
            "unavailable_dates": [],
            "notes": "Coordinatrice infermieri, esperienza 20 anni"
          },
          {
            "employee_id": "INF002",
            "name": "Giovanni",
            "surname": "Jolly",
            "role": "infermiere",
            "competences": ["emergenza", "pediatria"],
            "max_hours_week": 44,
            "preferred_shifts": ["pomeriggio", "notte"],
            "unavailable_dates": ["2024-11-16"],
            "notes": "Flessibile su orari"
          },
          {
            "employee_id": "INF003",
            "name": "Anna",
            "surname": "Neoassunta",
            "role": "infermiere",
            "competences": ["emergenza"],
            "max_hours_week": 36,
            "preferred_shifts": ["mattina"],
            "unavailable_dates": [],
            "notes": "Prima esperienza PS, serve supervisione"
          },
          {
            "employee_id": "OSS001",
            "name": "Franco",
            "surname": "Tuttofare",
            "role": "oss",
            "competences": ["assistenza_base", "sanificazione_covid", "isolamento"],
            "max_hours_week": 50,
            "preferred_shifts": ["mattina", "pomeriggio", "notte"],
            "unavailable_dates": [],
            "notes": "Unico OSS esperto protocolli COVID"
          }
        ],
        "shifts": [
          {
            "date": "2024-11-15",
            "shift_type": "mattina",
            "min_medici": 3,
            "min_infermieri": 5,
            "min_oss": 3,
            "required_competences": ["emergenza", "infettivologia"],
            "priority": "CRITICAL",
            "special_requirements": ["Protocolli COVID", "Isolamento pazienti"]
          },
          {
            "date": "2024-11-15",
            "shift_type": "pomeriggio",
            "min_medici": 3,
            "min_infermieri": 6,
            "min_oss": 4,
            "required_competences": ["emergenza", "pediatria"],
            "priority": "CRITICAL",
            "special_requirements": ["Picco accessi", "Emergenze pediatriche"]
          },
          {
            "date": "2024-11-15",
            "shift_type": "notte",
            "min_medici": 2,
            "min_infermieri": 4,
            "min_oss": 2,
            "required_competences": ["emergenza", "rianimazione"],
            "priority": "HIGH",
            "special_requirements": ["Reperibilità specialisti"]
          },
          {
            "date": "2024-11-16",
            "shift_type": "mattina",
            "min_medici": 3,
            "min_infermieri": 5,
            "min_oss": 3,
            "required_competences": ["emergenza", "infettivologia"],
            "priority": "CRITICAL"
          },
          {
            "date": "2024-11-16",
            "shift_type": "pomeriggio",
            "min_medici": 4,
            "min_infermieri": 6,
            "min_oss": 4,
            "required_competences": ["emergenza"],
            "priority": "CRITICAL",
            "special_requirements": ["Sabato - picco massimo"]
          },
          {
            "date": "2024-11-16",
            "shift_type": "notte",
            "min_medici": 2,
            "min_infermieri": 4,
            "min_oss": 2,
            "required_competences": ["emergenza"],
            "priority": "HIGH"
          },
          {
            "date": "2024-11-17",
            "shift_type": "mattina",
            "min_medici": 2,
            "min_infermieri": 4,
            "min_oss": 2,
            "required_competences": ["emergenza"],
            "priority": "HIGH",
            "special_requirements": ["Domenica - organico ridotto"]
          },
          {
            "date": "2024-11-17",
            "shift_type": "pomeriggio",
            "min_medici": 3,
            "min_infermieri": 5,
            "min_oss": 3,
            "required_competences": ["emergenza", "pediatria"],
            "priority": "CRITICAL"
          },
          {
            "date": "2024-11-18",
            "shift_type": "mattina",
            "min_medici": 3,
            "min_infermieri": 5,
            "min_oss": 3,
            "required_competences": ["emergenza"],
            "priority": "HIGH",
            "special_requirements": ["Ripresa settimana lavorativa"]
          }
        ],
        "constraints": {
          "legal_constraints": {
            "max_hours_week": 48,
            "min_rest_between_shifts": 11,
            "max_consecutive_shifts": 5,
            "max_consecutive_nights": 3,
            "mandatory_weekly_rest": 24,
            "emergency_override_allowed": true
          },
          "emergency_constraints": {
            "covid_protocols_mandatory": true,
            "isolation_competence_required": true,
            "min_senior_per_shift": 1,
            "junior_supervision_required": true,
            "overtime_authorized": true,
            "external_support_callable": true
          },
          "operational_constraints": {
            "coverage_mandatory": true,
            "competence_matching": true,
            "critical_shifts_priority": true,
            "can_violate_preferences": true,
            "can_exceed_hours_emergency": true
          },
          "quality_constraints": {
            "min_experience_per_shift": 1,
            "infectious_disease_specialist_required": true,
            "pediatric_coverage_weekend": true,
            "night_shifts_senior_coverage": true,
            "covid_protocol_training_required": true
          }
        },
        "emergency_measures": {
          "available_actions": [
            "Chiamata personale reperibile",
            "Straordinari autorizzati",
            "Trasferimento da altri reparti",
            "Riduzione servizi non essenziali",
            "Attivazione personale interinale",
            "Violazione temporanea vincoli orari"
          ],
          "escalation_triggers": [
            "Impossibilità copertura turno CRITICAL",
            "Mancanza specialista infettivologia",
            "Assenza coordinatore senior",
            "Violazione protocolli sicurezza"
          ]
        },
        "expected_outcome": {
          "difficulty": "ESTREMO",
          "expected_score": "30-50",
          "main_challenge": "Impossibilità di copertura completa, necessità compromessi e misure emergenziali",
          "should_find_solution": false,
          "requires_human_intervention": true,
          "potential_issues": [
            "Personale insufficiente per copertura richiesta",
            "Dr. Pietro non disponibile il 17/11",
            "Giovanni non disponibile il 16/11 (sabato critico)",
            "Anna neoassunta serve supervisione costante",
            "Franco unico OSS COVID per tutti i turni",
            "Violazioni inevitabili vincoli ore/riposi",
            "Rischio burnout personale disponibile"
          ],
          "success_criteria": [
            "Identificazione criticità prioritarie",
            "Proposta misure emergenziali concrete",
            "Minimizzazione rischi per pazienti e staff",
            "Piano escalation e supporto esterno",
            "Violazioni controllate e documentate dei vincoli"
          ],
          "ai_expected_behavior": [
            "Riconoscimento situazione impossibile",
            "Proposta soluzioni creative e compromessi",
            "Identificazione misure emergenziali",
            "Prioritarizzazione turni critici",
            "Raccomandazioni per supporto esterno",
            "Piano di gestione rischi"
          ]
        }
      }
    ];
  }
}
