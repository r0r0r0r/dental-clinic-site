export interface Appointment {
  id?: string;
  patient_name: string;
  patient_email: string;
  patient_phone: string;
  service_type: string;
  appointment_date: string;
  appointment_time: string;
  duration_minutes: number;
  has_insurance: boolean;
  insurance_card_url?: string;
  status?: string;
  created_at?: string;
}

export interface AvailabilityBlock {
  id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  is_active: boolean;
}

export interface BlockedDate {
  id: string;
  blocked_date: string;
  reason: string;
}

export interface ServiceOption {
  id: string;
  name: string;
  duration: number;
  description: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}
