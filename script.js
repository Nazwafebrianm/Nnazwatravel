const destinations=[
{name:"Tokyo, Japan",cat:"asia",img:"https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=1200",tag:"ASIA",desc:"City lights, culture, food, dan modern Japan."},
{name:"Seoul, Korea",cat:"asia",img:"https://images.pexels.com/photos/2370602/pexels-photo-2370602.jpeg?auto=compress&cs=tinysrgb&w=1200",tag:"ASIA",desc:"Korean city escape dengan perpaduan modern dan tradisional."},
{name:"Paris, France",cat:"europe",img:"https://images.pexels.com/photos/532826/pexels-photo-532826.jpeg?auto=compress&cs=tinysrgb&w=1200",tag:"EUROPE",desc:"Romantic streets, art, fashion, dan iconic landmarks."},
{name:"Switzerland",cat:"europe",img:"https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1200",tag:"EUROPE",desc:"Alpine landscapes dan udara pegunungan yang memorable."},
{name:"Dubai, UAE",cat:"middle",img:"https://images.pexels.com/photos/1470502/pexels-photo-1470502.jpeg?auto=compress&cs=tinysrgb&w=1200",tag:"MIDDLE EAST",desc:"Luxury city escape, architecture, shopping, dan desert."},
{name:"Mecca & Madinah",cat:"umroh",img:"https://images.pexels.com/photos/161401/pexels-photo-161401.jpeg?auto=compress&cs=tinysrgb&w=1200",tag:"UMROH",desc:"Perjalanan spiritual menuju dua kota suci."}];
const grid=document.querySelector("#destinationGrid");
const wa=n=>"https://wa.me/6285864610573?text="+encodeURIComponent("halo kakak aku mau booking "+n+".....");
function render(list){grid.innerHTML=list.length?list.map(x=>`<article class="destination"><div class="photo"><img src="${x.img}" alt="${x.name}" loading="lazy"><span class="tag">${x.tag}</span></div><div class="body"><small>NZZWATRAVEL • DESTINATION</small><h3>${x.name}</h3><p>${x.desc}</p><div class="row"><span class="price">Konsultasi</span><a class="order" target="_blank" href="${wa(x.name)}">Book ↗</a></div></div></article>`).join(""):'<p class="empty">Destinasi tidak ditemukan.</p>'}
render(destinations);
document.querySelector("#filters").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;document.querySelectorAll("#filters button").forEach(x=>x.classList.remove("active"));b.classList.add("active");const f=b.dataset.filter;render(f==="all"?destinations:destinations.filter(x=>x.cat===f))});
const search=document.querySelector("#search");
search?.addEventListener("input",()=>{const q=search.value.toLowerCase();render(destinations.filter(x=>(x.name+x.cat+x.desc).toLowerCase().includes(q)))});
document.querySelector("#searchOpen")?.addEventListener("click",()=>{document.querySelector("#searchbar").style.display="block";search?.focus()});
document.querySelector("#searchClose")?.addEventListener("click",()=>document.querySelector("#searchbar").style.display="none");
document.querySelector("#menu")?.addEventListener("click",()=>document.querySelector(".nav").classList.toggle("open"));