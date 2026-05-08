import { useState } from "react";

// ── Dükkan Ayarları ─────────────────────────────────────────────
const SHOP_NAME = "Patili Dostlar Pet Shop";
const WHATSAPP  = "905308584619"; // ← Buraya dükkanın WhatsApp numarasını yaz
// ────────────────────────────────────────────────────────────────

const CATS = [
  { key:"mama",    label:"Mama",    icon:"🍖" },
  { key:"odul",    label:"Ödül",    icon:"🎁" },
  { key:"oyuncak", label:"Oyuncak", icon:"🎾" },
  { key:"bakim",   label:"Bakım",   icon:"🧴" },
];

const PRODUCTS = [
  // MAMA
  { id:1,  cat:"mama",    name:"Royal Canin Adult Kedi Maması 2 kg",         price:320, icon:"🐱" },
  { id:2,  cat:"mama",    name:"Purina Pro Plan Köpek Tavuklu 3 kg",          price:410, icon:"🐶" },
  { id:3,  cat:"mama",    name:"Hill's Science Plan Kısırlaştırılmış 1.5 kg", price:295, icon:"🐱" },
  { id:4,  cat:"mama",    name:"Brit Care Kuzu Etli Köpek Maması 3 kg",       price:285, icon:"🐶" },
  { id:5,  cat:"mama",    name:"Whiskas Pouch Yaş Kedi Maması 12'li",         price:175, icon:"🐱" },
  { id:6,  cat:"mama",    name:"Pedigree Köpek Konservesi 400 g",             price:45,  icon:"🐶" },
  // ÖDÜL
  { id:7,  cat:"odul",    name:"Temptations Mix Up Kedi Ödülü 85 g",          price:65,  icon:"😸" },
  { id:8,  cat:"odul",    name:"Pedigree Dentastix Daily Oral Care 7'li",      price:89,  icon:"🦷" },
  { id:9,  cat:"odul",    name:"Dreamies Peynirli Kedi Ödülü 60 g",           price:58,  icon:"😸" },
  { id:10, cat:"odul",    name:"Snacky's Biftek Dilimli Köpek Ödülü 80 g",   price:72,  icon:"🦴" },
  // OYUNCAK
  { id:11, cat:"oyuncak", name:"Kedi Tüy Değnekli Oyuncak",                   price:85,  icon:"🪶" },
  { id:12, cat:"oyuncak", name:"Köpek Lastik Çekiştirme Halat",               price:95,  icon:"🔴" },
  { id:13, cat:"oyuncak", name:"Kedi Lazer Kalemi",                            price:115, icon:"✨" },
  { id:14, cat:"oyuncak", name:"Köpek Peluş Kemik Oyuncak",                   price:75,  icon:"🦴" },
  // BAKIM
  { id:15, cat:"bakim",   name:"Bio-Groom Kedi Şampuanı 250 ml",              price:125, icon:"🧴" },
  { id:16, cat:"bakim",   name:"Beaphar Köpek Tarama Fırçası",                price:98,  icon:"🪮" },
  { id:17, cat:"bakim",   name:"Profesyonel Kedi Tırnak Makası",              price:88,  icon:"✂️" },
  { id:18, cat:"bakim",   name:"Frontline Combo Kedi Dış Parazit Damlası",    price:155, icon:"💧" },
];

const SLOTS = ["10:00 – 12:00","12:00 – 14:00","14:00 – 16:00","16:00 – 18:00","18:00 – 20:00"];

const fmt = n => n.toLocaleString("tr-TR") + " ₺";

// ── Styles ───────────────────────────────────────────────────────
const C = {
  orange:"#f97316", orangeD:"#ea6c0a", orangeLight:"#fff7ed",
  green:"#22c55e",  red:"#ef4444",
  bg:"#f9f7f4", card:"#ffffff",
  text:"#1f2937", muted:"#6b7280", border:"#f3f4f6",
};
const s = {
  wrap:   { fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', minHeight:"100vh", background:C.bg, maxWidth:480, margin:"0 auto", position:"relative" },
  header: { background:C.orange, color:"#fff", padding:"14px 16px", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:99, boxShadow:"0 2px 8px rgba(0,0,0,.15)" },
  card:   { background:C.card, borderRadius:14, padding:16, boxShadow:"0 2px 8px rgba(0,0,0,.06)" },
  btn:    { border:"none", cursor:"pointer", fontFamily:"inherit" },
  input:  { width:"100%", border:"1.5px solid #e5e7eb", borderRadius:10, padding:"11px 12px", fontSize:15, outline:"none", boxSizing:"border-box", fontFamily:"inherit", background:"#fff", color:C.text },
};

export default function App() {
  const [page, setPage]   = useState("home");
  const [cart, setCart]   = useState([]);
  const [cat,  setCat]    = useState("mama");
  const [form, setForm]   = useState({ name:"", phone:"", address:"", slot:"", note:"" });
  const [err,  setErr]    = useState({});

  const addToCart   = p  => setCart(prev => { const e=prev.find(i=>i.id===p.id); return e ? prev.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i) : [...prev,{...p,qty:1}]; });
  const changeQty   = (id,d) => setCart(prev => prev.map(i=>i.id===id?{...i,qty:i.qty+d}:i).filter(i=>i.qty>0));
  const removeItem  = id => setCart(prev=>prev.filter(i=>i.id!==id));

  const total   = cart.reduce((s,i)=>s+i.price*i.qty, 0);
  const count   = cart.reduce((s,i)=>s+i.qty, 0);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Ad soyad zorunlu";
    if (!form.phone.trim())   e.phone   = "Telefon zorunlu";
    if (!form.address.trim()) e.address = "Adres zorunlu";
    if (!form.slot)           e.slot    = "Teslimat saati seçin";
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const submitOrder = () => {
    if (!validate()) return;
    let msg = `🐾 *YENİ SİPARİŞ – ${SHOP_NAME}*\n\n`;
    msg += `👤 *İsim:* ${form.name}\n📞 *Telefon:* ${form.phone}\n📍 *Adres:* ${form.address}\n⏰ *Teslimat:* ${form.slot}\n`;
    if (form.note) msg += `📝 *Not:* ${form.note}\n`;
    msg += `\n🛒 *Ürünler:*\n`;
    cart.forEach(i => { msg += `• ${i.name} x${i.qty} = ${fmt(i.price*i.qty)}\n`; });
    msg += `\n💰 *Toplam: ${fmt(total)}*`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
    setPage("success");
  };

  // ── Header ───────────────────────────────────────────────────
  const Header = () => (
    <header style={s.header}>
      <div onClick={()=>setPage("home")} style={{cursor:"pointer"}}>
        <div style={{fontWeight:800, fontSize:17}}>🐾 {SHOP_NAME}</div>
        <div style={{fontSize:11, opacity:.85}}>Hızlı & Kolay Sipariş</div>
      </div>
      {page==="products" && (
        <button onClick={()=>setPage("cart")} style={{...s.btn, background:"rgba(255,255,255,.95)", borderRadius:20, padding:"8px 14px", display:"flex", alignItems:"center", gap:6, fontWeight:700, color:C.orange, fontSize:14}}>
          🛒
          {count>0 && <span style={{background:C.orange, color:"#fff", borderRadius:"50%", width:20, height:20, display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:11}}>{count}</span>}
        </button>
      )}
      {(page==="cart"||page==="form") && (
        <button onClick={()=>setPage(page==="form"?"cart":"products")} style={{...s.btn, background:"rgba(255,255,255,.2)", color:"#fff", borderRadius:20, padding:"8px 14px", fontWeight:600, fontSize:14}}>
          ← Geri
        </button>
      )}
    </header>
  );

  // ── HOME ─────────────────────────────────────────────────────
  if (page==="home") return (
    <div style={s.wrap}>
      <Header/>
      <div style={{background:`linear-gradient(160deg,${C.orange} 60%,${C.orangeD})`, color:"#fff", padding:"36px 24px 32px", textAlign:"center"}}>
        <div style={{fontSize:60, marginBottom:10}}>🐾</div>
        <h1 style={{margin:"0 0 8px", fontSize:22, fontWeight:800}}>{SHOP_NAME}</h1>
        <p style={{margin:"0 0 24px", opacity:.92, fontSize:15}}>İzmir'in en sevimli pet mağazası<br/>Kapınıza kadar teslim!</p>
        <button onClick={()=>setPage("products")} style={{...s.btn, background:"#fff", color:C.orange, borderRadius:14, padding:"15px 36px", fontSize:16, fontWeight:800, boxShadow:"0 4px 16px rgba(0,0,0,.15)"}}>
          Alışverişe Başla 🛒
        </button>
      </div>

      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, padding:"20px 16px 0"}}>
        {CATS.map(c=>(
          <div key={c.key} onClick={()=>{setCat(c.key);setPage("products");}} style={{...s.card, textAlign:"center", cursor:"pointer", padding:"18px 12px"}}>
            <div style={{fontSize:30, marginBottom:6}}>{c.icon}</div>
            <div style={{fontWeight:700, color:C.text, fontSize:15}}>{c.label}</div>
          </div>
        ))}
      </div>

      <div style={{margin:"16px", ...s.card, background:C.orangeLight, border:`1px solid #fed7aa`, boxShadow:"none"}}>
        <div style={{fontWeight:700, color:"#c2410c", marginBottom:8}}>📦 Teslimat Bilgisi</div>
        <div style={{fontSize:14, color:"#7c2d12", lineHeight:1.7}}>
          • Minimum sipariş tutarı: <strong>150 ₺</strong><br/>
          • Teslimat saatleri: 10:00 – 20:00<br/>
          • Aynı gün teslimat mevcut<br/>
          • Kapıda nakit veya kart ile ödeme
        </div>
      </div>
    </div>
  );

  // ── PRODUCTS ─────────────────────────────────────────────────
  if (page==="products") return (
    <div style={s.wrap}>
      <Header/>
      {/* Kategori sekmeleri */}
      <div style={{display:"flex", overflowX:"auto", gap:8, padding:"12px 14px", background:"#fff", borderBottom:"1px solid #f0f0f0", position:"sticky", top:56, zIndex:50}}>
        {CATS.map(c=>{
          const active = cat===c.key;
          return (
            <button key={c.key} onClick={()=>setCat(c.key)} style={{...s.btn, whiteSpace:"nowrap", padding:"8px 16px", borderRadius:20, border:`2px solid ${active?C.orange:"#e5e7eb"}`, background:active?C.orange:"#fff", color:active?"#fff":"#6b7280", fontWeight:700, fontSize:14}}>
              {c.icon} {c.label}
            </button>
          );
        })}
      </div>

      {/* Ürün listesi */}
      <div style={{display:"flex", flexDirection:"column", gap:10, padding:14, paddingBottom:100}}>
        {PRODUCTS.filter(p=>p.cat===cat).map(p=>{
          const ci = cart.find(i=>i.id===p.id);
          return (
            <div key={p.id} style={{...s.card, display:"flex", alignItems:"center", gap:12}}>
              <div style={{fontSize:36, minWidth:48, textAlign:"center"}}>{p.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:600, color:C.text, fontSize:14, lineHeight:1.4, marginBottom:4}}>{p.name}</div>
                <div style={{fontWeight:800, color:C.orange, fontSize:16}}>{fmt(p.price)}</div>
              </div>
              {!ci ? (
                <button onClick={()=>addToCart(p)} style={{...s.btn, background:C.orange, color:"#fff", borderRadius:10, width:40, height:40, fontSize:24, fontWeight:700}}>+</button>
              ) : (
                <div style={{display:"flex", alignItems:"center", gap:6}}>
                  <button onClick={()=>changeQty(p.id,-1)} style={{...s.btn, background:"#fee2e2", color:C.red, borderRadius:8, width:32, height:32, fontSize:18, fontWeight:700}}>−</button>
                  <span style={{fontWeight:800, minWidth:20, textAlign:"center", fontSize:15}}>{ci.qty}</span>
                  <button onClick={()=>changeQty(p.id,1)}  style={{...s.btn, background:C.orange, color:"#fff", borderRadius:8, width:32, height:32, fontSize:18, fontWeight:700}}>+</button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Sepete git butonu */}
      {count>0 && (
        <div style={{position:"fixed", bottom:20, left:"50%", transform:"translateX(-50%)", width:"calc(100% - 32px)", maxWidth:448, zIndex:200}}>
          <button onClick={()=>setPage("cart")} style={{...s.btn, width:"100%", background:C.orange, color:"#fff", borderRadius:16, padding:16, fontSize:16, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"space-between", boxShadow:`0 4px 18px rgba(249,115,22,.45)`}}>
            <span>🛒 Sepete Git ({count} ürün)</span>
            <span>{fmt(total)}</span>
          </button>
        </div>
      )}
    </div>
  );

  // ── CART ─────────────────────────────────────────────────────
  if (page==="cart") return (
    <div style={s.wrap}>
      <Header/>
      <div style={{padding:16}}>
        <h2 style={{margin:"0 0 14px", fontSize:20, fontWeight:800, color:C.text}}>Sepetim</h2>

        {cart.length===0 ? (
          <div style={{textAlign:"center", padding:"60px 24px", color:C.muted}}>
            <div style={{fontSize:52, marginBottom:12}}>🛒</div>
            <div style={{fontSize:16, fontWeight:600, marginBottom:16}}>Sepetiniz boş</div>
            <button onClick={()=>setPage("products")} style={{...s.btn, background:C.orange, color:"#fff", borderRadius:12, padding:"12px 28px", fontWeight:700, fontSize:15}}>Ürünlere Bak</button>
          </div>
        ) : (
          <>
            <div style={{display:"flex", flexDirection:"column", gap:10, marginBottom:14}}>
              {cart.map(item=>(
                <div key={item.id} style={{...s.card, display:"flex", alignItems:"center", gap:12}}>
                  <div style={{fontSize:28}}>{item.icon}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:600, fontSize:13, color:C.text, lineHeight:1.4, marginBottom:3}}>{item.name}</div>
                    <div style={{fontWeight:800, color:C.orange, fontSize:15}}>{fmt(item.price*item.qty)}</div>
                  </div>
                  <div style={{display:"flex", flexDirection:"column", alignItems:"center", gap:6}}>
                    <div style={{display:"flex", alignItems:"center", gap:6}}>
                      <button onClick={()=>changeQty(item.id,-1)} style={{...s.btn, background:"#f3f4f6", borderRadius:7, width:28, height:28, fontSize:17, fontWeight:700}}>−</button>
                      <span style={{fontWeight:800, minWidth:18, textAlign:"center"}}>{item.qty}</span>
                      <button onClick={()=>changeQty(item.id,1)}  style={{...s.btn, background:C.orange, color:"#fff", borderRadius:7, width:28, height:28, fontSize:17, fontWeight:700}}>+</button>
                    </div>
                    <button onClick={()=>removeItem(item.id)} style={{...s.btn, color:C.red, fontSize:12, fontWeight:600, padding:0}}>Kaldır</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Toplam */}
            <div style={{...s.card, marginBottom:14}}>
              {[["Ürünler", fmt(total)],["Teslimat","Ücretsiz"]].map(([k,v])=>(
                <div key={k} style={{display:"flex", justifyContent:"space-between", marginBottom:6, color:C.muted, fontSize:14}}>
                  <span>{k}</span><span style={k==="Teslimat"?{color:"#16a34a"}:{}}>{v}</span>
                </div>
              ))}
              <div style={{borderTop:`1px solid ${C.border}`, paddingTop:8, display:"flex", justifyContent:"space-between", fontWeight:800, fontSize:17}}>
                <span>Toplam</span><span style={{color:C.orange}}>{fmt(total)}</span>
              </div>
            </div>

            <button onClick={()=>setPage("form")} style={{...s.btn, width:"100%", background:C.orange, color:"#fff", borderRadius:14, padding:15, fontSize:16, fontWeight:800}}>
              Siparişi Tamamla →
            </button>
          </>
        )}
      </div>
    </div>
  );

  // ── ORDER FORM ───────────────────────────────────────────────
  if (page==="form") return (
    <div style={s.wrap}>
      <Header/>
      <div style={{padding:16}}>
        <h2 style={{margin:"0 0 14px", fontSize:20, fontWeight:800, color:C.text}}>Teslimat Bilgileri</h2>

        <div style={{display:"flex", flexDirection:"column", gap:12}}>

          {/* Ad Soyad */}
          {[
            {key:"name",    label:"👤 Ad Soyad",   type:"text",     ph:"Adınızı ve soyadınızı girin"},
            {key:"phone",   label:"📞 Telefon",     type:"tel",      ph:"05XX XXX XX XX"},
          ].map(f=>(
            <div key={f.key} style={s.card}>
              <label style={{display:"block", fontWeight:700, color:C.text, fontSize:14, marginBottom:8}}>{f.label}</label>
              <input type={f.type} value={form[f.key]} placeholder={f.ph}
                onChange={e=>{setForm(p=>({...p,[f.key]:e.target.value})); setErr(p=>({...p,[f.key]:""}));}}
                style={{...s.input, borderColor:err[f.key]?C.red:"#e5e7eb"}}/>
              {err[f.key] && <div style={{color:C.red, fontSize:12, marginTop:5}}>{err[f.key]}</div>}
            </div>
          ))}

          {/* Adres */}
          <div style={s.card}>
            <label style={{display:"block", fontWeight:700, color:C.text, fontSize:14, marginBottom:8}}>📍 Adres</label>
            <textarea value={form.address} rows={3} placeholder="Mahalle, cadde, bina no, daire, kat..."
              onChange={e=>{setForm(p=>({...p,address:e.target.value})); setErr(p=>({...p,address:""}));}}
              style={{...s.input, resize:"none", borderColor:err.address?C.red:"#e5e7eb"}}/>
            {err.address && <div style={{color:C.red, fontSize:12, marginTop:5}}>{err.address}</div>}
          </div>

          {/* Teslimat saati */}
          <div style={s.card}>
            <label style={{display:"block", fontWeight:700, color:C.text, fontSize:14, marginBottom:10}}>⏰ Teslimat Saati</label>
            {SLOTS.map(sl=>{
              const sel = form.slot===sl;
              return (
                <label key={sl} style={{display:"flex", alignItems:"center", gap:10, padding:"11px 12px", border:`2px solid ${sel?C.orange:"#e5e7eb"}`, borderRadius:10, cursor:"pointer", background:sel?C.orangeLight:"#fff", marginBottom:6}}>
                  <input type="radio" name="slot" value={sl} checked={sel} onChange={()=>{setForm(p=>({...p,slot:sl})); setErr(p=>({...p,slot:""}));}} style={{accentColor:C.orange, width:16, height:16}}/>
                  <span style={{fontWeight:sel?700:400, color:sel?"#c2410c":C.text, fontSize:15}}>{sl}</span>
                </label>
              );
            })}
            {err.slot && <div style={{color:C.red, fontSize:12, marginTop:4}}>{err.slot}</div>}
          </div>

          {/* Sipariş notu */}
          <div style={s.card}>
            <label style={{display:"block", fontWeight:700, color:C.text, fontSize:14, marginBottom:8}}>📝 Sipariş Notu <span style={{fontWeight:400, color:C.muted}}>(İsteğe bağlı)</span></label>
            <textarea value={form.note} rows={2} placeholder="Özel isteğiniz veya notunuz varsa yazın..."
              onChange={e=>setForm(p=>({...p,note:e.target.value}))}
              style={{...s.input, resize:"none"}}/>
          </div>

          {/* Sipariş özeti */}
          <div style={{...s.card, background:C.orangeLight, border:`1px solid #fed7aa`, boxShadow:"none"}}>
            <div style={{fontWeight:800, color:"#c2410c", marginBottom:10, fontSize:15}}>🧾 Sipariş Özeti</div>
            {cart.map(i=>(
              <div key={i.id} style={{display:"flex", justifyContent:"space-between", fontSize:13, color:"#7c2d12", marginBottom:5}}>
                <span style={{flex:1, marginRight:8}}>{i.name} x{i.qty}</span>
                <span style={{fontWeight:700}}>{fmt(i.price*i.qty)}</span>
              </div>
            ))}
            <div style={{borderTop:"1px solid #fdba74", marginTop:8, paddingTop:8, display:"flex", justifyContent:"space-between", fontWeight:800, fontSize:16, color:"#9a3412"}}>
              <span>Toplam</span><span>{fmt(total)}</span>
            </div>
          </div>

          {/* WhatsApp butonu */}
          <button onClick={submitOrder} style={{...s.btn, width:"100%", background:"#25d366", color:"#fff", borderRadius:14, padding:16, fontSize:16, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center", gap:8, boxShadow:"0 4px 14px rgba(37,211,102,.35)"}}>
            <span style={{fontSize:20}}>💬</span> WhatsApp ile Sipariş Ver
          </button>
          <p style={{textAlign:"center", fontSize:12, color:C.muted, margin:"2px 0 16px"}}>Siparişiniz dükkanımıza WhatsApp üzerinden iletilecektir.</p>
        </div>
      </div>
    </div>
  );

  // ── SUCCESS ──────────────────────────────────────────────────
  if (page==="success") return (
    <div style={{...s.wrap, minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", padding:32, background:"#f0fdf4"}}>
      <div style={{fontSize:72, marginBottom:16}}>🎉</div>
      <h1 style={{fontSize:24, fontWeight:800, color:"#166534", margin:"0 0 10px"}}>Siparişiniz Gönderildi!</h1>
      <p style={{color:"#4b7c5f", maxWidth:300, lineHeight:1.6, marginBottom:28}}>
        Siparişiniz WhatsApp üzerinden dükkanımıza iletildi.<br/>En kısa sürede sizi arayacağız. 🐾
      </p>
      <button onClick={()=>{setCart([]);setForm({name:"",phone:"",address:"",slot:"",note:""});setPage("home");}} style={{...s.btn, background:"#16a34a", color:"#fff", borderRadius:14, padding:"14px 32px", fontSize:16, fontWeight:800}}>
        Ana Sayfaya Dön
      </button>
    </div>
  );
}