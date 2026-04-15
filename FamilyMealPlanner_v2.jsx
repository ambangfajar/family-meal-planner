import { useState, useEffect, useCallback, useRef } from "react";

/* ── SEED DATA ────────────────────────────────────────────────────────────── */
const SEED_MEALS = [
  { id:"a1", name:"Nasi Goreng Spesial", category:"adult", difficulty:"Mudah", emoji:"🍳",
    ingredients:["Nasi putih","Telur ayam","Kecap manis","Bawang merah","Bawang putih","Cabai rawit","Minyak goreng"],
    steps:["Tumis bawang merah, bawang putih, dan cabai hingga harum dan layu.","Geser bumbu ke pinggir, goreng telur orak-arik di tengah wajan.","Masukkan nasi dingin, tuang kecap manis, aduk rata dengan api besar. Sajikan panas."] },
  { id:"a2", name:"Ayam Goreng Kremes", category:"adult", difficulty:"Sedang", emoji:"🍗",
    ingredients:["Ayam potong","Bawang putih","Ketumbar","Kunyit bubuk","Garam","Tepung beras","Minyak goreng"],
    steps:["Haluskan bumbu, marinasi ayam minimal 1 jam.","Rebus ayam dengan bumbu hingga matang dan kering.","Goreng dalam minyak panas. Siram sisa rebusan untuk mendapat kremes."] },
  { id:"a3", name:"Soto Ayam Bening", category:"adult", difficulty:"Sedang", emoji:"🍲",
    ingredients:["Ayam kampung","Soun","Tauge","Bawang putih","Jahe","Serai","Daun jeruk","Kunyit"],
    steps:["Rebus ayam dengan semua bumbu hingga matang, suwir dagingnya.","Saring kaldu, tambahkan garam, didihkan kembali.","Sajikan kuah panas di atas soun dan tauge dengan suwiran ayam."] },
  { id:"a4", name:"Mie Goreng Pedas", category:"adult", difficulty:"Mudah", emoji:"🍜",
    ingredients:["Mie telur","Telur","Kecap manis","Saus sambal","Bawang merah","Sawi hijau","Bakso"],
    steps:["Rebus mie hingga al dente, tiriskan.","Tumis bawang merah, masukkan bakso dan telur orak-arik.","Masukkan mie, kecap, saus. Aduk rata. Tambahkan sawi, masak 1 menit."] },
  { id:"a5", name:"Tumis Kangkung", category:"adult", difficulty:"Mudah", emoji:"🥬",
    ingredients:["Kangkung segar","Terasi","Bawang putih","Cabai merah","Garam","Gula"],
    steps:["Tumis bawang putih dan terasi hingga harum.","Masukkan cabai merah, tumis sebentar.","Masukkan kangkung, aduk cepat api besar 2 menit. Tambahkan garam dan gula."] },
  { id:"a6", name:"Ikan Bakar Kecap", category:"adult", difficulty:"Sedang", emoji:"🐟",
    ingredients:["Ikan nila","Kecap manis","Bawang putih","Jahe parut","Jeruk nipis","Garam","Lada"],
    steps:["Bersihkan ikan, buat sayatan. Marinasi dengan bumbu 30 menit.","Bakar di teflon, olesi sisa marinasi tiap 3 menit.","Bakar hingga matang kecokelatan. Sajikan dengan sambal."] },
  { id:"a7", name:"Capcay Sayur Segar", category:"adult", difficulty:"Mudah", emoji:"🥦",
    ingredients:["Wortel","Kembang kol","Brokoli","Sawi putih","Bakso","Saus tiram","Bawang putih","Maizena"],
    steps:["Tumis bawang putih hingga harum.","Masukkan sayuran keras dahulu, lalu yang lunak.","Tambahkan saus tiram dan larutan maizena. Aduk hingga mengental."] },
  { id:"a8", name:"Opor Ayam Kuning", category:"adult", difficulty:"Sedang", emoji:"🍛",
    ingredients:["Ayam potong","Santan kental","Santan encer","Kunyit","Lengkuas","Serai","Daun salam","Kemiri"],
    steps:["Haluskan bumbu, tumis hingga harum dan minyak keluar.","Masukkan ayam, aduk rata.","Tuang santan encer lalu kental, masak api kecil sambil diaduk hingga matang."] },
  { id:"a9", name:"Telur Balado", category:"adult", difficulty:"Mudah", emoji:"🥚",
    ingredients:["Telur rebus","Cabai merah","Bawang merah","Bawang putih","Tomat","Garam","Gula"],
    steps:["Goreng telur rebus hingga kecokelatan, sisihkan.","Haluskan dan tumis cabai, bawang, dan tomat.","Masukkan telur, aduk rata dengan bumbu. Koreksi rasa."] },
  { id:"a10", name:"Sup Sayur Daging", category:"adult", difficulty:"Mudah", emoji:"🥣",
    ingredients:["Wortel","Kentang","Buncis","Daging sapi","Bawang putih","Lada hitam","Garam","Seledri"],
    steps:["Rebus daging dengan bawang putih dan garam hingga setengah matang.","Masukkan wortel dan kentang, masak hingga lunak.","Tambahkan buncis dan bumbu. Sajikan panas."] },
  { id:"t1", name:"Bubur Ayam Lembut", category:"toddler", difficulty:"Mudah", emoji:"🥣",
    ingredients:["Beras putih","Ayam fillet","Kaldu ayam","Wortel","Daun bawang"],
    steps:["Masak beras dengan banyak kaldu (1:8) hingga menjadi bubur sangat lembut.","Rebus ayam fillet, suwir sangat halus.","Parut halus wortel, masukkan ke bubur bersama suwiran ayam. Masak 5 menit lagi."] },
  { id:"t2", name:"Tim Tahu Telur Kukus", category:"toddler", difficulty:"Mudah", emoji:"🥚",
    ingredients:["Tahu sutra","Telur ayam","Wortel parut","Daun bawang","Kaldu sayur"],
    steps:["Haluskan tahu, campur dengan telur kocok, wortel, dan daun bawang.","Tuang ke mangkuk tahan panas yang diolesi minyak.","Kukus 20-25 menit hingga set dan matang."] },
  { id:"t3", name:"Nasi Tim Ayam Wortel", category:"toddler", difficulty:"Mudah", emoji:"🍚",
    ingredients:["Beras","Ayam cincang halus","Wortel parut","Kaldu ayam","Bawang putih parut"],
    steps:["Campurkan semua bahan ke wadah tahan panas.","Tutup dengan aluminium foil.","Kukus 35-40 menit hingga nasi sangat lembut. Aduk sebelum disajikan."] },
  { id:"t4", name:"Puree Labu Kuning", category:"toddler", difficulty:"Mudah", emoji:"🎃",
    ingredients:["Labu kuning","ASI / Susu formula","Sedikit garam (opsional)"],
    steps:["Kupas labu, potong dadu. Kukus hingga sangat lunak.","Haluskan dengan blender atau garpu.","Tambahkan ASI/susu sedikit demi sedikit sesuai kekentalan yang diinginkan."] },
  { id:"t5", name:"Sup Makaroni Sayur", category:"toddler", difficulty:"Mudah", emoji:"🍝",
    ingredients:["Makaroni kecil","Wortel","Brokoli","Daging cincang","Kaldu ayam"],
    steps:["Didihkan kaldu, masukkan daging cincang hingga matang.","Masukkan wortel kecil, masak hingga mulai lunak.","Masukkan makaroni dan brokoli. Masak hingga semua sangat lunak."] },
  { id:"t6", name:"Oatmeal Pisang Madu", category:"toddler", difficulty:"Mudah", emoji:"🍌",
    ingredients:["Oatmeal instan","Pisang matang","Susu UHT full cream","Madu (1th+)"],
    steps:["Masak oatmeal dengan susu UHT hingga matang dan mengental.","Haluskan pisang matang dengan garpu.","Aduk puree pisang ke dalam oatmeal. Tambahkan madu untuk anak 1 tahun ke atas."] },
  { id:"t7", name:"Scramble Telur Sayur", category:"toddler", difficulty:"Mudah", emoji:"🍳",
    ingredients:["Telur ayam","Wortel parut halus","Bayam cacah","Keju cheddar parut","Mentega"],
    steps:["Kocok telur, campurkan wortel dan bayam cacah.","Lelehkan mentega di teflon dengan api kecil.","Aduk perlahan hingga telur set lembut. Taburi keju parut."] },
  { id:"t8", name:"Kentang Tumbuk Creamy", category:"toddler", difficulty:"Mudah", emoji:"🥔",
    ingredients:["Kentang","Mentega","Susu UHT hangat","Keju parut","Sedikit garam"],
    steps:["Rebus kentang hingga sangat lunak, kupas kulitnya.","Tumbuk halus dalam kondisi panas.","Tambahkan mentega dan susu hangat sambil diaduk hingga creamy. Taburi keju."] },
];

const FOOD_EMOJIS = ["🍳","🍗","🍖","🥩","🐟","🍤","🥚","🧀","🥛","🍚","🍜","🍝","🍲","🍛","🥣","🥗","🥦","🥕","🥔","🍠","🌽","🧅","🧄","🍅","🥬","🥒","🫘","🫛","🍄","🥜","🍌","🎃","🍞","🥐","🫙","🧆","🥙","🌮","🥘","🫕","🍱","🧇","🥞","🧈","☕","🍵","🥤","🧃"];
const DIFFICULTIES = ["Mudah","Sedang","Susah"];

/* ── CONSTANTS ───────────────────────────────────────────────────────────── */
const DAYS  = ["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu","Minggu"];
const SLOTS = [
  { key:"breakfast", emoji:"🌅", label:"Sarapan" },
  { key:"lunch",     emoji:"☀️", label:"Siang"   },
  { key:"dinner",    emoji:"🌙", label:"Malam"   },
];
const C = {
  green:"#4CAF50", gd:"#388E3C", gl:"#E8F5E9",
  orange:"#FF9E47", ol:"#FFF3E0",
  red:"#EF5350", rl:"#FFEBEE",
  bg:"#FFF9F2", card:"#FFFFFF", text:"#2C2C2C",
  muted:"#9E9E9E", border:"#EDE9E2",
  shadow:"0 2px 14px rgba(0,0,0,0.07)",
};

/* ── HELPERS ─────────────────────────────────────────────────────────────── */
function getWeekDates(offset) {
  const now = new Date(), dow = now.getDay();
  const mon = new Date(now);
  mon.setDate(now.getDate() - (dow===0?6:dow-1) + offset*7);
  return Array.from({length:7},(_,i)=>{ const d=new Date(mon); d.setDate(mon.getDate()+i); return d; });
}
const fmt     = d => `${d.getDate()}/${d.getMonth()+1}`;
const isToday = d => d && new Date().toDateString()===d.toDateString();
const uid     = () => "c" + Date.now() + Math.random().toString(36).slice(2,6);

const chip = (active, col=C.green) => ({
  padding:"6px 14px", borderRadius:20, border:"none", cursor:"pointer",
  fontSize:12, fontWeight:700, fontFamily:"inherit",
  background:active?col:C.border, color:active?"#fff":C.muted,
});
const inputStyle = {
  width:"100%", padding:"11px 13px", borderRadius:12, border:`1.5px solid ${C.border}`,
  fontSize:14, fontFamily:"inherit", background:C.bg, color:C.text, outline:"none",
};

/* ════════════════════════════════════════════════════════════════════════════
   APP
════════════════════════════════════════════════════════════════════════════ */
export default function App() {
  const [tab,         setTab]         = useState("planner");
  const [wk,          setWk]          = useState(0);
  const [plans,       setPlans]       = useState({});
  const [favs,        setFavs]        = useState([]);
  const [customMeals, setCustomMeals] = useState([]);   // user-added
  const [modal,       setModal]       = useState(null); // meal object for detail
  const [picking,     setPicking]     = useState(null); // {di,sk}
  const [cat,         setCat]         = useState("all");
  const [favOnly,     setFavOnly]     = useState(false);
  const [toast,       setToast]       = useState(null);
  const [addOpen,     setAddOpen]     = useState(false);
  const [editMeal,    setEditMeal]    = useState(null); // meal to edit
  const [delConfirm,  setDelConfirm]  = useState(null); // id to delete

  /* fonts */
  useEffect(()=>{
    const l=document.createElement("link");
    l.rel="stylesheet";
    l.href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap";
    document.head.appendChild(l);
    const s=document.createElement("style");
    s.textContent=`*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}body{margin:0;background:${C.bg};}::-webkit-scrollbar{width:0;}textarea,input{font-family:inherit;}`;
    document.head.appendChild(s);
    return()=>{try{document.head.removeChild(l);document.head.removeChild(s);}catch{}};
  },[]);

  const toast$ = useCallback(msg=>{setToast(msg);setTimeout(()=>setToast(null),2200);},[]);

  /* all meals combined */
  const ALL_MEALS = [...SEED_MEALS, ...customMeals];
  const getMeal   = id => ALL_MEALS.find(m=>m.id===id);

  const wkey  = `w${wk}`;
  const dates = getWeekDates(wk);

  /* plan mutations */
  const addMeal = (di,sk,id) =>
    setPlans(p=>({...p,[wkey]:{...(p[wkey]||{}),[di]:{...(p[wkey]?.[di]||{}),[sk]:id}}}));
  const delMeal = (di,sk) =>
    setPlans(p=>{ const d={...(p[wkey]?.[di]||{})}; delete d[sk]; return {...p,[wkey]:{...(p[wkey]||{}),[di]:d}}; });
  const copyPrev = () => {
    const pk=`w${wk-1}`;
    if(plans[pk]&&Object.keys(plans[pk]).length){
      setPlans(p=>({...p,[wkey]:JSON.parse(JSON.stringify(plans[pk]))}));
      toast$("✅ Rencana minggu lalu disalin!");
    } else toast$("⚠️ Minggu sebelumnya kosong");
  };

  /* favs */
  const toggleFav = useCallback(id=>setFavs(f=>f.includes(id)?f.filter(x=>x!==id):[...f,id]),[]);

  /* pick from bank */
  const pickMeal = m => {
    if(!picking){ setModal(m); return; }
    addMeal(picking.di, picking.sk, m.id);
    setPicking(null); setTab("planner");
    toast$(`✅ ${m.name} ditambahkan!`);
  };

  /* save new / edited custom meal */
  const saveMeal = meal => {
    if(editMeal){
      setCustomMeals(cm=>cm.map(m=>m.id===meal.id?meal:m));
      toast$("✅ Menu berhasil diupdate!");
    } else {
      setCustomMeals(cm=>[...cm, meal]);
      toast$("✅ Menu baru ditambahkan!");
    }
    setAddOpen(false);
    setEditMeal(null);
  };

  /* delete custom meal */
  const confirmDelete = id => {
    setCustomMeals(cm=>cm.filter(m=>m.id!==id));
    setFavs(f=>f.filter(x=>x!==id));
    // remove from all plans
    setPlans(p=>{
      const np={};
      Object.entries(p).forEach(([wk,days])=>{
        np[wk]={};
        Object.entries(days).forEach(([di,slots])=>{
          np[wk][di]={};
          Object.entries(slots).forEach(([sk,mid])=>{ if(mid!==id) np[wk][di][sk]=mid; });
        });
      });
      return np;
    });
    setDelConfirm(null);
    setModal(null);
    toast$("🗑️ Menu dihapus");
  };

  /* filtering */
  const filtered = ALL_MEALS.filter(m=>{
    if(favOnly && !favs.includes(m.id)) return false;
    if(cat!=="all" && m.category!==cat) return false;
    return true;
  });

  const totalFilled = Object.values(plans[wkey]||{})
    .reduce((a,d)=>a+Object.values(d).filter(Boolean).length,0);

  const shoppingList = useCallback(()=>{
    const counts={};
    Object.values(plans[wkey]||{}).forEach(d=>
      Object.values(d).forEach(id=>{ const m=getMeal(id); if(m) m.ingredients.forEach(i=>{counts[i]=(counts[i]||0)+1;}); })
    );
    return Object.entries(counts).sort((a,b)=>b[1]-a[1]);
  },[plans,wkey,customMeals]);

  /* open edit */
  const openEdit = m => { setModal(null); setEditMeal(m); setAddOpen(true); };

  return (
    <div style={{fontFamily:"'DM Sans',sans-serif",background:C.bg,minHeight:"100vh",
      maxWidth:430,margin:"0 auto",position:"relative",paddingBottom:72,color:C.text}}>

      {/* TOAST */}
      {toast&&(
        <div style={{position:"fixed",top:18,left:"50%",transform:"translateX(-50%)",
          background:"#1a1a1a",color:"#fff",padding:"9px 22px",borderRadius:22,
          zIndex:9999,fontSize:13,fontWeight:600,whiteSpace:"nowrap",
          boxShadow:"0 6px 24px rgba(0,0,0,0.22)",pointerEvents:"none"}}>
          {toast}
        </div>
      )}

      {/* PICKING BANNER */}
      {picking&&(
        <div style={{position:"sticky",top:0,zIndex:300,background:C.orange,
          padding:"11px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",
          boxShadow:"0 4px 16px rgba(255,158,71,0.35)"}}>
          <div style={{color:"#fff",fontSize:13,fontWeight:600}}>
            <span style={{opacity:0.8}}>Pilih menu — </span>
            <span>{DAYS[picking.di]} · {SLOTS.find(s=>s.key===picking.sk)?.label}</span>
          </div>
          <button onClick={()=>{setPicking(null);setTab("planner");}}
            style={{background:"rgba(0,0,0,0.18)",border:"none",color:"#fff",
              borderRadius:10,padding:"4px 12px",cursor:"pointer",
              fontFamily:"inherit",fontWeight:700,fontSize:12}}>✕ Batal</button>
        </div>
      )}

      {/* VIEWS */}
      {tab==="planner" && <PlannerView {...{wk,setWk,dates,wkey,plans,getMeal,setPicking,setTab,delMeal,copyPrev,totalFilled}}/>}
      {tab==="bank"    && <BankView {...{filtered,favs,toggleFav,cat,setCat,favOnly,setFavOnly,pickMeal,picking,setAddOpen,customMeals}}/>}
      {tab==="shopping"&& <ShoppingView {...{shoppingList,dates}}/>}

      <BottomNav tab={tab} setTab={setTab}/>

      {/* DETAIL MODAL */}
      {modal&&(
        <MealModal meal={modal} favs={favs} toggleFav={toggleFav}
          isCustom={customMeals.some(m=>m.id===modal.id)}
          onClose={()=>setModal(null)}
          onEdit={()=>openEdit(modal)}
          onDelete={()=>setDelConfirm(modal.id)}/>
      )}

      {/* ADD / EDIT FORM */}
      {addOpen&&(
        <AddMealModal
          initial={editMeal}
          onSave={saveMeal}
          onClose={()=>{setAddOpen(false);setEditMeal(null);}}/>
      )}

      {/* DELETE CONFIRM */}
      {delConfirm&&(
        <ConfirmDialog
          message="Hapus menu ini dari Bank Ide?"
          onConfirm={()=>confirmDelete(delConfirm)}
          onCancel={()=>setDelConfirm(null)}/>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   PLANNER VIEW
════════════════════════════════════════════════════════════════════════════ */
function PlannerView({wk,setWk,dates,wkey,plans,getMeal,setPicking,setTab,delMeal,copyPrev,totalFilled}){
  const wp=plans[wkey]||{};
  const label=wk===0?"Minggu Ini 🏠":wk===1?"Minggu Depan":wk===-1?"Minggu Lalu":wk>0?`+${wk} minggu`:`${wk} minggu`;
  return(
    <div>
      <div style={{background:C.card,padding:"20px 16px 14px",borderBottom:`1px solid ${C.border}`}}>
        <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:14}}>
          <div>
            <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:C.muted,marginBottom:3}}>Family Meal Planner</div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:26,fontWeight:700,lineHeight:1.1}}>{label}</div>
            <div style={{fontSize:12,color:C.muted,marginTop:4,display:"flex",alignItems:"center",gap:8}}>
              <span>{dates[0]&&`${fmt(dates[0])} – ${fmt(dates[6])}`}</span>
              {totalFilled>0&&<span style={{background:C.gl,color:C.gd,borderRadius:8,padding:"2px 8px",fontWeight:700,fontSize:11}}>{totalFilled} menu ✓</span>}
            </div>
          </div>
          <div style={{display:"flex",gap:6,alignItems:"center",marginTop:2}}>
            <button onClick={()=>setWk(w=>Math.max(w-1,-2))} style={{background:C.border,border:"none",borderRadius:10,width:34,height:34,cursor:"pointer",fontSize:16,fontWeight:700,color:C.text}}>‹</button>
            {wk!==0&&<button onClick={()=>setWk(0)} style={{background:C.gl,border:"none",borderRadius:10,padding:"0 10px",height:34,cursor:"pointer",fontSize:11,fontWeight:700,color:C.gd,fontFamily:"inherit"}}>Skrg</button>}
            <button onClick={()=>setWk(w=>Math.min(w+1,2))} style={{background:C.border,border:"none",borderRadius:10,width:34,height:34,cursor:"pointer",fontSize:16,fontWeight:700,color:C.text}}>›</button>
          </div>
        </div>
        <button onClick={copyPrev} style={{width:"100%",padding:"10px 14px",background:C.gl,border:"none",borderRadius:12,color:C.gd,fontWeight:600,fontSize:13,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:16}}>📋</span><span>Salin Rencana Minggu Lalu</span>
        </button>
      </div>

      <div style={{padding:"12px 14px",display:"flex",flexDirection:"column",gap:10}}>
        {DAYS.map((day,di)=>{
          const dp=wp[di]||{},date=dates[di],today=isToday(date);
          const filled=Object.values(dp).filter(Boolean).length;
          return(
            <div key={di} style={{background:C.card,borderRadius:18,overflow:"hidden",
              boxShadow:today?`0 0 0 2.5px ${C.green},${C.shadow}`:C.shadow}}>
              <div style={{padding:"10px 14px 9px",display:"flex",alignItems:"center",gap:10,borderBottom:`1px solid ${C.border}`}}>
                <div style={{width:36,height:36,borderRadius:10,flexShrink:0,background:today?C.green:C.border,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:15,color:today?"#fff":C.muted}}>
                  {date?.getDate()}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,fontSize:15}}>{day}</div>
                  {today&&<div style={{fontSize:10,color:C.green,fontWeight:700,letterSpacing:0.5}}>HARI INI</div>}
                </div>
                {filled>0&&<div style={{display:"flex",gap:3}}>{[0,1,2].map(i=><div key={i} style={{width:7,height:7,borderRadius:4,background:i<filled?C.green:C.border}}/>)}</div>}
              </div>
              <div style={{padding:"9px 14px 13px",display:"flex",flexDirection:"column",gap:7}}>
                {SLOTS.map(slot=>{
                  const mid=dp[slot.key],m=mid?getMeal(mid):null;
                  return(
                    <div key={slot.key} style={{display:"flex",alignItems:"center",gap:8}}>
                      <span style={{fontSize:15,minWidth:22,textAlign:"center"}}>{slot.emoji}</span>
                      <span style={{fontSize:11,color:C.muted,fontWeight:600,minWidth:50,flexShrink:0}}>{slot.label}</span>
                      {m?(
                        <div style={{flex:1,display:"flex",alignItems:"center",gap:6}}>
                          <div style={{flex:1,background:m.category==="toddler"?C.ol:C.gl,borderRadius:10,padding:"7px 11px",fontSize:13,fontWeight:500,display:"flex",alignItems:"center",gap:6}}>
                            <span style={{flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{m.name}</span>
                            <span style={{fontSize:12,flexShrink:0}}>{m.emoji}</span>
                          </div>
                          <button onClick={()=>delMeal(di,slot.key)} style={{background:"none",border:"none",color:C.muted,cursor:"pointer",fontSize:16,padding:"3px 5px",lineHeight:1,borderRadius:8,flexShrink:0}}>✕</button>
                        </div>
                      ):(
                        <button onClick={()=>{setPicking({di,sk:slot.key});setTab("bank");}} style={{flex:1,background:"none",border:`1.5px dashed ${C.border}`,borderRadius:10,padding:"7px 12px",fontSize:12,color:C.muted,cursor:"pointer",textAlign:"left",fontFamily:"inherit"}}>
                          + Tambah menu…
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
        <div style={{height:8}}/>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   BANK VIEW
════════════════════════════════════════════════════════════════════════════ */
function BankView({filtered,favs,toggleFav,cat,setCat,favOnly,setFavOnly,pickMeal,picking,setAddOpen,customMeals}){
  const customCount = customMeals.length;
  return(
    <div>
      <div style={{background:C.card,padding:"20px 16px 14px",borderBottom:`1px solid ${C.border}`}}>
        <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:4}}>
          <div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:26,fontWeight:700}}>Ide Menu 💡</div>
            <div style={{fontSize:12,color:C.muted,marginTop:2}}>
              {filtered.length} resep tersedia
              {customCount>0&&<span style={{marginLeft:6,color:C.orange,fontWeight:700}}>· {customCount} buatan sendiri</span>}
              {picking&&<span style={{color:C.orange,fontWeight:700}}> · Tap untuk memilih</span>}
            </div>
          </div>
          {/* Add button */}
          <button onClick={()=>setAddOpen(true)}
            style={{background:C.green,border:"none",borderRadius:14,
              padding:"9px 16px",cursor:"pointer",fontFamily:"inherit",
              color:"#fff",fontWeight:700,fontSize:13,display:"flex",
              alignItems:"center",gap:6,flexShrink:0,marginTop:2,
              boxShadow:`0 4px 14px ${C.green}55`}}>
            <span style={{fontSize:18,lineHeight:1}}>+</span>
            <span>Tambah</span>
          </button>
        </div>

        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:12}}>
          {[["all","🍽️ Semua"],["adult","👩 Dewasa"],["toddler","🍼 Balita"]].map(([v,l])=>(
            <button key={v} onClick={()=>{setCat(v);setFavOnly(false);}} style={chip(cat===v&&!favOnly)}>{l}</button>
          ))}
          <button onClick={()=>setFavOnly(x=>!x)} style={chip(favOnly,C.orange)}>
            ❤️ Favorit{favs.length>0&&` (${favs.length})`}
          </button>
        </div>
      </div>

      <div style={{padding:"12px 14px",display:"flex",flexDirection:"column",gap:9}}>
        {filtered.length===0&&(
          <div style={{textAlign:"center",color:C.muted,padding:"60px 20px"}}>
            <div style={{fontSize:44,marginBottom:12}}>🌿</div>
            <div style={{fontWeight:700,fontSize:15,marginBottom:4}}>Belum ada menu</div>
            <div style={{fontSize:12}}>Coba pilih kategori lain atau tambah menu baru</div>
          </div>
        )}
        {filtered.map(m=>(
          <MealCard key={m.id} meal={m} isFav={favs.includes(m.id)}
            toggleFav={toggleFav} onPick={()=>pickMeal(m)}
            picking={!!picking} isCustom={!SEED_MEALS.find(s=>s.id===m.id)}/>
        ))}
        <div style={{height:8}}/>
      </div>
    </div>
  );
}

function MealCard({meal,isFav,toggleFav,onPick,picking,isCustom}){
  const tdl=meal.category==="toddler";
  return(
    <div onClick={onPick}
      style={{background:C.card,borderRadius:16,padding:"12px 14px",
        display:"flex",alignItems:"center",gap:12,boxShadow:C.shadow,cursor:"pointer",
        border:picking?`2px solid ${C.orange}`:`2px solid transparent`}}>
      <div style={{width:50,height:50,borderRadius:14,flexShrink:0,fontSize:26,
        background:tdl?C.ol:C.gl,display:"flex",alignItems:"center",justifyContent:"center"}}>
        {meal.emoji}
      </div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}>
          <div style={{fontWeight:700,fontSize:14,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",flex:1}}>
            {meal.name}
          </div>
          {isCustom&&(
            <span style={{fontSize:10,fontWeight:700,background:"#EDE9F7",color:"#6C3FCC",
              borderRadius:6,padding:"2px 7px",flexShrink:0}}>✨ Custom</span>
          )}
        </div>
        <div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}}>
          <span style={{fontSize:11,fontWeight:700,padding:"2px 9px",borderRadius:8,
            background:tdl?C.ol:C.gl,color:tdl?C.orange:C.green}}>
            {tdl?"🍼 Balita":"🍽️ Dewasa"}
          </span>
          <span style={{fontSize:11,color:C.muted}}>· {meal.difficulty}</span>
          <span style={{fontSize:11,color:C.muted}}>· {meal.ingredients.length} bahan</span>
        </div>
      </div>
      {picking?(
        <div style={{background:C.orange,color:"#fff",borderRadius:10,padding:"8px 14px",fontSize:13,fontWeight:700,flexShrink:0}}>Pilih</div>
      ):(
        <button onClick={e=>{e.stopPropagation();toggleFav(meal.id);}}
          style={{background:"none",border:"none",cursor:"pointer",fontSize:24,padding:"4px",flexShrink:0,lineHeight:1}}>
          {isFav?"❤️":"🤍"}
        </button>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   ADD / EDIT MEAL MODAL
════════════════════════════════════════════════════════════════════════════ */
const BLANK = { name:"", category:"adult", difficulty:"Mudah", emoji:"🍳", ingredients:[""], steps:[""] };

function AddMealModal({initial, onSave, onClose}){
  const isEdit = !!initial;
  const [form, setForm] = useState(isEdit ? {...initial} : {...BLANK, id: uid()});
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const nameRef = useRef();

  useEffect(()=>{ setTimeout(()=>nameRef.current?.focus(), 300); },[]);

  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  /* ingredients */
  const setIng   = (i,v) => setForm(f=>{ const a=[...f.ingredients]; a[i]=v; return {...f,ingredients:a}; });
  const addIng   = ()    => setForm(f=>({...f,ingredients:[...f.ingredients,""]}));
  const removeIng= i     => setForm(f=>{ const a=f.ingredients.filter((_,j)=>j!==i); return {...f,ingredients:a.length?a:[""]}; });

  /* steps */
  const setStep    = (i,v) => setForm(f=>{ const a=[...f.steps]; a[i]=v; return {...f,steps:a}; });
  const addStep    = ()    => setForm(f=>({...f,steps:[...f.steps,""]}));
  const removeStep = i     => setForm(f=>{ const a=f.steps.filter((_,j)=>j!==i); return {...f,steps:a.length?a:[""]}; });

  const validate = () => {
    const e={};
    if(!form.name.trim()) e.name="Nama menu wajib diisi";
    if(form.ingredients.filter(x=>x.trim()).length===0) e.ing="Minimal 1 bahan";
    if(form.steps.filter(x=>x.trim()).length===0) e.step="Minimal 1 langkah";
    setErrors(e);
    return Object.keys(e).length===0;
  };

  const handleSave = () => {
    if(!validate()) return;
    onSave({
      ...form,
      name: form.name.trim(),
      ingredients: form.ingredients.map(x=>x.trim()).filter(Boolean),
      steps: form.steps.map(x=>x.trim()).filter(Boolean),
    });
  };

  return(
    <div onClick={onClose}
      style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:700,
        display:"flex",alignItems:"flex-end",backdropFilter:"blur(2px)"}}>
      <div onClick={e=>e.stopPropagation()}
        style={{background:C.card,borderRadius:"22px 22px 0 0",width:"100%",maxWidth:430,
          margin:"0 auto",maxHeight:"93vh",overflowY:"auto",paddingBottom:32,
          fontFamily:"'DM Sans',sans-serif"}}>

        {/* Handle */}
        <div style={{padding:"12px 0 0",display:"flex",justifyContent:"center"}}>
          <div style={{width:36,height:4,background:C.border,borderRadius:2}}/>
        </div>

        {/* Title bar */}
        <div style={{padding:"14px 18px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:`1px solid ${C.border}`}}>
          <div style={{fontFamily:"'Fraunces',serif",fontSize:20,fontWeight:700}}>
            {isEdit?"✏️ Edit Menu":"🆕 Tambah Menu Baru"}
          </div>
          <button onClick={onClose} style={{background:C.border,border:"none",borderRadius:10,width:32,height:32,cursor:"pointer",fontSize:16,color:C.muted}}>✕</button>
        </div>

        <div style={{padding:"18px 18px 0"}}>

          {/* EMOJI PICKER */}
          <div style={{marginBottom:18}}>
            <Label>Ikon Menu</Label>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <button onClick={()=>setEmojiOpen(x=>!x)}
                style={{width:64,height:64,borderRadius:18,border:`2px solid ${emojiOpen?C.green:C.border}`,
                  background:C.bg,fontSize:36,cursor:"pointer",flexShrink:0,
                  display:"flex",alignItems:"center",justifyContent:"center"}}>
                {form.emoji}
              </button>
              <div style={{fontSize:12,color:C.muted,lineHeight:1.5}}>
                Tap untuk pilih ikon<br/>yang mewakili menumu
              </div>
            </div>
            {emojiOpen&&(
              <div style={{marginTop:10,padding:12,background:C.bg,borderRadius:16,
                border:`1.5px solid ${C.border}`,display:"flex",flexWrap:"wrap",gap:6}}>
                {FOOD_EMOJIS.map(e=>(
                  <button key={e} onClick={()=>{set("emoji",e);setEmojiOpen(false);}}
                    style={{width:38,height:38,borderRadius:10,border:"none",background:"none",
                      fontSize:22,cursor:"pointer",
                      background:form.emoji===e?C.gl:"transparent"}}>
                    {e}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* NAME */}
          <div style={{marginBottom:16}}>
            <Label>Nama Menu {errors.name&&<Err>{errors.name}</Err>}</Label>
            <input ref={nameRef} value={form.name}
              onChange={e=>set("name",e.target.value)}
              placeholder="Contoh: Ayam Bumbu Rujak"
              style={{...inputStyle, borderColor:errors.name?C.red:C.border}}/>
          </div>

          {/* CATEGORY */}
          <div style={{marginBottom:16}}>
            <Label>Kategori</Label>
            <div style={{display:"flex",gap:8}}>
              {[["adult","🍽️ Dewasa"],["toddler","🍼 Balita"]].map(([v,l])=>(
                <button key={v} onClick={()=>set("category",v)}
                  style={{...chip(form.category===v), flex:1, padding:"10px 0", borderRadius:12, fontSize:13}}>
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* DIFFICULTY */}
          <div style={{marginBottom:20}}>
            <Label>Tingkat Kesulitan</Label>
            <div style={{display:"flex",gap:8}}>
              {DIFFICULTIES.map(d=>(
                <button key={d} onClick={()=>set("difficulty",d)}
                  style={{...chip(form.difficulty===d, form.difficulty===d&&d==="Susah"?C.red:C.green),
                    flex:1, padding:"10px 0", borderRadius:12, fontSize:13}}>
                  {d==="Mudah"?"😊":d==="Sedang"?"😤":"🔥"} {d}
                </button>
              ))}
            </div>
          </div>

          {/* INGREDIENTS */}
          <div style={{marginBottom:20}}>
            <Label>Bahan-bahan {errors.ing&&<Err>{errors.ing}</Err>}</Label>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {form.ingredients.map((ing,i)=>(
                <div key={i} style={{display:"flex",gap:8,alignItems:"center"}}>
                  <div style={{width:24,height:24,borderRadius:8,background:C.gl,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    fontSize:12,fontWeight:700,color:C.gd,flexShrink:0}}>
                    {i+1}
                  </div>
                  <input value={ing} onChange={e=>setIng(i,e.target.value)}
                    placeholder={`Bahan ke-${i+1}…`}
                    style={{...inputStyle, flex:1}}/>
                  {form.ingredients.length>1&&(
                    <button onClick={()=>removeIng(i)}
                      style={{background:C.rl,border:"none",borderRadius:9,width:32,height:32,
                        cursor:"pointer",color:C.red,fontSize:16,flexShrink:0,
                        display:"flex",alignItems:"center",justifyContent:"center"}}>
                      −
                    </button>
                  )}
                </div>
              ))}
              <button onClick={addIng}
                style={{width:"100%",padding:"10px",background:C.gl,border:"none",
                  borderRadius:12,color:C.gd,fontWeight:600,fontSize:13,
                  cursor:"pointer",fontFamily:"inherit",display:"flex",
                  alignItems:"center",justifyContent:"center",gap:6}}>
                <span style={{fontSize:16}}>+</span> Tambah Bahan
              </button>
            </div>
          </div>

          {/* STEPS */}
          <div style={{marginBottom:20}}>
            <Label>Langkah Memasak {errors.step&&<Err>{errors.step}</Err>}</Label>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {form.steps.map((step,i)=>(
                <div key={i} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                  <div style={{width:28,height:28,borderRadius:9,background:C.ol,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    fontSize:13,fontWeight:800,color:C.orange,flexShrink:0,marginTop:2}}>
                    {i+1}
                  </div>
                  <textarea value={step} onChange={e=>setStep(i,e.target.value)}
                    placeholder={`Langkah ${i+1}…`} rows={2}
                    style={{...inputStyle,flex:1,resize:"vertical",minHeight:52,lineHeight:1.6}}/>
                  {form.steps.length>1&&(
                    <button onClick={()=>removeStep(i)}
                      style={{background:C.rl,border:"none",borderRadius:9,width:32,height:32,
                        cursor:"pointer",color:C.red,fontSize:16,flexShrink:0,marginTop:2,
                        display:"flex",alignItems:"center",justifyContent:"center"}}>
                      −
                    </button>
                  )}
                </div>
              ))}
              <button onClick={addStep}
                style={{width:"100%",padding:"10px",background:C.ol,border:"none",
                  borderRadius:12,color:C.orange,fontWeight:600,fontSize:13,
                  cursor:"pointer",fontFamily:"inherit",display:"flex",
                  alignItems:"center",justifyContent:"center",gap:6}}>
                <span style={{fontSize:16}}>+</span> Tambah Langkah
              </button>
            </div>
          </div>

          {/* SAVE */}
          <button onClick={handleSave}
            style={{width:"100%",padding:15,background:C.green,color:"#fff",border:"none",
              borderRadius:14,fontWeight:700,fontSize:15,cursor:"pointer",
              fontFamily:"inherit",marginBottom:10,
              boxShadow:`0 6px 20px ${C.green}55`}}>
            {isEdit?"💾 Simpan Perubahan":"✅ Simpan Menu"}
          </button>
          <button onClick={onClose}
            style={{width:"100%",padding:13,background:C.border,color:C.text,border:"none",
              borderRadius:14,fontWeight:600,fontSize:14,cursor:"pointer",fontFamily:"inherit"}}>
            Batal
          </button>
        </div>
      </div>
    </div>
  );
}

/* small label helpers */
const Label = ({children})=><div style={{fontSize:12,fontWeight:700,color:C.muted,letterSpacing:0.8,textTransform:"uppercase",marginBottom:8}}>{children}</div>;
const Err   = ({children})=><span style={{color:C.red,fontSize:11,fontWeight:600,textTransform:"none",marginLeft:6}}>⚠ {children}</span>;

/* ════════════════════════════════════════════════════════════════════════════
   CONFIRM DIALOG
════════════════════════════════════════════════════════════════════════════ */
function ConfirmDialog({message,onConfirm,onCancel}){
  return(
    <div onClick={onCancel}
      style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:900,
        display:"flex",alignItems:"center",justifyContent:"center",padding:24}}>
      <div onClick={e=>e.stopPropagation()}
        style={{background:C.card,borderRadius:20,padding:24,maxWidth:340,width:"100%",
          fontFamily:"'DM Sans',sans-serif",boxShadow:"0 12px 40px rgba(0,0,0,0.2)"}}>
        <div style={{fontSize:36,textAlign:"center",marginBottom:12}}>🗑️</div>
        <div style={{fontWeight:700,fontSize:16,textAlign:"center",marginBottom:8}}>{message}</div>
        <div style={{fontSize:13,color:C.muted,textAlign:"center",marginBottom:20}}>Menu akan dihapus dari Bank Ide dan semua rencana makan.</div>
        <div style={{display:"flex",gap:10}}>
          <button onClick={onCancel}
            style={{flex:1,padding:"12px 0",background:C.border,border:"none",borderRadius:12,
              fontWeight:600,fontSize:14,cursor:"pointer",fontFamily:"inherit",color:C.text}}>
            Batal
          </button>
          <button onClick={onConfirm}
            style={{flex:1,padding:"12px 0",background:C.red,border:"none",borderRadius:12,
              fontWeight:700,fontSize:14,cursor:"pointer",fontFamily:"inherit",color:"#fff"}}>
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   MEAL DETAIL MODAL
════════════════════════════════════════════════════════════════════════════ */
function MealModal({meal,favs,toggleFav,isCustom,onClose,onEdit,onDelete}){
  const isFav=favs.includes(meal.id),tdl=meal.category==="toddler";
  return(
    <div onClick={onClose}
      style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:600,
        display:"flex",alignItems:"flex-end",backdropFilter:"blur(2px)"}}>
      <div onClick={e=>e.stopPropagation()}
        style={{background:C.card,borderRadius:"22px 22px 0 0",width:"100%",maxWidth:430,
          margin:"0 auto",maxHeight:"90vh",overflowY:"auto",paddingBottom:28,
          fontFamily:"'DM Sans',sans-serif"}}>

        <div style={{padding:"12px 0 0",display:"flex",justifyContent:"center"}}>
          <div style={{width:36,height:4,background:C.border,borderRadius:2}}/>
        </div>

        {/* Hero */}
        <div style={{margin:"14px 18px 0",padding:"18px 20px",borderRadius:18,
          background:tdl?C.ol:C.gl,display:"flex",alignItems:"center",gap:14}}>
          <div style={{fontSize:44,lineHeight:1}}>{meal.emoji}</div>
          <div style={{flex:1}}>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:21,fontWeight:700,lineHeight:1.2}}>{meal.name}</div>
            <div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap",alignItems:"center"}}>
              <span style={{fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:8,
                background:tdl?"#FFE0B2":"#C8E6C9",color:tdl?"#BF360C":"#1B5E20"}}>
                {tdl?"🍼 Balita":"🍽️ Dewasa"}
              </span>
              <span style={{fontSize:11,fontWeight:600,padding:"3px 10px",borderRadius:8,
                background:"rgba(255,255,255,0.65)",color:C.text}}>
                ⏱ {meal.difficulty}
              </span>
              {isCustom&&<span style={{fontSize:10,fontWeight:700,background:"#EDE9F7",color:"#6C3FCC",borderRadius:6,padding:"2px 7px"}}>✨ Custom</span>}
            </div>
          </div>
          <button onClick={()=>toggleFav(meal.id)}
            style={{background:"none",border:"none",cursor:"pointer",fontSize:30,padding:"4px",flexShrink:0,lineHeight:1}}>
            {isFav?"❤️":"🤍"}
          </button>
        </div>

        {/* Edit/Delete if custom */}
        {isCustom&&(
          <div style={{padding:"12px 18px 0",display:"flex",gap:8}}>
            <button onClick={onEdit}
              style={{flex:1,padding:"10px 0",background:C.gl,border:"none",borderRadius:12,
                color:C.gd,fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"inherit",
                display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
              ✏️ Edit Menu
            </button>
            <button onClick={onDelete}
              style={{flex:1,padding:"10px 0",background:C.rl,border:"none",borderRadius:12,
                color:C.red,fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"inherit",
                display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
              🗑️ Hapus
            </button>
          </div>
        )}

        {/* Ingredients */}
        <div style={{padding:"20px 18px 0"}}>
          <div style={{fontWeight:700,fontSize:12,marginBottom:10,color:tdl?C.orange:C.green,letterSpacing:1.2,textTransform:"uppercase"}}>
            🥕 Bahan-bahan · {meal.ingredients.length} item
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {meal.ingredients.map((ing,i)=>(
              <span key={i} style={{background:tdl?C.ol:C.gl,color:tdl?"#E64A19":C.gd,borderRadius:10,padding:"6px 13px",fontSize:13,fontWeight:500}}>{ing}</span>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div style={{padding:"20px 18px 0"}}>
          <div style={{fontWeight:700,fontSize:12,marginBottom:14,color:C.orange,letterSpacing:1.2,textTransform:"uppercase"}}>
            👩‍🍳 Cara Memasak
          </div>
          {meal.steps.map((step,i)=>(
            <div key={i} style={{display:"flex",gap:12,marginBottom:16}}>
              <div style={{width:30,height:30,borderRadius:10,flexShrink:0,background:C.ol,color:C.orange,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:14}}>{i+1}</div>
              <div style={{fontSize:14,lineHeight:1.7,paddingTop:4,flex:1}}>{step}</div>
            </div>
          ))}
        </div>

        {/* Close */}
        <div style={{padding:"10px 18px 0"}}>
          <button onClick={onClose}
            style={{width:"100%",padding:14,background:C.border,border:"none",
              borderRadius:14,fontWeight:600,fontSize:14,cursor:"pointer",fontFamily:"inherit",color:C.text}}>
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   SHOPPING VIEW
════════════════════════════════════════════════════════════════════════════ */
function ShoppingView({shoppingList,dates}){
  const [list,setList]=useState(null);
  const [checked,setChecked]=useState({});
  const gen=()=>{setList(shoppingList());setChecked({});};
  const tick=ing=>setChecked(p=>({...p,[ing]:!p[ing]}));
  const done=list?list.filter(([i])=>checked[i]).length:0;
  const total=list?list.length:0;
  const pct=total>0?Math.round((done/total)*100):0;
  return(
    <div>
      <div style={{background:C.card,padding:"20px 16px 14px",borderBottom:`1px solid ${C.border}`}}>
        <div style={{fontFamily:"'Fraunces',serif",fontSize:26,fontWeight:700}}>Daftar Belanja 🛒</div>
        <div style={{fontSize:12,color:C.muted,marginTop:3}}>{dates[0]&&`${fmt(dates[0])} – ${fmt(dates[6])}`}</div>
      </div>
      <div style={{padding:"16px 14px"}}>
        <button onClick={gen}
          style={{width:"100%",padding:15,background:C.green,color:"#fff",border:"none",
            borderRadius:14,fontWeight:700,fontSize:15,cursor:"pointer",fontFamily:"inherit",
            marginBottom:16,boxShadow:`0 6px 20px ${C.green}55`}}>
          🔄 Generate Daftar Belanja
        </button>
        {list!==null&&total===0&&(
          <div style={{textAlign:"center",color:C.muted,padding:"48px 20px",background:C.card,borderRadius:18,boxShadow:C.shadow}}>
            <div style={{fontSize:44,marginBottom:12}}>📅</div>
            <div style={{fontWeight:700,fontSize:15,marginBottom:4}}>Planner masih kosong</div>
            <div style={{fontSize:12}}>Isi menu minggu ini terlebih dahulu</div>
          </div>
        )}
        {list&&total>0&&(
          <div style={{background:C.card,borderRadius:18,overflow:"hidden",boxShadow:C.shadow}}>
            <div style={{padding:"14px 16px",borderBottom:`1px solid ${C.border}`,background:pct===100?C.gl:C.card}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                <span style={{fontSize:13,fontWeight:600}}>{pct===100?"✅ Semua sudah dibeli!":"Progress belanja"}</span>
                <span style={{fontSize:13,fontWeight:700,color:pct===100?C.green:C.text}}>{done}/{total} · {pct}%</span>
              </div>
              <div style={{height:7,background:C.border,borderRadius:4,overflow:"hidden"}}>
                <div style={{height:"100%",background:C.green,borderRadius:4,width:`${pct}%`,transition:"width 0.4s ease"}}/>
              </div>
            </div>
            {list.map(([ing,count],idx)=>(
              <div key={ing} onClick={()=>tick(ing)}
                style={{padding:"14px 16px",display:"flex",alignItems:"center",gap:12,
                  borderBottom:idx<list.length-1?`1px solid ${C.border}`:"none",
                  cursor:"pointer",background:checked[ing]?"#F9FAF7":C.card}}>
                <div style={{width:24,height:24,borderRadius:8,flexShrink:0,
                  border:`2.5px solid ${checked[ing]?C.green:C.border}`,
                  background:checked[ing]?C.green:"transparent",
                  display:"flex",alignItems:"center",justifyContent:"center"}}>
                  {checked[ing]&&<span style={{color:"#fff",fontSize:13,fontWeight:800}}>✓</span>}
                </div>
                <span style={{flex:1,fontSize:14,fontWeight:500,textDecoration:checked[ing]?"line-through":"none",color:checked[ing]?C.muted:C.text}}>{ing}</span>
                {count>1&&<span style={{fontSize:11,fontWeight:700,color:C.orange,background:C.ol,borderRadius:8,padding:"3px 9px",flexShrink:0}}>×{count}</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   BOTTOM NAV
════════════════════════════════════════════════════════════════════════════ */
function BottomNav({tab,setTab}){
  const items=[{key:"planner",emoji:"📅",label:"Planner"},{key:"bank",emoji:"💡",label:"Ide Menu"},{key:"shopping",emoji:"🛒",label:"Belanja"}];
  return(
    <nav style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:C.card,borderTop:`1px solid ${C.border}`,display:"flex",zIndex:500}}>
      {items.map(it=>{
        const on=tab===it.key;
        return(
          <button key={it.key} onClick={()=>setTab(it.key)}
            style={{flex:1,padding:"10px 0 13px",background:"none",border:"none",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
            <span style={{fontSize:22,filter:on?"none":"grayscale(1) opacity(0.35)",transform:on?"scale(1.12)":"scale(1)",transition:"all 0.15s"}}>{it.emoji}</span>
            <span style={{fontSize:10,fontWeight:700,letterSpacing:0.3,color:on?C.green:C.muted}}>{it.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
