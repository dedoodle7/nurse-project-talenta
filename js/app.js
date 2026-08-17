function el(id){return document.getElementById(id)}

function renderWorkload(){
  const data=units.slice(0,7);
  el("workloadChart").innerHTML=data.map(u=>`<div class="bar" style="height:${u.workload}%"><em>${u.workload}</em><label>${u.name.replace("Rawat Inap ","RI ")}</label></div>`).join("");
}

function renderAlerts(){
  const priority=units.filter(u=>u.status==="OVERLOAD");
  el("alertTable").innerHTML=`<table class="simple-table"><thead><tr><th>Unit</th><th>Patients</th><th>Staff</th><th>Required</th><th>Gap</th><th>Status</th></tr></thead><tbody>${priority.map(u=>`<tr><td><b>${u.name}</b></td><td>${u.patients}</td><td>${u.staff}</td><td>${u.required}</td><td><b>-${u.required-u.staff}</b></td><td><span class="status danger">${u.status}</span></td></tr>`).join("")}</tbody></table>`;
}

function renderUnits(){
  el("unitCards").innerHTML=units.map(u=>{
    const pct=Math.min(100,Math.round(u.staff/u.required*100));
    const cls=u.workload>=80?"high":u.workload>=70?"mid":"";
    const statusClass=u.status==="OVERLOAD"?"danger":u.status==="SURPLUS"?"warning":"success";
    return `<div class="unit-card"><div class="unit-top"><div><h3>${u.name}</h3><p>${u.patients} pasien · ${u.staff} perawat tersedia</p></div><span class="status ${statusClass}">${u.status}</span></div><div class="metric-row"><span>Staff coverage</span><b>${pct}%</b></div><div class="progress"><i class="${cls}" style="width:${pct}%"></i></div><div class="metric-row"><span>Workload score</span><b>${u.workload}/100</b></div><div class="progress"><i class="${cls}" style="width:${u.workload}%"></i></div></div>`;
  }).join("");
}

function renderForecast(){
  el("forecastChart").innerHTML=forecast.map((v,i)=>`<div class="forecast-col"><i style="height:${v*2.3}%"></i><label>+${i+1}d<br>${v}</label></div>`).join("");
}

function renderCandidates(){
  el("candidateList").innerHTML=candidates.map(c=>`<div class="candidate"><div class="candidate-line"><div><div class="candidate-name">${c.name}</div><div class="candidate-meta">${c.meta}</div></div><div class="score">${c.score}%</div></div><div class="score-bar"><i style="width:${c.score}%"></i></div></div>`).join("");
}

function renderRecommendations(){
  el("recommendations").innerHTML=recommendations.map(r=>`<div class="recommendation"><div><h3>${r.name}</h3><p>${r.reason}</p></div><div class="rec-arrow">${r.from} <b>→</b> ${r.to}<p>1 shift · constraint check: ✓</p></div><div class="rec-score"><strong>${r.score}%</strong><div><button class="approve" data-action="approve" data-name="${r.name}">Approve</button><button class="reject" data-action="reject" data-name="${r.name}">Reject</button></div></div></div>`).join("");
}

function showPage(page){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active-page"));
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.remove("active"));
  const target=el(page); if(target) target.classList.add("active-page");
  const nav=document.querySelector(`[data-page="${page}"]`); if(nav) nav.classList.add("active");
  const titles={dashboard:"Dashboard",units:"Monitoring Unit",prediction:"AI Prediction",matching:"Competency Matching",redeployment:"Redeployment Recommendation"};
  el("page-title").textContent=titles[page]||"Dashboard";
  window.scrollTo({top:0,behavior:"smooth"});
}

function toast(message){
  const t=el("toast"); t.textContent=message; t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),2200);
}

document.addEventListener("click",e=>{
  const nav=e.target.closest(".nav-item");
  const go=e.target.closest("[data-go]");
  const action=e.target.closest("[data-action]");
  if(nav) showPage(nav.dataset.page);
  if(go) showPage(go.dataset.go);
  if(action) toast(`${action.dataset.name}: ${action.dataset.action==="approve"?"Recommendation approved (demo).":"Recommendation rejected (demo)."}`);
});

el("refreshBtn").addEventListener("click",()=>toast("Simulated data refreshed."));

renderWorkload();
renderAlerts();
renderUnits();
renderForecast();
renderCandidates();
renderRecommendations();
