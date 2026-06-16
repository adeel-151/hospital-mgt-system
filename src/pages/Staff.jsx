// ─────────────────────────────────────────────
//  CARENEXUS HMS — Staff (HR) Page
// ─────────────────────────────────────────────
import { useState, useMemo } from 'react';
import { UserPlus, Edit2, Trash2, Users, CheckCircle2, Clock, Wallet } from 'lucide-react';
import toast from 'react-hot-toast';
import { C } from '../constants/colors.js';
import { useStore } from '../store/useStore.js';
import { fmtCurrency, fmtDate, padId } from '../utils/helpers.js';
import {
  Card, PageHeader, SearchBar, Badge, Avatar, Table,
  Btn, Modal, Confirm, Field, FormFooter, SectionTitle, StatCard,
} from '../components/shared/index.jsx';

const ROLES    = ['Receptionist','Lab Technician','Pharmacist','Nurse','Accountant','Administrator','Security'];
const DEPTS    = ['OPD','Laboratory','Pharmacy','ICU','General Ward','Finance','Administration','Emergency'];
const STATUSES = ['Active','On Leave','Inactive'];

export default function Staff() {
  const { staff, addStaff, updateStaff, deleteStaff } = useStore();
  const [search, setSearch]   = useState('');
  const [fRole, setFRole]     = useState('');
  const [modal, setModal]     = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm]       = useState({});
  const sf = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const filtered = useMemo(() => staff.filter((s) => {
    const q = search.toLowerCase();
    const mQ = !q || s.name.toLowerCase().includes(q) || s.role.toLowerCase().includes(q) || s.dept.toLowerCase().includes(q);
    const mR = !fRole || s.role === fRole;
    return mQ && mR;
  }), [staff, search, fRole]);

  const totalPayroll = staff.filter((s) => s.status === 'Active').reduce((t, s) => t + s.salary, 0);

  const openAdd = () => {
    setForm({ id:`ST${padId(staff.length+1)}`, name:'', role:'', dept:'', salary:'', status:'Active', joined: new Date().toISOString().slice(0,10), phone:'' });
    setModal('add');
  };
  const openEdit = (s) => { setForm({ ...s }); setModal('edit'); };

  const save = () => {
    if (!form.name.trim() || !form.role || !form.dept) {
      toast.error('Name, Role and Department are required.');
      return;
    }
    const member = { ...form, salary: Number(form.salary) };
    if (modal === 'add') { addStaff(member); toast.success('Staff member added!'); }
    else { updateStaff(member); toast.success('Staff updated!'); }
    setModal(null);
  };
  const del = (id) => { deleteStaff(id); toast.success('Staff member removed.'); };

  return (
    <div>
      <PageHeader
        title="Staff Management (HR)"
        sub={`${staff.length} staff members`}
        action={<Btn variant="primary" icon={UserPlus} onClick={openAdd}>Add Staff</Btn>}
      />

      {/* KPI */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(170px,1fr))', gap:14, marginBottom:18 }}>
        <StatCard label="Total Staff"     value={String(staff.length)}                                          icon={Users}        color={C.primary} />
        <StatCard label="Active"          value={String(staff.filter((s)=>s.status==='Active').length)}         icon={CheckCircle2}  color={C.success} />
        <StatCard label="On Leave"        value={String(staff.filter((s)=>s.status==='On Leave').length)}       icon={Clock}         color={C.warning} />
        <StatCard label="Monthly Payroll" value={`Rs.${(totalPayroll/1000).toFixed(0)}K`}                      icon={Wallet}        color={C.info}    sub="active staff" />
      </div>

      {/* Filters */}
      <Card style={{ marginBottom:14 }} pad="12px 16px">
        <div style={{ display:'flex', gap:12, alignItems:'center', flexWrap:'wrap' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search by name, role or department…" />
          <select
            value={fRole} onChange={(e) => setFRole(e.target.value)}
            style={{ padding:'8px 12px', borderRadius:8, border:`1px solid ${C.border}`, fontSize:13, color:C.text, background:'#fff', outline:'none', fontFamily:'inherit' }}
          >
            <option value="">All Roles</option>
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
          <span style={{ fontSize:11, color:C.textLight }}>{filtered.length} result(s)</span>
        </div>
      </Card>

      <Card pad="0">
        <div style={{ padding:'14px 18px', borderBottom:`1px solid ${C.borderLt}` }}>
          <SectionTitle>Staff Directory</SectionTitle>
        </div>
        <Table
          cols={[
            { key:'id',      label:'ID',          render:(r)=><span style={{ fontFamily:'monospace',fontSize:10,color:C.primary,fontWeight:700 }}>{r.id}</span> },
            { key:'name',    label:'Name',         render:(r)=>(
              <div style={{ display:'flex',alignItems:'center',gap:9 }}>
                <Avatar name={r.name} size={32} />
                <div>
                  <div style={{ fontWeight:700,fontSize:12 }}>{r.name}</div>
                  <div style={{ fontSize:11,color:C.textLight }}>{r.phone}</div>
                </div>
              </div>
            )},
            { key:'role',    label:'Role',         render:(r)=><span style={{ fontWeight:600,fontSize:12 }}>{r.role}</span> },
            { key:'dept',    label:'Department',   render:(r)=><span style={{ fontSize:12 }}>{r.dept}</span> },
            { key:'salary',  label:'Salary',       render:(r)=><span style={{ fontWeight:700 }}>{fmtCurrency(r.salary)}</span> },
            { key:'joined',  label:'Joined',       render:(r)=>fmtDate(r.joined) },
            { key:'status',  label:'Status',       render:(r)=><Badge label={r.status} /> },
            { key:'actions', label:'',             render:(r)=>(
              <div style={{ display:'flex',gap:5 }}>
                <Btn size="sm" variant="ghost" icon={Edit2}  onClick={()=>openEdit(r)} />
                <Btn size="sm" variant="ghost" icon={Trash2} onClick={()=>setConfirmId(r.id)} style={{ color:C.danger }} />
              </div>
            )},
          ]}
          rows={filtered}
          emptyMsg="No staff members found."
        />
      </Card>

      <Modal open={!!modal} onClose={()=>setModal(null)} title={modal==='add'?'Add Staff Member':'Edit Staff'} width={520}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:13 }}>
          <div style={{ gridColumn:'1/-1' }}>
            <Field label="Full Name" value={form.name||''} onChange={v=>sf('name',v)} placeholder="Full name" required />
          </div>
          <Field label="Role"           value={form.role||''}   onChange={v=>sf('role',v)}   options={ROLES}    required />
          <Field label="Department"     value={form.dept||''}   onChange={v=>sf('dept',v)}   options={DEPTS}    required />
          <Field label="Salary (Rs.)"   value={String(form.salary||'')} onChange={v=>sf('salary',v)} type="number" required />
          <Field label="Status"         value={form.status||''} onChange={v=>sf('status',v)} options={STATUSES} required />
          <div style={{ gridColumn:'1/-1' }}>
            <Field label="Phone Number" value={form.phone||''} onChange={v=>sf('phone',v)} placeholder="+92-300-0000000" />
          </div>
          <div style={{ gridColumn:'1/-1' }}>
            <Field label="Date Joined" value={form.joined||''} onChange={v=>sf('joined',v)} type="date" />
          </div>
        </div>
        <FormFooter onCancel={()=>setModal(null)} onSave={save} saveLabel={modal==='add'?'Add Staff':'Save Changes'} />
      </Modal>

      <Confirm open={!!confirmId} onClose={()=>setConfirmId(null)} onConfirm={()=>del(confirmId)} message="Remove this staff member from the system?" />
    </div>
  );
}
