// Basic interactivity: nav toggle, smooth scroll, modal, form validation
document.addEventListener('DOMContentLoaded', function(){
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle.addEventListener('click', ()=>{
    const shown = nav.style.display === 'block';
    nav.style.display = shown ? '' : 'block';
  });

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
        if(window.innerWidth<=600) nav.style.display = '';
      }
    });
  });

  // project modal
  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalLink = document.getElementById('modal-link');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('.open-project').forEach(btn=>{
    btn.addEventListener('click', function(){
      const card = this.closest('.card');
      modalTitle.textContent = card.dataset.title || 'Project';
      modalDesc.textContent = card.dataset.desc || '';
      modalLink.href = card.dataset.link || '#';
      modal.setAttribute('aria-hidden','false');
    });
  });
  modalClose.addEventListener('click', ()=> modal.setAttribute('aria-hidden','true'));
  modal.addEventListener('click', (e)=>{ if(e.target===modal) modal.setAttribute('aria-hidden','true') });

  // contact form validation (fake submit)
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if(!name || !email || !message){
      status.textContent = 'Please complete all fields.';
      return;
    }
    // simple email test
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){
      status.textContent = 'Please enter a valid email.';
      return;
    }
    status.textContent = 'Sending…';
    // simulate network
    setTimeout(()=>{
      status.textContent = 'Thanks! I will reply soon.';
      form.reset();
    },900);
  });
});
