import { Region } from '@/types';

export const philippinesRegions: Region[] = [
  {
    id: 'ncr',
    name: 'National Capital Region (NCR)',
    code: 'NCR',
    provinces: [
      { id: 'manila', name: 'Manila', code: 'MNL', regionId: 'ncr' },
      { id: 'quezon-city', name: 'Quezon City', code: 'QC', regionId: 'ncr' },
      { id: 'makati', name: 'Makati', code: 'MKT', regionId: 'ncr' },
      { id: 'taguig', name: 'Taguig', code: 'TAG', regionId: 'ncr' },
      { id: 'pasig', name: 'Pasig', code: 'PSG', regionId: 'ncr' },
      { id: 'mandaluyong', name: 'Mandaluyong', code: 'MND', regionId: 'ncr' },
      { id: 'san-juan', name: 'San Juan', code: 'SJ', regionId: 'ncr' },
      { id: 'marikina', name: 'Marikina', code: 'MRK', regionId: 'ncr' },
      { id: 'pasay', name: 'Pasay', code: 'PSY', regionId: 'ncr' },
      { id: 'paranaque', name: 'Parañaque', code: 'PRQ', regionId: 'ncr' },
      { id: 'las-pinas', name: 'Las Piñas', code: 'LP', regionId: 'ncr' },
      { id: 'muntinlupa', name: 'Muntinlupa', code: 'MNT', regionId: 'ncr' },
      { id: 'caloocan', name: 'Caloocan', code: 'CLK', regionId: 'ncr' },
      { id: 'malabon', name: 'Malabon', code: 'MLB', regionId: 'ncr' },
      { id: 'navotas', name: 'Navotas', code: 'NVT', regionId: 'ncr' },
      { id: 'valenzuela', name: 'Valenzuela', code: 'VLZ', regionId: 'ncr' },
    ]
  },
  {
    id: 'region-1',
    name: 'Region I - Ilocos Region',
    code: 'R1',
    provinces: [
      { id: 'ilocos-norte', name: 'Ilocos Norte', code: 'IN', regionId: 'region-1' },
      { id: 'ilocos-sur', name: 'Ilocos Sur', code: 'IS', regionId: 'region-1' },
      { id: 'la-union', name: 'La Union', code: 'LU', regionId: 'region-1' },
      { id: 'pangasinan', name: 'Pangasinan', code: 'PAN', regionId: 'region-1' },
    ]
  },
  {
    id: 'region-2',
    name: 'Region II - Cagayan Valley',
    code: 'R2',
    provinces: [
      { id: 'batanes', name: 'Batanes', code: 'BTN', regionId: 'region-2' },
      { id: 'cagayan', name: 'Cagayan', code: 'CAG', regionId: 'region-2' },
      { id: 'isabela', name: 'Isabela', code: 'ISA', regionId: 'region-2' },
      { id: 'nueva-vizcaya', name: 'Nueva Vizcaya', code: 'NV', regionId: 'region-2' },
      { id: 'quirino', name: 'Quirino', code: 'QUI', regionId: 'region-2' },
    ]
  },
  {
    id: 'region-3',
    name: 'Region III - Central Luzon',
    code: 'R3',
    provinces: [
      { id: 'aurora', name: 'Aurora', code: 'AUR', regionId: 'region-3' },
      { id: 'bataan', name: 'Bataan', code: 'BAN', regionId: 'region-3' },
      { id: 'bulacan', name: 'Bulacan', code: 'BUL', regionId: 'region-3' },
      { id: 'nueva-ecija', name: 'Nueva Ecija', code: 'NE', regionId: 'region-3' },
      { id: 'pampanga', name: 'Pampanga', code: 'PAM', regionId: 'region-3' },
      { id: 'tarlac', name: 'Tarlac', code: 'TAR', regionId: 'region-3' },
      { id: 'zambales', name: 'Zambales', code: 'ZAM', regionId: 'region-3' },
    ]
  },
  {
    id: 'region-4a',
    name: 'Region IV-A - CALABARZON',
    code: 'R4A',
    provinces: [
      { id: 'cavite', name: 'Cavite', code: 'CAV', regionId: 'region-4a' },
      { id: 'laguna', name: 'Laguna', code: 'LAG', regionId: 'region-4a' },
      { id: 'batangas', name: 'Batangas', code: 'BAT', regionId: 'region-4a' },
      { id: 'rizal', name: 'Rizal', code: 'RIZ', regionId: 'region-4a' },
      { id: 'quezon', name: 'Quezon', code: 'QUE', regionId: 'region-4a' },
    ]
  },
  {
    id: 'region-4b',
    name: 'Region IV-B - MIMAROPA',
    code: 'R4B',
    provinces: [
      { id: 'marinduque', name: 'Marinduque', code: 'MAD', regionId: 'region-4b' },
      { id: 'occidental-mindoro', name: 'Occidental Mindoro', code: 'OMD', regionId: 'region-4b' },
      { id: 'oriental-mindoro', name: 'Oriental Mindoro', code: 'OMD', regionId: 'region-4b' },
      { id: 'palawan', name: 'Palawan', code: 'PLW', regionId: 'region-4b' },
      { id: 'romblon', name: 'Romblon', code: 'ROM', regionId: 'region-4b' },
    ]
  },
  {
    id: 'region-5',
    name: 'Region V - Bicol Region',
    code: 'R5',
    provinces: [
      { id: 'albay', name: 'Albay', code: 'ALB', regionId: 'region-5' },
      { id: 'camarines-norte', name: 'Camarines Norte', code: 'CN', regionId: 'region-5' },
      { id: 'camarines-sur', name: 'Camarines Sur', code: 'CS', regionId: 'region-5' },
      { id: 'catanduanes', name: 'Catanduanes', code: 'CAT', regionId: 'region-5' },
      { id: 'masbate', name: 'Masbate', code: 'MAS', regionId: 'region-5' },
      { id: 'sorsogon', name: 'Sorsogon', code: 'SOR', regionId: 'region-5' },
    ]
  },
  {
    id: 'region-6',
    name: 'Region VI - Western Visayas',
    code: 'R6',
    provinces: [
      { id: 'aklan', name: 'Aklan', code: 'AKL', regionId: 'region-6' },
      { id: 'antique', name: 'Antique', code: 'ANT', regionId: 'region-6' },
      { id: 'capiz', name: 'Capiz', code: 'CAP', regionId: 'region-6' },
      { id: 'guimaras', name: 'Guimaras', code: 'GUI', regionId: 'region-6' },
      { id: 'iloilo', name: 'Iloilo', code: 'ILO', regionId: 'region-6' },
      { id: 'negros-occidental', name: 'Negros Occidental', code: 'NOC', regionId: 'region-6' },
    ]
  },
  {
    id: 'region-7',
    name: 'Region VII - Central Visayas',
    code: 'R7',
    provinces: [
      { id: 'bohol', name: 'Bohol', code: 'BOH', regionId: 'region-7' },
      { id: 'cebu', name: 'Cebu', code: 'CEB', regionId: 'region-7' },
      { id: 'negros-oriental', name: 'Negros Oriental', code: 'NOR', regionId: 'region-7' },
      { id: 'siquijor', name: 'Siquijor', code: 'SIQ', regionId: 'region-7' },
    ]
  },
  {
    id: 'region-8',
    name: 'Region VIII - Eastern Visayas',
    code: 'R8',
    provinces: [
      { id: 'biliran', name: 'Biliran', code: 'BIL', regionId: 'region-8' },
      { id: 'eastern-samar', name: 'Eastern Samar', code: 'EAS', regionId: 'region-8' },
      { id: 'leyte', name: 'Leyte', code: 'LEY', regionId: 'region-8' },
      { id: 'northern-samar', name: 'Northern Samar', code: 'NSA', regionId: 'region-8' },
      { id: 'samar', name: 'Samar', code: 'WSA', regionId: 'region-8' },
      { id: 'southern-leyte', name: 'Southern Leyte', code: 'SLE', regionId: 'region-8' },
    ]
  },
  {
    id: 'region-9',
    name: 'Region IX - Zamboanga Peninsula',
    code: 'R9',
    provinces: [
      { id: 'zamboanga-del-norte', name: 'Zamboanga del Norte', code: 'ZAN', regionId: 'region-9' },
      { id: 'zamboanga-del-sur', name: 'Zamboanga del Sur', code: 'ZAS', regionId: 'region-9' },
      { id: 'zamboanga-sibugay', name: 'Zamboanga Sibugay', code: 'ZSI', regionId: 'region-9' },
    ]
  },
  {
    id: 'region-10',
    name: 'Region X - Northern Mindanao',
    code: 'R10',
    provinces: [
      { id: 'bukidnon', name: 'Bukidnon', code: 'BUK', regionId: 'region-10' },
      { id: 'camiguin', name: 'Camiguin', code: 'CAM', regionId: 'region-10' },
      { id: 'lanao-del-norte', name: 'Lanao del Norte', code: 'LAN', regionId: 'region-10' },
      { id: 'misamis-occidental', name: 'Misamis Occidental', code: 'MSC', regionId: 'region-10' },
      { id: 'misamis-oriental', name: 'Misamis Oriental', code: 'MSR', regionId: 'region-10' },
    ]
  },
  {
    id: 'region-11',
    name: 'Region XI - Davao Region',
    code: 'R11',
    provinces: [
      { id: 'davao-del-norte', name: 'Davao del Norte', code: 'DAV', regionId: 'region-11' },
      { id: 'davao-del-sur', name: 'Davao del Sur', code: 'DAS', regionId: 'region-11' },
      { id: 'davao-occidental', name: 'Davao Occidental', code: 'DVO', regionId: 'region-11' },
      { id: 'davao-oriental', name: 'Davao Oriental', code: 'DAO', regionId: 'region-11' },
    ]
  },
  {
    id: 'region-12',
    name: 'Region XII - SOCCSKSARGEN',
    code: 'R12',
    provinces: [
      { id: 'cotabato', name: 'Cotabato', code: 'NCO', regionId: 'region-12' },
      { id: 'sarangani', name: 'Sarangani', code: 'SAR', regionId: 'region-12' },
      { id: 'south-cotabato', name: 'South Cotabato', code: 'SCO', regionId: 'region-12' },
      { id: 'sultan-kudarat', name: 'Sultan Kudarat', code: 'SUK', regionId: 'region-12' },
    ]
  },
  {
    id: 'region-13',
    name: 'Region XIII - Caraga',
    code: 'R13',
    provinces: [
      { id: 'agusan-del-norte', name: 'Agusan del Norte', code: 'AGN', regionId: 'region-13' },
      { id: 'agusan-del-sur', name: 'Agusan del Sur', code: 'AGS', regionId: 'region-13' },
      { id: 'dinagat-islands', name: 'Dinagat Islands', code: 'DIN', regionId: 'region-13' },
      { id: 'surigao-del-norte', name: 'Surigao del Norte', code: 'SUN', regionId: 'region-13' },
      { id: 'surigao-del-sur', name: 'Surigao del Sur', code: 'SUR', regionId: 'region-13' },
    ]
  },
  {
    id: 'bangsamoro',
    name: 'Bangsamoro Autonomous Region in Muslim Mindanao (BARMM)',
    code: 'BARMM',
    provinces: [
      { id: 'basilan', name: 'Basilan', code: 'BAS', regionId: 'bangsamoro' },
      { id: 'lanao-del-sur', name: 'Lanao del Sur', code: 'LAS', regionId: 'bangsamoro' },
      { id: 'maguindanao', name: 'Maguindanao', code: 'MAG', regionId: 'bangsamoro' },
      { id: 'sulu', name: 'Sulu', code: 'SLU', regionId: 'bangsamoro' },
      { id: 'tawi-tawi', name: 'Tawi-Tawi', code: 'TAW', regionId: 'bangsamoro' },
    ]
  },
  {
    id: 'cordillera',
    name: 'Cordillera Administrative Region (CAR)',
    code: 'CAR',
    provinces: [
      { id: 'abra', name: 'Abra', code: 'ABR', regionId: 'cordillera' },
      { id: 'apayao', name: 'Apayao', code: 'APA', regionId: 'cordillera' },
      { id: 'benguet', name: 'Benguet', code: 'BEN', regionId: 'cordillera' },
      { id: 'ifugao', name: 'Ifugao', code: 'IFU', regionId: 'cordillera' },
      { id: 'kalinga', name: 'Kalinga', code: 'KAL', regionId: 'cordillera' },
      { id: 'mountain-province', name: 'Mountain Province', code: 'MOU', regionId: 'cordillera' },
    ]
  }
];

export const universityCategories = [
  'University',
  'College',
  'State University',
  'Private University',
  'Community College',
  'Technical Institute',
  'Graduate School',
  'Medical School',
  'Law School',
  'Business School',
  'Engineering School',
  'Education School',
  'Nursing School',
  'Computer Science School',
  'Arts and Sciences School',
  'Agricultural School',
  'Maritime School',
  'Aviation School',
  'Culinary School',
  'Design School'
];
