export interface Employee {
  employee_id: string;
  name: string;
  surname: string;
  role: string;
  competences: string[];
  max_hours_week: number;
  preferred_shifts: string[];
  unavailable_dates: string[];
  notes?: string;
}

export interface Shift {
  date: string;
  shift_type: string;
  min_medici: number;
  min_infermieri: number;
  min_oss: number;
  required_competences: string[];
  priority?: string;
  special_requirements?: string[];
}

export interface LegalConstraints {
  max_hours_week: number;
  min_rest_between_shifts: number;
  max_consecutive_shifts: number;
  max_consecutive_nights: number;
  mandatory_weekly_rest?: number;
  emergency_override_allowed?: boolean;
}

export interface ContractualConstraints {
  respect_max_hours: boolean;
  mandatory_rest_periods: boolean;
}

export interface OperationalConstraints {
  coverage_mandatory: boolean;
  competence_matching: boolean;
  prefer_experience_match?: boolean;
  critical_shifts_priority?: boolean;
  can_violate_preferences?: boolean;
  can_exceed_hours_emergency?: boolean;
}

export interface QualityConstraints {
  min_experience_per_shift?: number;
  infectious_disease_specialist_required?: boolean;
  pediatric_coverage_weekend?: boolean;
  night_shifts_senior_coverage?: boolean;
  covid_protocol_training_required?: boolean;
}

export interface EmergencyConstraints {
  covid_protocols_mandatory?: boolean;
  isolation_competence_required?: boolean;
  min_senior_per_shift?: number;
  junior_supervision_required?: boolean;
  overtime_authorized?: boolean;
  external_support_callable?: boolean;
}

export interface Constraints {
  legal_constraints: LegalConstraints;
  contractual_constraints?: ContractualConstraints;
  operational_constraints: OperationalConstraints;
  quality_constraints?: QualityConstraints;
  emergency_constraints?: EmergencyConstraints;
}

export interface Scenario {
  department: string;
  period: string;
  difficulty: string;
  context?: string;
}

export interface ExpectedOutcome {
  difficulty: string;
  expected_score: string;
  main_challenge: string;
  should_find_solution: boolean;
  requires_human_intervention?: boolean;
  potential_issues: string[];
  success_criteria?: string[];
  ai_expected_behavior?: string[];
}

export interface EmergencyMeasures {
  available_actions?: string[];
  escalation_triggers?: string[];
}

export interface ShiftCase {
  case_name: string;
  description: string;
  scenario: Scenario;
  employees: Employee[];
  shifts: Shift[];
  constraints: Constraints;
  expected_outcome: ExpectedOutcome;
  emergency_measures?: EmergencyMeasures;
}
