const workoutData = {
 A: [
  ["Chest press machine","2 sets · 10–12 reps"],
  ["Seated cable row","2 sets · 10–12 reps"],
  ["Seated hamstring curl","2 sets · 10–12 reps"],
  ["Lat pulldown","2 sets · 10–12 reps"],
  ["Dead bugs","2 sets · 8 each side"]
 ],
 B: [
  ["Dumbbell Romanian deadlift","2 sets · 10 reps · very light, supervised"],
  ["Cable chest press","2 sets · 10 reps"],
  ["Assisted pull-ups","2 sets · 6–10 reps"],
  ["Hip abduction machine","2 sets · 10–12 reps"],
  ["Pallof press","2 sets · 10 each side"]
 ]
};
const habits = [
 "Complete my planned gym sessions (as appropriate)",
 "Enjoy some movement or sport",
 "Eat regular, balanced meals",
 "Include fruit and vegetables",
 "Drink water regularly",
 "Aim for 8–10 hours of sleep",
 "Make time for rest and recovery"
];
const store = {
 get(key, fallback){try{return JSON.parse(localStorage.getItem("jamfit_"+key)) ?? fallback}catch{return fallback}},
 set(key,value){localStorage.setItem("jamfit_"+key,JSON.stringify(value))}
};
let currentWorkout="A";
let workoutChecks=store.get("workouts",{});
let habitChecks=store.get("habits",[]);
let entries=store.get("entries",[]);
const $=(s)=>document.querySelector(s);

function renderWorkout(){
 const list=$("#exercise-list"); list.innerHTML="";
 workoutData[currentWorkout].forEach((item,i)=>{
  const key=currentWorkout+"-"+i, checked=!!workoutChecks[key];
  const row=document.createElement("div"); row.className="exercise"+(checked?" done":"");
  const cb=document.createElement("input"); cb.type="checkbox"; cb.checked=checked; cb.id="ex-"+key;
  cb.addEventListener("change",()=>{workoutChecks[key]=cb.checked;store.set("workouts",workoutChecks);renderWorkout()});
  const label=document.createElement("label"); label.htmlFor=cb.id;
  const strong=document.createElement("strong"); strong.textContent=item[0];
  const small=document.createElement("small"); small.textContent=item[1];
  label.append(strong,small); row.append(cb,label); list.append(row);
 });
 const count=workoutData[currentWorkout].filter((_,i)=>workoutChecks[currentWorkout+"-"+i]).length;
 $("#workout-count").textContent=`${count} / 5 complete`;
 $("#workout-progress").style.width=(count/5*100)+"%";
}
function renderHabits(){
 const list=$("#habit-list");list.innerHTML="";
 habits.forEach((name,i)=>{
  const row=document.createElement("label");row.className="habit"+(habitChecks.includes(i)?" checked":"");
  const cb=document.createElement("input");cb.type="checkbox";cb.checked=habitChecks.includes(i);
  cb.addEventListener("change",()=>{habitChecks=cb.checked?[...habitChecks,i]:habitChecks.filter(x=>x!==i);store.set("habits",habitChecks);renderHabits()});
  const span=document.createElement("span");span.textContent=name;row.append(cb,span);list.append(row);
 });
 $("#habit-total").textContent=`${habitChecks.length} / ${habits.length}`;
 $("#habit-progress").style.width=(habitChecks.length/habits.length*100)+"%";
}
function renderEntries(){
 const list=$("#progress-entries");list.innerHTML="";
 if(!entries.length){const p=document.createElement("p");p.className="hint";p.textContent="Your saved wins will appear here.";list.append(p);return}
 [...entries].reverse().forEach(entry=>{
  const card=document.createElement("article");card.className="entry";
  const time=document.createElement("time");time.textContent=entry.date;
  const p=document.createElement("p");p.textContent=entry.win;
  card.append(time,p);list.append(card);
 });
}
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===btn));
 document.querySelectorAll(".panel").forEach(x=>x.classList.toggle("active",x.id===btn.dataset.tab));
}));
document.querySelectorAll(".switch").forEach(btn=>btn.addEventListener("click",()=>{
 currentWorkout=btn.dataset.workout;
 document.querySelectorAll(".switch").forEach(x=>x.classList.toggle("active",x===btn));
 renderWorkout();
}));
$("#reset-workout").addEventListener("click",()=>{
 workoutData[currentWorkout].forEach((_,i)=>delete workoutChecks[currentWorkout+"-"+i]);
 store.set("workouts",workoutChecks);renderWorkout();
});
$("#reset-habits").addEventListener("click",()=>{habitChecks=[];store.set("habits",habitChecks);renderHabits()});
$("#log-date").value=new Date().toISOString().slice(0,10);
$("#progress-form").addEventListener("submit",e=>{
 e.preventDefault();const date=$("#log-date").value,win=$("#log-win").value.trim();if(!date||!win)return;
 entries.push({date,win});store.set("entries",entries);$("#log-win").value="";renderEntries();
});
renderWorkout();renderHabits();renderEntries();
