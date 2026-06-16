// ─────────────────────────────────────────────
//  CARENEXUS HMS — Appointments Page
// ─────────────────────────────────────────────
import { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { C } from '../constants/colors.js';
import { useStore } from '../store/useStore.js';
import { fmtDate, padId } from '../utils/helpers.js';
import {
  Card, PageHeader, SearchBar, Badge, Avatar, Table,
  Btn, Modal, Confirm, Field, FormFooter, SectionTitle,
} from '../components/shared/index.jsx';

const STATUSES = ['Confirmed', 'Waiting', 'Pending', 'In Progress', 'Completed'];
const TYPES    = ['OPD', 'Emergency', 'IPD'];
const TIMES    = ['8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM'];

export default function Appointments() {
  const { appointments, patients, doctors, addAppointment, updateAppointment, deleteAppointment } = useStore();
  const [search, setSearch]   = useState('');
  const [fStatus, setFStatus] = useState('');
  const [modal, setModal]     = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm]       = useState({});
  const sf = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const filtered = useMemo(() => appointments.filter((a) => {
    const q = search.toLowerCase();
    const mQ = !q || a.patient.toLowerCase().includes(q) || a.doctor.toLowerCase().includes(q) || a.id.toLowerCase().includes(q);
    const mS = !fStatus || a.status === fStatus;
    return mQ && mS;
  }), [appointments, search, fStatus]);

  const openAdd = () => {
    setForm({
      id: `APT${padId(appointments.length + 1)}`,
      patient: '', doctor: '',
      date: new Date().toISOString().slice(0, 10),
      time: '10:00 AM', type: 'OPD', status: 'Confirmed', reason: '',
    });
    setModal('add');
  };
  const openEdit = (a) => { setForm({ ...a }); setModal('edit'); };

  const save = () => {
    if (!form.patient || !form.doctor || !form.date) {
      toast.error('Patient, Doctor and Date are required.');
      return;
    }
    if (modal === 'add') { addAppointment(form); toast.success('Appointment booked!'); }
    else { updateAppointment(form); toast.success('Appointment updated!'); }
    setModal(null);
  };
  const del = (id) => { deleteAppointment(id); toast.success('Appointment cancelled.'); };

  return (
    <div>
      <PageHeader
        title="Appointment Scheduling"
        sub={`${appointments.length} total appointments`}
        action={<Btn variant="primary" icon={Plus} onClick={openAdd}>New Appointment</Btn>}
      />

      {/* Status counters */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10, marginBottom: 16 }}>
        {STATUSES.map((s) => (
          <div
            key={s}
            onClick={() => setFStatus(fStatus === s ? '' : s)}
            style={{
              background: fStatus === s ? `${C.primary}15` : C.card,
              border: `1px solid ${fStatus === s ? C.primary : C.borderLt}`,
              borderRadius: 10, padding: '10px 12px', cursor: 'pointer', transition: 'all 0.15s',
            }}
          >
            <div style={{ fontSize: 10, color: C.textLight, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.4px' }}>{s}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: fStatus === s ? C.primary : C.text, marginTop: 3 }}>
              {appointments.filter((a) => a.status === s).length}
            </div>
          </div>
        ))}
      </div>

      {/* Search / filter bar */}
      <Card style={{ marginBottom: 14 }} pad="12px 16px">
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search patient, doctor or appointment ID…" />
          {fStatus && (
            <Btn size="sm" variant="secondary" icon={X} onClick={() => setFStatus('')}>
              Clear: {fStatus}
            </Btn>
          )}
          <span style={{ fontSize: 11, color: C.textLight }}>{filtered.length} result(s)</span>
        </div>
      </Card>

      <Card pad="0">
        <div style={{ padding: '14px 18px', borderBottom: `1px solid ${C.borderLt}` }}>
          <SectionTitle>Appointment List</SectionTitle>
        </div>
        <Table
          cols={[
            { key: 'id',      label: 'ID',         render: (r) => <span style={{ fontFamily:'monospace', fontSize:11, color:C.primary, fontWeight:700 }}>{r.id}</span> },
            { key: 'patient', label: 'Patient',     render: (r) => (
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <Avatar name={r.patient} size={28} />
                <span style={{ fontWeight:600 }}>{r.patient}</span>
              </div>
            )},
            { key: 'doctor',  label: 'Doctor',      render: (r) => <span style={{ fontSize:12 }}>{r.doctor}</span> },
            { key: 'date',    label: 'Date / Time',  render: (r) => (
              <div>
                <div style={{ fontWeight:600 }}>{fmtDate(r.date)}</div>
                <div style={{ fontSize:11, color:C.textLight }}>{r.time}</div>
              </div>
            )},
            { key: 'type',    label: 'Type',         render: (r) => <Badge label={r.type} /> },
            { key: 'status',  label: 'Status',       render: (r) => <Badge label={r.status} /> },
            { key: 'reason',  label: 'Reason',       render: (r) => <span style={{ fontSize:12, color:C.textMid }}>{r.reason}</span> },
            { key: 'actions', label: '',             render: (r) => (
              <div style={{ display:'flex', gap:5 }}>
                <Btn size="sm" variant="ghost" icon={Edit2}  onClick={() => openEdit(r)} />
                <Btn size="sm" variant="ghost" icon={Trash2} onClick={() => setConfirmId(r.id)} style={{ color:C.danger }} />
              </div>
            )},
          ]}
          rows={filtered}
          emptyMsg="No appointments found."
        />
      </Card>

      <Modal
        open={!!modal}
        onClose={() => setModal(null)}
        title={modal === 'add' ? 'Book Appointment' : 'Edit Appointment'}
        width={540}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 13 }}>
          <div style={{ gridColumn: '1/-1' }}>
            <Field
              label="Patient" value={form.patient || ''}
              onChange={(v) => sf('patient', v)}
              options={patients.map((p) => ({ value: p.name, label: `${p.name} (${p.id})` }))}
              required
            />
          </div>
          <div style={{ gridColumn: '1/-1' }}>
            <Field
              label="Doctor" value={form.doctor || ''}
              onChange={(v) => sf('doctor', v)}
              options={doctors.map((d) => d.name)}
              required
            />
          </div>
          <Field label="Date"      value={form.date   || ''} onChange={(v) => sf('date', v)}   type="date" required />
          <Field label="Time Slot" value={form.time   || ''} onChange={(v) => sf('time', v)}   options={TIMES} required />
          <Field label="Type"      value={form.type   || ''} onChange={(v) => sf('type', v)}   options={TYPES} required />
          <Field label="Status"    value={form.status || ''} onChange={(v) => sf('status', v)} options={STATUSES} required />
          <div style={{ gridColumn: '1/-1' }}>
            <Field label="Reason for Visit" value={form.reason || ''} onChange={(v) => sf('reason', v)} placeholder="Brief description of complaint" />
          </div>
        </div>
        <FormFooter
          onCancel={() => setModal(null)}
          onSave={save}
          saveLabel={modal === 'add' ? 'Book Appointment' : 'Save Changes'}
        />
      </Modal>

      <Confirm
        open={!!confirmId}
        onClose={() => setConfirmId(null)}
        onConfirm={() => del(confirmId)}
        message="Cancel this appointment? This action cannot be undone."
      />
    </div>
  );
}
