const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const STORAGE_KEY = "bja_local_entries_v1";
let language = "en";
let activeFilter = "All";

const demoJobs = [
  {title:"Sample: Central Government Recruitment",category:"Central",description:"Demo entry only. Replace this card with a verified vacancy, eligibility details and official notification link.",url:"",date:"DEMO"},
  {title:"Sample: Bihar State Recruitment",category:"Bihar",description:"Demo entry only. Confirm vacancy count, dates and eligibility from the official Bihar recruitment notice.",url:"",date:"DEMO"},
  {title:"Sample: Banking Recruitment Update",category:"Banking",description:"Demo entry only. Add the bank's official recruitment notice and application link after verification.",url:"",date:"DEMO"}
];
const demoSchemes = [
  {title:"myScheme — Find eligible schemes",description:"Explore government schemes based on your profile and eligibility. Check the official portal for current details.",url:"https://www.myscheme.gov.in/"},
  {title:"National Scholarship Portal",description:"Check scholarship notices, eligibility conditions and application status through the official portal.",url:"https://scholarships.gov.in/"},
  {title:"PM-KISAN",description:"Find official information and beneficiary services for the PM-KISAN scheme.",url:"https://pmkisan.gov.in/"}
];

function readEntries(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||'{"jobs":[],"schemes":[]}')}catch(e){return {jobs:[],schemes:[]}}}
function saveEntries(data){localStorage.setItem(STORAGE_KEY,JSON.stringify(data))}
function safeText(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderJobs(query=""){
  const local=readEntries().jobs||[];
  const all=[...local,...demoJobs];
  const q=query.trim().toLowerCase();
  const filtered=all.filter(j=>(activeFilter==="All"||j.category.toLowerCase().includes(activeFilter.toLowerCase()))&&(!q||[j.title,j.category,j.description].join(" ").toLowerCase().includes(q)));
  $("#jobList").innerHTML=filtered.length?filtered.map(j=>`<article class="listing-card"><div class="card-top"><span class="tag">${safeText(j.category)}</span><span class="date">${safeText(j.date||"Recently added")}</span></div><h3>${safeText(j.title)}</h3><p>${safeText(j.description)}</p><div class="card-bottom"><span class="demo-label">${j.demo?"DEMO — REPLACE":"Added by admin"}</span>${j.url?`<a href="${safeText(j.url)}" target="_blank" rel="noopener">Official details ↗</a>`:"<span class='date'>Add official link</span>"}</div></article>`).join(""):`<div class="empty-state">No matching job updates found. Try another keyword or category.</div>`;
}
function renderSchemes(){
  const local=readEntries().schemes||[];
  const all=[...local,...demoSchemes.map(s=>({...s,category:"Official portal"}))];
  $("#schemeList").innerHTML=all.map(s=>`<article class="scheme-card"><span class="scheme-icon">🏛️</span><h3>${safeText(s.title)}</h3><p>${safeText(s.description)}</p>${s.url?`<a href="${safeText(s.url)}" target="_blank" rel="noopener">Visit official information ↗</a>`:"<span class='date'>Official link to be added</span>"}</article>`).join("");
}
function setLanguage(lang){
  language=lang;document.documentElement.lang=lang==="hi"?"hi":"en";
  $$("[data-en][data-hi]").forEach(el=>{el.textContent=el.dataset[lang]});
  $("#langToggle").textContent=lang==="en"?"हिंदी":"English";
  $("#searchInput").placeholder=lang==="en"?"Search by post, department, scheme or keyword...":"पद, विभाग, योजना या शब्द से खोजें...";
}
function updateDate(){
  const now=new Date();
  $("#today").textContent=now.toLocaleDateString("en-IN",{weekday:"short",day:"2-digit",month:"short",year:"numeric"});
  $("#year").textContent=now.getFullYear();
}
function doSearch(){renderJobs($("#searchInput").value);$("#jobs").scrollIntoView({behavior:"smooth"})}
$("#searchBtn").addEventListener("click",doSearch);
$("#searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")doSearch()});
$$(".chip").forEach(b=>b.addEventListener("click",()=>{$("#searchInput").value=b.dataset.query;doSearch()}));
$$(".filter").forEach(b=>b.addEventListener("click",()=>{$$(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;renderJobs($("#searchInput").value)}));
$("#langToggle").addEventListener("click",()=>setLanguage(language==="en"?"hi":"en"));
$("#adminOpen").addEventListener("click",()=>{$("#adminModal").hidden=false;$("#itemTitle").focus()});
$("#adminClose").addEventListener("click",()=>$("#adminModal").hidden=true);
$("#adminModal").addEventListener("click",e=>{if(e.target.id==="adminModal")$("#adminModal").hidden=true});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("#adminModal").hidden=true});
$("#adminForm").addEventListener("submit",e=>{
  e.preventDefault();
  const type=$("#itemType").value,title=$("#itemTitle").value.trim(),category=$("#itemCategory").value.trim(),description=$("#itemDescription").value.trim(),url=$("#itemUrl").value.trim();
  if(url&&!/^https?:\/\//i.test(url)){ $("#adminStatus").textContent="Please enter a valid http or https URL.";return; }
  const data=readEntries();data[type==="job"?"jobs":"schemes"].unshift({title,category,description,url,date:new Date().toLocaleDateString("en-IN")});saveEntries(data);
  renderJobs($("#searchInput").value);renderSchemes();e.target.reset();$("#adminStatus").textContent="Saved in this browser only. It is not yet visible to other visitors.";
});
$("#exportData").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify(readEntries(),null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="bharat-job-alert-entries.json";a.click();URL.revokeObjectURL(url);$("#adminStatus").textContent="Your local entries were exported.";
});
$("#clearData").addEventListener("click",()=>{
  if(confirm("Delete all entries saved in this browser?")){localStorage.removeItem(STORAGE_KEY);renderJobs();renderSchemes();$("#adminStatus").textContent="Local entries cleared."}
});
updateDate();renderJobs();renderSchemes();
