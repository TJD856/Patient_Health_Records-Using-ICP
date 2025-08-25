export interface HealthRecord {
  id: string;
  title: string;
  record_type: string;
  date: string;
  provider: string;
  description: string;
  importance: string;
  tags: string[];
  blockchain_hash: string;
  created_at: bigint;
  updated_at: bigint;
}

export interface UserStats {
  total_records: number;
  appointments: number;
  prescriptions: number;
  lab_results: number;
  last_updated: bigint;
}

export class HealthRecordsService {
  // Simulate canister calls with sample data
  static async getUserRecords(): Promise<HealthRecord[]> {
    // In production, this would call the canister
    return [
      {
        id: 'rec-001',
        title: 'Annual Physical Examination',
        record_type: 'appointments',
        date: '2025-08-20',
        provider: 'Dr. Michael Chen',
        description: 'Comprehensive annual physical exam. Blood pressure: 120/80, Heart rate: 72 bpm, Weight: 68kg. All vitals within normal range.',
        importance: 'medium',
        tags: ['annual', 'routine', 'physical'],
        blockchain_hash: '0xabc123def456789',
        created_at: BigInt(Date.now() * 1000000),
        updated_at: BigInt(Date.now() * 1000000)
      },
      {
        id: 'rec-002',
        title: 'Hypertension Medication',
        record_type: 'prescriptions',
        date: '2025-08-18',
        provider: 'Dr. Sarah Wilson',
        description: 'Prescribed Lisinopril 10mg once daily for blood pressure management. Take with food, monitor for dry cough.',
        importance: 'high',
        tags: ['prescription', 'hypertension', 'daily'],
        blockchain_hash: '0xdef456abc789123',
        created_at: BigInt(Date.now() * 1000000),
        updated_at: BigInt(Date.now() * 1000000)
      },
      {
        id: 'rec-003',
        title: 'Complete Blood Count',
        record_type: 'lab-results',
        date: '2025-08-15',
        provider: 'Metro Diagnostics',
        description: 'CBC with differential. WBC: 7200, RBC: 4.5M, Platelets: 280K. All values within normal limits.',
        importance: 'medium',
        tags: ['blood-test', 'cbc', 'routine'],
        blockchain_hash: '0x789abc123def456',
        created_at: BigInt(Date.now() * 1000000),
        updated_at: BigInt(Date.now() * 1000000)
      }
    ];
  }

  static async getUserStats(): Promise<UserStats> {
    // In production, this would call the canister
    return {
      total_records: 3,
      appointments: 1,
      prescriptions: 1,
      lab_results: 1,
      last_updated: BigInt(Date.now() * 1000000)
    };
  }

  static async addHealthRecord(record: any): Promise<string> {
    // In production, this would call the canister
    return 'Health record added successfully';
  }
}
