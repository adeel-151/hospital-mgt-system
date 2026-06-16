import { useState } from 'react';
import { Plus, Edit2, Trash2, Phone, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import { C } from '../constants/colors.js';
import { useStore } from '../store/useStore.js';
import { fmtCurrency, padId } from '../utils/helpers.js';
import { Card, PageHeader, SearchBar, Btn, Modal, Confirm, Field, FormFooter, Avatar } from '../components/shared/index.jsx';

const SPECS = ['Cardiology','General Medicine','Gynecology','Neurology','Pediatrics','Orthopedics','Dermatology','Psychiatry','ENT','Ophthalmology'];
const STATUS_COLOR = { Available: C.success, Busy: C.warning, 'On Leave': C.danger };

export default function Doctors() {
  const { doctors, addDoctor, updateDoctor, deleteDoctor } = useStore();
  const [search, setSearch] = useState('');
  const [modal, setModal]   = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm]     = useState({});
  const sf = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const filtered = doctors.filter((d) => {
    const q = search.toLowerCase();
    return !q || d.name.toLowerCase().includes(q) || d.spec.toLowerCase().includes(q);
  });

  const openAdd  = () => { setForm({ id:`D${padId(doctors.length+1)}`, name:'', spec:'', qual:'', fee:'', patients:0, rating:4.5, status:'Available', exp:'', phone:'', schedule:'' }); setModal('add'); };
  const openEdit = (d) => { setForm({...d}); setModal('edit'); };
  const save = () => {
    if (!form.name.trim() || !form.spec) { toast.error('Name and Specialization required.'); return; }
    const doc = { ...form, fee: Number(form.fee), rating: Number(form.rating) };
    if (modal === 'add') { addDoctor(doc); toast.success('Doctor added!'); }
    else { updateDoctor(doc); toast.success('Doctor updated!'); }
    setModal(null);
  };
  const del = (id) => { deleteDoctor(id); toast.success('Doctor removed.'); };

  return (
    <div>
      <PageHeader title="Doctor Management" sub={`${doctors.length} doctors`} action={<Btn variant="primary" icon={Plus} onClick={openAdd}>Add Doctor</Btn>} />
      <Card style={{ marginBottom: 14 }} pad="12px 16px">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or specialization…" />
      </Card>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(275px, 1fr))', gap: 14 }}>
        {filtered.map((d) => (
          <Card key={d.id} hover>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
              <div style={{ display:'flex', gap:10, alignItems:'center' }}>
                <Avatar name={d.name} size={46} />
                <div>
                  <div style={{ fontWeight:800, fontSize:13, color:C.text }}>{d.name}</div>
                  <div style={{ fontSize:12, color:C.primary, fontWeight:600 }}>{d.spec}</div>
                </div>
              </div>
              <div style={{ display:'flex', gap:4 }}>
                <Btn size="sm" variant="ghost" icon={Edit2} onClick={() => openEdit(d)} />
                <Btn size="sm" variant="ghost" icon={Trash2} onClick={() => setConfirmId(d.id)} style={{ color:C.danger }} />
              </div>
            </div>
            <div style={{ fontSize:11, color:C.textMid, marginBottom:12 }}>{d.qual}</div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginBottom:12 }}>
              {[['Patients', d.patients], ['Experience', d.exp], ['Fee', fmtCurrency(d.fee)], ['Rating', `★ ${d.rating}`]].map(([k,v]) => (
                <div key={k} style={{ background:C.bg, borderRadius:7, padding:'7px 9px' }}>
                  <div style={{ fontSize:10, color:C.textLight, textTransform:'uppercase', letterSpacing:'0.5px' }}>{k}</div>
                  <div style={{ fontSize:12, fontWeight:700, color:k==='Rating'?C.warning:C.text, marginTop:2 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <div style={{ display:'flex', alignItems:'center', gap:5, fontSize:11, color:C.textMid }}>
                <Phone size={11} color={C.textLight} /> {d.phone}
              </div>
              <span style={{ background:`${STATUS_COLOR[d.status]}20`, color:STATUS_COLOR[d.status], padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:700 }}>
                ● {d.status}
              </span>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={!!modal} onClose={() => setModal(null)} title={modal==='add'?'Add Doctor':'Edit Doctor'} width={520}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:13 }}>
          <div style={{ gridColumn:'1/-1' }}><Field label="Full Name (with Dr.)" value={form.name||''} onChange={v=>sf('name',v)} placeholder="Dr. Full Name" required /></div>
          <Field label="Specialization" value={form.spec||''} onChange={v=>sf('spec',v)} options={SPECS} required />
          <Field label="Experience" value={form.exp||''} onChange={v=>sf('exp',v)} placeholder="e.g. 10 yrs" />
          <div style={{ gridColumn:'1/-1' }}><Field label="Qualification" value={form.qual||''} onChange={v=>sf('qual',v)} placeholder="MBBS, FCPS…" /></div>
          <Field label="Consultation Fee (Rs.)" value={String(form.fee||'')} onChange={v=>sf('fee',v)} type="number" required />
          <Field label="Status" value={form.status||''} onChange={v=>sf('status',v)} options={['Available','Busy','On Leave']} required />
          <div style={{ gridColumn:'1/-1' }}><Field label="Phone" value={form.phone||''} onChange={v=>sf('phone',v)} placeholder="+92-300-0000000" /></div>
          <div style={{ gridColumn:'1/-1' }}><Field label="Schedule" value={form.schedule||''} onChange={v=>sf('schedule',v)} placeholder="Mon-Fri 9AM-2PM" /></div>
        </div>
        <FormFooter onCancel={() => setModal(null)} onSave={save} saveLabel={modal==='add'?'Add Doctor':'Save Changes'} />
      </Modal>
      <Confirm open={!!confirmId} onClose={() => setConfirmId(null)} onConfirm={() => del(confirmId)} message="Delete this doctor profile? This action cannot be undone." />
    </div>
  );
}
