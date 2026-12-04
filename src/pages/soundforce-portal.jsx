import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const T = {
  bg: "#09080a",
  surface: "#111013",
  surface2: "#1a181d",
  border: "rgba(255,255,255,0.07)",
  red: "#c91f1f",
  redDim: "rgba(201,31,31,0.15)",
  cream: "#f5f0e8",
  muted: "#7a7480",
  green: "#2dbd7c",
  amber: "#e09b2d",
  blue: "#3d87f5",
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const statusBadge = (status) => {
  const map = {
    pending: { label: "Pending", bg: T.amber + "22", color: T.amber },
    confirmed: { label: "Confirmed", bg: T.blue + "22", color: T.blue },
    cancelled: { label: "Cancelled", bg: "#ff444422", color: "#ff6666" },
    in_progress: { label: "In Progress", bg: T.redDim, color: T.red },
    done: { label: "Done", bg: T.green + "22", color: T.green },
  };
  const s = map[status] || { label: status, bg: T.surface2, color: T.muted };
  return (
    <span style={{
      background: s.bg, color: s.color, fontSize: 11, fontWeight: 600,
      padding: "3px 10px", borderRadius: 20, letterSpacing: "0.04em", whiteSpace: "nowrap"
    }}>
      {s.label}
    </span>
  );
};

const wa = (phone) => `https://wa.me/${phone.replace(/[^0-9]/g, "")}`;

// ─── SHARED COMPONENTS ───────────────────────────────────────────────────────
function Card({ children, style = {} }) {
  return (
    <div style={{
      background: T.surface, border: `1px solid ${T.border}`,
      borderRadius: 12, padding: 24, ...style
    }}>
      {children}
    </div>
  );
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{
        fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700,
        color: T.cream, margin: 0
      }}>{children}</h2>
      {sub && <p style={{ fontSize: 12, color: T.muted, marginTop: 4 }}>{sub}</p>}
    </div>
  );
}

function Tag({ label }) {
  return <span style={{
    fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase",
    color: T.red, fontWeight: 700
  }}>{label}</span>;
}

function Btn({ children, variant = "primary", onClick, small, style = {} }) {
  const base = {
    fontFamily: "'Space Mono', monospace", fontWeight: 700,
    fontSize: small ? 11 : 12, letterSpacing: "0.08em", textTransform: "uppercase",
    padding: small ? "6px 14px" : "10px 20px", borderRadius: 6,
    border: "none", cursor: "pointer", transition: "opacity .2s", ...style,
  };
  const variants = {
    primary: { background: T.red, color: "#fff" },
    ghost: { background: "transparent", color: T.cream, border: `1px solid ${T.border}` },
    danger: { background: "#ff3333", color: "#fff" },
    success: { background: T.green, color: "#fff" },
  };
  return <button style={{ ...base, ...variants[variant] }} onClick={onClick}>{children}</button>;
}

// ─── VIEWS ───────────────────────────────────────────────────────────────────

function Dashboard({ setView, setSelectedJob, role, bookings, jobs, customers, userName }) {
  const todayJobs = jobs.filter(j => j.status !== "done");
  const pending = bookings.filter(b => b.status === "pending").length;
  const inProg = jobs.filter(j => j.status === "in_progress").length;
  const doneToday = jobs.filter(j => j.status === "done").length;

  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour < 12) greeting = "Good morning";
  else if (hour < 17) greeting = "Good afternoon";

  const dateStr = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <Tag label="[ 01 ] Overview" />
        <h1 style={{
          fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700,
          color: T.cream, marginTop: 8
        }}>{greeting}, {userName}.</h1>
        <p style={{ color: T.muted, fontSize: 13, marginTop: 4 }}>
          {dateStr} · Kottayam studio
        </p>
      </div>

      {/* STAT CARDS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginBottom: 28 }}>
        {[
          { label: "Pending bookings", value: pending, color: T.amber, action: () => setView("bookings") },
          { label: "Jobs in progress", value: inProg, color: T.red, action: () => setView("jobs") },
          { label: "Completed today", value: doneToday, color: T.green, action: () => setView("jobs") },
          { label: "Total customers", value: customers.length, color: T.blue, action: () => setView("customers") },
        ].map(s => (
          <Card key={s.label} style={{ cursor: "pointer" }} onClick={s.action}>
            <div style={{
              fontSize: 36, fontFamily: "'Space Mono', monospace",
              fontWeight: 700, color: s.color, lineHeight: 1
            }}>{s.value}</div>
            <div style={{ fontSize: 11, color: T.muted, marginTop: 8, letterSpacing: "0.05em" }}>{s.label}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* TODAY'S JOBS */}
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <Tag label="Today's jobs" />
            <Btn small variant="ghost" onClick={() => setView("jobs")}>View all</Btn>
          </div>
          {todayJobs.length === 0 && <p style={{ color: T.muted, fontSize: 13 }}>No active jobs today.</p>}
          {todayJobs.map(j => (
            <div key={j.id} onClick={() => { setSelectedJob(j); setView("jobDetail"); }}
              style={{
                padding: "14px 0", borderBottom: `1px solid ${T.border}`, cursor: "pointer",
                display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12
              }}>
              <div>
                <div style={{ fontSize: 13, color: T.cream, fontWeight: 600 }}>{j.customer}</div>
                <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{j.car} · {j.service}</div>
                <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>Assigned: {j.assignee}</div>
              </div>
              {statusBadge(j.status)}
            </div>
          ))}
        </Card>

        {/* PENDING BOOKINGS */}
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <Tag label="Pending approvals" />
            {bookings.filter(b => b.status === "pending").length === 0 && <div style={{ fontSize: 13, color: T.muted }}>No pending bookings.</div>}
            {bookings.filter(b => b.status === "pending").length > 0 && <Btn small variant="ghost" onClick={() => setView("bookings")}>View all</Btn>}
          </div>
          {bookings.filter(b => b.status === "pending").map(b => (
            <div key={b.id} onClick={() => setView("bookings")} style={{
              padding: "14px 0", borderBottom: `1px solid ${T.border}`, cursor: "pointer",
              display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12
            }}>
              <div>
                <div style={{ fontSize: 13, color: T.cream, fontWeight: 600 }}>{b.customer}</div>
                <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{b.service}</div>
                <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{b.date} · {b.time}</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {role === "owner" ? (
                  <>
                    <Btn small variant="success">✓ Confirm</Btn>
                    <Btn small variant="danger">✗</Btn>
                  </>
                ) : (
                  <span style={{ fontSize: 10, color: T.muted, letterSpacing: "0.06em" }}>
                    🔒 Owner approves
                  </span>
                )}
                <a href={wa(b.phone)} target="_blank" rel="noreferrer">
                  <Btn small variant="ghost">WA</Btn>
                </a>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function Bookings({ role, bookingsProp, setView, setSelectedBooking, refreshData }) {
  const [filter, setFilter] = useState("all");
  const [bookings, setBookings] = useState(bookingsProp || []);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    customer: "", phone: "", car: "", service: "", date: "", time: "",
  });

  useEffect(() => {
    if (bookingsProp) setBookings(bookingsProp);
  }, [bookingsProp]);

  const filtered = filter === "all" ? bookings : bookings.filter(b => b.status === filter);

  const handleChange = (field, value) => setForm(f => ({ ...f, [field]: value }));

  const handleAdd = async () => {
    if (!form.customer || !form.service || !form.date) return;
    const newBooking = {
      id: `BK${Math.floor(100 + Math.random() * 900)}`,
      ...form,
      phone: form.phone || "No phone",
      status: "pending",
    };
    const { error } = await supabase.from('bookings').insert([newBooking]);
    if (!error) {
      if (refreshData) await refreshData();
      setForm({ customer: "", phone: "", car: "", service: "", date: "", time: "" });
      setShowForm(false);
    } else {
      alert("Error: " + error.message);
    }
  };

  const handleStatus = async (id, newStatus) => {
    const { error } = await supabase.from('bookings').update({ status: newStatus }).eq('id', id);
    if (!error) {
      if (refreshData) await refreshData();
    } else {
      alert("Error: " + error.message);
    }
  };

  const inputStyle = {
    width: "100%", background: T.surface2, border: `1px solid ${T.border}`,
    borderRadius: 7, padding: "9px 12px", color: T.cream, fontSize: 12,
    fontFamily: "'Space Mono', monospace", outline: "none",
  };

  return (
    <div>
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <Tag label="[ 02 ] Bookings" />
          <h1 style={{
            fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700,
            color: T.cream, marginTop: 8
          }}>Booking manager</h1>
          <p style={{ color: T.muted, fontSize: 13, marginTop: 4 }}>
            All customer appointments.
            {role === "staff" && <span style={{ color: T.amber }}> You can add bookings. Owner approves or cancels.</span>}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {role === "owner" && (
            <Btn variant="ghost" onClick={() => refreshData()}>
              Refresh
            </Btn>
          )}
          <Btn variant="primary" onClick={() => setShowForm(v => !v)}>
            {showForm ? "✕ Cancel" : "+ New booking"}
          </Btn>
        </div>
      </div>

      {/* NEW BOOKING FORM */}
      {showForm && (
        <Card style={{ marginBottom: 24, borderColor: T.red + "44" }}>
          <div style={{ marginBottom: 18 }}>
            <Tag label="New booking" />
            <p style={{ fontSize: 11, color: T.muted, marginTop: 4 }}>
              Will be added as <strong style={{ color: T.amber }}>Pending</strong> — owner will confirm or cancel.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            {[
              { field: "customer", label: "Customer name", placeholder: "Rahul Menon" },
              { field: "phone", label: "Phone / WhatsApp", placeholder: "+91 98765 43210" },
              { field: "car", label: "Car model", placeholder: "Toyota Fortuner 2022" },
            ].map(({ field, label, placeholder }) => (
              <div key={field}>
                <label style={{
                  fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase",
                  color: T.muted, display: "block", marginBottom: 5
                }}>{label}</label>
                <input style={inputStyle} placeholder={placeholder}
                  value={form[field]} onChange={e => handleChange(field, e.target.value)} />
              </div>
            ))}
            <div>
              <label style={{
                fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase",
                color: T.muted, display: "block", marginBottom: 5
              }}>Service</label>
              <select style={{ ...inputStyle, appearance: "none" }}
                value={form.service} onChange={e => handleChange("service", e.target.value)}>
                <option value="">Select service</option>
                <option>Bespoke sound system</option>
                <option>Signature audio package</option>
                <option>DSP tuning</option>
                <option>Sound deadening</option>
              </select>
            </div>
            <div>
              <label style={{
                fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase",
                color: T.muted, display: "block", marginBottom: 5
              }}>Preferred date</label>
              <input type="date" style={inputStyle}
                value={form.date} onChange={e => handleChange("date", e.target.value)} />
            </div>
            <div>
              <label style={{
                fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase",
                color: T.muted, display: "block", marginBottom: 5
              }}>Preferred time</label>
              <input type="time" style={inputStyle}
                value={form.time} onChange={e => handleChange("time", e.target.value)} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <Btn variant="primary" onClick={handleAdd}>Save booking</Btn>
            <Btn variant="ghost" onClick={() => setShowForm(false)}>Cancel</Btn>
          </div>
        </Card>
      )}

      {/* FILTER TABS */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["all", "pending", "confirmed", "cancelled"].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{
              fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 700,
              letterSpacing: "0.08em", textTransform: "uppercase",
              padding: "7px 16px", borderRadius: 6, cursor: "pointer", border: "none",
              background: filter === f ? T.red : T.surface2,
              color: filter === f ? "#fff" : T.muted
            }}>
            {f}
            <span style={{ marginLeft: 6, fontSize: 10, opacity: 0.7 }}>
              {filter === f || f === "all"
                ? ""
                : `(${bookings.filter(b => b.status === f).length})`}
            </span>
          </button>
        ))}
      </div>

      {/* TABLE */}
      <Card style={{ padding: 0 }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${T.border}` }}>
              {["ID", "Customer", "Car", "Service", "Date & Time", "Status", "Actions"].map(h => (
                <th key={h} style={{
                  padding: "14px 20px", textAlign: "left", fontSize: 11,
                  color: T.muted, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((b, i) => (
              <tr key={b.id} style={{
                borderBottom: `1px solid ${T.border}`,
                background: i % 2 === 0 ? "transparent" : T.surface2 + "44"
              }}>
                <td style={{
                  padding: "16px 20px", fontSize: 11, color: T.muted,
                  fontFamily: "'Space Mono', monospace"
                }}>{b.id}</td>
                <td style={{ padding: "16px 20px" }}>
                  <div style={{ fontSize: 13, color: T.cream, fontWeight: 600 }}>{b.customer}</div>
                  <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{b.phone}</div>
                </td>
                <td style={{ padding: "16px 20px", fontSize: 12, color: T.cream }}>{b.car}</td>
                <td style={{ padding: "16px 20px", fontSize: 12, color: T.cream }}>{b.service}</td>
                <td style={{ padding: "16px 20px", fontWeight: 700, color: T.cream }}>{b.date} {b.time}</td>
                <td style={{ padding: "16px 20px" }}>{statusBadge(b.status)}</td>
                <td style={{ padding: "16px 20px", textAlign: "right" }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end" }}>
                    {/* OWNER-ONLY ACTIONS */}
                    {role === "owner" && b.status === "pending" && (
                      <>
                        <Btn small variant="success" onClick={() => handleStatus(b.id, "confirmed")}>
                          ✓ Confirm
                        </Btn>
                        <Btn small variant="danger" onClick={() => handleStatus(b.id, "cancelled")}>
                          ✗ Cancel
                        </Btn>
                      </>
                    )}
                    {role === "owner" && b.status === "confirmed" && (
                      <Btn small variant="danger" onClick={() => handleStatus(b.id, "cancelled")}>
                        ✗ Cancel
                      </Btn>
                    )}
                    {/* STAFF SEES LOCK FOR PENDING */}
                    {role === "staff" && b.status === "pending" && (
                      <span style={{ fontSize: 10, color: T.muted, letterSpacing: "0.05em" }}>
                        🔒 Awaiting owner
                      </span>
                    )}
                    {b.status === "confirmed" && (
                      <Btn small variant="primary" onClick={() => { setSelectedBooking(b); setView('addJob'); }}>Convert to Job</Btn>
                    )}
                    {/* WHATSAPP — everyone can use */}
                    <a href={wa(b.phone)} target="_blank" rel="noreferrer">
                      <Btn small variant="ghost">WhatsApp</Btn>
                    </a>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} style={{
                  padding: "40px 20px", textAlign: "center",
                  fontSize: 13, color: T.muted
                }}>
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function AddJobCard({ booking, setView, refreshData }) {
  const [customer, setCustomer] = useState(booking?.customer || "");
  const [car, setCar] = useState(booking?.car || "");
  const [service, setService] = useState(booking?.service || "");
  const [assignee, setAssignee] = useState("");
  const [notes, setNotes] = useState("");
  
  const [parts, setParts] = useState([{ name: "", price: 0 }]);
  const [labour, setLabour] = useState(0);
  
  const [loading, setLoading] = useState(false);

  const updatePart = (index, field, value) => {
    const newParts = [...parts];
    newParts[index][field] = value;
    setParts(newParts);
  };
  const addPart = () => setParts([...parts, { name: "", price: 0 }]);
  const removePart = (index) => setParts(parts.filter((_, i) => i !== index));

  const handleSendQuote = (e) => {
    e.preventDefault();
    const partsTotal = parts.reduce((sum, p) => sum + (p.price || 0), 0);
    const grandTotal = partsTotal + (labour || 0);
    
    let msg = `*SOUNDFORCE AUDIO STUDIO*\n_Premium Car Audio Installations_\n\n`;
    msg += `*Initial Quote for ${customer || 'Customer'}*\n`;
    msg += `Car: ${car}\n`;
    msg += `Service: ${service}\n`;
    msg += `------------------------\n`;
    parts.forEach(p => {
      if (p.name) msg += `${p.name} - ₹${(p.price || 0).toLocaleString()}\n`;
    });
    msg += `Labour: ₹${(labour || 0).toLocaleString()}\n`;
    msg += `------------------------\n`;
    msg += `*Estimated Total: ₹${grandTotal.toLocaleString()}*\n\n`;
    msg += `Please confirm if we can proceed with this setup. Thanks!`;
    
    const phone = booking?.phone ? booking.phone.replace(/[^0-9]/g, '') : "";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const jobId = `JB${Math.floor(100 + Math.random() * 900)}`;
    const formattedParts = parts.filter(p => p.name.trim() !== "").map(p => `${p.name} (₹${p.price || 0})`);
    
    const newJob = {
      id: jobId,
      bookingid: booking?.id || "NONE",
      customer,
      car,
      service,
      status: "pending",
      assignee,
      startdate: new Date().toISOString().split('T')[0],
      notes,
      parts: formattedParts,
      labour: labour || 0
    };

    const { error } = await supabase.from('jobs').insert([newJob]);
    if (!error) {
      if (booking?.id) {
        await supabase.from('bookings').update({ status: 'confirmed' }).eq('id', booking.id);
      }
      await refreshData();
      setView('jobs');
    } else {
      alert("Error creating job: " + error.message);
    }
    setLoading(false);
  };

  return (
    <div>
      <div style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Tag label="[ 03 ] Job Cards" />
          <h1 style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: T.cream, marginTop: 8 }}>
            {booking ? `Convert Booking ${booking.id} to Job` : 'New Job Card'}
          </h1>
        </div>
        <Btn small variant="ghost" onClick={() => setView(booking ? 'bookings' : 'jobs')}>Cancel</Btn>
      </div>

      <Card style={{ maxWidth: 600 }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ fontSize: 11, color: T.muted }}>Customer Name</label>
            <input required value={customer} onChange={e => setCustomer(e.target.value)}
              style={{ width: '100%', background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 10, borderRadius: 6, marginTop: 4, outline: 'none' }} />
          </div>
          <div>
            <label style={{ fontSize: 11, color: T.muted }}>Car Model</label>
            <input required value={car} onChange={e => setCar(e.target.value)}
              style={{ width: '100%', background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 10, borderRadius: 6, marginTop: 4, outline: 'none' }} />
          </div>
          <div>
            <label style={{ fontSize: 11, color: T.muted }}>Service</label>
            <input required value={service} onChange={e => setService(e.target.value)}
              style={{ width: '100%', background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 10, borderRadius: 6, marginTop: 4, outline: 'none' }} />
          </div>
          <div>
            <label style={{ fontSize: 11, color: T.muted }}>Assignee (Staff Name)</label>
            <input required value={assignee} onChange={e => setAssignee(e.target.value)}
              style={{ width: '100%', background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 10, borderRadius: 6, marginTop: 4, outline: 'none' }} />
          </div>
          <div>
            <label style={{ fontSize: 11, color: T.muted }}>Initial Notes (Optional)</label>
            <textarea value={notes} onChange={e => setNotes(e.target.value)}
              style={{ width: '100%', background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 10, borderRadius: 6, marginTop: 4, minHeight: 80, resize: 'vertical', outline: 'none' }} />
          </div>

          {/* QUOTE SECTION */}
          <div style={{ marginTop: 8, padding: 16, border: `1px solid ${T.border}`, borderRadius: 8, background: T.surface }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: T.cream }}>Quote Details</span>
              <Btn small variant="ghost" type="button" onClick={addPart}>+ Add Part</Btn>
            </div>
            
            {parts.map((p, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
                <input placeholder="Part Name" value={p.name} onChange={e => updatePart(i, 'name', e.target.value)}
                  style={{ flex: 1, background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 8, borderRadius: 6, outline: 'none' }} />
                <input type="number" placeholder="Price (₹)" value={p.price} onChange={e => updatePart(i, 'price', e.target.value === '' ? '' : Number(e.target.value))}
                  style={{ width: 100, background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 8, borderRadius: 6, outline: 'none' }} />
                <button type="button" onClick={() => removePart(i)} style={{ background: 'transparent', border: 'none', color: '#ff3333', cursor: 'pointer', fontSize: 18, padding: '0 4px' }}>×</button>
              </div>
            ))}
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12, alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 12, color: T.muted }}>Labour Cost (₹):</span>
              <input type="number" value={labour} onChange={e => setLabour(e.target.value === '' ? '' : Number(e.target.value))}
                  style={{ width: 100, background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 8, borderRadius: 6, outline: 'none' }} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <Btn variant="ghost" style={{ flex: 1 }} onClick={handleSendQuote} type="button">
              Send Quote via WA
            </Btn>
            <Btn variant="primary" style={{ flex: 1 }} disabled={loading} type="submit">
              {loading ? "Creating..." : "Create Job Card"}
            </Btn>
          </div>
        </form>
      </Card>
    </div>
  );
}

function Jobs({ setView, setSelectedJob, jobs }) {
  return (
    <div>
      <div style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Tag label="[ 03 ] Job Cards" />
          <h1 style={{
            fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700,
            color: T.cream, marginTop: 8
          }}>Job cards</h1>
          <p style={{ color: T.muted, fontSize: 13, marginTop: 4 }}>Track work in progress across the workshop.</p>
        </div>
        <Btn small variant="primary" onClick={() => setView('addJob')}>+ New Job Card</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {[
          { label: "Pending", color: T.amber, statuses: ["pending"] },
          { label: "In Progress", color: T.red, statuses: ["in_progress"] },
          { label: "Done", color: T.green, statuses: ["done"] },
        ].map(col => (
          <div key={col.label}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: col.color }} />
              <span style={{
                fontSize: 11, fontWeight: 700, letterSpacing: "0.1em",
                textTransform: "uppercase", color: col.color
              }}>{col.label}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {jobs.filter(j => col.statuses.includes(j.status)).map(j => (
                <div key={j.id} onClick={() => { setSelectedJob(j); setView("jobDetail"); }}
                  style={{
                    background: T.surface, border: `1px solid ${T.border}`, borderLeft: `3px solid ${col.color}`,
                    borderRadius: 12, padding: 24, cursor: "pointer"
                  }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                    <span style={{ fontSize: 11, color: T.muted, fontFamily: "'Space Mono', monospace" }}>{j.id}</span>
                    {statusBadge(j.status)}
                  </div>
                  <div style={{ fontSize: 14, color: T.cream, fontWeight: 600, marginBottom: 4 }}>{j.customer}</div>
                  <div style={{ fontSize: 12, color: T.muted, marginBottom: 4 }}>{j.car}</div>
                  <div style={{ fontSize: 12, color: T.muted, marginBottom: 12 }}>{j.service}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: T.muted }}>👤 {j.assignee}</span>
                    <span style={{ fontSize: 11, color: T.muted }}>{j.startDate}</span>
                  </div>
                </div>
              ))}
              {jobs.filter(j => col.statuses.includes(j.status)).length === 0 && (
                <div style={{
                  border: `1px dashed ${T.border}`, borderRadius: 8, padding: 20,
                  textAlign: "center", color: T.muted, fontSize: 11
                }}>Empty</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function JobDetail({ job, setView, role, setSelectedCustomer }) {
  if (!job) return null;
  const partsList = (job.parts || []).map(p => {
    const match = p.match(/\(₹(\d+)\)$/);
    if (match) {
      return { name: p.replace(/\(₹\d+\)$/, '').trim(), price: parseInt(match[1]) };
    }
    return { name: p, price: 1200 }; // fallback for mock data
  });
  
  const partsCost = partsList.reduce((sum, p) => sum + p.price, 0);
  const total = partsCost + (job.labour || 0);

  return (
    <div>
      <div style={{ marginBottom: 28, display: "flex", alignItems: "center", gap: 16 }}>
        <button onClick={() => setView("jobs")}
          style={{
            background: T.surface2, border: `1px solid ${T.border}`, color: T.muted,
            fontSize: 12, padding: "7px 14px", borderRadius: 6, cursor: "pointer"
          }}>← Back</button>
        <div>
          <Tag label={`Job ${job.id}`} />
          <h1 style={{
            fontFamily: "'Space Mono', monospace", fontSize: 20, fontWeight: 700,
            color: T.cream, marginTop: 6
          }}>{job.customer} — {job.service}</h1>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <Card>
          <Tag label="Job details" />
          <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              ["Customer", job.customer],
              ["Car", job.car],
              ["Service", job.service],
              ["Assigned", job.assignee],
              ["Start date", job.startDate],
              ["Status", statusBadge(job.status)],
            ].map(([k, v]) => (
              <div key={k} style={{
                display: "flex", justifyContent: "space-between",
                borderBottom: `1px solid ${T.border}`, paddingBottom: 10
              }}>
                <span style={{ fontSize: 12, color: T.muted }}>{k}</span>
                <span style={{ fontSize: 12, color: T.cream }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
            <Btn small variant="primary">Mark in progress</Btn>
            <Btn small variant="success">Mark done</Btn>
          </div>
        </Card>

        <Card>
          <Tag label="Parts used" />
          <div style={{ marginTop: 16 }}>
            {partsList.map(p => (
              <div key={p.name} style={{
                display: "flex", justifyContent: "space-between",
                padding: "10px 0", borderBottom: `1px solid ${T.border}`
              }}>
                <span style={{ fontSize: 12, color: T.cream }}>{p.name}</span>
                <span style={{ fontSize: 12, color: T.muted, fontFamily: "'Space Mono', monospace" }}>₹{p.price.toLocaleString()}</span>
              </div>
            ))}
            <div style={{
              display: "flex", justifyContent: "space-between",
              padding: "14px 0", borderBottom: `1px solid ${T.border}`
            }}>
              <span style={{ fontSize: 12, color: T.muted }}>Labour</span>
              <span style={{ fontSize: 12, color: T.cream, fontFamily: "'Space Mono', monospace" }}>₹{job.labour.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 14 }}>
              <span style={{ fontSize: 13, color: T.cream, fontWeight: 700 }}>Total</span>
              <span style={{
                fontSize: 13, color: T.red, fontWeight: 700,
                fontFamily: "'Space Mono', monospace"
              }}>₹{total.toLocaleString()}</span>
            </div>
          </div>
          {role === "owner" && (
            <div style={{ marginTop: 16 }}>
              <Btn variant="primary" style={{ width: "100%" }} onClick={() => { setSelectedCustomer({ name: job.customer }); setView('createInvoice'); }}>Generate invoice 🧾</Btn>
            </div>
          )}
          {role === "staff" && (
            <div style={{
              marginTop: 16, padding: "10px 14px", background: T.surface2,
              borderRadius: 8, fontSize: 12, color: T.muted
            }}>
              🔒 Billing is managed by the owner.
            </div>
          )}
        </Card>
      </div>

      <Card>
        <Tag label="Notes" />
        <p style={{ marginTop: 12, fontSize: 13, color: T.cream, lineHeight: 1.6 }}>{job.notes}</p>
        <textarea placeholder="Add a note..."
          style={{
            marginTop: 16, width: "100%", background: T.surface2, border: `1px solid ${T.border}`,
            borderRadius: 8, padding: 14, color: T.cream, fontSize: 13, fontFamily: "inherit",
            resize: "vertical", minHeight: 90, outline: "none"
          }} />
        <div style={{ marginTop: 10 }}>
          <Btn small variant="ghost">Save note</Btn>
        </div>
      </Card>
    </div>
  );
}

function Customers({ customersProp, setView, role, setSelectedCustomer }) {
  const [customers, setCustomers] = useState(customersProp || []);
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <Tag label="[ 04 ] Customers" />
        <h1 style={{
          fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700,
          color: T.cream, marginTop: 8
        }}>Customer records</h1>
        <p style={{ color: T.muted, fontSize: 13, marginTop: 4 }}>Full history and contact for every customer.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
        {customers.map(c => (
          <Card key={c.id} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: T.cream }}>{c.name}</div>
                <div style={{ fontSize: 12, color: T.muted, marginTop: 3 }}>{c.phone}</div>
              </div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: T.muted }}>{c.id}</span>
            </div>
            <div style={{
              borderTop: `1px solid ${T.border}`, paddingTop: 12, display: "flex",
              flexDirection: "column", gap: 8
            }}>
              {[
                ["Car", c.car],
                ["Visits", c.visits],
                ["Last visit", c.lastVisit || c.lastvisit],
                ["Total spend", "₹" + Number(c.totalSpend || c.totalspend || 0).toLocaleString()],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 12, color: T.muted }}>{k}</span>
                  <span style={{ fontSize: 12, color: T.cream, fontFamily: k === "Total spend" ? "'Space Mono', monospace" : "inherit" }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
              <Btn small variant="ghost" style={{ flex: 1 }}>History</Btn>
              <a href={wa(c.phone)} target="_blank" rel="noreferrer" style={{ flex: 1 }}>
                <Btn small variant="ghost" style={{ width: "100%" }}>WhatsApp</Btn>
              </a>
            </div>
            {role === "owner" && (
              <div style={{ marginTop: 8 }}>
                <Btn small variant="primary" style={{ width: "100%" }} onClick={() => { setSelectedCustomer(c); setView('createInvoice'); }}>Generate invoice</Btn>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

function InvoiceGenerator({ customer, setView }) {
  const [customerName, setCustomerName] = useState(customer?.name || "");
  const [customerPhone, setCustomerPhone] = useState(customer?.phone || "");
  const [items, setItems] = useState([{ desc: "", qty: 1, price: 0 }]);
  const [discount, setDiscount] = useState(0);

  const subtotal = items.reduce((acc, item) => acc + (item.qty * item.price), 0);
  const total = subtotal - discount;

  const handleSend = () => {
    let msg = `*SOUNDFORCE AUDIO STUDIO*\n_Premium Car Audio Installations_\n\n`;
    msg += `*Invoice for ${customerName}*\n`;
    msg += `------------------------\n`;
    items.forEach(i => {
      if (i.desc) {
        msg += `${i.desc} (x${i.qty}) - ₹${(i.qty * i.price).toLocaleString()}\n`;
      }
    });
    msg += `------------------------\n`;
    msg += `Subtotal: ₹${subtotal.toLocaleString()}\n`;
    if (discount > 0) msg += `Discount: -₹${discount.toLocaleString()}\n`;
    msg += `*Total: ₹${total.toLocaleString()}*\n\n`;
    msg += `Thank you for choosing SoundForce! Please let us know if you have any questions.`;
    
    const url = `https://wa.me/${customerPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  const addItem = () => setItems([...items, { desc: "", qty: 1, price: 0 }]);
  const updateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };
  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div>
      <div style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Tag label="[ 06 ] Invoice Generator" />
          <h1 style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: T.cream, marginTop: 8 }}>Generate Invoice</h1>
        </div>
        <Btn small variant="ghost" onClick={() => setView('billing')}>Back to Billing</Btn>
      </div>

      <Card style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
          <img src="/logo.png" alt="SoundForce" style={{ height: 44, filter: 'brightness(0) invert(1)', opacity: 0.9 }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            <label style={{ fontSize: 11, color: T.muted }}>Customer Name</label>
            <input value={customerName} onChange={e => setCustomerName(e.target.value)}
              style={{ width: '100%', background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 10, borderRadius: 6, marginTop: 4, outline: 'none' }} />
          </div>
          <div>
            <label style={{ fontSize: 11, color: T.muted }}>Customer Phone</label>
            <input value={customerPhone} onChange={e => setCustomerPhone(e.target.value)}
              style={{ width: '100%', background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 10, borderRadius: 6, marginTop: 4, outline: 'none' }} />
          </div>
        </div>
      </Card>

      <Card style={{ marginBottom: 24, padding: 0 }}>
        <div style={{ padding: 20, borderBottom: `1px solid ${T.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 600, color: T.cream }}>Line Items</span>
          <Btn small variant="ghost" onClick={addItem}>+ Add Item</Btn>
        </div>
        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {items.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <input placeholder="Description" value={item.desc} onChange={e => updateItem(i, 'desc', e.target.value)}
                style={{ flex: 2, background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 10, borderRadius: 6, outline: 'none' }} />
              <input type="number" placeholder="Qty" value={item.qty} onChange={e => updateItem(i, 'qty', e.target.value === '' ? '' : Number(e.target.value))}
                style={{ flex: 0.5, background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 10, borderRadius: 6, outline: 'none' }} />
              <input type="number" placeholder="Price (₹)" value={item.price} onChange={e => updateItem(i, 'price', e.target.value === '' ? '' : Number(e.target.value))}
                style={{ flex: 1, background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 10, borderRadius: 6, outline: 'none' }} />
              <button onClick={() => removeItem(i)} style={{ background: 'transparent', border: 'none', color: '#ff3333', cursor: 'pointer', fontSize: 18, padding: '0 8px' }}>×</button>
            </div>
          ))}
        </div>
      </Card>

      <Card style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-end' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '300px', color: T.muted, fontSize: 13 }}>
          <span>Subtotal:</span>
          <span>₹{subtotal.toLocaleString()}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '300px', color: T.muted, fontSize: 13, alignItems: 'center' }}>
          <span>Discount (₹):</span>
          <input type="number" value={discount} onChange={e => setDiscount(e.target.value === '' ? '' : Number(e.target.value))}
            style={{ width: '100px', background: T.surface2, border: `1px solid ${T.border}`, color: T.cream, padding: 6, borderRadius: 6, outline: 'none', textAlign: 'right' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '300px', color: T.cream, fontSize: 18, fontWeight: 700, marginTop: 8, paddingTop: 12, borderTop: `1px solid ${T.border}` }}>
          <span>Total:</span>
          <span>₹{total.toLocaleString()}</span>
        </div>
        <Btn variant="primary" style={{ width: '300px', marginTop: 16 }} onClick={handleSend}>Generate & Send via WhatsApp</Btn>
      </Card>
    </div>
  );
}

function Billing({ setView }) {
  return (
    <div>
      <div style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Tag label="[ 05 ] Billing" />
          <h1 style={{ fontFamily: "'Space Mono', monospace", fontSize: 22, fontWeight: 700, color: T.cream, marginTop: 8 }}>Billing</h1>
          <p style={{ color: T.muted, fontSize: 13, marginTop: 4 }}>Invoice generation and payment tracking. Owner only.</p>
        </div>
        <Btn small variant="primary" onClick={() => setView('createInvoice')}>Create New Invoice</Btn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 24 }}>
        {[
          { label: "This month", value: "₹62,400", color: T.green },
          { label: "Pending payment", value: "₹18,200", color: T.amber },
          { label: "Invoices issued", value: "7", color: T.blue },
        ].map(s => (
          <Card key={s.label}>
            <div style={{
              fontSize: 28, fontFamily: "'Space Mono', monospace",
              fontWeight: 700, color: s.color
            }}>{s.value}</div>
            <div style={{ fontSize: 11, color: T.muted, marginTop: 8 }}>{s.label}</div>
          </Card>
        ))}
      </div>
      <Card style={{ padding: 0 }}>
        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${T.border}` }}>
          <Tag label="Recent invoices" />
        </div>
        {[
          { id: "INV-003", customer: "Rahul Menon", amount: "₹28,500", date: "2026-07-05", status: "paid" },
          { id: "INV-002", customer: "Sijo Varghese", amount: "₹14,600", date: "2026-07-03", status: "pending" },
          { id: "INV-001", customer: "Arun Thomas", amount: "₹8,200", date: "2026-06-28", status: "paid" },
        ].map(inv => (
          <div key={inv.id} style={{
            padding: "18px 24px", borderBottom: `1px solid ${T.border}`,
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <div>
              <div style={{ fontSize: 13, color: T.cream, fontWeight: 600 }}>{inv.customer}</div>
              <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{inv.id} · {inv.date}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{
                fontFamily: "'Space Mono', monospace", fontSize: 14,
                fontWeight: 700, color: T.cream
              }}>{inv.amount}</span>
              {statusBadge(inv.status)}
              <Btn small variant="ghost">PDF</Btn>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ─── SIDEBAR ─────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "⬛", tag: "01" },
  { id: "bookings", label: "Bookings", icon: "📅", tag: "02" },
  { id: "jobs", label: "Job cards", icon: "🔧", tag: "03" },
  { id: "customers", label: "Customers", icon: "👤", tag: "04" },
  { id: "billing", label: "Billing", icon: "🧾", tag: "05", ownerOnly: true },
];

function Sidebar({ view, setView, role }) {
  return (
    <aside style={{
      width: 220, background: T.surface, borderRight: `1px solid ${T.border}`,
      display: "flex", flexDirection: "column", flexShrink: 0, height: "100vh",
      position: "sticky", top: 0
    }}>

      {/* LOGO */}
      <div style={{ padding: "24px 20px 20px", borderBottom: `1px solid ${T.border}` }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
          <img src="/logo.png" alt="SoundForce" style={{ height: '60px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
          <div style={{ fontSize: 9, color: T.muted, letterSpacing: "0.1em", marginLeft: 2 }}>STAFF PORTAL</div>
        </div>
      </div>

      {/* NAV */}
      <nav style={{ padding: "16px 10px", flex: 1 }}>
        {NAV_ITEMS.map(item => {
          if (item.ownerOnly && role !== "owner") return null;
          const active = view === item.id || (view === "jobDetail" && item.id === "jobs");
          return (
            <button key={item.id} onClick={() => setView(item.id)}
              style={{
                width: "100%", textAlign: "left", padding: "10px 12px",
                borderRadius: 8, border: "none", cursor: "pointer", marginBottom: 2,
                background: active ? T.redDim : "transparent",
                color: active ? T.red : T.muted,
                display: "flex", alignItems: "center", gap: 10, transition: "all .2s"
              }}>
              <span style={{
                fontSize: 9, fontFamily: "'Space Mono', monospace",
                color: active ? T.red : T.border, fontWeight: 700, minWidth: 22
              }}>
                {item.tag}
              </span>
              <span style={{ fontSize: 13, fontWeight: active ? 700 : 400 }}>{item.label}</span>
              {item.ownerOnly && (
                <span style={{
                  marginLeft: "auto", fontSize: 9, color: T.amber,
                  letterSpacing: "0.08em"
                }}>OWNER</span>
              )}
            </button>
          );
        })}
      </nav>

      <div style={{ padding: 16, borderTop: `1px solid ${T.border}` }}>
        <div style={{ fontSize: 9, color: T.muted, letterSpacing: "0.1em", marginBottom: 8 }}>
          LOGGED IN AS
        </div>
        <div style={{ fontSize: 12, color: T.cream, fontWeight: 600, letterSpacing: "0.05em", textTransform: 'capitalize' }}>
          {role === "owner" ? "👑 Owner" : "👤 Staff"}
        </div>
      </div>
    </aside>
  );
}

// ─── ROOT APP ────────────────────────────────────────────────────────────────
export default function SoundforcePortal() {
  const [view, setView] = useState("dashboard");
  const [role, setRole] = useState("staff");
  const [userName, setUserName] = useState("Team");
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [bookings, setBookings] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchData = async () => {
    // Get role from session
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user?.email) {
      const email = session.user.email;
      if (email.toLowerCase().includes('owner') || email.toLowerCase().includes('aromal')) {
        setRole('owner');
        setUserName('Aromal');
      } else {
        setRole('staff');
        const namePart = email.split('@')[0];
        setUserName(namePart.charAt(0).toUpperCase() + namePart.slice(1).replace(/[^a-zA-Z]/g, ' '));
      }
    }

    const [bRes, jRes, cRes] = await Promise.all([
      supabase.from("bookings").select("*"),
      supabase.from("jobs").select("*"),
      supabase.from("customers").select("*")
    ]);

    if (bRes.data) setBookings(bRes.data);
    if (jRes.data) setJobs(jRes.data);
    if (cRes.data) setCustomers(cRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  const renderView = () => {
    if (loading) return <div style={{ color: T.muted, padding: 40 }}>Loading data...</div>;

    switch (view) {
      case "dashboard": return <Dashboard setView={setView} setSelectedJob={setSelectedJob} role={role} bookings={bookings} jobs={jobs} customers={customers} userName={userName} />;
      case "bookings": return <Bookings role={role} bookingsProp={bookings} setView={setView} setSelectedBooking={setSelectedBooking} refreshData={fetchData} />;
      case "jobs": return <Jobs setView={setView} setSelectedJob={setSelectedJob} jobs={jobs} />;
      case "jobDetail": return <JobDetail job={selectedJob} setView={setView} role={role} setSelectedCustomer={setSelectedCustomer} />;
      case "customers": return <Customers customersProp={customers} setView={setView} role={role} setSelectedCustomer={setSelectedCustomer} />;
      case "billing": return role === "owner" ? <Billing setView={setView} /> : <div style={{ color: T.muted, padding: 40 }}>🔒 Owner access only.</div>;
      case "createInvoice": return role === "owner" ? <InvoiceGenerator setView={setView} customer={selectedCustomer} /> : <div style={{ color: T.muted, padding: 40 }}>🔒 Owner access only.</div>;
      case "addJob": return <AddJobCard setView={setView} refreshData={fetchData} booking={selectedBooking} />;
      default: return null;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: T.bg, fontFamily: "'Space Mono', monospace" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 3px; }
        a { text-decoration: none; }
        button { font-family: inherit; }
      `}</style>

      <Sidebar view={view} setView={setView} role={role} />

      <main style={{ flex: 1, padding: "48px 44px", overflowY: "auto", maxHeight: "100vh" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 28, gap: 8 }}>
          <button onClick={handleLogout}
            style={{
              fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 700,
              letterSpacing: "0.08em", textTransform: "uppercase", marginLeft: 16,
              padding: "6px 14px", borderRadius: 6, cursor: "pointer", border: "none",
              background: "transparent", color: T.red
            }}>
            LOG OUT
          </button>
        </div>

        {renderView()}
      </main>
    </div>
  );
}
