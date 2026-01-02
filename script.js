let chartInstance = null

window.onload = ()=>{
setTimeout(()=>document.getElementById("loader").style.display="none",1500)
updateStats()
updateLastTime()
loadAchievements()
updateChart()
checkHealthAdvice()
setInterval(updateLastTime,60000)
}

function scrollToControl(){
document.getElementById("control").scrollIntoView({behavior:"smooth"})
}

function registerSession(){
let data = JSON.parse(localStorage.getItem("sessions")) || []

data.push({
method: method.value,
intensity: intensity.value,
mood: mood.value,
reason: reason.value,
date: new Date().toISOString()
})

localStorage.setItem("sessions",JSON.stringify(data))

alert("Sesion registrada")

updateStats()
updateLastTime()
updateChart()
loadAchievements()
checkHealthAdvice()
}

function updateStats(){
let data = JSON.parse(localStorage.getItem("sessions")) || []
const now = new Date()

let today = data.filter(x=> new Date(x.date).toDateString() == now.toDateString())
let week = data.filter(x => (now - new Date(x.date)) / 86400000 <= 7)
let month = data.filter(x=>{
let d = new Date(x.date)
return d.getMonth() == now.getMonth() && d.getFullYear() == now.getFullYear()
})

todayCount.innerText = today.length
weekCount.innerText = week.length
monthCount.innerText = month.length

historyList.innerHTML = ""
data.slice().reverse().forEach(x=>{
let li = document.createElement("li")
li.innerText = new Date(x.date).toLocaleString() + " | " + x.method + " | Intensidad " + x.intensity
historyList.appendChild(li)
})
}

function updateLastTime(){
let data = JSON.parse(localStorage.getItem("sessions")) || []
if(!data.length){
lastTime.innerText = "Nunca registrado"
return
}
let last = new Date(data[data.length - 1].date)
let diff = Date.now() - last
let h = Math.floor(diff / 3600000)
let m = Math.floor((diff / 60000) % 60)
lastTime.innerText = h + "h " + m + "m"
}

function updateChart(){
let data = JSON.parse(localStorage.getItem("sessions")) || []
let days = [0,0,0,0,0,0,0]

data.forEach(x=>{
days[new Date(x.date).getDay()]++
})

if(chartInstance) chartInstance.destroy()

chartInstance = new Chart(document.getElementById("chart"),{
type:"bar",
data:{
labels:["Dom","Lun","Mar","Mie","Jue","Vie","Sab"],
datasets:[{data:days}]
},
options:{plugins:{legend:{display:false}}}
})
}

function loadAchievements(){
let data = JSON.parse(localStorage.getItem("sessions")) || []
let a = []

if(data.length >= 1) a.push("Primer registro")
if(data.length >= 7) a.push("1 semana activo")
if(data.length >= 30) a.push("Control constante")

achievements.innerHTML = ""
a.forEach(x=>{
let li = document.createElement("li")
li.innerText = x
achievements.appendChild(li)
})
}

function checkHealthAdvice(){
let tips = [
"Toma agua",
"Descansa un poco",
"No olvides respirar",
"Balance ante todo"
]
healthTip.innerText = tips[Math.floor(Math.random()*tips.length)]
}

function panicMode(){
document.body.innerHTML =
"<h1 style='margin-top:40vh;text-align:center'>Panel escolar</h1>"
}


