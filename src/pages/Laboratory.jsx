// ─────────────────────────────────────────────
//  CARENEXUS HMS — Laboratory Page
// ─────────────────────────────────────────────
import { useState, useMemo } from 'react';
import { FlaskConical, Clock, CheckCircle2, Plus, Activity, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import { C } from '../constants/colors.js';
import { LAB_TESTS } from '../constants/data.js';
import { fmtDate } from '../utils/helpers.js';
import {
  Card, PageHeader, SearchBar, Badge, Table,
  Btn, Modal, Field, FormFooter, SectionTitle, StatCard,
} from '../components/shared/index.jsx';
import { useStore } from '../store/useStore.js';

// Sample lab results (static for demo)
const LAB_RESULTS = [
  { id:'LR001', patient:'Ahmed Khan',    test:'Complete Blood Count', orderedBy:'Dr. Sarah Malik',   date:'2025-05-09', status:'Completed', result:'Normal',   value:'All within range' },
  { id:'LR002', patient:'Fatima Bibi',   test:'Blood Sugar Fasting',  orderedBy:'Dr. Imran Qureshi', date:'2025-05-09', status:'Pending',   result:'—',        value:'—' },
  { id:'LR003', patient:'Muhammad Ali',  test:'Liver Function Tests', orderedBy:'Dr. Ayesha Rauf',   date:'2025-05-08', status:'In Progress',result:'—',        value:'—' },
  { id:'LR004', patient:'Kiran Naz',     test:'Thyroid Function',     orderedBy:'Dr. Sarah Malik',   date:'2025-05-07', status:'Completed', result:'Abnormal', value:'TSH elevated (8.2)' },
  { id:'LR005', patient:'Tariq Mehmood', test:'Chest X-Ray',         orderedBy:'Dr. Hassan Raza',   date:'2025-05-08', status:'Completed', result:'Abnormal', value:'Consolidation in right lower lobe' },
  { id:'LR006', patient:'Sana Gul',      test:'HbA1c',               orderedBy:'Dr. Imran Qureshi', date:'2025-05-06', status:'Pending',   result:'—',        value:'—' },
  { id:'LR007', patient:'Rahim Shah',    test:'Urine Examination',   orderedBy:'Dr. Ayesha Rauf',   date:'2025-05-05', status:'Completed', result:'Normal',   value:'No abnormalities' },
];

export default function Laboratory() {
  const { patients, doctors } = useStore();
  const [search, setSearch]   = useState('');
  const [assignModal, setAssignModal] = useState(false);
  const [form, setForm]       = useState({ patient:'', test:'', doctor:'', date: new Date().toISOString().slice(0,10) });
  const sf = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const filteredTests = useMemo(() => LAB_TESTS.filter((t) => {
    const q = search.toLowerCase();
    return !q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
  }), [search]);

  const totalPending = LAB_TESTS.reduce((s, t) => s + t.pending, 0);
  const cats = [...new Set(LAB_TESTS.map((t) => t.category))];

  const assignTest = () => {
    if (!form.patient || !form.test) { toast.error('Patient and Test are required.'); return; }
    toast.success(`Test assigned to ${form.patient}!`);
    setAssignModal(false);
    setForm({ patient:'', test:'', doctor:'', date: new Date().toISOString().slice(0,10) });
  };

  return (
    <div>
      <PageHeader
        title="Laboratory Management"
        sub="Test catalog, assignments and results"
        action={<Btn variant="primary" icon={Plus} onClick={() => setAssignModal(true)}>Assign Test</Btn>}
      />

      {/* KPI */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(170px,1fr))', gap:14, marginBottom:18 }}>
        <StatCard label="Tests in Catalog"  value={String(LAB_TESTS.length)} icon={FlaskConical}  color={C.primary} />
        <StatCard label="Pending Results"   value={String(totalPending)}     icon={Clock}          color={C.warning} sub="awaiting entry" />
        <StatCard label="Departments"       value={String(cats.length)}      icon={Activity}       color={C.info} />
        <StatCard label="Completed Today"   value="24"                       icon={CheckCircle2}   color={C.success} trend="+6" trendUp />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:14, marginBottom:14 }}>
        {/* Test catalog */}
        <Card pad="0">
          <div style={{ padding:'14px 18px', borderBottom:`1px solid ${C.borderLt}`, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <SectionTitle>Test Catalog</SectionTitle>
            <SearchBar value={search} onChange={setSearch} placeholder="Search tests…" />
          </div>
          <Table
            cols={[
              { key:'name',     label:'Test Name',  render:(r)=>(
                <div>
                  <div style={{ fontWeight:700, fontSize:12 }}>{r.name}</div>
                  <div style={{ fontSize:10, color:C.textLight }}>{r.category}</div>
                </div>
              )},
              { key:'price',    label:'Price',      render:(r)=><span style={{ fontWeight:600 }}>Rs. {r.price}</span> },
              { key:'tat',      label:'TAT' },
              { key:'pending',  label:'Pending',    render:(r)=>r.pending>0
                ? <span style={{ background:C.warningBg, color:C.warning, padding:'2px 8px', borderRadius:20, fontSize:11, fontWeight:700 }}>{r.pending}</span>
                : <span style={{ color:C.textMuted }}>—</span>
              },
            ]}
            rows={filteredTests}
          />
        </Card>

        {/* By department */}
        <Card>
          <SectionTitle>By Department</SectionTitle>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {cats.map((cat) => {
              const tests   = LAB_TESTS.filter((t) => t.category === cat);
              const pending = tests.reduce((s, t) => s + t.pending, 0);
              return (
                <div key={cat} style={{ background:C.bg, borderRadius:8, padding:'11px 13px' }}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                    <span style={{ fontWeight:700, fontSize:12, color:C.text }}>{cat}</span>
                    {pending > 0 && (
                      <span style={{ fontSize:11, background:C.warningBg, color:C.warning, padding:'1px 7px', borderRadius:20, fontWeight:700 }}>
                        {pending} pending
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize:11, color:C.textLight, marginBottom:7 }}>{tests.length} test(s)</div>
                  <div style={{ height:4, background:C.borderLt, borderRadius:2 }}>
                    <div style={{ height:4, background:C.primary, borderRadius:2, width:`${(tests.length/LAB_TESTS.length)*100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Recent results */}
      <Card pad="0">
        <div style={{ padding:'14px 18px', borderBottom:`1px solid ${C.borderLt}` }}>
          <SectionTitle>Recent Lab Results</SectionTitle>
        </div>
        <Table
          cols={[
            { key:'id',        label:'ID',          render:(r)=><span style={{ fontFamily:'monospace',fontSize:10,color:C.primary,fontWeight:700 }}>{r.id}</span> },
            { key:'patient',   label:'Patient',     render:(r)=><span style={{ fontWeight:600 }}>{r.patient}</span> },
            { key:'test',      label:'Test',        render:(r)=><span style={{ fontSize:12 }}>{r.test}</span> },
            { key:'orderedBy', label:'Ordered By',  render:(r)=><span style={{ fontSize:12 }}>{r.orderedBy}</span> },
            { key:'date',      label:'Date',        render:(r)=>fmtDate(r.date) },
            { key:'status',    label:'Status',      render:(r)=><Badge label={r.status} /> },
            { key:'result',    label:'Result',      render:(r)=>r.result!=='—'?<Badge label={r.result} />:<span style={{ color:C.textMuted }}>—</span> },
            { key:'actions',   label:'',            render:(r)=>r.status==='Completed'
              ? <Btn size="sm" variant="secondary" icon={Download}>Report</Btn>
              : null
            },
          ]}
          rows={LAB_RESULTS}
        />
      </Card>

      {/* Assign Test Modal */}
      <Modal open={assignModal} onClose={() => setAssignModal(false)} title="Assign Lab Test" width={460}>
        <div style={{ display:'flex', flexDirection:'column', gap:13 }}>
          <Field label="Patient" value={form.patient} onChange={(v)=>sf('patient',v)} options={patients.map(p=>p.name)} required />
          <Field label="Test"    value={form.test}    onChange={(v)=>sf('test',v)}    options={LAB_TESTS.map(t=>t.name)} required />
          <Field label="Ordered By" value={form.doctor} onChange={(v)=>sf('doctor',v)} options={doctors.map(d=>d.name)} />
          <Field label="Date"    value={form.date}    onChange={(v)=>sf('date',v)}    type="date" required />
        </div>
        <FormFooter onCancel={() => setAssignModal(false)} onSave={assignTest} saveLabel="Assign Test" />
      </Modal>
    </div>
  );
}
