/* =============================================
   LIBERTOS EM CRISTO - Main JavaScript
   ============================================= */

const DB = {
  get(key) { try { return JSON.parse(localStorage.getItem('lec_' + key)) || []; } catch { return []; } },
  set(key, data) { localStorage.setItem('lec_' + key, JSON.stringify(data)); },
  getOne(key) { try { return JSON.parse(localStorage.getItem('lec_' + key)); } catch { return null; } },
  setOne(key, data) { localStorage.setItem('lec_' + key, JSON.stringify(data)); }
};

function seedDefaultData() {
  if (!localStorage.getItem('lec_seeded')) {
    DB.set('articles', [
      { id:1, title:'A Liberdade que Vem do Alto', slug:'liberdade-que-vem-do-alto', category:'Fé', author:'Pr. João Silva', date:'2025-03-15', readTime:'5 min', excerpt:'Descobrindo o verdadeiro sentido da liberdade espiritual e como ela transforma nossa vida cotidiana com graça e propósito.', content:'<p>A verdadeira liberdade não é ausência de restrições, mas a presença de um propósito maior...</p>', image:'', published:true },
      { id:2, title:'Gratidão: O Segredo de Uma Vida Plena', slug:'gratidao-segredo-vida-plena', category:'Crescimento', author:'Pr. João Silva', date:'2025-03-10', readTime:'4 min', excerpt:'Como cultivar um coração grato pode mudar completamente a forma como você enxerga o mundo ao seu redor.', content:'<p>A gratidão é mais do que um sentimento...</p>', image:'', published:true },
      { id:3, title:'Comunidade: Juntos Somos Mais Fortes', slug:'comunidade-juntos-somos-mais-fortes', category:'Comunidade', author:'Pr. João Silva', date:'2025-03-05', readTime:'6 min', excerpt:'A importância de pertencer a uma comunidade de fé e como isso fortalece nossa jornada espiritual.', content:'<p>Fomos criados para a comunidade...</p>', image:'', published:true },
      { id:4, title:'Oração: Conversando com o Eterno', slug:'oracao-conversando-com-eterno', category:'Oração', author:'Pr. João Silva', date:'2025-02-28', readTime:'7 min', excerpt:'Aprenda como aprofundar sua vida de oração e torná-la um hábito transformador no seu dia a dia.', content:'<p>A oração é o alicerce da vida espiritual...</p>', image:'', published:true },
      { id:5, title:'Propósito: Por Que Estamos Aqui?', slug:'proposito-por-que-estamos-aqui', category:'Propósito', author:'Pr. João Silva', date:'2025-02-20', readTime:'5 min', excerpt:'Uma reflexão profunda sobre o propósito divino para nossas vidas e como descobri-lo na prática.', content:'<p>Todo ser humano busca um propósito...</p>', image:'', published:true },
      { id:6, title:'Perdão: A Cura Que Liberta a Alma', slug:'perdao-cura-que-liberta-alma', category:'Cura Interior', author:'Pr. João Silva', date:'2025-02-15', readTime:'8 min', excerpt:'O perdão não é fraqueza, é o maior ato de força que um ser humano pode praticar. Descubra como.', content:'<p>Perdoar é um ato de coragem...</p>', image:'', published:true },
      { id:7, title:'Família: O Alicerce da Sociedade', slug:'familia-alicerce-da-sociedade', category:'Família', author:'Pr. João Silva', date:'2025-02-10', readTime:'5 min', excerpt:'Como construir uma família sólida baseada em princípios eternos que transcendem as modas do tempo.', content:'<p>A família é o primeiro grupo social...</p>', image:'', published:true },
      { id:8, title:'Identidade: Quem Sou Eu em Cristo?', slug:'identidade-quem-sou-eu-em-cristo', category:'Identidade', author:'Pr. João Silva', date:'2025-02-05', readTime:'6 min', excerpt:'Redescubra sua verdadeira identidade à luz da fé e como isso impacta cada área da sua vida.', content:'<p>Nossa identidade define como agimos...</p>', image:'', published:true },
      { id:9, title:'Esperança: A Âncora da Alma', slug:'esperanca-ancora-da-alma', category:'Esperança', author:'Pr. João Silva', date:'2025-01-30', readTime:'4 min', excerpt:'Em tempos de incerteza, a esperança nos mantém firmes e avançando rumo ao que foi prometido.', content:'<p>A esperança é o combustível da fé...</p>', image:'', published:true },
      { id:10, title:'Serviço: O Maior Ato de Amor', slug:'servico-maior-ato-de-amor', category:'Serviço', author:'Pr. João Silva', date:'2025-01-25', readTime:'5 min', excerpt:'Como o serviço ao próximo nos transforma por dentro e cria um impacto duradouro no mundo ao redor.', content:'<p>Servir é a essência do amor...</p>', image:'', published:true }
    ]);
    DB.set('books', [
      { id:1, title:'Libertos Para Viver', author:'Pr. João Silva', category:'Teologia', description:'Um guia completo sobre a liberdade espiritual.', cover:'', pdf:'', new:true, published:true },
      { id:2, title:'A Jornada da Fé', author:'Ana Carvalho', category:'Devocional', description:'Meditações diárias para uma fé viva.', cover:'', pdf:'', new:false, published:true },
      { id:3, title:'Fundamentos da Graça', author:'Pr. Pedro Lima', category:'Teologia', description:'Entenda os fundamentos da graça salvadora.', cover:'', pdf:'', new:true, published:true },
      { id:4, title:'Oração que Transforma', author:'Pr. João Silva', category:'Oração', description:'Guia prático para uma vida de oração eficaz.', cover:'', pdf:'', new:false, published:true },
      { id:5, title:'Família em Cristo', author:'Maria Santos', category:'Família', description:'Construindo um lar sólido sobre princípios eternos.', cover:'', pdf:'', new:false, published:true },
      { id:6, title:'Propósito Divino', author:'Pr. João Silva', category:'Propósito', description:'Descubra e viva o seu propósito.', cover:'', pdf:'', new:true, published:true }
    ]);
    DB.set('slides', [
      { id:1, tag:'Bem-vindo', title:'Libertos\npara Viver', titleEm:'com Propósito', desc:'Uma comunidade de fé que transforma vidas através do amor, da esperança e da graça.', btnPrimary:'Conhecer a Comunidade', btnSecondary:'Quero ser Membro', bg:'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1920&q=80', active:true },
      { id:2, tag:'Biblioteca', title:'Materiais de\nEstudo', titleEm:'Gratuitos', desc:'Acesse livros, estudos bíblicos e recursos transformadores para aprofundar sua fé.', btnPrimary:'Ver Biblioteca', btnSecondary:'Acessar Agora', bg:'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1920&q=80', active:true },
      { id:3, tag:'Comunidade', title:'Faça Parte da\nNossa', titleEm:'Família', desc:'Conecte-se com pessoas que compartilham da mesma fé e caminhem juntos nessa jornada.', btnPrimary:'Quero Participar', btnSecondary:'Saber Mais', bg:'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=1920&q=80', active:true }
    ]);
    const today = new Date();
    const fmt = (d) => d.toISOString().split('T')[0];
    const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
    DB.set('meetings', [
      { id:1, title:'Culto de Celebração', date:fmt(addDays(today,2)), time:'19:00', theme:'A Graça que Nos Basta', link:'', active:true },
      { id:2, title:'Estudo Bíblico', date:fmt(addDays(today,5)), time:'20:00', theme:'O Livro de Romanos', link:'https://meet.google.com/exemplo', active:true },
      { id:3, title:'Reunião de Oração', date:fmt(addDays(today,9)), time:'07:00', theme:'Intercessão pela Comunidade', link:'', active:true },
      { id:4, title:'Culto Jovem', date:fmt(addDays(today,12)), time:'18:30', theme:'Identidade em Cristo', link:'https://meet.google.com/jovem', active:true },
    ]);
    localStorage.setItem('lec_seeded', '1');
  }
}

// ===== HERO SLIDER =====
class HeroSlider {
  constructor() {
    this.container = document.querySelector('.slides-container');
    this.dotsContainer = document.querySelector('.slider-controls');
    if (!this.container) return;
    this.current = 0; this.interval = null;
    this.init();
  }
  init() {
    const slides = DB.get('slides').filter(s => s.active);
    if (!slides.length) return;
    this.container.innerHTML = slides.map((s,i) => `
      <div class="slide ${i===0?'active':''}" data-index="${i}">
        <div class="slide-bg" style="background-image:url('${s.bg}')"></div>
        <div class="slide-overlay"></div>
        <div class="slide-content"><div class="container">
          <div class="slide-tag">${s.tag}</div>
          <h1 class="slide-title">${s.title.replace('\n','<br>')} <em>${s.titleEm}</em></h1>
          <p class="slide-desc">${s.desc}</p>
          <div class="slide-actions">
            <a href="#membership" class="btn-primary">${s.btnPrimary} <i class="fas fa-arrow-right"></i></a>
            <a href="#sobre" class="btn-ghost">${s.btnSecondary} <i class="fas fa-play-circle"></i></a>
          </div>
        </div></div>
      </div>`).join('');
    if (this.dotsContainer) {
      this.dotsContainer.innerHTML = slides.map((_,i) => `<div class="slider-dot ${i===0?'active':''}" data-index="${i}"></div>`).join('');
      this.dotsContainer.querySelectorAll('.slider-dot').forEach(dot => dot.addEventListener('click', () => this.goTo(parseInt(dot.dataset.index))));
    }
    document.querySelector('.slider-arrow.prev')?.addEventListener('click', () => this.prev());
    document.querySelector('.slider-arrow.next')?.addEventListener('click', () => this.next());
    this.slideEls = this.container.querySelectorAll('.slide');
    this.dotEls = this.dotsContainer?.querySelectorAll('.slider-dot');
    this.startAuto();
  }
  goTo(index) {
    this.slideEls[this.current].classList.remove('active');
    if (this.dotEls) this.dotEls[this.current].classList.remove('active');
    this.current = (index + this.slideEls.length) % this.slideEls.length;
    this.slideEls[this.current].classList.add('active');
    if (this.dotEls) this.dotEls[this.current].classList.add('active');
  }
  next() { this.goTo(this.current+1); this.resetAuto(); }
  prev() { this.goTo(this.current-1); this.resetAuto(); }
  startAuto() { this.interval = setInterval(() => this.next(), 6000); }
  resetAuto() { clearInterval(this.interval); this.startAuto(); }
}

// ===== RENDER BLOG =====
function renderBlog() {
  const container = document.getElementById('blog-list');
  if (!container) return;
  const articles = DB.get('articles').filter(a => a.published).sort((a,b) => new Date(b.date)-new Date(a.date)).slice(0,10);
  const catEmoji = {'Fé':'🙏','Crescimento':'🌱','Comunidade':'👥','Oração':'✨','Propósito':'🎯','Família':'❤️','Esperança':'🌟','Identidade':'🪞','Cura Interior':'💫','Serviço':'🤲'};

  const comingSoonCard = () => `
    <article class="blog-card blog-coming-soon fade-in">
      <div class="blog-img-wrap"><div class="blog-img-placeholder coming-soon-placeholder">✍️</div></div>
      <div class="blog-body">
        <div class="blog-meta"><span>Em breve</span></div>
        <h3 class="blog-title coming-soon-title">Em Breve</h3>
        <p class="blog-excerpt">Novo conteúdo chegando em breve. Fique de olho!</p>
      </div>
    </article>`;

  if (!articles.length) {
    container.innerHTML = `<div class="blog-grid">${Array(5).fill(0).map(comingSoonCard).join('')}</div>`;
    initFadeIn(); return;
  }
  const [featured, ...rest] = articles;
  const needed = Math.max(0, 4 - rest.length);
  container.innerHTML = `<div class="blog-grid">
    <article class="blog-card blog-featured fade-in">
      <div class="blog-img-wrap">
        ${featured.image ? `<img src="${featured.image}" class="blog-img" alt="${featured.title}">` : `<div class="blog-img-placeholder" style="aspect-ratio:4/3;">${catEmoji[featured.category]||'📖'}</div>`}
        <span class="blog-cat-tag">${featured.category}</span>
      </div>
      <div class="blog-body">
        <div class="blog-meta"><span>${formatDate(featured.date)}</span><div class="dot"></div><span>${featured.readTime} de leitura</span><div class="dot"></div><span>${featured.author}</span></div>
        <h2 class="blog-title">${featured.title}</h2>
        <p class="blog-excerpt">${featured.excerpt}</p>
        <a href="pages/artigo.html?slug=${featured.slug}" class="blog-read-more">Ler artigo completo <i class="fas fa-arrow-right"></i></a>
      </div>
    </article>
    ${rest.slice(0,4).map(art => `
      <article class="blog-card fade-in">
        <div class="blog-img-wrap">
          ${art.image ? `<img src="${art.image}" class="blog-img" alt="${art.title}">` : `<div class="blog-img-placeholder">${catEmoji[art.category]||'📖'}</div>`}
          <span class="blog-cat-tag">${art.category}</span>
        </div>
        <div class="blog-body">
          <div class="blog-meta"><span>${formatDate(art.date)}</span><div class="dot"></div><span>${art.readTime}</span></div>
          <h3 class="blog-title">${art.title}</h3>
          <p class="blog-excerpt">${art.excerpt}</p>
          <a href="pages/artigo.html?slug=${art.slug}" class="blog-read-more">Ler mais <i class="fas fa-arrow-right"></i></a>
        </div>
      </article>`).join('')}
    ${Array(needed).fill(0).map(comingSoonCard).join('')}
  </div>`;
  initFadeIn();
}

// ===== RENDER BOOKS =====
function renderBooksInto(container, books) {
  const comingSoon = Array.from({length:Math.max(0,6-books.length)},(_,i)=>({id:`soon_${i}`,title:'Em Breve',author:'Libertos em Cristo',cover:'',pdf:'',new:false,published:true,comingSoon:true}));
  const all = [...books, ...comingSoon];
  container.innerHTML = all.map(book => `
    <div class="book-card${book.comingSoon?' book-coming-soon':''}">
      ${book.new&&!book.comingSoon?'<span class="book-badge">Novo</span>':''}
      ${book.comingSoon?'<span class="book-badge book-badge-soon">Em Breve</span>':''}
      ${book.cover?`<img src="${book.cover}" class="book-cover" alt="${book.title}">`:`<div class="book-cover-placeholder">${book.comingSoon?'🔜':'📖'}</div>`}
      <div class="book-title-visible"><h4>${book.title}</h4><p>${book.author}</p></div>
      ${!book.comingSoon?`<div class="book-overlay"><div class="book-info"><h4>${book.title}</h4><p>${book.author}</p>
        ${book.pdf?`<a href="${book.pdf}" target="_blank" class="book-btn"><i class="fas fa-book-open"></i> Ler Agora</a>`:`<span class="book-btn" style="opacity:0.55;cursor:default;"><i class="fas fa-clock"></i> Em Breve</span>`}
      </div></div>`:''}
    </div>`).join('');
}
function renderBooks() {
  const container = document.getElementById('books-row');
  if (!container) return;
  renderBooksInto(container, DB.get('books').filter(b => b.published));
}

// ===== CALENDAR =====
function renderCalendar() {
  const calContainer = document.getElementById('calendar-widget');
  if (!calContainer) return;
  const today = new Date(); today.setHours(0,0,0,0);
  let curMonth = today.getMonth(), curYear = today.getFullYear();

  function build(year, month) {
    const meetings = DB.get('meetings').filter(m => m.active);
    const firstDay = new Date(year,month,1);
    const lastDay = new Date(year,month+1,0);
    const monthNames = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
    const dayNames = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
    const getMtgs = (ds) => meetings.filter(m => m.date === ds);
    const todayStr = today.toISOString().split('T')[0];

    let days = '';
    for (let i=0; i<firstDay.getDay(); i++) days += '<div class="cal-day cal-day-empty"></div>';
    for (let d=1; d<=lastDay.getDate(); d++) {
      const ds = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
      const dm = getMtgs(ds);
      const isToday = ds === todayStr;
      const isPast = new Date(ds+'T00:00:00') < today;
      days += `<div class="cal-day${isToday?' cal-today':''}${isPast?' cal-past':''}${dm.length?' cal-has-event':''}" data-date="${ds}" title="${dm.map(m=>m.title).join(', ')}">
        <span class="cal-day-num">${d}</span>
        ${dm.length?`<div class="cal-dot-row">${dm.slice(0,3).map(()=>'<span class="cal-dot"></span>').join('')}</div>`:''}
      </div>`;
    }

    const upcoming = meetings.filter(m => m.date >= todayStr).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5);

    calContainer.innerHTML = `
      <div class="cal-header">
        <button class="cal-nav" id="cal-prev"><i class="fas fa-chevron-left"></i></button>
        <div class="cal-month-title">${monthNames[month]} ${year}</div>
        <button class="cal-nav" id="cal-next"><i class="fas fa-chevron-right"></i></button>
      </div>
      <div class="cal-daynames">${dayNames.map(d=>`<div class="cal-dayname">${d}</div>`).join('')}</div>
      <div class="cal-grid">${days}</div>
      ${upcoming.length ? `
        <div class="cal-upcoming">
          <div class="cal-upcoming-title"><i class="fas fa-calendar-check"></i> Próximos Eventos</div>
          ${upcoming.map(m => {
            const dObj = new Date(m.date+'T12:00:00');
            const dayLabel = dObj.toLocaleDateString('pt-BR',{day:'2-digit',month:'short'});
            return `<div class="cal-event-card">
              <div class="cal-event-date">${dayLabel}</div>
              <div class="cal-event-info">
                <div class="cal-event-title">${m.title}</div>
                <div class="cal-event-meta">🕐 ${m.time} · ${m.theme}</div>
                ${m.link?`<a href="${m.link}" target="_blank" class="cal-event-link"><i class="fas fa-video"></i> Entrar na Reunião</a>`:''}
              </div>
            </div>`;
          }).join('')}
        </div>` : '<div class="cal-no-events">Nenhum evento agendado em breve.</div>'}`;

    document.getElementById('cal-prev')?.addEventListener('click', () => { curMonth--; if(curMonth<0){curMonth=11;curYear--;} build(curYear,curMonth); });
    document.getElementById('cal-next')?.addEventListener('click', () => { curMonth++; if(curMonth>11){curMonth=0;curYear++;} build(curYear,curMonth); });
    calContainer.querySelectorAll('.cal-day.cal-has-event').forEach(el => {
      el.addEventListener('click', () => {
        const dm = getMtgs(el.dataset.date);
        const d = new Date(el.dataset.date+'T12:00:00').toLocaleDateString('pt-BR',{day:'2-digit',month:'long',year:'numeric'});
        showNotification(`📅 ${d}: ${dm.map(m=>`${m.title} às ${m.time}`).join(' | ')}`, 'info');
      });
    });
  }
  build(curYear, curMonth);
}

// ===== MEMBERSHIP FORM =====
function initMembershipForm() {
  const form = document.getElementById('membershipForm');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('memName').value.trim();
    const whatsapp = document.getElementById('memWhatsapp').value.trim();
    if (!name || !whatsapp) { showNotification('Por favor, preencha todos os campos.','error'); return; }
    const adminWA = '5513981763452';
    const msg = encodeURIComponent(`🔔 *NOVO INTERESSE EM PARTICIPAR*\n\n👤 *Nome:* ${name}\n📱 *WhatsApp:* ${whatsapp}\n\n_Mensagem enviada pelo site Libertos em Cristo_`);
    const requests = DB.get('memberRequests');
    requests.unshift({id:Date.now(), name, whatsapp, date:new Date().toISOString()});
    DB.set('memberRequests', requests);
    window.open(`https://wa.me/${adminWA}?text=${msg}`, '_blank');
    form.reset();
    showNotification(`Obrigado, ${name}! Nossa equipe logo entrará em contato.`, 'success');
  });
}

// ===== NAV =====
function initNav() {
  const header = document.getElementById('header');
  const toggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-close');
  window.addEventListener('scroll', () => header?.classList.toggle('scrolled', window.scrollY > 60));
  toggle?.addEventListener('click', () => { mobileMenu?.classList.add('open'); document.body.style.overflow='hidden'; });
  mobileClose?.addEventListener('click', () => { mobileMenu?.classList.remove('open'); document.body.style.overflow=''; });
  mobileMenu?.querySelectorAll('a').forEach(l => l.addEventListener('click', () => { mobileMenu.classList.remove('open'); document.body.style.overflow=''; }));
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); window.scrollTo({top:target.getBoundingClientRect().top+window.scrollY-80, behavior:'smooth'}); }
    });
  });
}

function initFadeIn() {
  const obs = new IntersectionObserver((entries) => entries.forEach(el => { if(el.isIntersecting){el.target.classList.add('visible');obs.unobserve(el.target);} }), {threshold:0.1,rootMargin:'0px 0px -60px 0px'});
  document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
}

function initLibraryFilter() {
  document.querySelectorAll('.lib-cat').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lib-cat').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      const books = DB.get('books').filter(b => b.published && (cat==='all'||b.category===cat));
      const container = document.getElementById('books-row');
      if (container) renderBooksInto(container, books);
    });
  });
}

function formatDate(dateStr) {
  return new Date(dateStr+'T12:00:00').toLocaleDateString('pt-BR',{day:'2-digit',month:'long',year:'numeric'});
}

function showNotification(msg, type='info') {
  let notif = document.querySelector('.notification');
  if (!notif) { notif = document.createElement('div'); notif.className='notification'; document.body.appendChild(notif); }
  notif.textContent = msg;
  notif.className = `notification ${type}`;
  notif.classList.add('show');
  setTimeout(() => notif.classList.remove('show'), 4500);
}

document.addEventListener('DOMContentLoaded', () => {
  seedDefaultData();
  initNav();
  new HeroSlider();
  renderBlog();
  renderBooks();
  renderCalendar();
  initMembershipForm();
  initFadeIn();
  initLibraryFilter();
});
