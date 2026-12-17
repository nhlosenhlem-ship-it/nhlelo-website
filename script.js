{
const nav=document.querySelector('nav'),btn=document.querySelector('.menu');
if(btn){btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)})}
const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}):null;
document.querySelectorAll('.reveal').forEach(el=>io?io.observe(el):el.classList.add('in'));
const f=document.getElementById('wa-form');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);
const txt=`Hi Nhlelo Consulting, my name is ${d.get('name')}${d.get('company')?' from '+d.get('company'):''}. I need help with: ${d.get('service')}. ${d.get('message')}`.trim();
window.location.href='https://wa.me/27671858205?text='+encodeURIComponent(txt)})}
}
