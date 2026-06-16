// ─────────────────────────────────────────────
//  CARENEXUS HMS — Pharmacy Page
// ─────────────────────────────────────────────
import { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, AlertTriangle, Pill, Package, Wallet } from 'lucide-react';
import toast from 'react-hot-toast';
import { C } from '../constants/colors.js';
import { useStore } from '../store/useStore.js';
import { fmtDate, padId, isExpiringSoon } from '../utils/helpers.js';
import {
  Card, PageHeader, SearchBar, Badge, Table,
  Btn, Modal, Confirm, Field, FormFooter, SectionTitle, StatCard,
} from '../components/shared/index.jsx';

export default function Pharmacy() {
  const { medicines, addMedicine, updateMedicine, deleteMedicine } = useStore();
  const [search, setSearch]   = useState('');
  const [fCat, setFCat]       = useState('');
  const [modal, setModal]     = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm]       = useState({});
  const sf = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const cats = [...new Set(medicines.map((m) => m.category))];

  const filtered = useMemo(() => medicines.filter((m) => {
    const q = search.toLowerCase();
    return (
      (!q || m.name.toLowerCase().includes(q) || m.generic.toLowerCase().includes(q) || m.batch.toLowerCase().includes(q)) &&
      (!fCat || m.category === fCat)
    );
  }), [medicines, search, fCat]);

  const lowStock   = medicines.filter((m) => m.stock < m.threshold).length;
  const nearExpiry = medicines.filter((m) => isExpiringSoon(m.expiry)).length;
  const totalValue = medicines.reduce((s, m) => s + m.stock * m.price, 0);

  const openAdd  = () => {
    setForm({ id:`MED${padId(medicines.length+1)}`, name:'', generic:'', category:'', stock:'', threshold:'50', price:'', expiry:'', batch:'', supplier:'' });
    setModal('add');
  };
  const openEdit = (m) => { setForm({ ...m }); setModal('edit'); };

  const save = () => {
    if (!form.name.trim() || !form.stock || !form.price) {
      toast.error('Name, Stock and Price are required.');
      return;
    }
    const med = { ...form, stock: Number(form.stock), threshold: Number(form.threshold), price: Number(form.price) };
    if (modal === 'add') { addMedicine(med); toast.success('Medicine added to inventory!'); }
    else { updateMedicine(med); toast.success('Medicine updated!'); }
    setModal(null);
  };
  const del = (id) => { deleteMedicine(id); toast.success('Medicine removed.'); };

  return (
    <div>
      <PageHeader
        title="Pharmacy Management"
        sub="Medicine inventory and dispensing"
        action={<Btn variant="primary" icon={Plus} onClick={openAdd}>Add Medicine</Btn>}
      />

      {/* KPI */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(170px,1fr))', gap:14, marginBottom:18 }}>
        <StatCard label="Total Medicines"  value={String(medicines.length)} icon={Pill}          color={C.primary}  sub="in catalog" />
        <StatCard label="Low Stock Alerts" value={String(lowStock)}         icon={AlertTriangle}  color={C.danger}   sub="need reorder" />
        <StatCard label="Expiring Soon"    value={String(nearExpiry)}       icon={AlertTriangle}  color={C.warning}  sub="within 90 days" />
        <StatCard label="Inventory Value"  value={`Rs.${(totalValue/1000).toFixed(0)}K`} icon={Wallet} color={C.success} />
        <StatCard label="Categories"       value={String(cats.length)}      icon={Package}        color={C.info}     sub="drug categories" />
      </div>

      {/* Low stock banner */}
      {lowStock > 0 && (
        <div style={{ background:C.warningBg, border:`1px solid ${C.warning}`, borderRadius:10, padding:'12px 16px', marginBottom:14, display:'flex', alignItems:'center', gap:10 }}>
          <AlertTriangle size={18} color={C.warning} />
          <span style={{ fontSize:13, fontWeight:600, color:C.text }}>
            {lowStock} medicine(s) are below the minimum stock threshold. Please reorder immediately.
          </span>
        </div>
      )}

      {/* Filters */}
      <Card style={{ marginBottom:14 }} pad="12px 16px">
        <div style={{ display:'flex', gap:12, alignItems:'center', flexWrap:'wrap' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search medicine, generic name or batch…" />
          <select
            value={fCat} onChange={(e) => setFCat(e.target.value)}
            style={{ padding:'8px 12px', borderRadius:8, border:`1px solid ${C.border}`, fontSize:13, color:C.text, background:'#fff', outline:'none', fontFamily:'inherit' }}
          >
            <option value="">All Categories</option>
            {cats.map((c) => <option key={c}>{c}</option>)}
          </select>
          <span style={{ fontSize:11, color:C.textLight }}>{filtered.length} result(s)</span>
        </div>
      </Card>

      <Card pad="0">
        <div style={{ padding:'14px 18px', borderBottom:`1px solid ${C.borderLt}` }}>
          <SectionTitle>Medicine Inventory</SectionTitle>
        </div>
        <Table
          cols={[
            { key:'id',        label:'ID',         render:(r)=><span style={{ fontFamily:'monospace',fontSize:10,color:C.primary,fontWeight:700 }}>{r.id}</span> },
            { key:'name',      label:'Medicine',   render:(r)=>(
              <div>
                <div style={{ fontWeight:700,fontSize:12 }}>{r.name}</div>
                <div style={{ fontSize:10,color:C.textLight }}>{r.generic}</div>
              </div>
            )},
            { key:'category',  label:'Category',   render:(r)=><Badge label={r.category} /> },
            { key:'stock',     label:'Stock',      render:(r)=>{
              const low = r.stock < r.threshold;
              return (
                <div>
                  <span style={{ fontWeight:700, color:low?C.danger:C.success }}>{r.stock}</span>
                  {low && <span style={{ fontSize:10, color:C.danger, marginLeft:4 }}>⚠ Low</span>}
                  <div style={{ height:3, width:60, background:C.borderLt, borderRadius:2, marginTop:3 }}>
                    <div style={{ height:3, borderRadius:2, background:low?C.danger:C.success, width:`${Math.min((r.stock/r.threshold)*100,100)}%` }} />
                  </div>
                </div>
              );
            }},
            { key:'threshold', label:'Min Qty',    render:(r)=><span style={{ color:C.textLight }}>{r.threshold}</span> },
            { key:'price',     label:'Unit Price', render:(r)=>`Rs. ${r.price}` },
            { key:'expiry',    label:'Expiry',     render:(r)=>{
              const soon = isExpiringSoon(r.expiry);
              return <span style={{ color:soon?C.warning:C.textMid, fontWeight:soon?700:400 }}>{fmtDate(r.expiry)}{soon?' ⚠':''}</span>;
            }},
            { key:'batch',     label:'Batch',      render:(r)=><span style={{ fontFamily:'monospace',fontSize:11 }}>{r.batch}</span> },
            { key:'supplier',  label:'Supplier',   render:(r)=><span style={{ fontSize:11 }}>{r.supplier}</span> },
            { key:'actions',   label:'',           render:(r)=>(
              <div style={{ display:'flex',gap:5 }}>
                <Btn size="sm" variant="ghost" icon={Edit2}  onClick={()=>openEdit(r)} />
                <Btn size="sm" variant="ghost" icon={Trash2} onClick={()=>setConfirmId(r.id)} style={{ color:C.danger }} />
              </div>
            )},
          ]}
          rows={filtered}
          emptyMsg="No medicines found."
        />
      </Card>

      <Modal open={!!modal} onClose={()=>setModal(null)} title={modal==='add'?'Add Medicine':'Edit Medicine'} width={560}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:13 }}>
          <div style={{ gridColumn:'1/-1' }}>
            <Field label="Medicine Name" value={form.name||''} onChange={(v)=>sf('name',v)} placeholder="Brand name + strength" required />
          </div>
          <Field label="Generic Name"   value={form.generic||''}   onChange={(v)=>sf('generic',v)}   placeholder="INN / generic name" />
          <Field label="Category"       value={form.category||''}  onChange={(v)=>sf('category',v)}  options={cats} required />
          <Field label="Current Stock"  value={String(form.stock||'')}      onChange={(v)=>sf('stock',v)}      type="number" placeholder="0" required />
          <Field label="Min Threshold"  value={String(form.threshold||'')}  onChange={(v)=>sf('threshold',v)}  type="number" placeholder="50" />
          <Field label="Price / Unit (Rs.)" value={String(form.price||'')} onChange={(v)=>sf('price',v)} type="number" placeholder="0" required />
          <Field label="Expiry Date"    value={form.expiry||''}    onChange={(v)=>sf('expiry',v)}    type="date" required />
          <Field label="Batch Number"   value={form.batch||''}     onChange={(v)=>sf('batch',v)}     placeholder="B2024001" />
          <div style={{ gridColumn:'1/-1' }}>
            <Field label="Supplier"     value={form.supplier||''} onChange={(v)=>sf('supplier',v)} placeholder="Supplier name" />
          </div>
        </div>
        <FormFooter onCancel={()=>setModal(null)} onSave={save} saveLabel={modal==='add'?'Add Medicine':'Save Changes'} />
      </Modal>

      <Confirm open={!!confirmId} onClose={()=>setConfirmId(null)} onConfirm={()=>del(confirmId)} message="Remove this medicine from inventory?" />
    </div>
  );
}
