/* =============================================
   LIBERTOS EM CRISTO - Admin Panel JavaScript
   ============================================= */

// ===== DATA STORE =====
const DB = {
  get(key) {
    try { return JSON.parse(localStorage.getItem('lec_' + key)) || []; }
    catch { return []; }
  },
  set(key, data) {
    localStorage.setItem('lec_' + key, JSON.stringify(data));
  },
  nextId(key) {
    const items = this.get(key);
    return items.length ? Math.max(...items.map(i => i.id)) + 1 : 1;
  }
};

// ===== NAV =====
function initAdminNav() {
  document.querySelectorAll('.sidebar-link[data-panel]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const panel = link.dataset.panel;
      showPanel(panel);

      document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      const titles = {
        dashboard: 'Dashboard', articles: 'Artigos do Blog',
        books: 'Biblioteca de Livros', slides: 'Slides do Hero',
        members: 'Pedidos de Membros', meetings: 'Reuniões & Eventos', settings: 'Configurações'
      };
      document.getElementById('panel-title').textContent = titles[panel] || panel;
    });
  });
}

function showPanel(name) {
  document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById('panel-' + name);
  if (panel) {
    panel.classList.add('active');
    // Refresh data
    if (name === 'dashboard') renderDashboard();
    if (name === 'articles') renderArticlesTable();
    if (name === 'books') renderBooksTable();
    if (name === 'slides') renderSlidesManager();
    if (name === 'members') renderMembersTable();
    if (name === 'meetings') renderMeetingsManager();
  }
}

// ===== DASHBOARD =====
function renderDashboard() {
  const articles = DB.get('articles');
  const books = DB.get('books');
  const slides = DB.get('slides');
  const members = DB.get('memberRequests');

  document.getElementById('stat-articles').textContent = articles.filter(a => a.published).length;
  document.getElementById('stat-books').textContent = books.filter(b => b.published).length;
  document.getElementById('stat-slides').textContent = slides.filter(s => s.active).length;
  document.getElementById('stat-members').textContent = members.length;

  // Recent requests
  const recentContainer = document.getElementById('recent-members');
  if (recentContainer) {
    const recent = members.slice(0, 5);
    if (!recent.length) {
      recentContainer.innerHTML = '<tr><td colspan="3" style="text-align:center;color:var(--text-dim)">Nenhum pedido ainda</td></tr>';
    } else {
      recentContainer.innerHTML = recent.map(m => `
        <tr>
          <td><strong>${m.name}</strong></td>
          <td>${m.whatsapp}</td>
          <td>${formatDate(m.date)}</td>
          <td>
            <a href="https://wa.me/${m.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent('Olá ' + m.name + '! Recebemos seu interesse...')}" 
               target="_blank" class="btn btn-gold btn-sm">
              <i class="fab fa-whatsapp"></i> Contatar
            </a>
          </td>
        </tr>
      `).join('');
    }
  }
}

// ===== ARTICLES =====
function renderArticlesTable() {
  const tbody = document.getElementById('articles-tbody');
  if (!tbody) return;
  const articles = DB.get('articles').sort((a, b) => new Date(b.date) - new Date(a.date));

  if (!articles.length) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-dim)">Nenhum artigo encontrado</td></tr>';
    return;
  }

  tbody.innerHTML = articles.map(a => `
    <tr>
      <td><strong>${a.title}</strong></td>
      <td><span class="badge badge-gold">${a.category}</span></td>
      <td>${formatDate(a.date)}</td>
      <td><span class="badge ${a.published ? 'badge-success' : 'badge-danger'}">${a.published ? 'Publicado' : 'Rascunho'}</span></td>
      <td>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-outline btn-sm" onclick="editArticle(${a.id})"><i class="fas fa-edit"></i></button>
          <button class="btn btn-outline btn-sm" onclick="togglePublishArticle(${a.id})">${a.published ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>'}</button>
          <button class="btn btn-danger btn-sm" onclick="deleteArticle(${a.id})"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

function openArticleForm(article = null) {
  const modal = document.getElementById('article-modal');
  if (!modal) return;

  document.getElementById('article-modal-title').textContent = article ? 'Editar Artigo' : 'Novo Artigo';
  document.getElementById('article-id').value = article?.id || '';
  document.getElementById('article-title').value = article?.title || '';
  document.getElementById('article-slug').value = article?.slug || '';
  document.getElementById('article-category').value = article?.category || 'Fé';
  document.getElementById('article-author').value = article?.author || 'Pr. João Silva';
  document.getElementById('article-read-time').value = article?.readTime || '5 min';
  document.getElementById('article-excerpt').value = article?.excerpt || '';
  document.getElementById('article-content').innerHTML = article?.content || '';
  document.getElementById('article-published').checked = article?.published ?? true;

  modal.classList.add('active');
}

function editArticle(id) {
  const articles = DB.get('articles');
  const article = articles.find(a => a.id === id);
  if (article) openArticleForm(article);
}

function saveArticle() {
  const id = document.getElementById('article-id').value;
  const title = document.getElementById('article-title').value.trim();
  if (!title) { showAdminNotif('Informe o título do artigo', 'error'); return; }

  const article = {
    id: id ? parseInt(id) : DB.nextId('articles'),
    title,
    slug: document.getElementById('article-slug').value || slugify(title),
    category: document.getElementById('article-category').value,
    author: document.getElementById('article-author').value,
    readTime: document.getElementById('article-read-time').value,
    date: new Date().toISOString().split('T')[0],
    excerpt: document.getElementById('article-excerpt').value,
    content: document.getElementById('article-content').innerHTML,
    image: '',
    published: document.getElementById('article-published').checked
  };

  const articles = DB.get('articles');
  if (id) {
    const idx = articles.findIndex(a => a.id === parseInt(id));
    if (idx !== -1) articles[idx] = article;
  } else {
    articles.unshift(article);
  }
  DB.set('articles', articles);

  closeModal('article-modal');
  renderArticlesTable();
  showAdminNotif('Artigo salvo com sucesso!', 'success');
}

function togglePublishArticle(id) {
  const articles = DB.get('articles');
  const idx = articles.findIndex(a => a.id === id);
  if (idx !== -1) {
    articles[idx].published = !articles[idx].published;
    DB.set('articles', articles);
    renderArticlesTable();
    showAdminNotif('Status atualizado!', 'success');
  }
}

function deleteArticle(id) {
  if (!confirm('Excluir este artigo?')) return;
  const articles = DB.get('articles').filter(a => a.id !== id);
  DB.set('articles', articles);
  renderArticlesTable();
  showAdminNotif('Artigo excluído.', 'success');
}

// Auto-slug
document.addEventListener('DOMContentLoaded', () => {
  const titleInput = document.getElementById('article-title');
  const slugInput = document.getElementById('article-slug');
  if (titleInput && slugInput) {
    titleInput.addEventListener('input', () => {
      if (!document.getElementById('article-id').value) {
        slugInput.value = slugify(titleInput.value);
      }
    });
  }
});

// Editor toolbar
function execFormat(cmd, val = null) {
  document.getElementById('article-content')?.focus();
  document.execCommand(cmd, false, val);
}

// ===== BOOKS =====
function renderBooksTable() {
  const tbody = document.getElementById('books-tbody');
  if (!tbody) return;
  const books = DB.get('books');

  if (!books.length) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-dim)">Nenhum livro cadastrado</td></tr>';
    return;
  }

  tbody.innerHTML = books.map(b => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="width:36px;height:48px;border-radius:4px;background:linear-gradient(135deg,var(--deep-2),var(--gold-dark));display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0;">📖</div>
          <strong>${b.title}</strong>
        </div>
      </td>
      <td>${b.author}</td>
      <td><span class="badge badge-gold">${b.category}</span></td>
      <td>
        ${b.pdf ? '<span class="badge badge-success">✓ PDF</span>' : '<span class="badge badge-danger">Sem PDF</span>'}
        ${b.new ? '<span class="badge badge-warning" style="margin-left:4px;">Novo</span>' : ''}
      </td>
      <td><span class="badge ${b.published ? 'badge-success' : 'badge-danger'}">${b.published ? 'Publicado' : 'Oculto'}</span></td>
      <td>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-outline btn-sm" onclick="editBook(${b.id})"><i class="fas fa-edit"></i></button>
          <button class="btn btn-danger btn-sm" onclick="deleteBook(${b.id})"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

function openBookForm(book = null) {
  const modal = document.getElementById('book-modal');
  if (!modal) return;

  document.getElementById('book-modal-title').textContent = book ? 'Editar Livro' : 'Novo Livro';
  document.getElementById('book-id').value = book?.id || '';
  document.getElementById('book-title').value = book?.title || '';
  document.getElementById('book-author').value = book?.author || '';
  document.getElementById('book-category').value = book?.category || 'Teologia';
  document.getElementById('book-description').value = book?.description || '';
  document.getElementById('book-pdf-url').value = book?.pdf || '';
  document.getElementById('book-cover-url').value = book?.cover || '';
  document.getElementById('book-new').checked = book?.new ?? false;
  document.getElementById('book-published').checked = book?.published ?? true;

  modal.classList.add('active');
}

function editBook(id) {
  const books = DB.get('books');
  const book = books.find(b => b.id === id);
  if (book) openBookForm(book);
}

function saveBook() {
  const id = document.getElementById('book-id').value;
  const title = document.getElementById('book-title').value.trim();
  if (!title) { showAdminNotif('Informe o título do livro', 'error'); return; }

  // PDF info
  const pdfUrl = document.getElementById('book-pdf-url').value.trim();
  const coverUrl = document.getElementById('book-cover-url').value.trim();

  const book = {
    id: id ? parseInt(id) : DB.nextId('books'),
    title,
    author: document.getElementById('book-author').value,
    category: document.getElementById('book-category').value,
    description: document.getElementById('book-description').value,
    pdf: pdfUrl,
    cover: coverUrl,
    new: document.getElementById('book-new').checked,
    published: document.getElementById('book-published').checked
  };

  const books = DB.get('books');
  if (id) {
    const idx = books.findIndex(b => b.id === parseInt(id));
    if (idx !== -1) books[idx] = book;
  } else {
    books.push(book);
  }
  DB.set('books', books);

  closeModal('book-modal');
  renderBooksTable();
  showAdminNotif('Livro salvo!', 'success');
}

function deleteBook(id) {
  if (!confirm('Excluir este livro?')) return;
  DB.set('books', DB.get('books').filter(b => b.id !== id));
  renderBooksTable();
  showAdminNotif('Livro excluído.', 'success');
}

// ===== SLIDES =====
function renderSlidesManager() {
  const container = document.getElementById('slides-list');
  if (!container) return;
  const slides = DB.get('slides');

  if (!slides.length) {
    container.innerHTML = '<p style="color:var(--text-dim)">Nenhum slide cadastrado</p>';
    return;
  }

  container.innerHTML = slides.map(s => `
    <div class="slide-item" data-id="${s.id}">
      <div class="slide-preview" style="background-image:url('${s.bg}');background-size:cover;background-position:center;"></div>
      <div class="slide-info">
        <h4>${s.title.replace('\n', ' ')} ${s.titleEm}</h4>
        <p>${s.desc.substring(0, 80)}...</p>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <label style="display:flex;align-items:center;gap:6px;font-size:0.8rem;color:var(--text-dim);">
          <input type="checkbox" ${s.active ? 'checked' : ''} onchange="toggleSlide(${s.id}, this.checked)" style="accent-color:var(--gold)"> Ativo
        </label>
        <button class="btn btn-outline btn-sm" onclick="editSlide(${s.id})"><i class="fas fa-edit"></i></button>
        <button class="btn btn-danger btn-sm" onclick="deleteSlide(${s.id})"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('');
}

function toggleSlide(id, active) {
  const slides = DB.get('slides');
  const idx = slides.findIndex(s => s.id === id);
  if (idx !== -1) { slides[idx].active = active; DB.set('slides', slides); }
}

function openSlideForm(slide = null) {
  const modal = document.getElementById('slide-modal');
  if (!modal) return;

  document.getElementById('slide-id').value = slide?.id || '';
  document.getElementById('slide-tag').value = slide?.tag || '';
  document.getElementById('slide-title').value = slide?.title || '';
  document.getElementById('slide-title-em').value = slide?.titleEm || '';
  document.getElementById('slide-desc').value = slide?.desc || '';
  document.getElementById('slide-btn1').value = slide?.btnPrimary || 'Conhecer a Comunidade';
  document.getElementById('slide-btn2').value = slide?.btnSecondary || 'Saber Mais';
  document.getElementById('slide-bg').value = slide?.bg || '';
  document.getElementById('slide-active').checked = slide?.active ?? true;

  modal.classList.add('active');
}

function editSlide(id) {
  const slide = DB.get('slides').find(s => s.id === id);
  if (slide) openSlideForm(slide);
}

function saveSlide() {
  const id = document.getElementById('slide-id').value;
  const slide = {
    id: id ? parseInt(id) : DB.nextId('slides'),
    tag: document.getElementById('slide-tag').value,
    title: document.getElementById('slide-title').value,
    titleEm: document.getElementById('slide-title-em').value,
    desc: document.getElementById('slide-desc').value,
    btnPrimary: document.getElementById('slide-btn1').value,
    btnSecondary: document.getElementById('slide-btn2').value,
    bg: document.getElementById('slide-bg').value,
    active: document.getElementById('slide-active').checked
  };

  const slides = DB.get('slides');
  if (id) {
    const idx = slides.findIndex(s => s.id === parseInt(id));
    if (idx !== -1) slides[idx] = slide;
  } else {
    slides.push(slide);
  }
  DB.set('slides', slides);

  closeModal('slide-modal');
  renderSlidesManager();
  showAdminNotif('Slide salvo!', 'success');
}

function deleteSlide(id) {
  if (!confirm('Excluir este slide?')) return;
  DB.set('slides', DB.get('slides').filter(s => s.id !== id));
  renderSlidesManager();
  showAdminNotif('Slide excluído.', 'success');
}

// ===== MEMBERS =====
function renderMembersTable() {
  const tbody = document.getElementById('members-tbody');
  if (!tbody) return;
  const members = DB.get('memberRequests').sort((a, b) => new Date(b.date) - new Date(a.date));

  if (!members.length) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:var(--text-dim)">Nenhum pedido recebido ainda</td></tr>';
    return;
  }

  tbody.innerHTML = members.map(m => `
    <tr>
      <td><strong>${m.name}</strong></td>
      <td>${m.whatsapp}</td>
      <td>${formatDate(m.date)}</td>
      <td>
        <a href="https://wa.me/${m.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent('Olá ' + m.name + '! Recebemos seu interesse na Libertos em Cristo. Vamos conversar?')}" 
           target="_blank" class="btn btn-gold btn-sm">
          <i class="fab fa-whatsapp"></i> WhatsApp
        </a>
        <button class="btn btn-danger btn-sm" onclick="deleteMember(${m.id})" style="margin-left:8px"><i class="fas fa-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

function deleteMember(id) {
  if (!confirm('Remover este pedido?')) return;
  DB.set('memberRequests', DB.get('memberRequests').filter(m => m.id !== id));
  renderMembersTable();
  showAdminNotif('Pedido removido.', 'success');
}

// ===== MODAL HELPERS =====
function closeModal(id) {
  document.getElementById(id)?.classList.remove('active');
}

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
  }
});

// ===== UTILS =====
function slugify(text) {
  return text.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function showAdminNotif(msg, type = 'info') {
  let notif = document.querySelector('.admin-notif');
  if (!notif) {
    notif = document.createElement('div');
    notif.className = 'notification admin-notif';
    document.body.appendChild(notif);
  }
  notif.textContent = msg;
  notif.className = `notification admin-notif ${type === 'success' ? 'success' : ''}`;
  notif.classList.add('show');
  setTimeout(() => notif.classList.remove('show'), 3500);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initAdminNav();
  showPanel('dashboard');
  renderDashboard();
});

// ===== MEETINGS =====
function renderMeetingsManager() {
  const container = document.getElementById('meetings-list');
  if (!container) return;
  const meetings = DB.get('meetings').sort((a,b) => a.date.localeCompare(b.date));
  if (!meetings.length) {
    container.innerHTML = '<p style="color:var(--text-dim);text-align:center;padding:40px 0;">Nenhuma reunião agendada</p>'; return;
  }
  const today = new Date().toISOString().split('T')[0];
  container.innerHTML = meetings.map(m => {
    const isPast = m.date < today;
    return `
    <div class="slide-item meeting-item${isPast?' meeting-past':''}">
      <div class="meeting-date-badge">
        <span class="meet-day">${m.date.split('-')[2]}</span>
        <span class="meet-month">${new Date(m.date+'T12:00:00').toLocaleDateString('pt-BR',{month:'short'})}</span>
      </div>
      <div class="slide-info">
        <h4>${m.title} <span style="font-size:0.75rem;font-weight:400;color:var(--gold);margin-left:8px;">🕐 ${m.time}</span></h4>
        <p>${m.theme}${m.link?` · <a href="${m.link}" target="_blank" style="color:var(--gold);font-size:0.8rem;"><i class="fas fa-video"></i> Link online</a>`:''}</p>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <label style="display:flex;align-items:center;gap:6px;font-size:0.8rem;color:var(--text-dim);">
          <input type="checkbox" ${m.active?'checked':''} onchange="toggleMeeting(${m.id},this.checked)" style="accent-color:var(--gold)"> Ativo
        </label>
        <button class="btn btn-outline btn-sm" onclick="editMeeting(${m.id})"><i class="fas fa-edit"></i></button>
        <button class="btn btn-danger btn-sm" onclick="deleteMeeting(${m.id})"><i class="fas fa-trash"></i></button>
      </div>
    </div>`; 
  }).join('');
}

function openMeetingForm(meeting = null) {
  const modal = document.getElementById('meeting-modal');
  if (!modal) return;
  document.getElementById('meeting-modal-title').textContent = meeting ? 'Editar Reunião' : 'Nova Reunião';
  document.getElementById('meeting-id').value = meeting?.id || '';
  document.getElementById('meeting-title').value = meeting?.title || '';
  document.getElementById('meeting-date').value = meeting?.date || '';
  document.getElementById('meeting-time').value = meeting?.time || '19:00';
  document.getElementById('meeting-theme').value = meeting?.theme || '';
  document.getElementById('meeting-link').value = meeting?.link || '';
  document.getElementById('meeting-active').checked = meeting?.active ?? true;
  modal.classList.add('active');
}

function editMeeting(id) {
  const m = DB.get('meetings').find(m => m.id === id);
  if (m) openMeetingForm(m);
}

function saveMeeting() {
  const id = document.getElementById('meeting-id').value;
  const title = document.getElementById('meeting-title').value.trim();
  const date = document.getElementById('meeting-date').value;
  if (!title || !date) { showAdminNotif('Informe título e data', 'error'); return; }
  const meeting = {
    id: id ? parseInt(id) : DB.nextId('meetings'),
    title, date,
    time: document.getElementById('meeting-time').value,
    theme: document.getElementById('meeting-theme').value,
    link: document.getElementById('meeting-link').value.trim(),
    active: document.getElementById('meeting-active').checked
  };
  const meetings = DB.get('meetings');
  if (id) {
    const idx = meetings.findIndex(m => m.id === parseInt(id));
    if (idx !== -1) meetings[idx] = meeting; else meetings.push(meeting);
  } else {
    meetings.push(meeting);
  }
  DB.set('meetings', meetings);
  closeModal('meeting-modal');
  renderMeetingsManager();
  showAdminNotif('Reunião salva!', 'success');
}

function toggleMeeting(id, active) {
  const meetings = DB.get('meetings');
  const idx = meetings.findIndex(m => m.id === id);
  if (idx !== -1) { meetings[idx].active = active; DB.set('meetings', meetings); }
}

function deleteMeeting(id) {
  if (!confirm('Excluir esta reunião?')) return;
  DB.set('meetings', DB.get('meetings').filter(m => m.id !== id));
  renderMeetingsManager();
  showAdminNotif('Reunião excluída.', 'success');
}
