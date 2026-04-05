import { useState, useMemo } from "react";
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid } from "recharts";
import { TrendingUp, TrendingDown, Users, DollarSign, AlertTriangle, CheckCircle, Clock, Activity, Target, Zap, Shield, BarChart2, Settings, ChevronRight, Plus, X, Bell, Search, ArrowUpRight, ArrowDownRight, Star, Award, Briefcase, Globe, Mail, Phone, FileText, Lock, Eye, Trash2, Edit, Download, MoreVertical } from "lucide-react";

// ─── THEME ───────────────────────────────────────────────────────────────────
const T = {
  bg:      "#070d16",
  surface: "#0d1b2a",
  card:    "#111e2e",
  border:  "#1a2d42",
  gold:    "#c9a84c",
  goldLt:  "#f0d080",
  goldDim: "#7a6028",
  cyan:    "#00d4ff",
  green:   "#00e676",
  red:     "#ff4444",
  amber:   "#ffb347",
  text:    "#e8eaf0",
  muted:   "#5a7090",
  navy:    "#1b3557",
};

// ─── SAMPLE DATA ─────────────────────────────────────────────────────────────
const revenueData = [
  { m:"Jan", rev:4200, exp:1100, profit:3100 },
  { m:"Feb", rev:6800, exp:1400, profit:5400 },
  { m:"Mar", rev:8100, exp:1600, profit:6500 },
  { m:"Apr", rev:7400, exp:1800, profit:5600 },
  { m:"May", rev:11200, exp:2100, profit:9100 },
  { m:"Jun", rev:14800, exp:2400, profit:12400 },
];
const pipelineData = [
  { name:"Leads",    value:48, color:"#00d4ff" },
  { name:"Contacted",value:31, color:"#c9a84c" },
  { name:"Called",   value:18, color:"#7c4dff" },
  { name:"Proposal", value:9,  color:"#ff6b35" },
  { name:"Closed",   value:6,  color:"#00e676" },
];
const serviceData = [
  { name:"AI Automation", rev:18400, deals:12, margin:82 },
  { name:"Web Dev",       rev:10800, deals:18, margin:88 },
  { name:"Voice Agents",  rev:8600,  deals:7,  margin:75 },
  { name:"Lead Gen",      rev:6200,  deals:10, margin:78 },
  { name:"Cold Email",    rev:4100,  deals:8,  margin:84 },
];
const clients = [
  { id:"AX-001", name:"BrightSmile Dental",  industry:"Dental",      country:"USA",   mrr:300,  deal:900,  status:"Active",  score:92, ltv:4500,  paid:1500  },
  { id:"AX-002", name:"Nexus Real Estate",   industry:"Real Estate", country:"UK",    mrr:900,  deal:2200, status:"Active",  score:88, ltv:13000, paid:3100  },
  { id:"AX-003", name:"ShieldPath Insurance",industry:"Insurance",   country:"Canada",mrr:700,  deal:1500, status:"Active",  score:95, ltv:9900,  paid:4200  },
  { id:"AX-004", name:"LexBridge Law",       industry:"Law",         country:"AU",    mrr:1000, deal:3200, status:"Active",  score:76, ltv:15200, paid:4200  },
  { id:"AX-005", name:"CloudCart Ecomm",     industry:"E-commerce",  country:"USA",   mrr:400,  deal:1100, status:"At Risk", score:61, ltv:5900,  paid:1500  },
  { id:"AX-006", name:"MedFlow Health",      industry:"Healthcare",  country:"UK",    mrr:0,    deal:2800, status:"Inactive",score:55, ltv:2800,  paid:2800  },
];
const team = [
  { id:"T-001", name:"ZEX (ZXN)",       role:"CEO / Founder",    dept:"Leadership", salary:0,    status:"Active",  joined:"Jan 2026", access:"Admin"   },
  { id:"T-002", name:"Rahul Sharma",    role:"Automation VA",    dept:"Delivery",   salary:15000, status:"Active",  joined:"Mar 2026", access:"Executor"},
  { id:"T-003", name:"Priya Mehta",     role:"Web Builder VA",   dept:"Delivery",   salary:14000, status:"Active",  joined:"Apr 2026", access:"Executor"},
  { id:"T-004", name:"Arjun Singh",     role:"Sales VA",         dept:"Sales",      salary:12000, status:"Active",  joined:"Apr 2026", access:"Manager" },
  { id:"T-005", name:"Sneha Patel",     role:"Account Manager",  dept:"Operations", salary:18000, status:"Active",  joined:"May 2026", access:"Manager" },
  { id:"T-006", name:"Vikram Nair",     role:"Cold Email Spec",  dept:"Sales",      salary:11000, status:"Inactive",joined:"Feb 2026", access:"Executor"},
];
const alerts = [
  { type:"error",   msg:"CloudCart overdue payment — $400 (23 days)",       icon:AlertTriangle },
  { type:"warning", msg:"2 client contracts expiring this month",            icon:FileText      },
  { type:"warning", msg:"Cash reserve below 3-month threshold",              icon:Shield        },
  { type:"info",    msg:"Scaling trigger hit: 8 active clients → hire now", icon:Zap           },
  { type:"success", msg:"LexBridge Law paid retainer on time — Day 1",      icon:CheckCircle   },
];
const kpis = [
  { label:"CAC",               value:"$142",   change:"+12%",  up:false },
  { label:"LTV",               value:"$8,900", change:"+24%",  up:true  },
  { label:"LTV:CAC",           value:"62:1",   change:"+18%",  up:true  },
  { label:"Churn Rate",        value:"6.2%",   change:"-1.8%", up:true  },
  { label:"Cold Email Reply",  value:"4.1%",   change:"+0.9%", up:true  },
  { label:"Call Close Rate",   value:"31%",    change:"+6%",   up:true  },
  { label:"Revenue/Hour",      value:"$118",   change:"+22%",  up:true  },
  { label:"Retainer %",        value:"68%",    change:"+8%",   up:true  },
];
const decisions = [
  { date:"Jun 2026", decision:"Hired Automation VA",    outcome:"Delivery time cut 40%", result:"✅ Win" },
  { date:"May 2026", decision:"Launched Voice Agent offer", outcome:"3 clients in 30 days", result:"✅ Win" },
  { date:"Apr 2026", decision:"Ran Meta Ads ($500)",    outcome:"0 qualified leads",      result:"❌ Kill" },
  { date:"Mar 2026", decision:"Switched to Instantly.ai", outcome:"Reply rate +2.1%",    result:"✅ Win" },
];
const expenses = [
  { date:"Jun 2026", name:"GoHighLevel",   amt:97,  cat:"Tools",   method:"Card", recur:"Monthly" },
  { date:"Jun 2026", name:"Make.com",      amt:9,   cat:"Tools",   method:"Card", recur:"Monthly" },
  { date:"Jun 2026", name:"Voiceflow",     amt:50,  cat:"Tools",   method:"Card", recur:"Monthly" },
  { date:"Jun 2026", name:"Apollo.io",     amt:49,  cat:"Tools",   method:"Card", recur:"Monthly" },
  { date:"Jun 2026", name:"Instantly.ai",  amt:37,  cat:"Tools",   method:"Card", recur:"Monthly" },
  { date:"Jun 2026", name:"Team Salary x4",amt:1800,cat:"Team",   method:"Bank", recur:"Monthly" },
  { date:"Jun 2026", name:"Claude API",    amt:68,  cat:"Tools",   method:"Card", recur:"Usage"   },
  { date:"Jun 2026", name:"Loom + Notion", amt:28,  cat:"Tools",   method:"Card", recur:"Monthly" },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const fmt$ = (n) => "$" + n.toLocaleString();
const fmtPct = (n) => n + "%";
const healthScore = 74;

// ─── UI COMPONENTS ───────────────────────────────────────────────────────────
function Pill({ children, color = T.gold }) {
  return (
    <span style={{ background: color + "22", color, border: `1px solid ${color}44`,
      borderRadius:6, padding:"2px 10px", fontSize:11, fontWeight:700, letterSpacing:.5 }}>
      {children}
    </span>
  );
}

function Card({ children, style = {}, glow = false }) {
  return (
    <div style={{
      background: T.card, border: `1px solid ${T.border}`,
      borderRadius: 16, padding: "20px 24px",
      boxShadow: glow ? `0 0 40px ${T.gold}18` : "0 2px 20px #00000040",
      ...style
    }}>
      {children}
    </div>
  );
}

function MetricCard({ label, value, sub, icon: Icon, color = T.gold, trend, up }) {
  return (
    <Card style={{ minWidth: 0, flex: 1 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div>
          <div style={{ color: T.muted, fontSize: 11, fontWeight: 600, letterSpacing: 1,
            textTransform:"uppercase", marginBottom: 8 }}>{label}</div>
          <div style={{ color: T.text, fontSize: 28, fontWeight: 800, letterSpacing: -1 }}>{value}</div>
          {sub && <div style={{ color: T.muted, fontSize: 12, marginTop: 4 }}>{sub}</div>}
          {trend && (
            <div style={{ display:"flex", alignItems:"center", gap:4, marginTop:6,
              color: up ? T.green : T.red, fontSize: 12, fontWeight: 700 }}>
              {up ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>}
              {trend} vs last month
            </div>
          )}
        </div>
        <div style={{ background: color + "18", borderRadius: 12, padding: 10,
          border: `1px solid ${color}30` }}>
          <Icon size={20} color={color} />
        </div>
      </div>
    </Card>
  );
}

function SectionHeader({ title, sub, action }) {
  return (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
      <div>
        <h2 style={{ color: T.text, fontSize: 22, fontWeight: 800, margin:0, letterSpacing:-0.5 }}>{title}</h2>
        {sub && <div style={{ color: T.muted, fontSize: 13, marginTop:4 }}>{sub}</div>}
      </div>
      {action}
    </div>
  );
}

function Badge({ status }) {
  const map = {
    "Active":   { bg:"#00e67620", color:T.green,  text:"Active" },
    "At Risk":  { bg:"#ffb34720", color:T.amber,  text:"At Risk" },
    "Inactive": { bg:"#ff444420", color:T.red,    text:"Inactive" },
    "Admin":    { bg:"#c9a84c20", color:T.gold,   text:"Admin" },
    "Manager":  { bg:"#00d4ff20", color:T.cyan,   text:"Manager" },
    "Executor": { bg:"#7a608820", color:"#b088cc", text:"Executor" },
    "Paid":     { bg:"#00e67620", color:T.green,  text:"Paid" },
    "Pending":  { bg:"#ffb34720", color:T.amber,  text:"Pending" },
    "Overdue":  { bg:"#ff444420", color:T.red,    text:"Overdue" },
  };
  const s = map[status] || { bg:"#ffffff10", color:T.muted, text:status };
  return (
    <span style={{ background:s.bg, color:s.color, borderRadius:6,
      padding:"3px 10px", fontSize:11, fontWeight:700 }}>{s.text}</span>
  );
}

// ─── SECTIONS ────────────────────────────────────────────────────────────────

function CEODashboard() {
  const totalRev = revenueData.reduce((a,b)=>a+b.rev,0);
  const totalExp = revenueData.reduce((a,b)=>a+b.exp,0);
  const netProfit = totalRev - totalExp;
  const mrr = clients.filter(c=>c.status==="Active").reduce((a,b)=>a+b.mrr,0);
  const activeClients = clients.filter(c=>c.status==="Active").length;

  return (
    <div>
      <div style={{ marginBottom:32 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:6 }}>
          <div style={{ width:4, height:28, background:T.gold, borderRadius:2 }}/>
          <h1 style={{ color:T.text, fontSize:28, fontWeight:900, margin:0, letterSpacing:-1 }}>
            CEO Command Centre
          </h1>
        </div>
        <div style={{ color:T.muted, fontSize:14, marginLeft:16 }}>
          AUREXION · AI Automation + Web Agency · Real-time overview
        </div>
      </div>

      {/* Alerts bar */}
      <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:28 }}>
        {alerts.slice(0,3).map((a,i) => (
          <div key={i} style={{
            display:"flex", alignItems:"center", gap:12, padding:"10px 16px",
            background: a.type==="error" ? "#ff444412" : a.type==="warning" ? "#ffb34712" : a.type==="success" ? "#00e67612" : "#00d4ff12",
            border: `1px solid ${a.type==="error" ? T.red+"40" : a.type==="warning" ? T.amber+"40" : a.type==="success" ? T.green+"40" : T.cyan+"40"}`,
            borderRadius:10, fontSize:13, color:T.text
          }}>
            <a.icon size={15} color={a.type==="error" ? T.red : a.type==="warning" ? T.amber : a.type==="success" ? T.green : T.cyan}/>
            <span style={{ fontWeight:600 }}>{a.msg}</span>
          </div>
        ))}
      </div>

      {/* KPI Row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:24 }}>
        <MetricCard label="YTD Revenue"    value={fmt$(totalRev)}  sub="Jan–Jun 2026" icon={DollarSign} color={T.gold}  trend="+34%" up={true} />
        <MetricCard label="Net Profit"     value={fmt$(netProfit)} sub="70% margin"   icon={TrendingUp} color={T.green} trend="+41%" up={true} />
        <MetricCard label="Monthly MRR"    value={fmt$(mrr)}       sub="6 retainers"  icon={Activity}   color={T.cyan}  trend="+18%" up={true} />
        <MetricCard label="Active Clients" value={activeClients}   sub="1 at-risk"    icon={Users}      color="#7c4dff" trend="+2"   up={true} />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:20, marginBottom:20 }}>
        {/* Revenue chart */}
        <Card glow>
          <div style={{ color:T.muted, fontSize:11, fontWeight:700, letterSpacing:1, textTransform:"uppercase", marginBottom:4 }}>Revenue vs Expenses vs Profit</div>
          <div style={{ color:T.text, fontSize:16, fontWeight:800, marginBottom:16 }}>6-Month Financial Performance</div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"   stopColor={T.gold}  stopOpacity={0.3}/>
                  <stop offset="95%"  stopColor={T.gold}  stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={T.green} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={T.green} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={T.border}/>
              <XAxis dataKey="m" stroke={T.muted} tick={{ fontSize:11 }}/>
              <YAxis stroke={T.muted} tick={{ fontSize:11 }} tickFormatter={v=>"$"+v/1000+"k"}/>
              <Tooltip contentStyle={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:8, color:T.text }}
                       formatter={(v,n)=>["$"+v.toLocaleString(),n.charAt(0).toUpperCase()+n.slice(1)]}/>
              <Area type="monotone" dataKey="rev"    stroke={T.gold}  fill="url(#gRev)"    strokeWidth={2}/>
              <Area type="monotone" dataKey="profit" stroke={T.green} fill="url(#gProfit)" strokeWidth={2}/>
              <Area type="monotone" dataKey="exp"    stroke={T.red}   fill="none"          strokeWidth={2} strokeDasharray="4 4"/>
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Health Score + Pipeline */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <Card glow>
            <div style={{ color:T.muted, fontSize:11, fontWeight:700, letterSpacing:1, textTransform:"uppercase", marginBottom:12 }}>Business Health Score</div>
            <div style={{ display:"flex", alignItems:"center", gap:16 }}>
              <div style={{ position:"relative", width:80, height:80 }}>
                <svg width="80" height="80" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="34" fill="none" stroke={T.border} strokeWidth="8"/>
                  <circle cx="40" cy="40" r="34" fill="none" stroke={T.gold} strokeWidth="8"
                    strokeDasharray={`${(healthScore/100)*213.6} 213.6`}
                    strokeLinecap="round" transform="rotate(-90 40 40)"/>
                </svg>
                <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center",
                  justifyContent:"center", flexDirection:"column" }}>
                  <div style={{ color:T.gold, fontSize:20, fontWeight:900 }}>{healthScore}</div>
                </div>
              </div>
              <div>
                <div style={{ color:T.text, fontSize:15, fontWeight:700 }}>Good</div>
                <div style={{ color:T.muted, fontSize:12 }}>2 risks flagged</div>
                <div style={{ color:T.amber, fontSize:11, marginTop:4 }}>⚠ Cash reserve low</div>
              </div>
            </div>
          </Card>

          <Card>
            <div style={{ color:T.muted, fontSize:11, fontWeight:700, letterSpacing:1, textTransform:"uppercase", marginBottom:12 }}>Sales Pipeline</div>
            {pipelineData.slice(0,4).map((p,i)=>(
              <div key={i} style={{ marginBottom:10 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                  <span style={{ color:T.text, fontSize:12 }}>{p.name}</span>
                  <span style={{ color:p.color, fontSize:12, fontWeight:700 }}>{p.value}</span>
                </div>
                <div style={{ background:T.border, borderRadius:4, height:5 }}>
                  <div style={{ background:p.color, width:`${(p.value/48)*100}%`, height:"100%", borderRadius:4 }}/>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
        <MetricCard label="Team Size"       value="5"       sub="4 active roles"    icon={Briefcase} color="#b088cc" />
        <MetricCard label="Pipeline Value"  value="$48,200" sub="9 open proposals"  icon={Target}    color={T.cyan}  />
        <MetricCard label="Cash Reserve"    value="$6,400"  sub="1.8 months runway" icon={Shield}    color={T.amber} />
        <MetricCard label="Agency Valuation"value="$312K"   sub="3.1x ARR multiple" icon={Award}     color={T.gold}  />
      </div>
    </div>
  );
}

function FinancialView() {
  const [tab, setTab] = useState("pl");
  const totalRev = revenueData.reduce((a,b)=>a+b.rev,0);
  const totalExp = revenueData.reduce((a,b)=>a+b.exp,0);

  return (
    <div>
      <SectionHeader title="Financial Control Centre" sub="Revenue · Expenses · P&L · Allocation · Tax" />

      <div style={{ display:"flex", gap:8, marginBottom:24 }}>
        {[["pl","P&L Overview"],["revenue","Revenue"],["expenses","Expenses"],["allocation","Profit Allocation"],["tax","Tax Tracker"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{
            padding:"8px 16px", borderRadius:8, border:`1px solid ${tab===k ? T.gold : T.border}`,
            background: tab===k ? T.gold+"22" : "transparent", color: tab===k ? T.gold : T.muted,
            fontSize:12, fontWeight:700, cursor:"pointer"
          }}>{l}</button>
        ))}
      </div>

      {tab === "pl" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
          <Card glow>
            <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Monthly P&L — 2026</div>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead>
                <tr>
                  {["Month","Revenue","Expenses","Net Profit","Margin"].map(h=>(
                    <th key={h} style={{ color:T.muted, fontSize:11, fontWeight:700, letterSpacing:.5,
                      textAlign:"left", paddingBottom:10, borderBottom:`1px solid ${T.border}`, textTransform:"uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {revenueData.map((r,i)=>(
                  <tr key={i}>
                    <td style={{ padding:"10px 0", color:T.text, fontSize:13, fontWeight:600 }}>{r.m}</td>
                    <td style={{ color:T.gold, fontSize:13, fontWeight:700 }}>{fmt$(r.rev)}</td>
                    <td style={{ color:T.red,  fontSize:13 }}>{fmt$(r.exp)}</td>
                    <td style={{ color:T.green,fontSize:13, fontWeight:700 }}>{fmt$(r.profit)}</td>
                    <td><Badge status="Paid"/></td>
                  </tr>
                ))}
                <tr style={{ borderTop:`2px solid ${T.gold}` }}>
                  <td style={{ padding:"12px 0", color:T.gold, fontWeight:900, fontSize:13 }}>TOTAL</td>
                  <td style={{ color:T.gold, fontWeight:900, fontSize:14 }}>{fmt$(totalRev)}</td>
                  <td style={{ color:T.red,  fontWeight:700, fontSize:13 }}>{fmt$(totalExp)}</td>
                  <td style={{ color:T.green,fontWeight:900, fontSize:14 }}>{fmt$(totalRev-totalExp)}</td>
                  <td style={{ color:T.gold, fontWeight:700 }}>{Math.round((totalRev-totalExp)/totalRev*100)}%</td>
                </tr>
              </tbody>
            </table>
          </Card>

          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            <Card>
              <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Service Revenue Breakdown</div>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={serviceData} layout="vertical">
                  <XAxis type="number" stroke={T.muted} tick={{fontSize:10}} tickFormatter={v=>"$"+v/1000+"k"}/>
                  <YAxis type="category" dataKey="name" stroke={T.muted} tick={{fontSize:10}} width={90}/>
                  <Tooltip contentStyle={{background:T.card,border:`1px solid ${T.border}`,borderRadius:8,color:T.text}}
                           formatter={v=>["$"+v.toLocaleString()]}/>
                  <Bar dataKey="rev" fill={T.gold} radius={[0,6,6,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </Card>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
              {[
                { l:"Gross Margin",    v:"76%",     c:T.green },
                { l:"Recurring Rev",  v:"68%",     c:T.cyan  },
                { l:"One-Time Rev",   v:"32%",     c:T.gold  },
              ].map((m,i)=>(
                <Card key={i} style={{ padding:"14px 16px", textAlign:"center" }}>
                  <div style={{ color:m.c, fontSize:22, fontWeight:900 }}>{m.v}</div>
                  <div style={{ color:T.muted, fontSize:11, marginTop:4 }}>{m.l}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "expenses" && (
        <Card>
          <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Expense Tracker — June 2026</div>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr>
                {["Date","Expense","Amount","Category","Method","Recurring"].map(h=>(
                  <th key={h} style={{ color:T.muted, fontSize:11, fontWeight:700, textAlign:"left",
                    paddingBottom:10, borderBottom:`1px solid ${T.border}`, textTransform:"uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {expenses.map((e,i)=>(
                <tr key={i} style={{ borderBottom:`1px solid ${T.border}20` }}>
                  <td style={{ padding:"10px 0", color:T.muted, fontSize:12 }}>{e.date}</td>
                  <td style={{ color:T.text, fontSize:13, fontWeight:600 }}>{e.name}</td>
                  <td style={{ color:T.red, fontSize:13, fontWeight:700 }}>-{fmt$(e.amt)}</td>
                  <td><Pill color={T.cyan}>{e.cat}</Pill></td>
                  <td style={{ color:T.muted, fontSize:12 }}>{e.method}</td>
                  <td style={{ color:T.amber, fontSize:12 }}>{e.recur}</td>
                </tr>
              ))}
              <tr style={{ borderTop:`2px solid ${T.border}` }}>
                <td colSpan={2} style={{ padding:"12px 0", color:T.gold, fontWeight:900, fontSize:13 }}>TOTAL EXPENSES</td>
                <td style={{ color:T.red, fontWeight:900, fontSize:14 }}>-{fmt$(expenses.reduce((a,b)=>a+b.amt,0))}</td>
                <td colSpan={3}/>
              </tr>
            </tbody>
          </table>
        </Card>
      )}

      {tab === "allocation" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
          <Card glow>
            <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:20 }}>Profit Allocation System</div>
            {[
              { label:"Operations (tools + team)", pct:35, amt:4340, color:T.red   },
              { label:"Personal Withdrawal",       pct:30, amt:3720, color:T.gold  },
              { label:"Reinvestment",              pct:25, amt:3100, color:T.cyan  },
              { label:"Emergency Reserve",         pct:5,  amt:620,  color:T.amber },
              { label:"Tax Reserve",               pct:5,  amt:620,  color:"#b088cc"},
            ].map((a,i)=>(
              <div key={i} style={{ marginBottom:16 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                  <span style={{ color:T.text, fontSize:13, fontWeight:600 }}>{a.label}</span>
                  <span style={{ color:a.color, fontSize:13, fontWeight:800 }}>{a.pct}% · {fmt$(a.amt)}</span>
                </div>
                <div style={{ background:T.border, borderRadius:6, height:8 }}>
                  <div style={{ background:a.color, width:`${a.pct*2.5}%`, height:"100%", borderRadius:6,
                    boxShadow:`0 0 8px ${a.color}60` }}/>
                </div>
              </div>
            ))}
          </Card>
          <Card>
            <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Cash Reserve Tracker</div>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", marginBottom:20 }}>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={[{v:6400},{v:12600}]} cx="50%" cy="50%" innerRadius={55} outerRadius={80}
                    dataKey="v" startAngle={90} endAngle={-270}>
                    <Cell fill={T.amber}/>
                    <Cell fill={T.border}/>
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ textAlign:"center" }}>
              <div style={{ color:T.amber, fontSize:28, fontWeight:900 }}>$6,400</div>
              <div style={{ color:T.muted, fontSize:13 }}>of $19,000 target (3-month buffer)</div>
              <div style={{ color:T.red, fontSize:12, marginTop:8, fontWeight:700 }}>⚠ 34% funded — build this urgently</div>
            </div>
          </Card>
        </div>
      )}

      {tab === "tax" && (
        <Card>
          <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:4 }}>Tax Reserve Tracker — India ITR-4 (Presumptive)</div>
          <div style={{ color:T.muted, fontSize:12, marginBottom:20 }}>International income = 0% GST · 50% presumptive income · Consult CA above Rs 50K/month</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:20 }}>
            {[
              { l:"Gross Revenue (YTD)",  v:fmt$(totalRev),          c:T.gold  },
              { l:"Taxable Income (50%)", v:fmt$(totalRev*0.5),      c:T.amber },
              { l:"Est Tax Liability",    v:fmt$(totalRev*0.5*0.26), c:T.red   },
            ].map((m,i)=>(
              <Card key={i} style={{ background:T.surface, padding:"14px 16px", textAlign:"center" }}>
                <div style={{ color:m.c, fontSize:20, fontWeight:900 }}>{m.v}</div>
                <div style={{ color:T.muted, fontSize:11, marginTop:4 }}>{m.l}</div>
              </Card>
            ))}
          </div>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr>{["Month","Revenue","Taxable (50%)","Tax Liability","10% Reserve","Status"].map(h=>(
                <th key={h} style={{ color:T.muted, fontSize:11, fontWeight:700, textAlign:"left",
                  paddingBottom:10, borderBottom:`1px solid ${T.border}`, textTransform:"uppercase" }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {revenueData.map((r,i)=>(
                <tr key={i} style={{ borderBottom:`1px solid ${T.border}20` }}>
                  <td style={{ padding:"10px 0", color:T.text, fontWeight:700, fontSize:13 }}>{r.m}</td>
                  <td style={{ color:T.gold, fontSize:13 }}>{fmt$(r.rev)}</td>
                  <td style={{ color:T.amber,fontSize:13 }}>{fmt$(r.rev*0.5)}</td>
                  <td style={{ color:T.red,  fontSize:13 }}>{fmt$(r.rev*0.5*0.26)}</td>
                  <td style={{ color:T.cyan, fontSize:13 }}>{fmt$(r.rev*0.1)}</td>
                  <td><Badge status="Paid"/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === "revenue" && (
        <Card>
          <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Revenue Tracker</div>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr>{["Client","Service","Amount","Method","Type","Status"].map(h=>(
                <th key={h} style={{ color:T.muted, fontSize:11, fontWeight:700, textAlign:"left",
                  paddingBottom:10, borderBottom:`1px solid ${T.border}`, textTransform:"uppercase" }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {clients.filter(c=>c.paid>0).map((c,i)=>(
                <tr key={i} style={{ borderBottom:`1px solid ${T.border}20` }}>
                  <td style={{ padding:"10px 0", color:T.text, fontSize:13, fontWeight:700 }}>{c.name}</td>
                  <td style={{ color:T.muted, fontSize:12 }}>AI Package</td>
                  <td style={{ color:T.gold, fontSize:13, fontWeight:800 }}>{fmt$(c.paid)}</td>
                  <td style={{ color:T.muted, fontSize:12 }}>Payoneer</td>
                  <td><Pill color={c.mrr>0?T.cyan:T.gold}>{c.mrr>0?"Retainer":"One-Time"}</Pill></td>
                  <td><Badge status="Paid"/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}

function ClientsView() {
  return (
    <div>
      <SectionHeader title="Client Management" sub="LTV · Score · MRR · Status"
        action={<button style={{ background:T.gold, color:T.bg, border:"none", borderRadius:8,
          padding:"8px 16px", fontWeight:800, fontSize:12, cursor:"pointer" }}>
          <Plus size={14} style={{ verticalAlign:"middle", marginRight:4 }}/>Add Client</button>}/>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:24 }}>
        <MetricCard label="Active Clients"  value={clients.filter(c=>c.status==="Active").length}  icon={CheckCircle} color={T.green}/>
        <MetricCard label="At-Risk Clients" value={clients.filter(c=>c.status==="At Risk").length} icon={AlertTriangle} color={T.amber}/>
        <MetricCard label="Total LTV"       value={fmt$(clients.reduce((a,b)=>a+b.ltv,0))} icon={DollarSign} color={T.gold}/>
      </div>

      <Card>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr>{["ID","Client","Industry","Country","Deal $","MRR","Status","Score","LTV","Total Paid"].map(h=>(
              <th key={h} style={{ color:T.muted, fontSize:11, fontWeight:700, textAlign:"left",
                paddingBottom:12, borderBottom:`1px solid ${T.border}`, textTransform:"uppercase" }}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {clients.map((c,i)=>(
              <tr key={i} style={{ borderBottom:`1px solid ${T.border}20`, transition:"background .2s" }}
                onMouseEnter={e=>e.currentTarget.style.background=T.surface}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <td style={{ padding:"12px 0", color:T.muted, fontSize:11, fontFamily:"monospace" }}>{c.id}</td>
                <td style={{ color:T.text, fontSize:13, fontWeight:700 }}>{c.name}</td>
                <td><Pill color={T.cyan}>{c.industry}</Pill></td>
                <td style={{ color:T.muted, fontSize:12 }}>{c.country}</td>
                <td style={{ color:T.gold, fontWeight:800, fontSize:13 }}>{fmt$(c.deal)}</td>
                <td style={{ color:c.mrr>0?T.green:T.muted, fontWeight:700, fontSize:13 }}>{c.mrr>0?fmt$(c.mrr):"—"}</td>
                <td><Badge status={c.status}/></td>
                <td>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ background:T.border, borderRadius:4, height:6, width:60, overflow:"hidden" }}>
                      <div style={{ width:`${c.score}%`, height:"100%", borderRadius:4,
                        background: c.score>=80 ? T.green : c.score>=60 ? T.amber : T.red }}/>
                    </div>
                    <span style={{ color:T.text, fontSize:12, fontWeight:700 }}>{c.score}</span>
                  </div>
                </td>
                <td style={{ color:T.text, fontSize:13, fontWeight:700 }}>{fmt$(c.ltv)}</td>
                <td style={{ color:T.green, fontSize:13, fontWeight:700 }}>{fmt$(c.paid)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div style={{ marginTop:20 }}>
        <Card>
          <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Client Quality Scoring System</div>
          <div style={{ color:T.muted, fontSize:12, marginBottom:16 }}>
            Score = Payment behavior (40%) + Long-term value (30%) + Communication (20%) + Referrals (10%)
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
            {clients.filter(c=>c.status==="Active").slice(0,3).map((c,i)=>(
              <div key={i} style={{ background:T.surface, borderRadius:12, padding:"14px 16px",
                border:`1px solid ${c.score>=80?T.green+"40":c.score>=60?T.amber+"40":T.red+"40"}` }}>
                <div style={{ color:T.text, fontSize:13, fontWeight:700, marginBottom:6 }}>{c.name}</div>
                <div style={{ color: c.score>=80?T.green:c.score>=60?T.amber:T.red, fontSize:28, fontWeight:900 }}>{c.score}</div>
                <div style={{ color:T.muted, fontSize:11 }}>{c.score>=80?"Premium Client":c.score>=60?"Standard":"Watch"}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function SalesPipeline() {
  const [drag, setDrag] = useState(null);
  const totalPipeline = 48200;
  const closeRate = 31;

  return (
    <div>
      <SectionHeader title="Sales Pipeline + Marketing ROI"
        sub="Pipeline · Lead Sources · Conversion · Offers" />

      <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:14, marginBottom:24 }}>
        {pipelineData.map((p,i)=>(
          <Card key={i} style={{ textAlign:"center", borderColor:p.color+"40" }}>
            <div style={{ color:p.color, fontSize:32, fontWeight:900 }}>{p.value}</div>
            <div style={{ color:T.muted, fontSize:12, marginTop:4 }}>{p.name}</div>
          </Card>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
        <Card>
          <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Lead Source Analysis</div>
          {[
            { source:"Cold Email",    leads:24, closed:4, rev:6800, color:T.gold   },
            { source:"Upwork",        leads:12, closed:3, rev:4200, color:T.cyan   },
            { source:"Fiverr",        leads:8,  closed:2, rev:2100, color:T.green  },
            { source:"LinkedIn",      leads:6,  closed:1, rev:1500, color:"#7c4dff"},
            { source:"Referrals",     leads:4,  closed:2, rev:5400, color:T.amber  },
          ].map((s,i)=>(
            <div key={i} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12,
              padding:"10px 14px", background:T.surface, borderRadius:10, border:`1px solid ${T.border}` }}>
              <div style={{ width:10, height:10, borderRadius:"50%", background:s.color, flexShrink:0 }}/>
              <div style={{ flex:1, color:T.text, fontSize:13, fontWeight:600 }}>{s.source}</div>
              <div style={{ color:T.muted, fontSize:12 }}>{s.leads} leads</div>
              <div style={{ color:T.green, fontSize:12, fontWeight:700 }}>{s.closed} closed</div>
              <div style={{ color:T.gold, fontSize:12, fontWeight:800 }}>{fmt$(s.rev)}</div>
            </div>
          ))}
        </Card>

        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <Card>
            <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Marketing ROI Tracker</div>
            {[
              { label:"Ad Spend",           value:"$500",  color:T.red   },
              { label:"Leads Generated",    value:"0",     color:T.amber },
              { label:"Cost Per Lead",      value:"N/A",   color:T.muted },
              { label:"Meta ROI",           value:"-100%", color:T.red   },
              { label:"Cold Email ROI",     value:"1,260%",color:T.green },
            ].map((m,i)=>(
              <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0",
                borderBottom:`1px solid ${T.border}20` }}>
                <span style={{ color:T.muted, fontSize:13 }}>{m.label}</span>
                <span style={{ color:m.color, fontSize:13, fontWeight:700 }}>{m.value}</span>
              </div>
            ))}
          </Card>
          <Card>
            <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Offer Performance</div>
            {serviceData.map((s,i)=>(
              <div key={i} style={{ marginBottom:12 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                  <span style={{ color:T.text, fontSize:12, fontWeight:600 }}>{s.name}</span>
                  <span style={{ color:T.gold, fontSize:12, fontWeight:700 }}>{s.deals} deals · {s.margin}%</span>
                </div>
                <div style={{ background:T.border, borderRadius:4, height:5 }}>
                  <div style={{ background:T.gold, width:`${s.margin}%`, height:"100%", borderRadius:4 }}/>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>

      <Card>
        <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Experiment Tracker</div>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr>{["Date","Decision / Experiment","Outcome","Result"].map(h=>(
              <th key={h} style={{ color:T.muted, fontSize:11, fontWeight:700, textAlign:"left",
                paddingBottom:10, borderBottom:`1px solid ${T.border}`, textTransform:"uppercase" }}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {decisions.map((d,i)=>(
              <tr key={i} style={{ borderBottom:`1px solid ${T.border}20` }}>
                <td style={{ padding:"10px 0", color:T.muted, fontSize:12 }}>{d.date}</td>
                <td style={{ color:T.text, fontSize:13, fontWeight:600 }}>{d.decision}</td>
                <td style={{ color:T.muted, fontSize:12 }}>{d.outcome}</td>
                <td style={{ fontSize:13, fontWeight:700 }}>{d.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function TeamView() {
  return (
    <div>
      <SectionHeader title="Team + Organization Management"
        sub="Members · Roles · Salary · Access · History"
        action={<button style={{ background:T.gold, color:T.bg, border:"none", borderRadius:8,
          padding:"8px 16px", fontWeight:800, fontSize:12, cursor:"pointer" }}>
          <Plus size={14} style={{ verticalAlign:"middle", marginRight:4 }}/>Add Member</button>}/>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:24 }}>
        <MetricCard label="Total Team"      value={team.filter(t=>t.status==="Active").length} icon={Users}     color={T.cyan}  />
        <MetricCard label="Monthly Payroll" value={fmt$(team.reduce((a,b)=>a+b.salary,0))} icon={DollarSign} color={T.red}   />
        <MetricCard label="Departments"     value="4"   sub="Sales·Delivery·Ops·Tech"         icon={Briefcase} color={T.gold}  />
        <MetricCard label="Avg Performance" value="88%" sub="Q2 2026"                          icon={Star}      color={T.green} />
      </div>

      {/* Org chart visual */}
      <Card style={{ marginBottom:20 }}>
        <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:20 }}>Organization Structure</div>
        <div style={{ display:"flex", justifyContent:"center", gap:0, position:"relative" }}>
          {/* CEO */}
          <div style={{ textAlign:"center", position:"absolute", top:0, left:"50%", transform:"translateX(-50%)" }}>
            <div style={{ background: T.gold+"22", border:`2px solid ${T.gold}`, borderRadius:12,
              padding:"10px 20px", color:T.gold, fontWeight:800, fontSize:12, whiteSpace:"nowrap" }}>
              ZEX — CEO / Founder
            </div>
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"space-around", paddingTop:70 }}>
          {[
            { dept:"Sales",      members:["Sales VA"],           color:T.cyan   },
            { dept:"Delivery",   members:["Auto VA","Web VA"],   color:T.green  },
            { dept:"Operations", members:["Account Mgr"],        color:T.amber  },
            { dept:"Leadership", members:["CEO/Founder"],        color:T.gold   },
          ].map((d,i)=>(
            <div key={i} style={{ textAlign:"center" }}>
              <div style={{ background:d.color+"22", border:`1px solid ${d.color}40`, borderRadius:10,
                padding:"8px 16px", color:d.color, fontWeight:700, fontSize:12, marginBottom:10 }}>
                {d.dept}
              </div>
              {d.members.map((m,j)=>(
                <div key={j} style={{ background:T.surface, border:`1px solid ${T.border}`,
                  borderRadius:8, padding:"6px 12px", color:T.text, fontSize:11,
                  marginBottom:6, fontWeight:500 }}>{m}</div>
              ))}
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Team Database</div>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr>{["ID","Name","Role","Department","Salary (₹)","Status","Joined","Access","Actions"].map(h=>(
              <th key={h} style={{ color:T.muted, fontSize:11, fontWeight:700, textAlign:"left",
                paddingBottom:12, borderBottom:`1px solid ${T.border}`, textTransform:"uppercase" }}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {team.map((m,i)=>(
              <tr key={i} style={{ borderBottom:`1px solid ${T.border}20`, opacity:m.status==="Inactive"?.5:1 }}
                onMouseEnter={e=>e.currentTarget.style.background=T.surface}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <td style={{ padding:"12px 0", color:T.muted, fontSize:11, fontFamily:"monospace" }}>{m.id}</td>
                <td style={{ color:T.text, fontSize:13, fontWeight:700 }}>{m.name}</td>
                <td style={{ color:T.muted, fontSize:12 }}>{m.role}</td>
                <td><Pill color={T.cyan}>{m.dept}</Pill></td>
                <td style={{ color:m.salary>0?T.text:T.gold, fontSize:13, fontWeight:700 }}>
                  {m.salary>0?`₹${m.salary.toLocaleString()}`:"Founder"}
                </td>
                <td><Badge status={m.status}/></td>
                <td style={{ color:T.muted, fontSize:12 }}>{m.joined}</td>
                <td><Badge status={m.access}/></td>
                <td>
                  <div style={{ display:"flex", gap:8 }}>
                    <Edit size={14} color={T.muted} style={{ cursor:"pointer" }}/>
                    <Eye size={14} color={T.muted} style={{ cursor:"pointer" }}/>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginTop:20 }}>
        <Card>
          <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Access Control Matrix</div>
          {[
            { resource:"Finance",      admin:true, manager:false, executor:false },
            { resource:"Client Data",  admin:true, manager:true,  executor:false },
            { resource:"Tool Access",  admin:true, manager:true,  executor:true  },
            { resource:"Invoicing",    admin:true, manager:false, executor:false },
            { resource:"Team Data",    admin:true, manager:true,  executor:false },
            { resource:"Delivery",     admin:true, manager:true,  executor:true  },
          ].map((r,i)=>(
            <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"8px 0",
              borderBottom:`1px solid ${T.border}20` }}>
              <span style={{ color:T.text, fontSize:12, flex:1, fontWeight:600 }}>{r.resource}</span>
              {[["Admin",r.admin,T.gold],["Manager",r.manager,T.cyan],["Executor",r.executor,"#b088cc"]].map(([label,has,color])=>(
                <div key={label} style={{ display:"flex", alignItems:"center", gap:4, width:70 }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:has?color:T.border }}/>
                  <span style={{ color:has?color:T.border, fontSize:10 }}>{label}</span>
                </div>
              ))}
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Founder Focus Tracker</div>
          <div style={{ color:T.muted, fontSize:12, marginBottom:16 }}>High-value vs Low-value work allocation</div>
          {[
            { task:"Sales calls + closing",    hrs:8,  value:"High",   color:T.green },
            { task:"Strategy + planning",      hrs:4,  value:"High",   color:T.green },
            { task:"Client delivery",          hrs:6,  value:"Medium", color:T.amber },
            { task:"Admin + reporting",        hrs:3,  value:"Low",    color:T.red   },
            { task:"Cold email outreach",      hrs:5,  value:"High",   color:T.green },
          ].map((t,i)=>(
            <div key={i} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
              <div style={{ flex:1, color:T.text, fontSize:12 }}>{t.task}</div>
              <div style={{ color:T.muted, fontSize:12 }}>{t.hrs}h/wk</div>
              <Pill color={t.color}>{t.value}</Pill>
            </div>
          ))}
          <div style={{ borderTop:`1px solid ${T.border}`, paddingTop:12, marginTop:4,
            color:T.muted, fontSize:12 }}>
            High-value time: <span style={{ color:T.green, fontWeight:700 }}>65%</span> ·
            Target: <span style={{ color:T.gold }}>75%+</span>
          </div>
        </Card>
      </div>
    </div>
  );
}

function RiskView() {
  return (
    <div>
      <SectionHeader title="Risk & Control Centre"
        sub="Alerts · Health Score · Contracts · Churn · Scaling Triggers"/>

      {/* Alert board */}
      <Card glow style={{ marginBottom:20, borderColor:T.amber+"40" }}>
        <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>
          🚨 Live Risk Alerts
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {alerts.map((a,i)=>(
            <div key={i} style={{
              display:"flex", alignItems:"center", gap:14, padding:"12px 16px",
              background: a.type==="error" ? "#ff444412" : a.type==="warning" ? "#ffb34712" : a.type==="success" ? "#00e67612" : "#00d4ff12",
              border:`1px solid ${a.type==="error"?T.red+"40":a.type==="warning"?T.amber+"40":a.type==="success"?T.green+"40":T.cyan+"40"}`,
              borderRadius:10
            }}>
              <a.icon size={16} color={a.type==="error"?T.red:a.type==="warning"?T.amber:a.type==="success"?T.green:T.cyan}/>
              <span style={{ color:T.text, fontSize:13, fontWeight:600, flex:1 }}>{a.msg}</span>
              <span style={{ color:T.muted, fontSize:11 }}>Now</span>
            </div>
          ))}
        </div>
      </Card>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:20, marginBottom:20 }}>
        <Card>
          <div style={{ color:T.text, fontSize:14, fontWeight:800, marginBottom:16 }}>Churn Risk Tracker</div>
          {clients.map((c,i)=>(
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
              <div style={{ width:6, height:6, borderRadius:"50%", flexShrink:0,
                background:c.status==="Active"&&c.score>=80?T.green:c.status==="At Risk"?T.red:T.amber }}/>
              <span style={{ color:T.text, fontSize:12, flex:1 }}>{c.name}</span>
              <span style={{ color:T.muted, fontSize:11 }}>{c.status}</span>
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ color:T.text, fontSize:14, fontWeight:800, marginBottom:16 }}>Contract Protection</div>
          {[
            { label:"Signed Contracts",   value:"6/6",   color:T.green },
            { label:"Advance Collected",  value:"100%",  color:T.green },
            { label:"Avg Advance %",      value:"50%",   color:T.gold  },
            { label:"Disputes Open",      value:"0",     color:T.green },
            { label:"Expiring This Month",value:"2",     color:T.amber },
            { label:"Invoice Overdue",    value:"1",     color:T.red   },
          ].map((m,i)=>(
            <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0",
              borderBottom:`1px solid ${T.border}20` }}>
              <span style={{ color:T.muted, fontSize:12 }}>{m.label}</span>
              <span style={{ color:m.color, fontWeight:800, fontSize:12 }}>{m.value}</span>
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ color:T.text, fontSize:14, fontWeight:800, marginBottom:16 }}>Scaling Triggers</div>
          {[
            { trigger:"Hire Delivery VA",     condition:"6+ clients",       met:true  },
            { trigger:"Run Paid Ads",         condition:"$3K/month profit", met:true  },
            { trigger:"Hire Sales VA",        condition:"10+ clients",      met:false },
            { trigger:"Agency Team Lead",     condition:"$10K MRR",         met:false },
            { trigger:"Launch SaaS Product",  condition:"Year 3",           met:false },
          ].map((t,i)=>(
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10,
              padding:"8px 12px", background:t.met?T.green+"12":T.surface, borderRadius:8,
              border:`1px solid ${t.met?T.green+"40":T.border}` }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:t.met?T.green:T.border, flexShrink:0 }}/>
              <div>
                <div style={{ color:T.text, fontSize:12, fontWeight:700 }}>{t.trigger}</div>
                <div style={{ color:T.muted, fontSize:11 }}>{t.condition}</div>
              </div>
              <span style={{ marginLeft:"auto", color:t.met?T.green:T.muted, fontSize:11, fontWeight:700 }}>
                {t.met?"✓ Ready":"Pending"}
              </span>
            </div>
          ))}
        </Card>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        <Card>
          <div style={{ color:T.text, fontSize:14, fontWeight:800, marginBottom:16 }}>Project Delivery Tracker</div>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead><tr>{["Client","Project","Deadline","Status","Delay"].map(h=>(
              <th key={h} style={{ color:T.muted,fontSize:11,fontWeight:700,textAlign:"left",
                paddingBottom:8,borderBottom:`1px solid ${T.border}`,textTransform:"uppercase" }}>{h}</th>
            ))}</tr></thead>
            <tbody>
              {[
                { client:"BrightSmile",  project:"Website + Chatbot", deadline:"Jun 20",status:"Delivered", delay:0  },
                { client:"Nexus RE",     project:"Full Automation",    deadline:"Jun 28",status:"In Progress",delay:0  },
                { client:"ShieldPath",   project:"Lead Machine",       deadline:"Jul 5", status:"On Track",  delay:0  },
                { client:"LexBridge",    project:"Voice Agent",        deadline:"Jun 25",status:"Delayed",   delay:3  },
              ].map((p,i)=>(
                <tr key={i} style={{ borderBottom:`1px solid ${T.border}20` }}>
                  <td style={{ padding:"9px 0",color:T.text,fontSize:12,fontWeight:700 }}>{p.client}</td>
                  <td style={{ color:T.muted,fontSize:11 }}>{p.project}</td>
                  <td style={{ color:T.muted,fontSize:11 }}>{p.deadline}</td>
                  <td><Badge status={p.status==="Delivered"?"Paid":p.status==="Delayed"?"Overdue":"Pending"}/></td>
                  <td style={{ color:p.delay>0?T.red:T.green,fontSize:12,fontWeight:700 }}>
                    {p.delay>0?`+${p.delay}d`:"—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <div style={{ color:T.text, fontSize:14, fontWeight:800, marginBottom:16 }}>Agency Valuation Model</div>
          {[
            { label:"Annual Revenue Run Rate",    value:"$177,600", color:T.gold  },
            { label:"Annual Net Profit",          value:"$124,320", color:T.green },
            { label:"Valuation (2.5x ARR)",       value:"$444,000", color:T.gold  },
            { label:"Valuation (3x Profit)",      value:"$372,960", color:T.cyan  },
            { label:"Conservative Estimate",      value:"$312,000", color:T.amber },
          ].map((m,i)=>(
            <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"9px 0",
              borderBottom:`1px solid ${T.border}20` }}>
              <span style={{ color:T.muted, fontSize:12 }}>{m.label}</span>
              <span style={{ color:m.color, fontWeight:800, fontSize:13 }}>{m.value}</span>
            </div>
          ))}
          <div style={{ color:T.muted, fontSize:11, marginTop:12, fontStyle:"italic" }}>
            *Based on current trajectory. Consult CA/M&A advisor for formal valuation.
          </div>
        </Card>
      </div>
    </div>
  );
}

function KPIsView() {
  return (
    <div>
      <SectionHeader title="KPI + Performance Intelligence"
        sub="Metrics · Weekly Reviews · Bottlenecks · Opportunities"/>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:24 }}>
        {kpis.slice(0,4).map((k,i)=>(
          <Card key={i}>
            <div style={{ color:T.muted, fontSize:11, fontWeight:700, letterSpacing:1, textTransform:"uppercase", marginBottom:8 }}>{k.label}</div>
            <div style={{ color:T.text, fontSize:26, fontWeight:900 }}>{k.value}</div>
            <div style={{ display:"flex", alignItems:"center", gap:4, marginTop:6,
              color:k.up?T.green:T.red, fontSize:12, fontWeight:700 }}>
              {k.up ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>}
              {k.change}
            </div>
          </Card>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:24 }}>
        {kpis.slice(4).map((k,i)=>(
          <Card key={i}>
            <div style={{ color:T.muted, fontSize:11, fontWeight:700, letterSpacing:1, textTransform:"uppercase", marginBottom:8 }}>{k.label}</div>
            <div style={{ color:T.text, fontSize:26, fontWeight:900 }}>{k.value}</div>
            <div style={{ display:"flex", alignItems:"center", gap:4, marginTop:6,
              color:k.up?T.green:T.red, fontSize:12, fontWeight:700 }}>
              {k.up ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>}
              {k.change}
            </div>
          </Card>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
        <Card>
          <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Weekly Performance Review — W24</div>
          {[
            { label:"Revenue Generated",  value:"$2,400",  type:"win"  },
            { label:"Calls Booked",       value:"4",       type:"win"  },
            { label:"New Clients Closed", value:"1",       type:"win"  },
            { label:"Cold Emails Sent",   value:"680",     type:"win"  },
            { label:"Deliveries Made",    value:"2",       type:"win"  },
            { label:"Client Complaints",  value:"0",       type:"win"  },
            { label:"Missed Follow-ups",  value:"3",       type:"loss" },
            { label:"LexBridge Delay",    value:"3 days",  type:"loss" },
          ].map((i,idx)=>(
            <div key={idx} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0",
              borderBottom:`1px solid ${T.border}20`, alignItems:"center" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ fontSize:12 }}>{i.type==="win"?"✅":"⚠️"}</span>
                <span style={{ color:T.text, fontSize:13 }}>{i.label}</span>
              </div>
              <span style={{ color:i.type==="win"?T.green:T.amber, fontWeight:800, fontSize:13 }}>{i.value}</span>
            </div>
          ))}
        </Card>

        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <Card>
            <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Bottleneck Detector</div>
            {[
              { issue:"Delivery capacity limited — 1 VA overloaded",    severity:"High",   color:T.red   },
              { issue:"Cold email reply-to-call conversion dropping",    severity:"Medium", color:T.amber },
              { issue:"No case studies published in 30 days",           severity:"Medium", color:T.amber },
              { issue:"Founder still in delivery (not just sales)",     severity:"High",   color:T.red   },
            ].map((b,i)=>(
              <div key={i} style={{ padding:"10px 12px", background:T.surface, borderRadius:10,
                border:`1px solid ${b.color}30`, marginBottom:10,
                display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ color:T.text, fontSize:12 }}>{b.issue}</span>
                <Pill color={b.color}>{b.severity}</Pill>
              </div>
            ))}
          </Card>

          <Card>
            <div style={{ color:T.text, fontSize:15, fontWeight:800, marginBottom:16 }}>Opportunity Tracker</div>
            {[
              { opp:"White-label to 3 local agencies",    stage:"Research", potential:"$3,600/mo" },
              { opp:"LinkedIn newsletter → inbound leads",stage:"Testing",  potential:"5+ leads"  },
              { opp:"Dental niche case study video",       stage:"Planned",  potential:"Authority" },
              { opp:"SaaS chatbot product",               stage:"Year 3",   potential:"$50K/mo"   },
            ].map((o,i)=>(
              <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0",
                borderBottom:`1px solid ${T.border}20`, alignItems:"center" }}>
                <span style={{ color:T.text, fontSize:12, flex:1 }}>{o.opp}</span>
                <span style={{ color:T.muted, fontSize:11, marginRight:12 }}>{o.stage}</span>
                <span style={{ color:T.gold, fontSize:12, fontWeight:700 }}>{o.potential}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
const NAV = [
  { id:"dashboard",  label:"CEO Dashboard",    icon:Activity     },
  { id:"financial",  label:"Financial",         icon:DollarSign   },
  { id:"clients",    label:"Clients",           icon:Users        },
  { id:"pipeline",   label:"Sales & Pipeline",  icon:Target       },
  { id:"team",       label:"Team & Org",        icon:Briefcase    },
  { id:"risk",       label:"Risk & Control",    icon:Shield       },
  { id:"kpi",        label:"KPIs & Analytics",  icon:BarChart2    },
];

export default function App() {
  const [active, setActive] = useState("dashboard");
  const [notif, setNotif] = useState(true);
  const mrr = clients.filter(c=>c.status==="Active").reduce((a,b)=>a+b.mrr,0);

  const views = { dashboard:<CEODashboard/>, financial:<FinancialView/>,
    clients:<ClientsView/>, pipeline:<SalesPipeline/>, team:<TeamView/>,
    risk:<RiskView/>, kpi:<KPIsView/> };

  return (
    <div style={{ display:"flex", height:"100vh", background:T.bg, color:T.text,
      fontFamily:"'DM Sans', 'Segoe UI', system-ui, sans-serif", overflow:"hidden" }}>

      {/* Sidebar */}
      <div style={{ width:240, background:T.surface, borderRight:`1px solid ${T.border}`,
        display:"flex", flexDirection:"column", flexShrink:0 }}>

        {/* Logo */}
        <div style={{ padding:"24px 20px 20px", borderBottom:`1px solid ${T.border}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:36, height:36, background:`linear-gradient(135deg,${T.gold},${T.goldDim})`,
              borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center",
              boxShadow:`0 0 16px ${T.gold}40` }}>
              <span style={{ color:T.bg, fontWeight:900, fontSize:16 }}>A</span>
            </div>
            <div>
              <div style={{ color:T.gold, fontWeight:900, fontSize:15, letterSpacing:.5 }}>AUREXION</div>
              <div style={{ color:T.muted, fontSize:10, letterSpacing:.3 }}>Agency OS v1.0</div>
            </div>
          </div>
        </div>

        {/* MRR pill */}
        <div style={{ padding:"14px 20px", borderBottom:`1px solid ${T.border}` }}>
          <div style={{ background:`${T.green}18`, border:`1px solid ${T.green}30`, borderRadius:10,
            padding:"8px 14px", textAlign:"center" }}>
            <div style={{ color:T.muted, fontSize:10, letterSpacing:1, textTransform:"uppercase" }}>Monthly MRR</div>
            <div style={{ color:T.green, fontSize:20, fontWeight:900 }}>{fmt$(mrr)}</div>
          </div>
        </div>

        {/* Nav items */}
        <nav style={{ flex:1, padding:"12px 12px", overflowY:"auto" }}>
          {NAV.map(n => (
            <button key={n.id} onClick={()=>setActive(n.id)}
              style={{
                width:"100%", display:"flex", alignItems:"center", gap:12,
                padding:"10px 12px", borderRadius:10, marginBottom:4, border:"none", cursor:"pointer",
                background: active===n.id ? `${T.gold}18` : "transparent",
                borderLeft: active===n.id ? `3px solid ${T.gold}` : "3px solid transparent",
                transition:"all .15s"
              }}>
              <n.icon size={16} color={active===n.id ? T.gold : T.muted}/>
              <span style={{ color:active===n.id?T.gold:T.muted, fontSize:13, fontWeight:active===n.id?700:500 }}>
                {n.label}
              </span>
              {n.id==="risk" && (
                <span style={{ marginLeft:"auto", background:T.red, color:T.text,
                  borderRadius:"50%", width:18, height:18, display:"flex", alignItems:"center",
                  justifyContent:"center", fontSize:10, fontWeight:700 }}>3</span>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom info */}
        <div style={{ padding:"16px 20px", borderTop:`1px solid ${T.border}` }}>
          <div style={{ color:T.muted, fontSize:11, marginBottom:4 }}>Founder</div>
          <div style={{ color:T.text, fontSize:13, fontWeight:700 }}>ZEX (ZXN)</div>
          <div style={{ color:T.muted, fontSize:11 }}>CEO · Lalitpur, India</div>
        </div>
      </div>

      {/* Main area */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>

        {/* Top bar */}
        <div style={{ background:T.surface, borderBottom:`1px solid ${T.border}`,
          padding:"0 28px", height:60, display:"flex", alignItems:"center",
          justifyContent:"space-between", flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ color:T.muted, fontSize:13 }}>Agency OS</span>
            <ChevronRight size={14} color={T.muted}/>
            <span style={{ color:T.text, fontSize:13, fontWeight:700 }}>
              {NAV.find(n=>n.id===active)?.label}
            </span>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:16 }}>
            <div style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:8,
              padding:"6px 14px", display:"flex", alignItems:"center", gap:8 }}>
              <Search size={13} color={T.muted}/>
              <input style={{ background:"none", border:"none", color:T.text, fontSize:12,
                outline:"none", width:140 }} placeholder="Search anything..."/>
            </div>
            <button onClick={()=>setNotif(!notif)} style={{
              position:"relative", background:"none", border:"none", cursor:"pointer",
              padding:6, borderRadius:8 }}>
              <Bell size={18} color={notif ? T.gold : T.muted}/>
              <span style={{ position:"absolute", top:2, right:2, width:8, height:8,
                background:T.red, borderRadius:"50%", border:`2px solid ${T.surface}` }}/>
            </button>
            <div style={{ width:34, height:34, background:`linear-gradient(135deg,${T.gold},${T.goldDim})`,
              borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center",
              fontWeight:900, fontSize:14, color:T.bg }}>Z</div>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex:1, overflowY:"auto", padding:"28px 28px" }}>
          {views[active]}
        </div>
      </div>
    </div>
  );
}
