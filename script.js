function book(e){
 e.preventDefault();
 const text=`Bosch Washing Machine Repair Booking%0AName: ${document.getElementById('name').value}%0APhone: ${document.getElementById('phone').value}%0AArea: ${document.getElementById('city').value}%0AMachine: ${document.getElementById('type').value}%0AProblem: ${document.getElementById('issue').value||'Not specified'}`;
 window.open('https://wa.me/919000000000?text='+text,'_blank');
 document.getElementById('msg').textContent='Opening WhatsApp with your booking details...';
}
document.getElementById('year').textContent=new Date().getFullYear();

/* Mobile nav toggle */
const menuBtn=document.querySelector('.menu');
const closeBtn=document.querySelector('.mobile-close');
const overlay=document.querySelector('.mobile-overlay');
const mobileMenu=document.querySelector('.mobile-menu');
const body=document.body;

function openMenu(){
 overlay.classList.add('active');
 mobileMenu.classList.add('active');
 body.classList.add('menu-open');
}
function closeMenu(){
 overlay.classList.remove('active');
 mobileMenu.classList.remove('active');
 body.classList.remove('menu-open');
}
if(menuBtn)menuBtn.addEventListener('click',openMenu);
if(closeBtn)closeBtn.addEventListener('click',closeMenu);
if(overlay)overlay.addEventListener('click',closeMenu);

/* Close menu on link click */
document.querySelectorAll('.mobile-menu nav a').forEach(function(link){
 link.addEventListener('click',closeMenu);
});

/* Close menu on Escape key */
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'&&mobileMenu.classList.contains('active'))closeMenu();
});

/* Smooth scroll for anchor links */
document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
 anchor.addEventListener('click',function(e){
  var target=document.querySelector(this.getAttribute('href'));
  if(target){
   e.preventDefault();
   closeMenu();
   target.scrollIntoView({behavior:'smooth',block:'start'});
  }
 });
});

/* Detect overflow and add scroll indicator */
function checkOverflow(){
 document.body.style.overflowX='hidden';
}
checkOverflow();
