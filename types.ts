
export enum PedagogicalPractice {
  INKUIRI = 'Inkuiri-Discovery Learning',
  PJBL = 'PjBL (Project Based Learning)',
  PROBLEM_SOLVING = 'Problem Based Learning',
  GAME_BASED = 'Game Based Learning',
  STATION_LEARNING = 'Station Learning'
}

export enum GraduateDimension {
  IMAN_TAKWA = 'Keimanan & Ketakwaan',
  KEWARGAAN = 'Kewargaan',
  PENALARAN_KRITIS = 'Penalaran Kritis',
  KREATIVITAS = 'Kreativitas',
  KOLABORASI = 'Kolaborasi',
  KEMANDIRIAN = 'Kemandirian',
  KESEHATAN = 'Kesehatan',
  KOMUNIKASI = 'Komunikasi'
}

export interface MeetingConfig {
  pedagogy: PedagogicalPractice;
}

export interface RPMFormData {
  schoolName: string;
  teacherName: string;
  teacherNip: string;
  principalName: string;
  principalNip: string;
  level: 'SD' | 'SMP' | 'SMA';
  grade: string;
  subject: string;
  cp: string;
  tp: string;
  material: string;
  meetingCount: number;
  duration: string;
  meetingConfigs: MeetingConfig[];
  dimensions: GraduateDimension[];
}

export interface GeneratedContent {
  identifikasi: {
    siswa: string;
  };
  desain: {
    lintasDisiplin: string;
    topik: string;
    kemitraan: string;
    lingkungan: string;
    digital: string;
  };
  pengalaman: {
    pertemuan: {
      memahami: string;
      mengaplikasi: string;
      refleksi: string;
    }[];
  };
  asesmen: {
    awal: string;
    proses: string;
    akhir: string;
  };
}
