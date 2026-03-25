# 🕊️ Libertos em Cristo — Site Completo

## Estrutura do Projeto

```
libertos-em-cristo/
├── index.html              ← Página principal
├── css/
│   ├── style.css           ← Estilos do site
│   └── admin.css           ← Estilos do painel admin
├── js/
│   ├── main.js             ← JavaScript do site
│   └── admin.js            ← JavaScript do admin
├── pages/
│   ├── blog.html           ← Listagem do blog (todos artigos)
│   ├── artigo.html         ← Artigo individual
│   └── biblioteca.html     ← Biblioteca completa
├── admin/
│   └── index.html          ← Painel administrativo
└── README.md
```

---

## 🚀 Como usar

1. Abra `index.html` no navegador (ou hospede num servidor)
2. O painel admin fica em `admin/index.html`
3. Dados ficam no LocalStorage do navegador (para produção, migre para banco)

---

## 📁 Armazenamento — Guia Completo

### Para PDFs de Livros (GRATUITO)

| Serviço | Espaço | Indicado para |
|---------|--------|---------------|
| **Google Drive** | 15GB grátis | ✅ Melhor opção — fácil, confiável |
| **Archive.org** | Ilimitado | ✅ Ótimo para conteúdo público/permanente |
| **Dropbox Basic** | 2GB grátis | OK para começar |
| **OneDrive** | 5GB grátis | Alternativa ao Drive |

**Como usar Google Drive:**
1. Faça upload do PDF no Drive
2. Clique com botão direito → "Compartilhar" → "Qualquer pessoa com o link"
3. Copie o link (ex: `https://drive.google.com/file/d/ID/view`)
4. No painel admin, cole essa URL no campo "URL do PDF"

### Para Imagens de Capa (GRATUITO)

| Serviço | Espaço | Diferencial |
|---------|--------|-------------|
| **Cloudinary** | 25GB + 25GB banda | ✅ Melhor — redimensiona, otimiza |
| **imgbb.com** | Ilimitado | Simples, direto |
| **Imgur** | Ilimitado | Popular, confiável |

**Cloudinary (recomendado):**
1. Crie conta em cloudinary.com
2. Faça upload das imagens
3. Copie a URL gerada (ex: `https://res.cloudinary.com/seu-cloud/...`)

### Para Vídeos (Futuro - GRATUITO)

| Serviço | Indicado para |
|---------|---------------|
| **YouTube** | ✅ Melhor SEO, alcance orgânico, ilimitado |
| **Vimeo Basic** | Mais profissional, sem anúncios, 5GB |
| **Rumble** | Sem censura, monetização |

**Dica:** YouTube ganha muito no SEO e no alcance. Crie um canal para a igreja e incorpore os vídeos no site.

---

## 🔍 SEO — O que já está otimizado

- ✅ Meta tags completas (título, descrição, keywords)
- ✅ Open Graph para WhatsApp e Facebook
- ✅ Twitter Cards
- ✅ Schema.org (JSON-LD) para Google
- ✅ Canonical URLs
- ✅ `alt` em todas as imagens
- ✅ Estrutura semântica (header, main, footer, article, section)
- ✅ ARIA labels para acessibilidade
- ✅ Meta robots
- ✅ Slugs amigáveis nos artigos
- ✅ `rel="canonical"` em todas as páginas

### Para melhorar o SEO ainda mais:

1. **Instale no domínio próprio** (ex: libertosemcristo.com.br)
2. **Google Search Console** — cadastre o site e envie o sitemap
3. **Google Analytics** — monitore o tráfego
4. **Publique 2–4 artigos por semana** com foco em keywords
5. **Keywords para focar:**
   - "libertos em cristo"
   - "estudo bíblico online gratuito"
   - "livros cristãos gratuitos"
   - "mensagens de fé"
   - "crescimento espiritual"

---

## 📲 WhatsApp integrado

O formulário de membro envia diretamente para:
**WhatsApp: 13981763452**

Mensagem automática inclui: nome e WhatsApp do interessado.

---

## ⚙️ Painel Administrativo

Acesse: `admin/index.html`

**O que você pode fazer:**
- ✅ Criar/editar/publicar artigos com editor visual
- ✅ Cadastrar livros com PDF e capa
- ✅ Gerenciar slides do hero (ativar/desativar/editar)
- ✅ Ver todos os pedidos de membros com link direto para WhatsApp
- ✅ Dashboard com estatísticas

---

## 🌐 Hospedagem Recomendada

Para colocar o site no ar **gratuitamente**:

| Serviço | Plano | Indicado |
|---------|-------|----------|
| **Netlify** | Free | ✅ Melhor — HTTPS, deploy fácil via GitHub |
| **Vercel** | Free | ✅ Excelente performance |
| **GitHub Pages** | Free | Simples, confiável |
| **Cloudflare Pages** | Free | CDN global, muito rápido |

**Como publicar no Netlify:**
1. Crie conta em netlify.com
2. Arraste a pasta do projeto para a interface
3. Seu site estará online em segundos!
4. Depois, conecte seu domínio próprio.

---

## 🔮 Próximos passos sugeridos

1. [ ] Migrar dados do LocalStorage para Supabase (gratuito, banco real)
2. [ ] Adicionar área de membros com login
3. [ ] Integrar vídeos do YouTube
4. [ ] Criar sitemap.xml automático
5. [ ] Adicionar sistema de comentários (Disqus gratuito)
6. [ ] Newsletter (Mailchimp gratuito até 500 contatos)

---

*Desenvolvido com 🕊️ para a comunidade Libertos em Cristo*
