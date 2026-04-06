/* GRAFICO */
const ctx=document.getElementById('graficoRio');
let dados=[26.5,26.8,27,27.1,27.3,27.4,27.5];

new Chart(ctx,{
type:'line',
data:{labels:['Seg','Ter','Qua','Qui','Sex','Sab','Dom'],
datasets:[{label:'Rio Negro (m)',data:dados,borderColor:'#00ffd0',fill:true}]}
});

setInterval(()=>{
let n=(27+Math.random()).toFixed(2);
document.getElementById("rio").innerText=n+" m";
},3000);

/* MAPA */
var map=L.map('map').setView([-3.119,-60.021],12);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
L.marker([-3.119,-60.021]).addTo(map).bindPopup("Zona Franca de Manaus");

/* ALERTA POPUP */
function mostrarAlerta(){
document.getElementById("alertaPopup").style.display="flex";
}
function fecharAlerta(){
document.getElementById("alertaPopup").style.display="none";
}