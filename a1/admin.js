// admin.js — front-end interactions & sample fetch calls
// NOTE: Adjust API URLs to your backend base (e.g. http://127.0.0.1:5000/api/...)

const API_BASE = "/api"; // change to full URL if backend runs elsewhere

document.addEventListener("DOMContentLoaded", () => {
  // basic dashboard data fetch
  fetchDashboard();
  fetchRecentComplaints();
  fetchRecentRatings();

  document.getElementById("logoutBtn").addEventListener("click", () => {
    // clear session then redirect
    localStorage.removeItem("adminToken");
    window.location.href = "login.html";
  });
});

async function fetchDashboard(){
  try{
    // sample endpoints: /api/admin/summary
    const res = await fetch(`${API_BASE}/admin/summary`);
    if(!res.ok) throw new Error("No data");
    const data = await res.json();

    document.getElementById("totalRatings").innerText = data.total_ratings ?? 0;
    document.getElementById("totalComplaints").innerText = data.total_complaints ?? 0;
    document.getElementById("todayPhotos").innerText = data.photos_today ?? 0;
    document.getElementById("hostelTop").innerText = data.top_hostel ?? "-";

  }catch(err){
    // fallback demo numbers
    document.getElementById("totalRatings").innerText = "1200";
    document.getElementById("totalComplaints").innerText = "32";
    document.getElementById("todayPhotos").innerText = "8";
    document.getElementById("hostelTop").innerText = "BH-1";
  }
}

async function fetchRecentComplaints(){
  try{
    const res = await fetch(`${API_BASE}/complaints?limit=6`);
    const arr = await res.json();
    renderComplaints(arr);
  }catch(e){
    renderComplaints(dummyComplaints());
  }
}

async function fetchRecentRatings(){
  try{
    const res = await fetch(`${API_BASE}/ratings?limit=6`);
    const arr = await res.json();
    renderRatings(arr);
  }catch(e){
    renderRatings(dummyRatings());
  }
}

function renderComplaints(list){
  const el = document.getElementById("recentComplaints");
  el.innerHTML = "";
  list.forEach(c => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <div>
        <div class="meta"><strong>${c.reg_no || "12527373"}</strong> — ${c.hostel || "BH-1"}</div>
        <div>${c.message || c.text || "Food was cold and undercooked"}</div>
        <div style="font-size:12px;color:#888">${c.date || "2025-01-10"}</div>
      </div>
      <div class="actions">
        <button class="ok" onclick='resolveComplaint("${c.id || ""}")'>Resolve</button>
        <button class="danger" onclick='deleteComplaint("${c.id || ""}")'>Delete</button>
      </div>`;
    el.appendChild(div);
  });
}

function renderRatings(list){
  const el = document.getElementById("recentRatings");
  el.innerHTML = "";
  list.forEach(r => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <div>
        <div class="meta"><strong>${r.reg_no || "12527373"}</strong> — ${r.hostel || "BH-1"}</div>
        <div>Meal: ${r.meal || "Lunch"} | Rating: ${r.rating || r.star || 4}</div>
        <div style="font-size:12px;color:#888">${r.date || "2025-01-10"}</div>
      </div>
      <div class="actions">
        <button onclick='viewRating("${r.id || ""}")'>View</button>
        <button class="danger" onclick='deleteRating("${r.id || ""}")'>Delete</button>
      </div>`;
    el.appendChild(div);
  });
}

/* Admin actions - these call backend endpoints. */
async function resolveComplaint(id){
  if(!confirm("Mark complaint resolved?")) return;
  await fetch(`${API_BASE}/complaints/${id}/resolve`, { method: "POST" });
  alert("Marked resolved");
  fetchRecentComplaints();
}
async function deleteComplaint(id){
  if(!confirm("Delete this complaint?")) return;
  await fetch(`${API_BASE}/complaints/${id}`, { method: "DELETE" });
  alert("Deleted");
  fetchRecentComplaints();
}

async function viewRating(id){
  // open detailed rating modal or new page
  window.location.href = `view_ratings.html?rating=${id}`;
}
async function deleteRating(id){
  if(!confirm("Delete rating?")) return;
  await fetch(`${API_BASE}/ratings/${id}`, { method: "DELETE" });
  alert("Deleted");
  fetchRecentRatings();
}

/* Dummy data for offline demo */
function dummyComplaints(){
  return [
    { id: "c1", reg_no: "12527373", hostel: "BH-2", message: "Stale roti", date:"2025-01-10"},
    { id: "c2", reg_no: "12525128", hostel: "BH-4", message: "Too spicy", date:"2025-01-10"},
  ];
}
function dummyRatings(){
  return [
    { id:"r1", reg_no:"12527373", hostel:"BH-2", meal:"Lunch", rating:4, date:"2025-01-10"},
    { id:"r2", reg_no:"12525128", hostel:"BH-4", meal:"Dinner", rating:3, date:"2025-01-09"},
  ];
}
