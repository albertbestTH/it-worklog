import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LayoutDashboard, ClipboardList, FolderKanban, Boxes, FileBarChart, Settings, Search, Bell, Plus, ArrowUpRight, Clock3, CircleCheck, AlertTriangle, PackageCheck } from 'lucide-react';
import './styles.css';

const worklogs = [
  { id: 1, title: 'แก้ไขเครื่องพิมพ์ฉลาก Carton', meta: 'Production · THCHA1', status: 'กำลังดำเนินการ', priority: 'สูง', time: 'วันนี้ 09:15', color: 'orange' },
  { id: 2, title: 'ตรวจสอบ Network Switch ห้อง WH', meta: 'Warehouse · THPRA', status: 'เสร็จแล้ว', priority: 'ปกติ', time: 'วันนี้ 10:40', color: 'green' },
  { id: 3, title: 'ติดตั้งจอ TV โรงอาหาร', meta: 'Project · THCHA1', status: 'รอดำเนินการ', priority: 'ปกติ', time: 'วันนี้ 13:30', color: 'blue' },
  { id: 4, title: 'สร้างผู้ใช้งาน Omeda ให้ HR', meta: 'HR · THCHA1', status: 'เสร็จแล้ว', priority: 'ต่ำ', time: 'เมื่อวาน 15:20', color: 'green' },
];

function App() {
  const [active, setActive] = useState('Dashboard');
  const [query, setQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const filtered = useMemo(() => worklogs.filter(x => x.title.toLowerCase().includes(query.toLowerCase())), [query]);
  const nav = [
    ['ภาพรวม', 'Dashboard', LayoutDashboard], ['บันทึกงาน', 'Worklog', ClipboardList], ['โปรเจกต์', 'Projects', FolderKanban], ['IT Stock', 'Stock', Boxes], ['รายงาน', 'Reports', FileBarChart]
  ];
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">IT</div><div><strong>IT Worklog</strong><span>WORK MANAGEMENT</span></div></div>
      <div className="section-label">เมนูหลัก</div>
      <nav>{nav.map(([label, key, Icon]) => <button className={active === key ? 'nav-item active' : 'nav-item'} onClick={() => setActive(key)} key={key}><Icon size={18}/><span>{label}</span>{key === 'Worklog' && <b>4</b>}</button>)}</nav>
      <div className="sidebar-bottom"><button className="nav-item"><Settings size={18}/><span>ตั้งค่าระบบ</span></button><div className="user-card"><div className="avatar">AB</div><div><strong>Albert Best</strong><span>IT Support</span></div><span className="dots">•••</span></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><div className="eyebrow">วันพฤหัสบดีที่ 14 สิงหาคม 2026</div><h1>{active === 'Dashboard' ? 'สวัสดีครับ, Albert 👋' : active}</h1></div><div className="top-actions"><div className="search"><Search size={17}/><input placeholder="ค้นหางาน, โปรเจกต์..." value={query} onChange={e => setQuery(e.target.value)}/></div><button className="icon-btn"><Bell size={19}/><i/></button><button className="primary" onClick={() => setShowModal(true)}><Plus size={17}/> บันทึกงานใหม่</button></div></header>
      <div className="content">
        {active === 'Dashboard' ? <>
          <div className="welcome"><div><span className="pill">สรุปประจำวัน</span><h2>วันนี้งานเป็นอย่างไรบ้าง?</h2><p>ติดตามงาน IT ทั้งหมดของคุณได้จากหน้านี้</p></div><div className="welcome-art"><div className="ring r1"/><div className="ring r2"/><ClipboardList size={54}/></div></div>
          <section className="stats"><Stat icon={ClipboardList} label="งานทั้งหมดวันนี้" value="12" delta="+3 จากเมื่อวาน" tone="purple"/><Stat icon={Clock3} label="กำลังดำเนินการ" value="4" delta="ต้องติดตาม" tone="orange"/><Stat icon={CircleCheck} label="เสร็จแล้ว" value="8" delta="66.7% ของงานวันนี้" tone="green"/><Stat icon={AlertTriangle} label="Stock ใกล้หมด" value="3" delta="ควรตรวจสอบ" tone="red"/></section>
          <div className="grid-2"><section className="card"><div className="card-head"><div><h3>งานล่าสุด</h3><span>รายการ Worklog ที่อัปเดตล่าสุด</span></div><button className="text-btn" onClick={() => setActive('Worklog')}>ดูทั้งหมด <ArrowUpRight size={15}/></button></div><div className="work-list">{filtered.map(w => <WorkRow key={w.id} work={w}/>)}</div></section><section className="card"><div className="card-head"><div><h3>โปรเจกต์ที่กำลังดำเนินการ</h3><span>ความคืบหน้าของโปรเจกต์</span></div><button className="text-btn" onClick={() => setActive('Projects')}>ดูทั้งหมด <ArrowUpRight size={15}/></button></div><Project name="ปรับปรุง Network Stability" code="PRJ-2026-001" progress={72} color="purple"/><Project name="ติดตั้งจอ TV โรงอาหาร" code="PRJ-2026-002" progress={45} color="orange"/><Project name="เตรียม ProLink Spare Parts" code="PRJ-2026-003" progress={28} color="blue"/></section></div>
          <section className="card stock-card"><div className="card-head"><div><h3>Stock ที่ควรติดตาม</h3><span>รายการที่ต่ำกว่าจุดแจ้งเตือน</span></div><button className="text-btn" onClick={() => setActive('Stock')}>จัดการ Stock <ArrowUpRight size={15}/></button></div><div className="stock-grid"><Stock name="Keyboard USB" code="IT-KB-001" qty="2 / 10"/><Stock name="USB-C Adapter" code="IT-AD-014" qty="1 / 5"/><Stock name="LAN Cable Cat6" code="IT-LC-006" qty="4 / 20"/></div></section>
        </> : <section className="card placeholder"><div className="placeholder-icon"><PackageCheck size={30}/></div><h2>{active}</h2><p>โมดูลนี้อยู่ในแผนการพัฒนาตาม Scope ที่อนุมัติแล้ว</p><button className="primary" onClick={() => setShowModal(true)}><Plus size={17}/> สร้างรายการใหม่</button></section>}
      </div>
    </main>
    {showModal && <div className="modal-backdrop" onClick={() => setShowModal(false)}><div className="modal" onClick={e => e.stopPropagation()}><div className="card-head"><div><h3>บันทึกงานใหม่</h3><span>เพิ่มรายการงานลงใน Worklog</span></div><button className="close" onClick={() => setShowModal(false)}>×</button></div><label>หัวข้องาน<input placeholder="เช่น แก้ไขปัญหาเครื่องพิมพ์"/></label><label>รายละเอียด<textarea placeholder="อธิบายรายละเอียดงาน..."/></label><div className="form-row"><label>สถานะ<select><option>รอดำเนินการ</option><option>กำลังดำเนินการ</option><option>เสร็จแล้ว</option></select></label><label>ความสำคัญ<select><option>ปกติ</option><option>สูง</option><option>ต่ำ</option></select></label></div><div className="modal-actions"><button className="secondary" onClick={() => setShowModal(false)}>ยกเลิก</button><button className="primary" onClick={() => setShowModal(false)}>บันทึก Worklog</button></div></div></div>}
  </div>
}
function Stat({icon: Icon,label,value,delta,tone}) { return <div className="stat"><div className={'stat-icon '+tone}><Icon size={20}/></div><div><span>{label}</span><strong>{value}</strong><small className={tone}>{delta}</small></div></div> }
function WorkRow({work:w}) { return <div className="work-row"><div className={'work-icon '+w.color}><ClipboardList size={18}/></div><div className="work-main"><strong>{w.title}</strong><span>{w.meta}</span></div><div className="work-status"><span className={'status '+w.color}>{w.status}</span><small>{w.time}</small></div></div> }
function Project({name,code,progress,color}) { return <div className="project"><div className="project-line"><div><strong>{name}</strong><span>{code}</span></div><b>{progress}%</b></div><div className="progress"><i className={color} style={{width: progress+'%'}}/></div></div> }
function Stock({name,code,qty}) { return <div className="stock"><div className="stock-icon"><Boxes size={18}/></div><div><strong>{name}</strong><span>{code}</span></div><div className="stock-qty"><b>{qty.split(' / ')[0]}</b><small>/ {qty.split(' / ')[1]}</small></div></div> }
createRoot(document.getElementById('root')).render(<App/>);
