// ─────────────────────────────────────────────
//  CARENEXUS HMS — Mock Data (replace with API)
// ─────────────────────────────────────────────

export const PATIENTS = [
  { id:'P001', name:'Ahmed Khan',     age:45, gender:'Male',   phone:'+92-300-1234567', blood:'A+',  status:'Active',     lastVisit:'2025-05-08', doctor:'Dr. Sarah Malik',    address:'Peshawar, KPK',   allergy:'Penicillin',  emergency:'Asad Khan +92-300-1111111' },
  { id:'P002', name:'Fatima Bibi',    age:32, gender:'Female', phone:'+92-311-2345678', blood:'B+',  status:'Active',     lastVisit:'2025-05-07', doctor:'Dr. Imran Qureshi',  address:'Nowshera, KPK',   allergy:'None',        emergency:'Bilal Ahmad +92-311-2222222' },
  { id:'P003', name:'Muhammad Ali',   age:58, gender:'Male',   phone:'+92-333-3456789', blood:'O+',  status:'IPD',        lastVisit:'2025-05-05', doctor:'Dr. Ayesha Rauf',    address:'Mardan, KPK',     allergy:'Aspirin',     emergency:'Zara Ali +92-333-3333333' },
  { id:'P004', name:'Kiran Naz',      age:28, gender:'Female', phone:'+92-345-4567890', blood:'AB+', status:'Active',     lastVisit:'2025-05-09', doctor:'Dr. Sarah Malik',    address:'Charsadda, KPK',  allergy:'Sulfa',       emergency:'Tariq Naz +92-345-4444444' },
  { id:'P005', name:'Tariq Mehmood',  age:65, gender:'Male',   phone:'+92-321-5678901', blood:'A-',  status:'Critical',   lastVisit:'2025-05-08', doctor:'Dr. Hassan Raza',    address:'Swabi, KPK',      allergy:'Ibuprofen',   emergency:'Sana Mehmood +92-321-5555555' },
  { id:'P006', name:'Sana Gul',       age:22, gender:'Female', phone:'+92-300-6789012', blood:'O-',  status:'Active',     lastVisit:'2025-05-06', doctor:'Dr. Imran Qureshi',  address:'Peshawar, KPK',   allergy:'None',        emergency:'Raza Gul +92-300-6666666' },
  { id:'P007', name:'Rahim Shah',     age:41, gender:'Male',   phone:'+92-311-7890123', blood:'B-',  status:'Active',     lastVisit:'2025-05-04', doctor:'Dr. Ayesha Rauf',    address:'Kohat, KPK',      allergy:'Latex',       emergency:'Nadia Shah +92-311-7777777' },
  { id:'P008', name:'Nasreen Begum',  age:55, gender:'Female', phone:'+92-333-8901234', blood:'A+',  status:'Discharged', lastVisit:'2025-05-01', doctor:'Dr. Hassan Raza',    address:'Abbottabad, KPK', allergy:'Codeine',     emergency:'Farhan Begum +92-333-8888888' },
  { id:'P009', name:'Umar Daraz',     age:34, gender:'Male',   phone:'+92-321-9012345', blood:'B+',  status:'Active',     lastVisit:'2025-05-08', doctor:'Dr. Zainab Khattak', address:'Peshawar, KPK',   allergy:'None',        emergency:'Sara Daraz +92-321-9999999' },
  { id:'P010', name:'Hina Yousaf',    age:27, gender:'Female', phone:'+92-345-0123456', blood:'O+',  status:'Active',     lastVisit:'2025-05-07', doctor:'Dr. Bilal Siddiqui', address:'Bannu, KPK',      allergy:'Penicillin',  emergency:'Ali Yousaf +92-345-0000000' },
];

export const DOCTORS = [
  { id:'D001', name:'Dr. Sarah Malik',    spec:'Cardiology',       qual:'MBBS, FCPS (Cardiology)',  fee:2500, patients:187, rating:4.9, status:'Available', exp:'14 yrs', phone:'+92-300-1111111', schedule:'Mon-Fri 9AM-2PM' },
  { id:'D002', name:'Dr. Imran Qureshi',  spec:'General Medicine', qual:'MBBS, MRCP',               fee:1500, patients:234, rating:4.7, status:'Busy',      exp:'10 yrs', phone:'+92-311-2222222', schedule:'Mon-Sat 8AM-3PM' },
  { id:'D003', name:'Dr. Ayesha Rauf',    spec:'Gynecology',       qual:'MBBS, FCPS (Gynae)',       fee:2000, patients:156, rating:4.8, status:'Available', exp:'12 yrs', phone:'+92-333-3333333', schedule:'Mon-Fri 10AM-4PM' },
  { id:'D004', name:'Dr. Hassan Raza',    spec:'Neurology',        qual:'MBBS, FCPS (Neurology)',   fee:3000, patients:98,  rating:4.9, status:'On Leave',  exp:'18 yrs', phone:'+92-321-4444444', schedule:'Tue-Sat 11AM-5PM' },
  { id:'D005', name:'Dr. Zainab Khattak', spec:'Pediatrics',       qual:'MBBS, FCPS (Pediatrics)',  fee:1800, patients:312, rating:4.8, status:'Available', exp:'9 yrs',  phone:'+92-345-5555555', schedule:'Mon-Fri 9AM-1PM' },
  { id:'D006', name:'Dr. Bilal Siddiqui', spec:'Orthopedics',      qual:'MBBS, FRCS (Ortho)',       fee:2200, patients:143, rating:4.6, status:'Available', exp:'15 yrs', phone:'+92-300-6666666', schedule:'Wed-Sun 10AM-3PM' },
];

export const APPOINTMENTS = [
  { id:'APT001', patient:'Ahmed Khan',    patientId:'P001', doctor:'Dr. Sarah Malik',    date:'2025-05-09', time:'10:00 AM', type:'OPD',       status:'Confirmed',    reason:'Cardiac Follow-up' },
  { id:'APT002', patient:'Fatima Bibi',   patientId:'P002', doctor:'Dr. Imran Qureshi',  date:'2025-05-09', time:'11:00 AM', type:'OPD',       status:'Waiting',      reason:'Fever & Cough' },
  { id:'APT003', patient:'Kiran Naz',     patientId:'P004', doctor:'Dr. Ayesha Rauf',    date:'2025-05-09', time:'2:00 PM',  type:'OPD',       status:'Confirmed',    reason:'Routine Checkup' },
  { id:'APT004', patient:'Sana Gul',      patientId:'P006', doctor:'Dr. Imran Qureshi',  date:'2025-05-10', time:'10:00 AM', type:'OPD',       status:'Confirmed',    reason:'Diabetes Management' },
  { id:'APT005', patient:'Muhammad Ali',  patientId:'P003', doctor:'Dr. Ayesha Rauf',    date:'2025-05-10', time:'11:00 AM', type:'Emergency', status:'In Progress',  reason:'Abdominal Pain' },
  { id:'APT006', patient:'Rahim Shah',    patientId:'P007', doctor:'Dr. Bilal Siddiqui', date:'2025-05-11', time:'9:00 AM',  type:'OPD',       status:'Confirmed',    reason:'Knee Pain' },
  { id:'APT007', patient:'Tariq Mehmood', patientId:'P005', doctor:'Dr. Hassan Raza',    date:'2025-05-12', time:'11:00 AM', type:'OPD',       status:'Pending',      reason:'Persistent Headache' },
  { id:'APT008', patient:'Nasreen Begum', patientId:'P008', doctor:'Dr. Hassan Raza',    date:'2025-05-08', time:'3:00 PM',  type:'OPD',       status:'Completed',    reason:'Post-op Follow-up' },
  { id:'APT009', patient:'Umar Daraz',    patientId:'P009', doctor:'Dr. Zainab Khattak', date:'2025-05-13', time:'9:00 AM',  type:'OPD',       status:'Confirmed',    reason:'Child Vaccination' },
  { id:'APT010', patient:'Hina Yousaf',   patientId:'P010', doctor:'Dr. Bilal Siddiqui', date:'2025-05-13', time:'10:00 AM', type:'OPD',       status:'Pending',      reason:'Back Pain' },
];

export const BILLS = [
  { id:'BL001', patient:'Ahmed Khan',    patientId:'P001', amount:5500,  paid:5500,  status:'Paid',    date:'2025-05-08', type:'OPD', items:[{desc:'Consultation',qty:1,rate:2500,total:2500},{desc:'ECG',qty:1,rate:1500,total:1500},{desc:'Medicines',qty:1,rate:1500,total:1500}] },
  { id:'BL002', patient:'Fatima Bibi',   patientId:'P002', amount:3200,  paid:1500,  status:'Partial', date:'2025-05-07', type:'OPD', items:[{desc:'Consultation',qty:1,rate:1500,total:1500},{desc:'CBC Test',qty:1,rate:800,total:800},{desc:'Medicines',qty:1,rate:900,total:900}] },
  { id:'BL003', patient:'Muhammad Ali',  patientId:'P003', amount:45000, paid:0,     status:'Pending', date:'2025-05-05', type:'IPD', items:[{desc:'IPD Charges (5 days)',qty:5,rate:5000,total:25000},{desc:'Surgey OT Charges',qty:1,rate:15000,total:15000},{desc:'Medicines',qty:1,rate:5000,total:5000}] },
  { id:'BL004', patient:'Kiran Naz',     patientId:'P004', amount:2800,  paid:2800,  status:'Paid',    date:'2025-05-09', type:'OPD', items:[{desc:'Consultation',qty:1,rate:2000,total:2000},{desc:'Ultrasound',qty:1,rate:800,total:800}] },
  { id:'BL005', patient:'Sana Gul',      patientId:'P006', amount:1800,  paid:0,     status:'Pending', date:'2025-05-06', type:'OPD', items:[{desc:'Consultation',qty:1,rate:1500,total:1500},{desc:'Blood Sugar Test',qty:1,rate:300,total:300}] },
  { id:'BL006', patient:'Rahim Shah',    patientId:'P007', amount:8500,  paid:4000,  status:'Partial', date:'2025-05-06', type:'IPD', items:[{desc:'IPD Charges (2 days)',qty:2,rate:3000,total:6000},{desc:'X-Ray',qty:1,rate:1200,total:1200},{desc:'Medicines',qty:1,rate:1300,total:1300}] },
];

export const MEDICINES = [
  { id:'MED001', name:'Paracetamol 500mg',  generic:'Acetaminophen',  category:'Analgesic',    stock:450, threshold:100, price:5,  expiry:'2026-12-31', batch:'B2024001', supplier:'Mega Pharma' },
  { id:'MED002', name:'Amoxicillin 500mg',  generic:'Amoxicillin',    category:'Antibiotic',   stock:38,  threshold:50,  price:15, expiry:'2025-08-30', batch:'B2023045', supplier:'IBL Pharma' },
  { id:'MED003', name:'Metformin 500mg',    generic:'Metformin HCl',  category:'Antidiabetic', stock:280, threshold:80,  price:8,  expiry:'2026-06-30', batch:'B2024012', supplier:'CCL Pharma' },
  { id:'MED004', name:'Atorvastatin 20mg',  generic:'Atorvastatin',   category:'Statin',       stock:165, threshold:60,  price:22, expiry:'2026-09-15', batch:'B2024008', supplier:'Getz Pharma' },
  { id:'MED005', name:'Omeprazole 20mg',    generic:'Omeprazole',     category:'PPI',          stock:22,  threshold:50,  price:12, expiry:'2025-10-31', batch:'B2023078', supplier:'Highnoon' },
  { id:'MED006', name:'Amlodipine 5mg',     generic:'Amlodipine',     category:'CCB',          stock:195, threshold:70,  price:18, expiry:'2026-11-30', batch:'B2024015', supplier:'Sanofi' },
  { id:'MED007', name:'Diclofenac 50mg',    generic:'Diclofenac Na',  category:'NSAID',        stock:320, threshold:80,  price:10, expiry:'2026-04-30', batch:'B2024020', supplier:'Mega Pharma' },
  { id:'MED008', name:'Pantoprazole 40mg',  generic:'Pantoprazole',   category:'PPI',          stock:45,  threshold:50,  price:25, expiry:'2025-12-31', batch:'B2024003', supplier:'Abbott' },
  { id:'MED009', name:'Ciprofloxacin 500mg',generic:'Ciprofloxacin',  category:'Antibiotic',   stock:110, threshold:60,  price:20, expiry:'2026-08-15', batch:'B2024025', supplier:'IBL Pharma' },
  { id:'MED010', name:'Enalapril 5mg',      generic:'Enalapril',      category:'ACE Inhibitor',stock:88,  threshold:50,  price:14, expiry:'2026-07-31', batch:'B2024018', supplier:'CCL Pharma' },
];

export const LAB_TESTS = [
  { id:'LB001', name:'Complete Blood Count (CBC)',  category:'Hematology',    price:800,  tat:'2 hrs',      pending:3 },
  { id:'LB002', name:'Blood Sugar Fasting',         category:'Biochemistry',  price:300,  tat:'1 hr',       pending:5 },
  { id:'LB003', name:'Liver Function Tests (LFT)',  category:'Biochemistry',  price:1500, tat:'4 hrs',      pending:1 },
  { id:'LB004', name:'Thyroid Function Tests',      category:'Endocrinology', price:2000, tat:'6 hrs',      pending:2 },
  { id:'LB005', name:'Urine Complete Examination',  category:'Microbiology',  price:400,  tat:'1 hr',       pending:4 },
  { id:'LB006', name:'Echocardiography',            category:'Cardiology',    price:4500, tat:'Same day',   pending:1 },
  { id:'LB007', name:'Chest X-Ray',                 category:'Radiology',     price:1200, tat:'30 min',     pending:2 },
  { id:'LB008', name:'Abdominal Ultrasound',        category:'Radiology',     price:2500, tat:'30 min',     pending:0 },
  { id:'LB009', name:'HbA1c',                       category:'Biochemistry',  price:1200, tat:'3 hrs',      pending:2 },
  { id:'LB010', name:'Lipid Profile',               category:'Biochemistry',  price:1000, tat:'2 hrs',      pending:1 },
];

export const BEDS = [
  { id:'ICU-01', ward:'ICU',      status:'Occupied',    patient:'Tariq Mehmood', since:'2025-05-05' },
  { id:'ICU-02', ward:'ICU',      status:'Occupied',    patient:'Muhammad Ali',  since:'2025-05-06' },
  { id:'ICU-03', ward:'ICU',      status:'Available',   patient:null, since:null },
  { id:'ICU-04', ward:'ICU',      status:'Maintenance', patient:null, since:null },
  { id:'GEN-01', ward:'General',  status:'Occupied',    patient:'Nasreen Begum', since:'2025-05-03' },
  { id:'GEN-02', ward:'General',  status:'Available',   patient:null, since:null },
  { id:'GEN-03', ward:'General',  status:'Available',   patient:null, since:null },
  { id:'GEN-04', ward:'General',  status:'Occupied',    patient:'Sana Gul',      since:'2025-05-07' },
  { id:'GEN-05', ward:'General',  status:'Available',   patient:null, since:null },
  { id:'GEN-06', ward:'General',  status:'Available',   patient:null, since:null },
  { id:'PVT-01', ward:'Private',  status:'Occupied',    patient:'Ahmed Khan',    since:'2025-05-08' },
  { id:'PVT-02', ward:'Private',  status:'Available',   patient:null, since:null },
  { id:'PVT-03', ward:'Private',  status:'Available',   patient:null, since:null },
  { id:'SPV-01', ward:'Semi-Pvt', status:'Occupied',    patient:'Rahim Shah',    since:'2025-05-06' },
  { id:'SPV-02', ward:'Semi-Pvt', status:'Available',   patient:null, since:null },
  { id:'SPV-03', ward:'Semi-Pvt', status:'Available',   patient:null, since:null },
];

export const STAFF = [
  { id:'ST001', name:'Farah Naz',     role:'Receptionist',   dept:'OPD',          salary:35000, status:'Active',   joined:'2022-01-15', phone:'+92-300-1000001' },
  { id:'ST002', name:'Usman Ali',     role:'Lab Technician', dept:'Laboratory',   salary:42000, status:'Active',   joined:'2021-06-01', phone:'+92-311-2000002' },
  { id:'ST003', name:'Rabia Khan',    role:'Pharmacist',     dept:'Pharmacy',     salary:48000, status:'Active',   joined:'2020-03-10', phone:'+92-333-3000003' },
  { id:'ST004', name:'Shahzad Baig',  role:'Nurse',          dept:'ICU',          salary:38000, status:'Active',   joined:'2023-02-20', phone:'+92-321-4000004' },
  { id:'ST005', name:'Hina Butt',     role:'Accountant',     dept:'Finance',      salary:52000, status:'Active',   joined:'2019-11-05', phone:'+92-345-5000005' },
  { id:'ST006', name:'Adnan Malik',   role:'Nurse',          dept:'General Ward', salary:36000, status:'On Leave', joined:'2022-08-15', phone:'+92-300-6000006' },
  { id:'ST007', name:'Zara Hussain',  role:'Receptionist',   dept:'OPD',          salary:34000, status:'Active',   joined:'2023-05-01', phone:'+92-311-7000007' },
  { id:'ST008', name:'Babar Azam',    role:'Lab Technician', dept:'Laboratory',   salary:40000, status:'Active',   joined:'2021-09-15', phone:'+92-333-8000008' },
];

// ── Chart data ──────────────────────────────────────────────────────
export const REVENUE_DATA = [
  { month:'Jan', revenue:850,  expenses:420 }, { month:'Feb', revenue:920,  expenses:450 },
  { month:'Mar', revenue:780,  expenses:400 }, { month:'Apr', revenue:1050, expenses:480 },
  { month:'May', revenue:1180, expenses:510 }, { month:'Jun', revenue:1320, expenses:540 },
  { month:'Jul', revenue:1240, expenses:520 }, { month:'Aug', revenue:1420, expenses:560 },
  { month:'Sep', revenue:1380, expenses:545 }, { month:'Oct', revenue:1560, expenses:590 },
  { month:'Nov', revenue:1490, expenses:575 }, { month:'Dec', revenue:1720, expenses:620 },
];

export const APPT_WEEK = [
  { day:'Mon', scheduled:24, completed:22, cancelled:2 },
  { day:'Tue', scheduled:31, completed:28, cancelled:3 },
  { day:'Wed', scheduled:27, completed:25, cancelled:2 },
  { day:'Thu', scheduled:38, completed:35, cancelled:3 },
  { day:'Fri', scheduled:29, completed:26, cancelled:3 },
  { day:'Sat', scheduled:42, completed:39, cancelled:3 },
  { day:'Sun', scheduled:15, completed:14, cancelled:1 },
];

export const DEPT_DATA = [
  { name:'Cardiology', value:28, color:'#0A6E6E' },
  { name:'General',    value:35, color:'#059669' },
  { name:'Gynecology', value:18, color:'#F59E0B' },
  { name:'Neurology',  value:10, color:'#2563EB' },
  { name:'Pediatrics', value:9,  color:'#7C3AED' },
];

// ── Auth credentials (demo only — use backend in production) ────────
export const DEMO_CREDS = {
  admin:     { password:'admin123',  name:'Admin User',    email:'admin@carenexus.pk' },
  doctor:    { password:'doc123',    name:'Dr. Sarah Malik', email:'doctor@carenexus.pk' },
  reception: { password:'rec123',    name:'Farah Naz',     email:'reception@carenexus.pk' },
  pharmacy:  { password:'pharm123',  name:'Rabia Khan',    email:'pharmacy@carenexus.pk' },
  lab:       { password:'lab123',    name:'Usman Ali',     email:'lab@carenexus.pk' },
};

export const NAV_ITEMS = [
  { key:'dashboard',    label:'Dashboard',    group:'main'    },
  { key:'patients',     label:'Patients',     group:'main'    },
  { key:'appointments', label:'Appointments', group:'main'    },
  { key:'doctors',      label:'Doctors',      group:'main'    },
  { key:'billing',      label:'Billing',      group:'finance' },
  { key:'pharmacy',     label:'Pharmacy',     group:'clinical'},
  { key:'laboratory',   label:'Laboratory',   group:'clinical'},
  { key:'wards',        label:'Wards & Beds', group:'clinical'},
  { key:'staff',        label:'Staff (HR)',   group:'admin'   },
  { key:'reports',      label:'Reports',      group:'admin'   },
  { key:'settings',     label:'Settings',     group:'admin'   },
];

export const ROLES = [
  { key:'admin',     label:'Administrator',  color:'#0A6E6E' },
  { key:'doctor',    label:'Doctor',         color:'#2563EB' },
  { key:'reception', label:'Receptionist',   color:'#059669' },
  { key:'pharmacy',  label:'Pharmacist',     color:'#D97706' },
  { key:'lab',       label:'Lab Technician', color:'#7C3AED' },
];
