// ─────────────────────────────────────────────
//  CARENEXUS HMS — Billing & Payments Page
// ─────────────────────────────────────────────
import { useState, useMemo } from 'react';
import { Eye, Download, Plus, Trash2, CheckCircle2, AlertTriangle, Receipt, Wallet } from 'lucide-react';
import toast from 'react-hot-toast';
import { C } from '../constants/colors.js';
import { useStore } from '../store/useStore.js';
import { fmtCurrency, fmtDate, padId } from '../utils/helpers.js';
import {
  Card, PageHeader, SearchBar, Badge, Avatar, Table,
  Btn, Modal, Confirm, Field, FormFooter, SectionTitle, StatCard, Divider,
} from '../components/shared/index.jsx';

const STATUSES  = ['Paid', 'Partial', 'Pending'];
const TYPES     = ['OPD', 'IPD', 'Emergency', 'Lab', 'Pharmacy'];
const PAY_MODES = ['Cash', 'Card', 'Online Transfer', 'Insurance'];

export default function Billing() {
  const { bills, patients, addBill, deleteBill } = useStore();
  const [search, setSearch]   = useState('');
  const [fStatus, setFStatus] = useState('');
  const [viewBill, setViewBill]   = useState(null);
  const [addModal, setAddModal]   = useState(false);
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm] = useState({ patient:'', type:'OPD', payMode:'Cash', discount:0, tax:16, items:[{ desc:'', qty:1, rate:'' }] });
  const sf = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const filtered = useMemo(() => bills.filter((b) => {
    const q = search.toLowerCase();
    return (
      (!q || b.patient.toLowerCase().includes(q) || b.id.toLowerCase().includes(q)) &&
      (!fStatus || b.status === fStatus)
    );
  }), [bills, search, fStatus]);

  const totalRev  = bills.filter((b) => b.status === 'Paid').reduce((s, b) => s + b.paid, 0);
  const totalPend = bills.filter((b) => b.status !== 'Paid').reduce((s, b) => s + (b.amount - b.paid), 0);

  /* Item helpers */
  const setItem = (i, k, v) =>
    setForm((f) => ({ ...f, items: f.items.map((it, idx) => idx === i ? { ...it, [k]: v } : it) }));
  const addItem = () =>
    setForm((f) => ({ ...f, items: [...f.items, { desc: '', qty: 1, rate: '' }] }));
  const removeItem = (i) =>
    setForm((f) => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));

  const subtotal = (form.items || []).reduce((s, it) => s + (Number(it.qty) * Number(it.rate) || 0), 0);
  const taxAmt   = subtotal * (Number(form.tax) / 100);
  const discAmt  = subtotal * (Number(form.discount) / 100);
  const total    = subtotal + taxAmt - discAmt;

  const saveBill = () => {
    if (!form.patient) { toast.error('Patient is required.'); return; }
    const bill = {
      id:      `BL${padId(bills.length + 1)}`,
      patient: form.patient,
      type:    form.type,
      date:    new Date().toISOString().slice(0, 10),
      amount:  Math.round(total),
      paid:    form.payMode === 'Cash' ? Math.round(total) : 0,
      status:  form.payMode === 'Cash' ? 'Paid' : 'Pending',
      items:   form.items,
    };
    addBill(bill);
    toast.success('Invoice created!');
    setAddModal(false);
    setForm({ patient:'', type:'OPD', payMode:'Cash', discount:0, tax:16, items:[{ desc:'', qty:1, rate:'' }] });
  };

  return (
    <div>
      <PageHeader
        title="Billing & Payments"
        sub="Manage invoices and payment tracking"
        action={<Btn variant="primary" icon={Plus} onClick={() => setAddModal(true)}>Create Invoice</Btn>}
      />

      {/* KPI */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px,1fr))', gap: 14, marginBottom: 18 }}>
        <StatCard label="Total Revenue"    value={fmtCurrency(totalRev)}  icon={Wallet}        color={C.success} trend="+8%"   trendUp />
        <StatCard label="Outstanding"      value={fmtCurrency(totalPend)} icon={AlertTriangle} color={C.danger}  sub="pending collection" />
        <StatCard label="Total Invoices"   value={String(bills.length)}   icon={Receipt}       color={C.primary} />
        <StatCard label="Paid Bills"       value={String(bills.filter((b)=>b.status==='Paid').length)} icon={CheckCircle2} color={C.info} sub="settled" />
      </div>

      {/* Filters */}
      <Card style={{ marginBottom: 14 }} pad="12px 16px">
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search by patient or bill ID…" />
          <div style={{ display: 'flex', gap: 7 }}>
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setFStatus(fStatus === s ? '' : s)}
                style={{
                  padding: '6px 13px', borderRadius: 20, border: '1px solid',
                  fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                  borderColor: fStatus === s ? C.primary : C.border,
                  background:  fStatus === s ? `${C.primary}15` : 'transparent',
                  color:       fStatus === s ? C.primary : C.textMid,
                  transition:  'all 0.15s',
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <span style={{ fontSize: 11, color: C.textLight }}>{filtered.length} result(s)</span>
        </div>
      </Card>

      <Card pad="0">
        <div style={{ padding: '14px 18px', borderBottom: `1px solid ${C.borderLt}` }}>
          <SectionTitle>Invoices</SectionTitle>
        </div>
        <Table
          cols={[
            { key:'id',      label:'Bill ID',  render:(r)=><span style={{ fontFamily:'monospace',fontSize:11,color:C.primary,fontWeight:700 }}>{r.id}</span> },
            { key:'patient', label:'Patient',  render:(r)=><div style={{ display:'flex',alignItems:'center',gap:8 }}><Avatar name={r.patient} size={28}/><span style={{ fontWeight:600 }}>{r.patient}</span></div> },
            { key:'date',    label:'Date',     render:(r)=>fmtDate(r.date) },
            { key:'type',    label:'Type',     render:(r)=><Badge label={r.type} /> },
            { key:'amount',  label:'Amount',   render:(r)=><span style={{ fontWeight:700 }}>{fmtCurrency(r.amount)}</span> },
            { key:'paid',    label:'Paid',     render:(r)=><span style={{ color:C.success,fontWeight:700 }}>{fmtCurrency(r.paid)}</span> },
            { key:'balance', label:'Balance',  render:(r)=>{ const b=r.amount-r.paid; return <span style={{ color:b>0?C.danger:C.success,fontWeight:700 }}>{fmtCurrency(b)}</span>; }},
            { key:'status',  label:'Status',   render:(r)=><Badge label={r.status} /> },
            { key:'actions', label:'',         render:(r)=>(
              <div style={{ display:'flex',gap:5 }}>
                <Btn size="sm" variant="secondary" icon={Eye}      onClick={()=>setViewBill(r)}>View</Btn>
                <Btn size="sm" variant="ghost"     icon={Trash2}   onClick={()=>setConfirmId(r.id)} style={{ color:C.danger }} />
              </div>
            )},
          ]}
          rows={filtered}
          emptyMsg="No invoices found."
        />
      </Card>

      {/* View Bill Modal */}
      {viewBill && (
        <Modal open onClose={() => setViewBill(null)} title={`Invoice — ${viewBill.id}`} width={480}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
            <div>
              <div style={{ fontWeight:800, fontSize:16, color:C.text }}>{viewBill.patient}</div>
              <div style={{ fontSize:12, color:C.textLight }}>Date: {fmtDate(viewBill.date)} · Type: {viewBill.type}</div>
            </div>
            <Badge label={viewBill.status} size="lg" />
          </div>

          {/* Line items */}
          {viewBill.items?.length > 0 && (
            <div style={{ marginBottom:14 }}>
              <table style={{ width:'100%', borderCollapse:'collapse', fontSize:12 }}>
                <thead>
                  <tr style={{ background:`${C.primary}0D` }}>
                    {['Description','Qty','Rate','Total'].map((h)=>(
                      <th key={h} style={{ padding:'7px 10px', textAlign:'left', fontWeight:700, color:C.textMid, fontSize:11, borderBottom:`1px solid ${C.border}` }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {viewBill.items.map((it,i)=>(
                    <tr key={i} style={{ borderBottom:`1px solid ${C.borderLt}` }}>
                      <td style={{ padding:'7px 10px', color:C.text }}>{it.desc}</td>
                      <td style={{ padding:'7px 10px' }}>{it.qty}</td>
                      <td style={{ padding:'7px 10px' }}>{fmtCurrency(it.rate)}</td>
                      <td style={{ padding:'7px 10px', fontWeight:700 }}>{fmtCurrency(it.qty*it.rate)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div style={{ background:C.bg, borderRadius:10, padding:'12px 14px', marginBottom:14 }}>
            {[['Total Amount', fmtCurrency(viewBill.amount), C.text], ['Amount Paid', fmtCurrency(viewBill.paid), C.success], null, ['Balance Due', fmtCurrency(viewBill.amount-viewBill.paid), viewBill.amount-viewBill.paid>0?C.danger:C.success]].map((row,i)=>
              row===null
                ? <Divider key={i} />
                : <div key={i} style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                    <span style={{ fontSize:13, color:C.textMid, fontWeight:600 }}>{row[0]}</span>
                    <span style={{ fontSize:13, fontWeight:800, color:row[2] }}>{row[1]}</span>
                  </div>
            )}
          </div>
          <div style={{ display:'flex', gap:10, justifyContent:'flex-end' }}>
            <Btn variant="ghost" onClick={() => setViewBill(null)}>Close</Btn>
            <Btn variant="secondary" icon={Download}>Download PDF</Btn>
          </div>
        </Modal>
      )}

      {/* Add Invoice Modal */}
      <Modal open={addModal} onClose={() => setAddModal(false)} title="Create New Invoice" width={600}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:13, marginBottom:16 }}>
          <div style={{ gridColumn:'1/-1' }}>
            <Field label="Patient" value={form.patient} onChange={(v)=>sf('patient',v)} options={patients.map(p=>p.name)} required />
          </div>
          <Field label="Bill Type"     value={form.type}    onChange={(v)=>sf('type',v)}    options={TYPES} required />
          <Field label="Payment Mode"  value={form.payMode} onChange={(v)=>sf('payMode',v)} options={PAY_MODES} required />
          <Field label="Tax (%)"       value={String(form.tax)}      onChange={(v)=>sf('tax',v)}      type="number" />
          <Field label="Discount (%)"  value={String(form.discount)} onChange={(v)=>sf('discount',v)} type="number" />
        </div>

        {/* Line items */}
        <div style={{ marginBottom:14 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
            <span style={{ fontSize:13, fontWeight:700, color:C.text }}>Line Items</span>
            <Btn size="sm" variant="secondary" icon={Plus} onClick={addItem}>Add Item</Btn>
          </div>
          {form.items.map((it, i) => (
            <div key={i} style={{ display:'grid', gridTemplateColumns:'3fr 1fr 1fr auto', gap:8, marginBottom:8 }}>
              <input value={it.desc} onChange={(e)=>setItem(i,'desc',e.target.value)} placeholder="Description" style={{ padding:'8px 10px', borderRadius:7, border:`1px solid ${C.border}`, fontSize:12, outline:'none', fontFamily:'inherit' }} />
              <input value={it.qty}  onChange={(e)=>setItem(i,'qty',e.target.value)}  placeholder="Qty"  type="number" style={{ padding:'8px 10px', borderRadius:7, border:`1px solid ${C.border}`, fontSize:12, outline:'none', fontFamily:'inherit' }} />
              <input value={it.rate} onChange={(e)=>setItem(i,'rate',e.target.value)} placeholder="Rate" type="number" style={{ padding:'8px 10px', borderRadius:7, border:`1px solid ${C.border}`, fontSize:12, outline:'none', fontFamily:'inherit' }} />
              <Btn size="sm" variant="ghost" icon={Trash2} onClick={()=>removeItem(i)} style={{ color:C.danger }} />
            </div>
          ))}
        </div>

        {/* Totals */}
        <div style={{ background:C.bg, borderRadius:10, padding:'12px 14px', marginBottom:4 }}>
          {[['Subtotal', fmtCurrency(subtotal)], [`Tax (${form.tax}%)`, fmtCurrency(taxAmt)], [`Discount (${form.discount}%)`, `-${fmtCurrency(discAmt)}`]].map(([k,v])=>(
            <div key={k} style={{ display:'flex', justifyContent:'space-between', marginBottom:5, fontSize:13 }}>
              <span style={{ color:C.textMid }}>{k}</span>
              <span style={{ fontWeight:600 }}>{v}</span>
            </div>
          ))}
          <Divider />
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            <span style={{ fontWeight:800, color:C.text }}>Total</span>
            <span style={{ fontWeight:800, fontSize:16, color:C.primary }}>{fmtCurrency(total)}</span>
          </div>
        </div>
        <FormFooter onCancel={() => setAddModal(false)} onSave={saveBill} saveLabel="Create Invoice" />
      </Modal>

      <Confirm
        open={!!confirmId}
        onClose={() => setConfirmId(null)}
        onConfirm={() => { deleteBill(confirmId); toast.success('Invoice deleted.'); }}
        message="Delete this invoice? This action cannot be undone."
      />
    </div>
  );
}
