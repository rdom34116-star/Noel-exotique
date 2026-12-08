const nav=document.querySelector('.header nav');
const menu=document.querySelector('.menu');
const isFrench=document.documentElement.lang==='fr';
const menuLabel=(open)=>isFrench?(open?'Fermer la navigation':'Ouvrir la navigation'):(open?'Close navigation':'Open navigation');
menu.setAttribute('aria-label',menuLabel(false));
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',menuLabel(open))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label',menuLabel(false))}));
document.querySelector('#year').textContent=new Date().getFullYear();
