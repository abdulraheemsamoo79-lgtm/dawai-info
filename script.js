// DawaiInfo — aam medicines ki simple guide + openFDA official labels se online full info.
// Info sirf samajhne ke liye hai, ilaaj/dose ke liye doctor ya pharmacist se poochho.

const MEDS = [
 // name, generic, category, kaam, brands, warning, prescription?
 ["Panadol","Paracetamol","Dard / Bukhar","Bukhar kam karna aur sar dard, badan dard mein araam. Sab se aam aur aam tor par mehfooz dard/bukhar ki dawai.","Panadol, Calpol, Febrol","Zyada miqdar jigar (liver) ko nuqsan deti hai. Panadol ke sath koi aur paracetamol wali dawai sath na lo.",0],
 ["Brufen","Ibuprofen","Dard / Bukhar","Dard, bukhar aur soojan kam karna — dant dard, kamar dard, chot ki soojan mein kaam aati hai.","Brufen, Advil, Nurofen","Khali pait na lo, pait mein jalan/ulcer kar sakti hai. Gurday (kidney) ke mareez doctor se poochhen.",0],
 ["Disprin","Aspirin","Dard / Bukhar","Dard aur bukhar ke liye, aur kam dose mein dil ke mareezon ko khoon patla rakhne ke liye di jati hai.","Disprin, Ascard","Pait mein khoon behne ka risk. Bachon ko bukhar mein doctor ke baghair na do.",0],
 ["Voltral","Diclofenac","Dard / Bukhar","Tez dard aur soojan — joron ka dard, kamar dard, chot. Tablet, gel aur injection teeno shaklon mein milti hai.","Voltral, Dicloran, Cataflam (qareebi)","Pait aur gurday par asar kar sakti hai. Khana kha kar lo, lamba istemal doctor ke mashware se.",1],
 ["Ponstan","Mefenamic Acid","Dard / Bukhar","Dard ke liye, khaas tor par mahwari (periods) ke dard mein aam istemal hoti hai.","Ponstan, Mefnac","Khali pait na lo. Pait ke ulcer walay ehtiyat karen.",0],
 ["Augmentin","Amoxicillin + Clavulanic Acid","Antibiotic","Bacterial infection ke liye — galay, kaan, seenay, peshab aur dant ke infection mein doctor dete hain.","Augmentin, Co-amoxiclav","Antibiotic hai — sirf doctor ke kehne par, course poora karo. Penicillin se allergy ho to bilkul na lo.",1],
 ["Amoxil","Amoxicillin","Antibiotic","Aam bacterial infection — gala, kaan, seena, peshab ka infection.","Amoxil, Amoxycillin","Penicillin allergy walon ke liye mana hai. Course adhoora na chhoro.",1],
 ["Velosef","Cephradine","Antibiotic","Bacterial infection ke liye, khaas tor par peshab aur seenay ke infection mein.","Velosef, Cefradine","Doctor ke mashware se lo, course poora karo.",1],
 ["Ciproxin","Ciprofloxacin","Antibiotic","Peshab ke infection, typhoid aur kuch pait ke bacterial infection mein di jati hai.","Ciproxin, Ciprofloxacin, Novidat","Bachon aur hamla khawateen ke liye aam tor par mana. Joron/tendon mein dard ho to doctor ko batao.",1],
 ["Flagyl","Metronidazole","Antibiotic","Pait ke infection, amoeba, dast (diarrhea) ki kuch qisam aur dant ke infection mein kaam aati hai.","Flagyl, Metronidazole","Is ke sath sharab bilkul mana hai. Munh ka zaiqa kharab ho sakta hai.",1],
 ["Zithromax","Azithromycin","Antibiotic","Galay, seenay aur kuch aur bacterial infection — aam tor par 3 se 5 din ka course hota hai.","Zithromax, Azomax, Zetro","Dil ki dharkan ke mareez doctor ko bataen. Course poora karo.",1],
 ["Klaricid","Clarithromycin","Antibiotic","Seenay aur galay ke bacterial infection, aur pait ke H. pylori ilaaj mein bhi istemal hoti hai.","Klaricid, Clarithromycin","Kuch doosri dawaiyon se takrati hai — doctor ko apni saari dawaiyan batao.",1],
 ["Leflox","Levofloxacin","Antibiotic","Seenay, peshab aur doosre bacterial infection ke liye taqatwar antibiotic.","Leflox, Levofloxacin, Tavanic","Bachon/hamla ke liye mana. Tendon dard ya soojan ho to foran doctor ko batao.",1],
 ["Doxycycline","Doxycycline","Antibiotic","Seenay ke infection, muhasay (acne) aur kuch bukhar wali bemariyon mein di jati hai.","Vibramycin, Doxycycline","Dhoop mein jild jaldi jalti hai. Bachon aur hamla khawateen ke liye mana.",1],
 ["Septrin","Co-trimoxazole","Antibiotic","Peshab aur seenay ke kuch bacterial infection mein istemal hoti hai.","Septrin, Bactrim","Sulfa allergy ho to na lo. Paani zyada piyo.",1],
 ["Risek","Omeprazole","Pait","Tezabiyat (acidity), seenay ki jalan aur pait ke ulcer ke liye. Subah khali pait li jati hai aam tor par.","Risek, Omeprazole, Losec","Lamba istemal doctor ke mashware se. Fori araam wali dawai nahi, asar mein kuch din lagte hain.",0],
 ["Nexum","Esomeprazole","Pait","Acidity, GERD (tezab ka upar ana) aur ulcer ke liye, Risek ki hi family se hai.","Nexum, Esomeprazole","Doctor ke mashware se lamba istemal karo.",1],
 ["Famotidine","Famotidine","Pait","Acidity aur seenay ki jalan kam karne ke liye.","Famotidine, Pepcid","Gurday ke mareez dose doctor se poochhen.",0],
 ["Motilium","Domperidone","Pait","Ulti (vomiting) aur matli rokne, pait bhari lagne mein madad.","Motilium, Domperidone","Dil ke mareez ehtiyat karen, zyada dose na lo.",0],
 ["Maxolon","Metoclopramide","Pait","Ulti aur matli ke liye, khaas tor par hospitalon mein istemal hoti hai.","Maxolon, Metoclopramide","Lamba istemal na karo, jhatke/bechaini ho to doctor ko batao.",1],
 ["Imodium","Loperamide","Pait","Dast (diarrhea) rokne ke liye jab wajah aam ho aur khoon na aa raha ho.","Imodium, Loperamide","Khoon walay dast ya tez bukhar mein na lo — doctor ko dikhao. ORS sath zaroor piyo.",0],
 ["ORS","Oral Rehydration Salts","Pait","Dast/ulti mein jism mein paani aur namak ki kami poori karna. Bachon ke liye sab se zaroori.","Pedialyte, ORS sachet, Electral","Packet ki hidayat ke mutabiq saaf paani mein ghol kar banao, zyada garha na banao.",0],
 ["Duphalac","Lactulose","Pait","Qabz (constipation) ke liye naram asar wali dawai.","Duphalac, Lactulose","Pait mein gas/phoolna ho sakta hai. Sugar ke mareez doctor se poochhen.",0],
 ["Buscopan","Hyoscine Butylbromide","Pait","Pait ke maror (cramps) aur dard mein araam ke liye.","Buscopan, Hyoscine","Aankh ke glaucoma walay ehtiyat karen.",0],
 ["Entamizole","Diloxanide + Metronidazole","Pait","Amoeba ki wajah se honay walay dast/pait ke infection mein di jati hai.","Entamizole","Doctor ke mashware se lo, course poora karo.",1],
 ["Rigix","Cetirizine","Allergy / Zukam","Allergy — chheenkain, naak behna, jild par khujli aur chhaptay (hives).","Rigix, Cetirizine, Zyrtec","Neend aa sakti hai — gaari chalane se pehle ehtiyat.",0],
 ["Softin","Loratadine","Allergy / Zukam","Allergy ke liye, Rigix ki tarah lekin aam tor par neend kam lati hai.","Softin, Loratadine, Claritin","Phir bhi pehli dafa le kar apna asar dekho.",0],
 ["Fexet","Fexofenadine","Allergy / Zukam","Allergy, chheenkain aur khujli ke liye, neend aam tor par nahi lati.","Fexet, Fexofenadine, Telfast","Phal ke juice ke sath asar kam ho sakta hai, paani se lo.",0],
 ["Avil","Pheniramine","Allergy / Zukam","Allergy aur khujli ke liye purani dawai, neend zyada lati hai.","Avil, Pheniramine","Neend pakki samjho — gaari bilkul na chalao.",0],
 ["Arinac","Ibuprofen + Pseudoephedrine","Allergy / Zukam","Zukam, naak band aur badan dard ke liye combo dawai.","Arinac, Actifed (qareebi)","BP aur dil ke mareez doctor se poochhen. Raat ko neend kharab ho sakti hai.",0],
 ["Otrivin","Xylometazoline Nasal Drops","Allergy / Zukam","Band naak kholne ke liye naak ke drops/spray.","Otrivin, Xynosine","3 din se zyada lagatar na lagao, warna naak aur band honay lagti hai.",0],
 ["Montika","Montelukast","Saans / Asthma","Asthma aur allergy mein saans ki naali ki soojan kam rakhne ke liye rozana li jati hai.","Montika, Singulair, Montelukast","Ye fori attack wali dawai nahi hai. Mood/neend mein tabdeeli ho to doctor ko batao.",1],
 ["Ventolin","Salbutamol Inhaler","Saans / Asthma","Asthma ke attack mein saans foran kholne wala inhaler (reliever).","Ventolin, Salbutamol, Asthalin","Zyada istemal parna matlab asthma control mein nahi — doctor ko dikhao.",1],
 ["Seretide","Fluticasone + Salmeterol Inhaler","Saans / Asthma","Asthma ko control mein rakhne ke liye rozana wala inhaler (preventer).","Seretide, Advair","Inhaler ke baad munh paani se kulli karo. Attack mein ye kaam nahi karega, Ventolin rakho.",1],
 ["Losar","Losartan","BP / Dil","High blood pressure (BP) kam karne ke liye rozana ki dawai.","Losar, Cozaar, Losartan","Hamla khawateen ke liye sakht mana hai. BP ki dawai khud se band na karo.",1],
 ["Norvasc","Amlodipine","BP / Dil","High BP kam karne ke liye aam dawai.","Norvasc, Amlodipine, Amlocard","Paon par soojan aa sakti hai. Rozana ek hi waqt par lo.",1],
 ["Tenormin","Atenolol","BP / Dil","BP aur dil ki tez dharkan control karne ke liye.","Tenormin, Atenolol","Achanak band na karo. Asthma walay doctor ko zaroor bataen.",1],
 ["Lasix","Furosemide","BP / Dil","Jism se fazil paani nikalne ke liye — soojan aur dil ki kamzori mein di jati hai.","Lasix, Furosemide","Paani zyada niklega, peshab zyada ayega. Namak (potassium) ki kami ho sakti hai, test karate raho.",1],
 ["Plavix","Clopidogrel","BP / Dil","Khoon ke lothray (clot) rokne ke liye, dil ke mareezon aur stent ke baad di jati hai.","Plavix, Clopidogrel, Lowplat","Khoon behne ka risk barhta hai. Operation/dant nikalwane se pehle doctor ko batao.",1],
 ["Lipitor","Atorvastatin","BP / Dil","Cholesterol kam karne ke liye, aam tor par raat ko li jati hai.","Lipitor, Atorvastatin, Atorva","Pathon (muscles) mein tez dard ho to doctor ko batao. Hamla ke liye mana.",1],
 ["Glucophage","Metformin","Sugar","Type 2 sugar (diabetes) ki sab se pehli aur aam dawai.","Glucophage, Metformin, Neodipar","Khana kha kar lo taake pait kharab na ho. Gurday ke test doctor karata rahega.",1],
 ["Amaryl","Glimepiride","Sugar","Type 2 sugar kam karne ke liye, jism se insulin nikalwati hai.","Amaryl, Glimepiride, Getryl","Khana miss karo to sugar boht kam (hypo) ho sakti hai — meetha sath rakho.",1],
 ["Januvia","Sitagliptin","Sugar","Type 2 sugar control karne ke liye rozana ki goli.","Januvia, Sitagliptin, Sitagen","Gurday ke mareez dose doctor se set karwaen.",1],
 ["Lantus","Insulin Glargine","Sugar","Sugar ke liye lambi asar wali insulin injection, aam tor par din mein ek dafa.","Lantus, Basalog, Insulin Glargine","Fridge mein rakho, freeze na karo. Dose sirf doctor set karega.",1],
 ["Thyroxine","Levothyroxine","Hormone","Thyroid gland ki kami (hypothyroidism) poori karne ke liye rozana subah khali pait.","Thyroxine, Eltroxin, Levothyroxine","Roz ek hi waqt, khali pait lo. Chai/doodh se ghanta bhar ka fasla rakho.",1],
 ["Deltacortril","Prednisolone","Hormone","Soojan aur allergy ki sakht halaton mein steroid dawai — asthma, jild, joron ki bemariyan.","Deltacortril, Prednisolone, Wysolone","Doctor ke baghair kabhi na lo aur achanak band na karo. Sugar/BP barha sakti hai.",1],
 ["CaC-1000 Plus","Calcium + Vitamin D + C","Vitamin","Haddiyon ke liye calcium aur vitamin D ki fizzy (paani mein ghulne wali) goli.","CaC-1000 Plus, Caltrate (qareebi)","Gurday ki pathri walay doctor se poochhen.",0],
 ["Surbex-Z","Multivitamin + Zinc","Vitamin","Kamzori aur vitamin ki kami ke liye multivitamin.","Surbex-Z, Centrum, Revital (qareebi)","Khana kha kar lo. Ye ilaaj ka badal nahi hai.",0],
 ["Fefol","Iron + Folic Acid","Vitamin","Khoon ki kami (anemia) aur hamla khawateen ke liye iron ki goli.","Fefol, Ferrous Sulfate, Iberet (qareebi)","Pait kharab aur kala pakhana aam hai. Chai ke sath na lo, asar kam hota hai.",0],
 ["Vitamin D3","Cholecalciferol","Vitamin","Vitamin D ki kami poori karne ke liye — haddiyan aur immunity.","Sunny D, Vitamin D3, Indrop-D","Zyada miqdar nuqsan deti hai, test ke baad doctor ki dose lo.",0],
 ["Methycobal","Mecobalamin (Vitamin B12)","Vitamin","Vitamin B12 ki kami, naso (nerves) ki kamzori aur jhanjhanahat mein.","Methycobal, Mecobalamin, Neurobion (qareebi)","Wajah maloom karna zaroori hai, sirf goli par na raho.",0],
 ["Betnovate","Betamethasone Cream","Jild (Skin)","Jild ki soojan, eczema aur allergy par lagane wali steroid cream.","Betnovate, Betamethasone","Chehre par aur lamba istemal na karo, jild patli ho jati hai. Doctor ke mashware se lagao.",1],
 ["Fucidin","Fusidic Acid Cream","Jild (Skin)","Jild ke bacterial infection — phoray, zakham par lagane wali antibiotic cream.","Fucidin, Fusidic Acid","Sirf mutasira jagah par, course se zyada na lagao.",1],
 ["Canesten","Clotrimazole","Jild (Skin)","Fungal infection — daad, khujli wali gol nishan, paon ki ungliyon ke beech ki khujli.","Canesten, Clotrimazole, Lotrimin","Nishan khatam honay ke baad bhi kuch din aur lagao warna wapas aa sakta hai.",0],
 ["Polyfax","Polymyxin B + Bacitracin Ointment","Jild (Skin)","Chhote zakham aur katne par infection rokne wali marham.","Polyfax, Neosporin (qareebi)","Gehre zakham par doctor ko dikhao.",0],
 ["Tobradex","Tobramycin + Dexamethasone Eye Drops","Aankh / Kaan","Aankh ke infection aur soojan ke liye drops — sirf doctor ke kehne par.","Tobradex, Tobramycin drops","Steroid walay drops khud se kabhi na dalo, aankh ko sakht nuqsan ho sakta hai.",1],
 ["Gravinate","Dimenhydrinate","Ulti / Chakkar","Safar mein ulti, chakkar aur matli ke liye.","Gravinate, Dramamine, Dimenhydrinate","Neend boht aati hai, gaari na chalao.",0],
];

const ALIAS = {
  panadol:"acetaminophen", paracetamol:"acetaminophen", calpol:"acetaminophen",
  brufen:"ibuprofen", augmentin:"amoxicillin and clavulanate potassium",
  "amoxicillin + clavulanic acid":"amoxicillin and clavulanate potassium", amoxil:"amoxicillin",
  "salbutamol inhaler":"albuterol", "fluticasone + salmeterol inhaler":"fluticasone salmeterol",
  "co-trimoxazole":"sulfamethoxazole trimethoprim", "hyoscine butylbromide":"hyoscine",
  "diloxanide + metronidazole":"metronidazole", "ibuprofen + pseudoephedrine":"ibuprofen pseudoephedrine",
  "xylometazoline nasal drops":"xylometazoline", "insulin glargine":"insulin glargine",
  "calcium + vitamin d + c":"calcium carbonate", "multivitamin + zinc":"multivitamin",
  "iron + folic acid":"ferrous sulfate folic acid", cholecalciferol:"cholecalciferol",
  "mecobalamin (vitamin b12)":"cyanocobalamin", "betamethasone cream":"betamethasone",
  "fusidic acid cream":"fusidic acid", "polymyxin b + bacitracin ointment":"polymyxin b bacitracin",
  "tobramycin + dexamethasone eye drops":"tobramycin dexamethasone",
  "oral rehydration salts":"oral rehydration", "mefenamic acid":"mefenamic acid",
  flagyl:"metronidazole", risek:"omeprazole", nexum:"esomeprazole", rigix:"cetirizine",
  softin:"loratadine", ventolin:"albuterol", salbutamol:"albuterol", voltral:"diclofenac",
  ponstan:"mefenamic acid", disprin:"aspirin", motilium:"domperidone", maxolon:"metoclopramide",
  imodium:"loperamide", duphalac:"lactulose", buscopan:"hyoscine", zithromax:"azithromycin",
  klaricid:"clarithromycin", ciproxin:"ciprofloxacin", velosef:"cephradine", septrin:"sulfamethoxazole trimethoprim",
  glucophage:"metformin", amaryl:"glimepiride", januvia:"sitagliptin", lantus:"insulin glargine",
  losar:"losartan", norvasc:"amlodipine", tenormin:"atenolol", lasix:"furosemide",
  plavix:"clopidogrel", lipitor:"atorvastatin", thyroxine:"levothyroxine", deltacortril:"prednisolone",
  betnovate:"betamethasone", fucidin:"fusidic acid", canesten:"clotrimazole", avil:"pheniramine",
  gravinate:"dimenhydrinate", montika:"montelukast", fexet:"fexofenadine", otrivin:"xylometazoline",
  methycobal:"mecobalamin", leflox:"levofloxacin"
};

const grid = document.getElementById("grid");
const catsEl = document.getElementById("cats");
const emptyEl = document.getElementById("empty");
const listCount = document.getElementById("listCount");
let activeCat = "Sab";
let query = "";

const categories = ["Sab", ...new Set(MEDS.map(m => m[2]))];
catsEl.innerHTML = categories.map(c =>
  `<button data-cat="${c}" class="${c===activeCat?'active':''}">${c}</button>`).join("");
catsEl.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  activeCat = b.dataset.cat;
  catsEl.querySelectorAll("button").forEach(x => x.classList.toggle("active", x === b));
  render();
});

function esc(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

function render(){
  const q = query.trim().toLowerCase();
  const list = MEDS.filter(m =>
    (activeCat === "Sab" || m[2] === activeCat) &&
    (!q || (m[0]+" "+m[1]+" "+m[3]+" "+m[4]).toLowerCase().includes(q))
  );
  listCount.textContent = list.length + " medicines" + (activeCat!=="Sab" ? " — " + activeCat : "");
  emptyEl.hidden = list.length > 0;
  grid.innerHTML = list.map(m => {
    const i = MEDS.indexOf(m);
    return `<article class="card" data-i="${i}" tabindex="0">
      <h3>${esc(m[0])}</h3>
      <div class="generic">${esc(m[1])}</div>
      <p>${esc(m[3])}</p>
      <div class="tags"><span class="tag">${esc(m[2])}</span>
      <span class="tag ${m[6]?'rx':'otc'}">${m[6]?'Doctor ke mashware se':'Aam tor par baghair parchi'}</span></div>
    </article>`;
  }).join("");
}
render();

const drawer = document.getElementById("drawer");
const drawerBody = document.getElementById("drawerBody");
function openMed(i){
  const m = MEDS[i];
  drawerBody.innerHTML = `
    <h3>${esc(m[0])}</h3>
    <div class="generic">${esc(m[1])}</div>
    <div class="tags"><span class="tag">${esc(m[2])}</span>
    <span class="tag ${m[6]?'rx':'otc'}">${m[6]?'Doctor ke mashware se lo':'Aam tor par baghair parchi milti hai'}</span></div>
    <div class="kv"><b>Kis kaam aati hai</b>${esc(m[3])}</div>
    <div class="kv"><b>Aam brand naam</b>${esc(m[4])}</div>
    <div class="kv"><b>Ehtiyat / Warning</b>${esc(m[5])}</div>
    <div class="kv"><b>Dose</b>Kitni aur kitni dafa leni hai — ye umar, wazan aur bemari par hota hai. Doctor ya pharmacist se poochho, khud se dose tay na karo.</div>
    <button class="bigbtn" onclick="onlineSearch('${esc(m[1])}');document.getElementById('drawer').hidden=true">Online full info dekho (official label)</button>`;
  drawer.hidden = false;
}
grid.addEventListener("click", e => {
  const c = e.target.closest(".card"); if (c) openMed(+c.dataset.i);
});
document.getElementById("drawerClose").onclick = () => drawer.hidden = true;
drawer.addEventListener("click", e => { if (e.target === drawer) drawer.hidden = true; });

const input = document.getElementById("searchInput");
input.addEventListener("input", () => { query = input.value; render(); });

document.querySelectorAll(".quick button").forEach(b =>
  b.addEventListener("click", () => {
    input.value = b.dataset.q; query = b.dataset.q; render();
    onlineSearch(b.dataset.q);
  }));

document.getElementById("searchForm").addEventListener("submit", e => {
  e.preventDefault();
  query = input.value; render();
  if (input.value.trim()) onlineSearch(input.value.trim());
});

function cleanText(t, max=1400){
  t = String(t||"").replace(/\s+/g," ").trim();
  return t.length > max ? t.slice(0, max) + " …" : t;
}

async function onlineSearch(raw){
  const section = document.getElementById("onlineSection");
  const box = document.getElementById("onlineResults");
  const title = document.getElementById("onlineTitle");
  section.hidden = false;
  title.textContent = "Online full info — " + raw;
  box.innerHTML = `<div class="loading">Dhoond rahe hain…</div>`;
  section.scrollIntoView({behavior:"smooth", block:"start"});

  const key = raw.trim().toLowerCase();
  const term = ALIAS[key] || raw.trim();
  const tries = [
    `openfda.generic_name:"${term}"`,
    `openfda.brand_name:"${term}"`,
    `openfda.generic_name:${term.split(" ")[0]}`,
    `openfda.brand_name:${term.split(" ")[0]}`
  ];
  let results = null;
  for (const t of tries){
    try{
      const url = "https://api.fda.gov/drug/label.json?limit=4&search=" + encodeURIComponent(t);
      const r = await fetch(url);
      if (!r.ok) continue;
      const j = await r.json();
      if (j.results && j.results.length){ results = j.results; break; }
    }catch(e){ /* agla try */ }
  }
  if (!results){
    box.innerHTML = `<div class="online-card"><h3>Online info nahi mili</h3>
      <p>“${esc(raw)}” ke naam se official label nahi mila. Generic naam se try karo — jese Panadol ke liye <b>paracetamol</b>, Augmentin ke liye <b>amoxicillin</b>. Kuch Pakistan ki local brand dawaiyan is database mein nahi hotin, unki info upar wali list mein dekho ya pharmacist se poochho.</p></div>`;
    return;
  }
  box.innerHTML = results.map(r => {
    const o = r.openfda || {};
    const brand = (o.brand_name||[])[0] || raw;
    const generic = (o.generic_name||[])[0] || "";
    const maker = (o.manufacturer_name||[])[0] || "";
    const form = (o.dosage_form||[])[0] || "";
    const sec = (label, val) => val && val[0]
      ? `<details><summary>${label}</summary><p>${esc(cleanText(val[0]))}</p></details>` : "";
    return `<article class="online-card">
      <h3>${esc(brand)}</h3>
      <div class="generic">${esc(generic)}${form ? " • " + esc(form) : ""}</div>
      ${maker ? `<p class="muted">Company: ${esc(maker)}</p>` : ""}
      ${sec("Kis kaam aati hai (Indications)", r.indications_and_usage || r.purpose)}
      ${sec("Warnings / Ehtiyat", r.warnings || r.boxed_warning)}
      ${sec("Side effects", r.adverse_reactions)}
      ${sec("Kin ko nahi leni chahiye", r.contraindications)}
      ${sec("Doosri dawaiyon ke sath", r.drug_interactions)}
      ${sec("Istemal ka tareeqa (official label)", r.dosage_and_administration)}
      ${sec("Hamla / doodh pilane wali khawateen", r.pregnancy || r.nursing_mothers)}
      ${sec("Zyada le li jaye to (Overdose)", r.overdosage)}
    </article>`;
  }).join("") + `<p class="muted">Source: U.S. FDA official medicine labels (openFDA). Ye info samajhne ke liye hai — apni dose aur ilaaj doctor se tay karo.</p>`;
}

document.getElementById("shareBtn").onclick = () => {
  const text = "DawaiInfo — har medicine ki info simple alfaaz mein: " + location.href;
  window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
};
