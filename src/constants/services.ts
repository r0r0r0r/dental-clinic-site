import { ServiceOption } from '../types';

export const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: 'new-patient',
    name: 'New Patient Exam + Cleaning',
    duration: 60,
    description: 'Comprehensive exam with professional cleaning',
  },
  {
    id: 'checkup',
    name: 'Regular Checkup',
    duration: 30,
    description: 'Routine dental examination',
  },
  {
    id: 'cleaning',
    name: 'Teeth Cleaning',
    duration: 45,
    description: 'Professional teeth cleaning',
  },
  {
    id: 'emergency',
    name: 'Emergency / Pain',
    duration: 30,
    description: 'Urgent dental care',
  },
  {
    id: 'whitening',
    name: 'Teeth Whitening',
    duration: 90,
    description: 'Professional whitening treatment',
  },
  {
    id: 'consultation',
    name: 'Cosmetic Consultation',
    duration: 30,
    description: 'Discuss cosmetic options',
  },
];
