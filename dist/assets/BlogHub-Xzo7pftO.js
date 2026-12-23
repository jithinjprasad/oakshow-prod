import{a as e,n as t,r as n,t as r}from"./jsx-runtime-BJlj-rJB.js";import{t as i}from"./arrow-left-Bfx1pwpc.js";import{t as a}from"./award-CAIE7yWD.js";import{n as o}from"./ShareBar-CkqN0V2_.js";import{C as s,D as c,E as l,G as u,H as d,J as f,L as p,R as m,_ as h,i as g,p as _,q as v,v as y,y as b}from"./index-DbdWFE9q.js";var x=t(`house`,[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`,key:`5wwlr5`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,key:`r6nss1`}]]),S=e(n(),1),C=r();function w({blogsData:e=[],onNavigate:t,initialBlogId:n=null}){let r=t=>{if(!t)return null;let n=String(t).toLowerCase().replace(/\.html$/,``);return(e||[]).find(e=>e.id?.toLowerCase()===n||e.link?.toLowerCase().replace(/\.html$/,``).includes(n))||null},w=(0,S.useMemo)(()=>{let e=r(n);return e&&Array.isArray(e.movies)&&e.movies.length>0?e:null},[e,n]),[T,E]=(0,S.useState)(()=>{let e=r(n);return e&&(!Array.isArray(e.movies)||e.movies.length===0)?e:null}),[D,O]=(0,S.useState)(``),[k,A]=(0,S.useState)(`All`),[j,M]=(0,S.useState)(`All`),[N,P]=(0,S.useState)(``),[F,I]=(0,S.useState)(`rank`);(0,S.useEffect)(()=>{let e=r(n);if(e&&Array.isArray(e.movies)&&e.movies.length>0){E(null),window.scrollTo({top:0,behavior:`smooth`});let t=`${window.location.origin}/${e.link||`${e.id}.html`}`,n=e.image?`${window.location.origin}/${e.image.replace(/^\/+/,``)}`:`${window.location.origin}/favicon.png`;g(`${e.title} — OakShow Editorial`,e.excerpt,n,t,`article`,{"@context":`https://schema.org`,"@type":`Article`,headline:e.title,description:e.excerpt,image:n,url:t,datePublished:`2020-04-03`,author:{"@type":`Person`,name:e.author||`Jithin J Prasad`},publisher:{"@type":`Organization`,name:`OakShow`,logo:{"@type":`ImageObject`,url:`${window.location.origin}/favicon.png`}}})}else E(e||null)},[n,e]);let L=(0,S.useMemo)(()=>w?.movies?[{key:`All`,label:`All Languages`,count:w.movies.length},...[`English`,`Hindi`,`Malayalam`,`Tamil`,`Telugu`].map(e=>({key:e,label:e,count:w.movies.filter(t=>(t.language||``).toLowerCase().includes(e.toLowerCase())).length})).filter(e=>e.count>0)]:[],[w]),R=(0,S.useMemo)(()=>{if(!w?.movies)return[];let e=N.trim().toLowerCase(),t=w.movies.filter(t=>{let n=j===`All`||(t.language||``).toLowerCase().includes(j.toLowerCase()),r=!e||(t.title||``).toLowerCase().includes(e)||(t.genre||``).toLowerCase().includes(e)||(t.language||``).toLowerCase().includes(e)||(t.inShort||``).toLowerCase().includes(e);return n&&r});return F===`rating`?[...t].sort((e,t)=>{let n=parseFloat(String(e.rating||`0`).split(`/`)[0])||0;return(parseFloat(String(t.rating||`0`).split(`/`)[0])||0)-n||e.rank-t.rank}):t},[w,j,N,F]),z=(e,n)=>{!n||n===`#`||e&&(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button===1)||(e&&(e.preventDefault(),e.stopPropagation()),t?t(n.replace(/^\/+/,``).replace(/^#\//,``)):window.location.href=n.startsWith(`/`)?n:`/${n}`)},B=(0,S.useMemo)(()=>{let t=new Set([`All`]);return(e||[]).forEach(e=>{e.category&&t.add(e.category)}),Array.from(t)},[e]),V=(0,S.useMemo)(()=>(e||[]).filter(e=>{let t=D.toLowerCase(),n=!t||e.title?.toLowerCase().includes(t)||e.excerpt?.toLowerCase().includes(t)||e.author?.toLowerCase().includes(t)||e.content?.toLowerCase().includes(t),r=k===`All`||e.category===k;return n&&r}),[e,D,k]);if(w){let e=w.image?w.image.startsWith(`/`)?w.image:`/${w.image}`:`/favicon.png`;return(0,C.jsxs)(`div`,{className:`fg-article-root tab-view animate-fade-in`,children:[(0,C.jsxs)(`div`,{className:`fg-top-nav-row`,children:[(0,C.jsxs)(`nav`,{className:`fg-breadcrumbs`,"aria-label":`Breadcrumb`,children:[(0,C.jsxs)(`a`,{href:`/`,onClick:e=>z(e,``),className:`fg-crumb-link`,children:[(0,C.jsx)(x,{size:14}),(0,C.jsx)(`span`,{children:`Home`})]}),(0,C.jsx)(d,{size:14,className:`fg-crumb-sep`}),(0,C.jsx)(`a`,{href:`/OakShowBlog.html`,onClick:e=>z(e,`blog`),className:`fg-crumb-link`,children:(0,C.jsx)(`span`,{children:`Editorial Blog`})}),(0,C.jsx)(d,{size:14,className:`fg-crumb-sep`}),(0,C.jsx)(`span`,{className:`fg-crumb-current`,children:`30 Feel Good Movies`})]}),(0,C.jsxs)(`button`,{type:`button`,className:`fg-back-btn`,onClick:e=>z(e,`blog`),children:[(0,C.jsx)(i,{size:15}),(0,C.jsx)(`span`,{children:`All Blogs`})]})]}),(0,C.jsxs)(`header`,{className:`fg-hero-card`,children:[(0,C.jsxs)(`div`,{className:`fg-hero-cover-wrap`,children:[(0,C.jsx)(`img`,{src:e,alt:w.title,className:`fg-hero-cover-img`,onError:e=>{e.currentTarget.style.display=`none`}}),(0,C.jsx)(`div`,{className:`fg-hero-cover-scrim`}),(0,C.jsxs)(`div`,{className:`fg-hero-badges-overlay`,children:[(0,C.jsxs)(`span`,{className:`fg-hero-kicker`,children:[(0,C.jsx)(s,{size:13}),(0,C.jsx)(`span`,{children:w.category||`OakShow Editorial Special`})]}),(0,C.jsxs)(`span`,{className:`fg-hero-count-badge`,children:[(0,C.jsx)(p,{size:13}),(0,C.jsxs)(`span`,{children:[w.movies.length,` Curated Films`]})]})]})]}),(0,C.jsxs)(`div`,{className:`fg-hero-body`,children:[(0,C.jsx)(`h1`,{className:`fg-hero-title`,children:w.title}),(0,C.jsxs)(`div`,{className:`fg-hero-byline`,children:[(0,C.jsxs)(`a`,{href:`/Profiles/CriticProfiles/JithinJPrasad/index.html`,onClick:e=>z(e,`critic/jithinjprasad`),className:`fg-byline-author`,children:[(0,C.jsx)(y,{size:15}),(0,C.jsxs)(`span`,{children:[`By `,(0,C.jsx)(`strong`,{children:w.author||`Jithin J Prasad`})]})]}),(0,C.jsx)(`span`,{className:`fg-byline-dot`,children:`•`}),(0,C.jsxs)(`span`,{className:`fg-byline-item`,children:[(0,C.jsx)(u,{size:14}),(0,C.jsxs)(`span`,{children:[`Published `,w.date||`03-04-2020`]})]}),(0,C.jsx)(`span`,{className:`fg-byline-dot`,children:`•`}),(0,C.jsxs)(`span`,{className:`fg-byline-item`,children:[(0,C.jsx)(a,{size:14}),(0,C.jsx)(`span`,{children:`Verified OakShow Ratings & Streaming Links`})]})]}),(0,C.jsx)(`div`,{className:`fg-hero-intro`,children:(w.content||w.excerpt||``).split(`

`).map((e,t)=>(0,C.jsx)(`p`,{children:e},t))})]})]}),(0,C.jsxs)(`section`,{className:`fg-toolbar`,"aria-label":`Filter Feel Good Movies`,children:[(0,C.jsxs)(`div`,{className:`fg-toolbar-top`,children:[(0,C.jsxs)(`div`,{className:`fg-search-wrap`,children:[(0,C.jsx)(l,{size:16,className:`fg-search-icon`}),(0,C.jsx)(`input`,{type:`text`,value:N,onChange:e=>P(e.target.value),placeholder:`Search any film, genre, language, or keyword...`,className:`fg-search-input`}),N&&(0,C.jsx)(`button`,{type:`button`,className:`fg-search-clear`,onClick:()=>P(``),"aria-label":`Clear search`,children:(0,C.jsx)(h,{size:14})})]}),(0,C.jsxs)(`div`,{className:`fg-sort-wrap`,children:[(0,C.jsx)(`button`,{type:`button`,className:`fg-sort-btn ${F===`rank`?`active`:``}`,onClick:()=>I(`rank`),children:`Editorial Order`}),(0,C.jsx)(`button`,{type:`button`,className:`fg-sort-btn ${F===`rating`?`active`:``}`,onClick:()=>I(`rating`),children:`Highest Rated`})]})]}),(0,C.jsx)(`div`,{className:`fg-lang-chips`,children:L.map(e=>(0,C.jsxs)(`button`,{type:`button`,className:`fg-lang-chip ${j===e.key?`active`:``}`,onClick:()=>M(e.key),children:[(0,C.jsx)(`span`,{children:e.label}),(0,C.jsx)(`span`,{className:`fg-lang-chip-count`,children:e.count})]},e.key))})]}),(0,C.jsxs)(`section`,{className:`fg-movies-list`,"aria-label":`Feel Good Movies List`,children:[R.map(e=>{let t=e.image?e.image.startsWith(`/`)?e.image:`/${e.image}`:`/favicon.png`,n=e.certIcon?e.certIcon.startsWith(`/`)?e.certIcon:`/${e.certIcon}`:null,r=e.primaryLink?e.primaryLink.startsWith(`/`)?e.primaryLink:`/${e.primaryLink}`:`#`,i=(e.certTitle||``).toLowerCase().includes(`must`);return(0,C.jsxs)(`article`,{id:`film-${e.rank}`,className:`fg-movie-card`,children:[(0,C.jsxs)(`a`,{href:r,onClick:t=>z(t,e.primaryLink),className:`fg-movie-media`,"aria-label":`View ${e.title} on OakShow`,children:[(0,C.jsxs)(`span`,{className:`fg-rank-badge`,children:[`#`,e.rank]}),(0,C.jsx)(`img`,{src:t,alt:`${e.title} — OakShow Ratings and Reviews`,className:`fg-movie-img`,loading:`lazy`,onError:e=>_(e)}),(0,C.jsxs)(`div`,{className:`fg-movie-media-hover`,children:[(0,C.jsx)(`span`,{children:`View Full Ratings & Reviews`}),(0,C.jsx)(f,{size:15})]})]}),(0,C.jsxs)(`div`,{className:`fg-movie-body`,children:[(0,C.jsxs)(`div`,{className:`fg-movie-meta-row`,children:[(0,C.jsxs)(`div`,{className:`fg-movie-tags`,children:[e.language&&(0,C.jsx)(`span`,{className:`fg-pill fg-pill-lang`,children:e.language}),e.genre&&(0,C.jsx)(`span`,{className:`fg-pill fg-pill-genre`,children:e.genre})]}),e.rating&&(0,C.jsxs)(`a`,{href:r,onClick:t=>z(t,e.primaryLink),className:`fg-rating-badge ${i?`must-watch`:`safe-watch`}`,title:`OakShow ${e.certTitle||`Remark`}: ${e.rating}`,children:[n&&(0,C.jsx)(`img`,{src:n,alt:e.certTitle||`OakShow Remark`,className:`fg-cert-icon`,onError:e=>{e.currentTarget.style.display=`none`}}),(0,C.jsxs)(`div`,{className:`fg-rating-text`,children:[(0,C.jsx)(`span`,{className:`fg-rating-score`,children:e.rating}),(0,C.jsx)(`span`,{className:`fg-rating-label`,children:e.certTitle||`OakShow`})]})]})]}),(0,C.jsx)(`h2`,{className:`fg-movie-title`,children:(0,C.jsx)(`a`,{href:r,onClick:t=>z(t,e.primaryLink),children:e.title})}),(0,C.jsxs)(`div`,{className:`fg-movie-short`,children:[(0,C.jsx)(`span`,{className:`fg-short-label`,children:`In Short:`}),` `,e.inShort]}),(0,C.jsxs)(`div`,{className:`fg-movie-footer`,children:[(0,C.jsxs)(`div`,{className:`fg-ott-section`,children:[(0,C.jsxs)(`div`,{className:`fg-ott-heading`,children:[(0,C.jsx)(b,{size:14}),(0,C.jsx)(`span`,{children:`Watch It Online`})]}),Array.isArray(e.watchOnline)&&e.watchOnline.length>0?(0,C.jsx)(`div`,{className:`fg-ott-pills`,children:e.watchOnline.map((t,n)=>{let r=t.icon?t.icon.startsWith(`/`)?t.icon:`/${t.icon}`:null;return(0,C.jsxs)(`a`,{href:t.url,target:`_blank`,rel:`noopener noreferrer`,className:`fg-ott-btn`,title:`Watch ${e.title} on ${t.provider}`,children:[r&&(0,C.jsx)(`img`,{src:r,alt:t.provider,className:`fg-ott-icon`,loading:`lazy`,onError:e=>{e.currentTarget.style.display=`none`}}),(0,C.jsx)(`span`,{children:t.provider}),(0,C.jsx)(m,{size:12,className:`fg-ott-ext`})]},`${e.rank}-ott-${n}`)})}):(0,C.jsx)(`span`,{className:`fg-ott-na`,children:`Check latest OTT availability on the movie's OakShow hub`})]}),(0,C.jsxs)(`a`,{href:r,onClick:t=>z(t,e.primaryLink),className:`fg-hub-cta`,children:[(0,C.jsx)(c,{size:14}),(0,C.jsx)(`span`,{children:`All Ratings, Trailers & Reviews`}),(0,C.jsx)(f,{size:14})]})]})]})]},e.rank)}),R.length===0&&(0,C.jsxs)(`div`,{className:`fg-empty-box`,children:[(0,C.jsx)(p,{size:38}),(0,C.jsx)(`h3`,{children:`No matching feel-good films`}),(0,C.jsx)(`p`,{children:`Try clearing your search or switching back to All Languages.`}),(0,C.jsx)(`button`,{type:`button`,className:`fg-reset-btn`,onClick:()=>{P(``),M(`All`)},children:`Reset Filters`})]})]}),(0,C.jsx)(`div`,{className:`fg-share-wrap`,children:(0,C.jsx)(o,{title:w.title,type:`article`,poster:e,description:w.excerpt,customUrl:`${window.location.origin}/30-feel-good-films-to-watch-during-lockdown.html`,year:`2020`})}),(0,C.jsxs)(`footer`,{className:`fg-article-endcap`,children:[(0,C.jsxs)(`div`,{className:`fg-endcap-text`,children:[(0,C.jsx)(`h3`,{children:`Explore More on OakShow`}),(0,C.jsx)(`p`,{children:`Discover verified critic ratings, upcoming releases, and curated cinema essays.`})]}),(0,C.jsxs)(`div`,{className:`fg-endcap-actions`,children:[(0,C.jsxs)(`a`,{href:`/OakShowBlog.html`,onClick:e=>z(e,`blog`),className:`fg-endcap-btn primary`,children:[(0,C.jsx)(v,{size:15}),(0,C.jsx)(`span`,{children:`All Editorial Blogs`})]}),(0,C.jsxs)(`a`,{href:`/OakShowReviews.html`,onClick:e=>z(e,`reviews`),className:`fg-endcap-btn secondary`,children:[(0,C.jsx)(a,{size:15}),(0,C.jsx)(`span`,{children:`Critic Reviews`})]}),(0,C.jsxs)(`a`,{href:`/`,onClick:e=>z(e,``),className:`fg-endcap-btn secondary`,children:[(0,C.jsx)(x,{size:15}),(0,C.jsx)(`span`,{children:`Discover Home`})]})]})]}),(0,C.jsx)(`style`,{children:`
          .fg-article-root {
            max-width: 1120px;
            margin: 0 auto;
            padding: 12px 0 72px;
          }

          /* Top Navigation Row */
          .fg-top-nav-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            margin-bottom: 18px;
          }
          .fg-breadcrumbs {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 6px;
            font-size: 0.85rem;
            color: var(--text-muted);
          }
          .fg-crumb-link {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            color: var(--text-muted);
            text-decoration: none;
            font-weight: 500;
            transition: color 0.18s ease;
          }
          .fg-crumb-link:hover {
            color: var(--accent-primary);
          }
          .fg-crumb-sep {
            opacity: 0.5;
          }
          .fg-crumb-current {
            color: var(--text-heading);
            font-weight: 600;
          }
          .fg-back-btn {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 8px 14px;
            border-radius: 10px;
            background: var(--bg-surface);
            border: 1px solid var(--border-subtle);
            color: var(--text-main);
            font-size: 0.84rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
          }
          .fg-back-btn:hover {
            border-color: var(--accent-primary);
            color: var(--accent-primary);
            transform: translateX(-2px);
          }

          /* Hero Banner Card */
          .fg-hero-card {
            border-radius: 20px;
            overflow: hidden;
            background: var(--bg-surface);
            border: 1px solid var(--border-subtle);
            box-shadow: var(--shadow-lg);
            margin-bottom: 24px;
          }
          .fg-hero-cover-wrap {
            position: relative;
            width: 100%;
            height: clamp(220px, 34vw, 390px);
            background: #061224;
            overflow: hidden;
          }
          .fg-hero-cover-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          .fg-hero-cover-scrim {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(6, 18, 36, 0.25) 0%, rgba(6, 18, 36, 0.72) 100%);
            pointer-events: none;
          }
          .fg-hero-badges-overlay {
            position: absolute;
            bottom: 18px;
            left: 24px;
            right: 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
          }
          .fg-hero-kicker {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 6px 13px;
            border-radius: 999px;
            background: rgba(6, 18, 36, 0.82);
            border: 1px solid rgba(255, 184, 0, 0.45);
            color: #fbbf24;
            font-size: 0.76rem;
            font-weight: 700;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            backdrop-filter: blur(8px);
          }
          .fg-hero-count-badge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 6px 13px;
            border-radius: 999px;
            background: rgba(2, 132, 199, 0.88);
            color: #ffffff;
            font-size: 0.78rem;
            font-weight: 700;
            backdrop-filter: blur(8px);
          }
          .fg-hero-body {
            padding: 28px 32px 30px;
          }
          .fg-hero-title {
            font-family: var(--font-display);
            font-size: clamp(1.65rem, 3.2vw, 2.55rem);
            font-weight: 800;
            color: var(--text-heading);
            line-height: 1.2;
            letter-spacing: -0.02em;
            margin: 0 0 14px;
          }
          .fg-hero-byline {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
            font-size: 0.88rem;
            color: var(--text-muted);
            padding-bottom: 18px;
            margin-bottom: 18px;
            border-bottom: 1px solid var(--border-subtle);
          }
          .fg-byline-author {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            color: var(--accent-primary);
            text-decoration: none;
          }
          .fg-byline-author:hover {
            text-decoration: underline;
          }
          .fg-byline-item {
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }
          .fg-byline-dot {
            opacity: 0.45;
          }
          .fg-hero-intro p {
            font-size: 1rem;
            line-height: 1.75;
            color: var(--text-main);
            margin: 0 0 12px;
          }
          .fg-hero-intro p:last-child {
            margin-bottom: 0;
          }

          /* Toolbar */
          .fg-toolbar {
            background: var(--bg-surface);
            border: 1px solid var(--border-subtle);
            border-radius: 16px;
            padding: 16px 20px;
            margin-bottom: 24px;
            box-shadow: var(--shadow-sm);
            display: flex;
            flex-direction: column;
            gap: 14px;
          }
          .fg-toolbar-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
          }
          .fg-search-wrap {
            position: relative;
            display: flex;
            align-items: center;
            flex: 1 1 280px;
            max-width: 480px;
            background: var(--bg-surface-elevated);
            border: 1px solid var(--border-subtle);
            border-radius: 11px;
            padding: 0 12px;
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
          }
          .fg-search-wrap:focus-within {
            border-color: var(--accent-primary);
            box-shadow: 0 0 0 3px var(--accent-primary-glow);
          }
          .fg-search-icon {
            color: var(--text-muted);
            margin-right: 8px;
            flex-shrink: 0;
          }
          .fg-search-input {
            width: 100%;
            background: transparent;
            border: none;
            outline: none;
            color: var(--text-main);
            font-size: 0.9rem;
            padding: 10px 0;
          }
          .fg-search-input::placeholder {
            color: var(--text-dim);
          }
          .fg-search-clear {
            background: none;
            border: none;
            color: var(--text-muted);
            cursor: pointer;
            padding: 4px;
            display: inline-flex;
          }
          .fg-sort-wrap {
            display: inline-flex;
            background: var(--bg-surface-elevated);
            border: 1px solid var(--border-subtle);
            border-radius: 10px;
            padding: 3px;
            gap: 4px;
          }
          .fg-sort-btn {
            border: none;
            background: transparent;
            color: var(--text-muted);
            padding: 6px 12px;
            border-radius: 8px;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.18s ease;
          }
          .fg-sort-btn.active {
            background: var(--accent-primary);
            color: #ffffff;
          }
          .fg-lang-chips {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 8px;
          }
          .fg-lang-chip {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 7px 14px;
            border-radius: 999px;
            background: var(--bg-surface-elevated);
            border: 1px solid var(--border-subtle);
            color: var(--text-main);
            font-size: 0.83rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
          }
          .fg-lang-chip:hover {
            border-color: var(--accent-primary);
            color: var(--accent-primary);
          }
          .fg-lang-chip.active {
            background: var(--accent-gold);
            border-color: var(--accent-gold);
            color: #09121e;
            font-weight: 700;
          }
          .fg-lang-chip-count {
            font-size: 0.74rem;
            padding: 1px 7px;
            border-radius: 999px;
            background: rgba(128, 128, 128, 0.18);
          }
          .fg-lang-chip.active .fg-lang-chip-count {
            background: rgba(0, 0, 0, 0.18);
          }

          /* Movie Cards Feed */
          .fg-movies-list {
            display: flex;
            flex-direction: column;
            gap: 22px;
          }
          .fg-movie-card {
            display: grid;
            grid-template-columns: 340px 1fr;
            border-radius: 18px;
            overflow: hidden;
            background: var(--bg-surface);
            border: 1px solid var(--border-subtle);
            box-shadow: var(--shadow-md);
            transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
          }
          .fg-movie-card:hover {
            transform: translateY(-2px);
            border-color: var(--border-focus);
            box-shadow: var(--shadow-lg);
          }
          .fg-movie-media {
            position: relative;
            display: block;
            min-height: 245px;
            background: #061224;
            overflow: hidden;
            text-decoration: none;
          }
          .fg-movie-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.4s ease;
          }
          .fg-movie-card:hover .fg-movie-img {
            transform: scale(1.04);
          }
          .fg-rank-badge {
            position: absolute;
            top: 14px;
            left: 14px;
            z-index: 3;
            padding: 5px 12px;
            border-radius: 10px;
            background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
            color: #09121e;
            font-family: var(--font-display);
            font-size: 0.95rem;
            font-weight: 800;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
          }
          .fg-movie-media-hover {
            position: absolute;
            inset: auto 0 0 0;
            padding: 12px 16px;
            background: linear-gradient(180deg, rgba(6, 18, 36, 0) 0%, rgba(6, 18, 36, 0.92) 100%);
            color: #ffffff;
            font-size: 0.8rem;
            font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: space-between;
            opacity: 0.92;
          }

          .fg-movie-body {
            padding: 22px 26px;
            display: flex;
            flex-direction: column;
            gap: 12px;
          }
          .fg-movie-meta-row {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
          }
          .fg-movie-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }
          .fg-pill {
            display: inline-flex;
            align-items: center;
            padding: 4px 11px;
            border-radius: 999px;
            font-size: 0.76rem;
            font-weight: 600;
          }
          .fg-pill-lang {
            background: rgba(2, 132, 199, 0.14);
            color: var(--accent-primary);
            border: 1px solid rgba(2, 132, 199, 0.28);
          }
          .fg-pill-genre {
            background: var(--bg-surface-elevated);
            color: var(--text-muted);
            border: 1px solid var(--border-subtle);
          }
          .fg-rating-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 5px 12px 5px 7px;
            border-radius: 12px;
            text-decoration: none;
            border: 1px solid rgba(217, 119, 6, 0.35);
            background: rgba(245, 158, 11, 0.12);
            transition: transform 0.18s ease, box-shadow 0.18s ease;
          }
          .fg-rating-badge.safe-watch {
            border-color: rgba(16, 185, 129, 0.35);
            background: rgba(16, 185, 129, 0.12);
          }
          .fg-rating-badge:hover {
            transform: translateY(-1px);
          }
          .fg-cert-icon {
            width: 32px;
            height: 32px;
            object-fit: contain;
            flex-shrink: 0;
          }
          .fg-rating-text {
            display: flex;
            flex-direction: column;
            line-height: 1.15;
          }
          .fg-rating-score {
            font-size: 0.92rem;
            font-weight: 800;
            color: var(--text-heading);
          }
          .fg-rating-label {
            font-size: 0.68rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.3px;
            color: var(--accent-gold);
          }
          .fg-rating-badge.safe-watch .fg-rating-label {
            color: var(--accent-emerald);
          }

          .fg-movie-title {
            font-family: var(--font-display);
            font-size: clamp(1.25rem, 2.2vw, 1.6rem);
            font-weight: 800;
            margin: 0;
            line-height: 1.25;
          }
          .fg-movie-title a {
            color: var(--text-heading);
            text-decoration: none;
            transition: color 0.18s ease;
          }
          .fg-movie-title a:hover {
            color: var(--accent-primary);
          }
          .fg-movie-short {
            font-size: 0.94rem;
            line-height: 1.68;
            color: var(--text-main);
          }
          .fg-short-label {
            font-weight: 700;
            color: var(--accent-gold);
          }

          .fg-movie-footer {
            margin-top: auto;
            padding-top: 14px;
            border-top: 1px solid var(--border-subtle);
            display: flex;
            flex-direction: column;
            gap: 12px;
          }
          .fg-ott-section {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }
          .fg-ott-heading {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-size: 0.78rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.45px;
            color: var(--text-muted);
          }
          .fg-ott-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }
          .fg-ott-btn {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 6px 12px;
            border-radius: 10px;
            background: var(--bg-surface-elevated);
            border: 1px solid var(--border-subtle);
            color: var(--text-main);
            text-decoration: none;
            font-size: 0.8rem;
            font-weight: 600;
            transition: all 0.18s ease;
          }
          .fg-ott-btn:hover {
            border-color: var(--accent-primary);
            color: var(--accent-primary);
            transform: translateY(-1px);
          }
          .fg-ott-icon {
            height: 20px;
            width: auto;
            max-width: 54px;
            object-fit: contain;
            border-radius: 4px;
            background: #ffffff;
            padding: 1px 4px;
          }
          .fg-ott-ext {
            opacity: 0.6;
          }
          .fg-ott-na {
            font-size: 0.82rem;
            color: var(--text-dim);
            font-style: italic;
          }

          .fg-hub-cta {
            align-self: flex-start;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 9px 16px;
            border-radius: 10px;
            background: var(--accent-primary);
            color: #ffffff;
            text-decoration: none;
            font-size: 0.84rem;
            font-weight: 700;
            transition: all 0.2s ease;
          }
          .fg-hub-cta:hover {
            background: var(--accent-primary-hover);
            transform: translateY(-1px);
            box-shadow: var(--shadow-brand);
          }

          .fg-empty-box {
            text-align: center;
            padding: 52px 20px;
            border-radius: 16px;
            background: var(--bg-surface);
            border: 1px solid var(--border-subtle);
            color: var(--text-muted);
          }
          .fg-empty-box h3 {
            color: var(--text-heading);
            margin: 12px 0 6px;
          }
          .fg-reset-btn {
            margin-top: 14px;
            padding: 9px 18px;
            border-radius: 10px;
            border: none;
            background: var(--accent-primary);
            color: #ffffff;
            font-weight: 600;
            cursor: pointer;
          }

          .fg-share-wrap {
            margin-top: 32px;
          }

          /* Bottom Endcap */
          .fg-article-endcap {
            margin-top: 28px;
            padding: 24px 28px;
            border-radius: 18px;
            background: var(--bg-surface);
            border: 1px solid var(--border-subtle);
            box-shadow: var(--shadow-md);
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 18px;
          }
          .fg-endcap-text h3 {
            margin: 0 0 4px;
            font-size: 1.15rem;
            color: var(--text-heading);
          }
          .fg-endcap-text p {
            margin: 0;
            font-size: 0.88rem;
            color: var(--text-muted);
          }
          .fg-endcap-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
          }
          .fg-endcap-btn {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 9px 16px;
            border-radius: 10px;
            text-decoration: none;
            font-size: 0.85rem;
            font-weight: 700;
            transition: all 0.2s ease;
          }
          .fg-endcap-btn.primary {
            background: var(--accent-gold);
            color: #09121e;
          }
          .fg-endcap-btn.primary:hover {
            filter: brightness(1.06);
          }
          .fg-endcap-btn.secondary {
            background: var(--bg-surface-elevated);
            border: 1px solid var(--border-subtle);
            color: var(--text-main);
          }
          .fg-endcap-btn.secondary:hover {
            border-color: var(--accent-primary);
            color: var(--accent-primary);
          }

          /* Responsive */
          @media (max-width: 860px) {
            .fg-movie-card {
              grid-template-columns: 1fr;
            }
            .fg-movie-media {
              aspect-ratio: 16 / 9;
              min-height: 200px;
            }
          }
          @media (max-width: 640px) {
            .fg-hero-body {
              padding: 20px 18px 22px;
            }
            .fg-hero-badges-overlay {
              left: 14px;
              right: 14px;
              bottom: 12px;
            }
            .fg-movie-body {
              padding: 18px 16px;
            }
            .fg-hub-cta {
              width: 100%;
              justify-content: center;
            }
            .fg-lang-chips {
              flex-wrap: nowrap;
              overflow-x: auto;
              padding-bottom: 4px;
              scrollbar-width: none;
            }
            .fg-lang-chips::-webkit-scrollbar {
              display: none;
            }
            .fg-lang-chip {
              flex-shrink: 0;
            }
            .fg-article-endcap {
              padding: 20px 18px;
            }
          }
        `})]})}return(0,C.jsxs)(`div`,{className:`blog-hub-root tab-view animate-fade-in`,children:[(0,C.jsxs)(`div`,{className:`blog-hero-banner glass-panel`,children:[(0,C.jsxs)(`div`,{className:`blog-hero-badge-row`,children:[(0,C.jsxs)(`div`,{className:`badge badge-gold`,children:[(0,C.jsx)(s,{size:14}),(0,C.jsx)(`span`,{children:`OAKSHOW EDITORIAL BLOG & SPECIAL ESSAYS`})]}),(0,C.jsxs)(`span`,{className:`blog-count-pill`,children:[e?.length||0,` Curated Articles`]})]}),(0,C.jsx)(`h1`,{className:`blog-main-heading`,children:`Cinema Perspectives & Editorial Blogs`}),(0,C.jsx)(`p`,{className:`blog-subtext`,children:`In-depth cinema features, director retrospectives, movie recommendations, and reflections on entertainment culture.`}),(0,C.jsxs)(`div`,{className:`blog-controls-row`,children:[(0,C.jsxs)(`div`,{className:`blog-search-box`,children:[(0,C.jsx)(l,{size:16,className:`blog-search-icon`}),(0,C.jsx)(`input`,{type:`text`,placeholder:`Search essays by title, topic, director or author...`,value:D,onChange:e=>O(e.target.value),className:`blog-search-input`}),D&&(0,C.jsx)(`button`,{className:`blog-search-clear`,onClick:()=>O(``),"aria-label":`Clear Search`,children:(0,C.jsx)(h,{size:14})})]}),(0,C.jsx)(`div`,{className:`blog-category-chips`,children:B.map(e=>(0,C.jsx)(`button`,{className:`blog-cat-btn ${k===e?`active`:``}`,onClick:()=>A(e),children:e},e))})]})]}),(0,C.jsx)(`div`,{className:`blogs-grid`,children:V.map(e=>{let t=e.image?e.image.startsWith(`/`)?e.image:`/${e.image}`:`/favicon.png`,n=e.link||e.url||`#`,r=t=>{Array.isArray(e.movies)&&e.movies.length>0&&n&&n!==`#`?z(t,n):n&&n!==`#`?(t&&t.stopPropagation(),window.location.href=n):E(e)};return(0,C.jsxs)(`article`,{className:`blog-card glass-card clickable`,onClick:r,children:[(0,C.jsxs)(`div`,{className:`blog-cover-wrap`,children:[(0,C.jsx)(`a`,{href:n,onClick:r,style:{display:`block`},children:(0,C.jsx)(`img`,{src:t,alt:e.title,className:`blog-cover-img`,loading:`lazy`,onError:e=>{e.target.src=`/favicon.png`}})}),(0,C.jsx)(`div`,{className:`blog-cover-gradient`}),e.category&&(0,C.jsx)(`span`,{className:`blog-category-badge`,children:e.category})]}),(0,C.jsxs)(`div`,{className:`blog-card-content`,children:[(0,C.jsxs)(`div`,{className:`blog-meta-line`,children:[(0,C.jsxs)(`span`,{className:`blog-author`,children:[(0,C.jsx)(y,{size:13,className:`inline-icon`}),` `,e.author]}),(0,C.jsxs)(`span`,{className:`blog-date`,children:[(0,C.jsx)(u,{size:13,className:`inline-icon`}),` `,e.date]})]}),(0,C.jsx)(`a`,{href:n,onClick:r,style:{textDecoration:`none`,color:`inherit`},children:(0,C.jsx)(`h3`,{className:`blog-card-title`,children:e.title})}),(0,C.jsx)(`p`,{className:`blog-excerpt`,children:e.excerpt}),(0,C.jsx)(`div`,{className:`blog-card-footer`,children:(0,C.jsxs)(`a`,{href:n,className:`blog-read-btn`,onClick:r,style:{textDecoration:`none`},children:[(0,C.jsx)(`span`,{children:`Read Full Essay`}),(0,C.jsx)(f,{size:14})]})})]})]},e.id)})}),V.length===0&&(0,C.jsxs)(`div`,{className:`blog-empty-state glass-panel`,children:[(0,C.jsx)(v,{size:42,className:`blog-empty-icon`}),(0,C.jsx)(`h3`,{children:`No essays found`}),(0,C.jsx)(`p`,{children:`Try resetting your search query or selecting a different category.`}),(0,C.jsx)(`button`,{className:`btn btn-secondary`,onClick:()=>{O(``),A(`All`)},children:`Clear Filters`})]}),T&&(0,C.jsx)(`div`,{className:`reader-modal-backdrop animate-fade-in`,onClick:()=>E(null),children:(0,C.jsxs)(`div`,{className:`reader-modal-dialog glass-panel`,onClick:e=>e.stopPropagation(),children:[(0,C.jsx)(`button`,{className:`reader-close-btn`,onClick:()=>E(null),"aria-label":`Close`,children:(0,C.jsx)(h,{size:20})}),(0,C.jsxs)(`div`,{className:`reader-header`,children:[(0,C.jsx)(`span`,{className:`badge badge-gold`,children:T.category}),(0,C.jsx)(`h2`,{className:`reader-title`,children:T.title}),(0,C.jsxs)(`div`,{className:`reader-byline`,children:[(0,C.jsxs)(`span`,{children:[`By `,(0,C.jsx)(`strong`,{children:T.author})]}),(0,C.jsx)(`span`,{className:`reader-dot`,children:`•`}),(0,C.jsxs)(`span`,{children:[(0,C.jsx)(u,{size:13,className:`inline-icon`}),` `,T.date]})]})]}),T.image&&(0,C.jsx)(`div`,{className:`reader-banner-wrap`,children:(0,C.jsx)(`img`,{src:T.image.startsWith(`/`)?T.image:`/${T.image}`,alt:T.title,className:`reader-banner-img`,onError:e=>{e.target.style.display=`none`}})}),(0,C.jsxs)(`div`,{className:`reader-body`,children:[T.excerpt&&(0,C.jsx)(`p`,{className:`reader-lead`,children:T.excerpt}),(0,C.jsx)(`div`,{className:`reader-text`,children:(T.content||``).split(`

`).map((e,t)=>(0,C.jsx)(`p`,{children:e},t))})]}),(0,C.jsxs)(`div`,{className:`reader-footer`,children:[T.link&&(0,C.jsxs)(`a`,{href:T.link.startsWith(`/`)?T.link:`/${T.link}`,className:`btn btn-gold`,style:{textDecoration:`none`,display:`inline-flex`,alignItems:`center`,gap:`6px`},children:[(0,C.jsx)(m,{size:14}),(0,C.jsx)(`span`,{children:`Open Full Legacy Article`})]}),T.authorLink&&t&&(0,C.jsxs)(`button`,{className:`btn btn-secondary`,onClick:()=>{let e=T.authorLink.replace(`#/`,``);E(null),t(e)},children:[(0,C.jsx)(y,{size:14}),(0,C.jsx)(`span`,{children:`View Author / Hub`})]}),(0,C.jsx)(`button`,{className:`btn btn-primary`,onClick:()=>E(null),children:`Close Essay`})]})]})}),(0,C.jsx)(`style`,{children:`
        .blog-hub-root {
          padding-top: 10px;
          padding-bottom: 70px;
        }
        .blog-hero-banner {
          padding: 28px 32px;
          margin: 16px 0 28px;
          border-radius: var(--radius-lg, 16px);
          background: linear-gradient(135deg, rgba(20, 24, 39, 0.85) 0%, rgba(15, 23, 42, 0.8) 100%);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);
        }
        .blog-hero-badge-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 12px;
        }
        .blog-count-pill {
          font-size: 0.78rem;
          font-weight: 700;
          color: #f59e0b;
          background: rgba(245, 158, 11, 0.12);
          border: 1px solid rgba(245, 158, 11, 0.3);
          padding: 4px 12px;
          border-radius: 9999px;
          letter-spacing: 0.3px;
        }
        .blog-main-heading {
          font-size: clamp(1.5rem, 3vw, 2.2rem);
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 10px;
          letter-spacing: -0.02em;
          line-height: 1.25;
        }
        .blog-subtext {
          font-size: 0.95rem;
          color: var(--text-muted, #94a3b8);
          line-height: 1.6;
          max-width: 820px;
          margin-bottom: 20px;
        }
        .blog-controls-row {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .blog-search-box {
          position: relative;
          display: flex;
          align-items: center;
          flex: 1 1 260px;
          max-width: 420px;
          background: rgba(10, 14, 26, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          padding: 0 12px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .blog-search-box:focus-within {
          border-color: #f59e0b;
          box-shadow: 0 0 0 2px rgba(245, 158, 11, 0.2);
        }
        .blog-search-icon {
          color: #94a3b8;
          margin-right: 8px;
          flex-shrink: 0;
        }
        .blog-search-input {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: #ffffff;
          font-size: 0.9rem;
          padding: 10px 0;
        }
        .blog-search-input::placeholder {
          color: #64748b;
        }
        .blog-search-clear {
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .blog-category-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          align-items: center;
        }
        .blog-cat-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #94a3b8;
          padding: 7px 14px;
          border-radius: 8px;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .blog-cat-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }
        .blog-cat-btn.active {
          background: #f59e0b;
          color: #000000;
          border-color: #f59e0b;
          font-weight: 700;
        }

        /* 2. Grid & Cards */
        .blogs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 22px;
          margin-top: 10px;
        }
        .blog-card {
          display: flex;
          flex-direction: column;
          border-radius: 16px;
          overflow: hidden;
          background: rgba(18, 24, 38, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease;
          cursor: pointer;
        }
        .blog-card:hover {
          transform: translateY(-4px);
          border-color: rgba(245, 158, 11, 0.4);
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(245, 158, 11, 0.15);
        }
        .blog-cover-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #0b0f19;
        }
        .blog-cover-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .blog-card:hover .blog-cover-img {
          transform: scale(1.04);
        }
        .blog-cover-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0) 50%, rgba(18, 24, 38, 0.95) 100%);
          pointer-events: none;
        }
        .blog-category-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(10, 14, 26, 0.85);
          color: #fbbf24;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
          backdrop-filter: blur(8px);
          border: 1px solid rgba(251, 191, 36, 0.3);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
        }
        .blog-card-content {
          padding: 18px 20px 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .blog-meta-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.8rem;
          color: #94a3b8;
          margin-bottom: 10px;
        }
        .blog-author, .blog-date {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .blog-card-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: #f1f5f9;
          line-height: 1.4;
          margin: 0 0 10px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .blog-excerpt {
          font-size: 0.88rem;
          color: #94a3b8;
          line-height: 1.55;
          margin-bottom: 16px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }
        .blog-card-footer {
          margin-top: auto;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }
        .blog-read-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #f59e0b;
          transition: gap 0.2s ease, color 0.2s ease;
        }
        .blog-card:hover .blog-read-btn {
          color: #fbbf24;
          gap: 12px;
        }
        .blog-empty-state {
          text-align: center;
          padding: 60px 20px;
          border-radius: 16px;
          margin-top: 20px;
        }
        .blog-empty-icon {
          color: #64748b;
          margin-bottom: 14px;
        }

        /* 3. Reader Modal */
        .reader-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .reader-modal-dialog {
          position: relative;
          width: 100%;
          max-width: 820px;
          max-height: 90vh;
          overflow-y: auto;
          border-radius: 20px;
          background: #0e1320;
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(245, 158, 11, 0.1);
          padding: 32px;
          color: #e2e8f0;
          -webkit-overflow-scrolling: touch;
        }
        .reader-close-btn {
          position: sticky;
          top: 0;
          float: right;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .reader-close-btn:hover {
          background: rgba(239, 68, 68, 0.8);
          transform: rotate(90deg);
        }
        .reader-header {
          margin-bottom: 20px;
          padding-right: 48px;
        }
        .reader-title {
          font-size: clamp(1.4rem, 2.5vw, 2rem);
          font-weight: 800;
          color: #ffffff;
          margin: 12px 0 8px;
          line-height: 1.3;
        }
        .reader-byline {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.88rem;
          color: #94a3b8;
          flex-wrap: wrap;
        }
        .reader-dot {
          color: #64748b;
        }
        .reader-banner-wrap {
          margin: 16px 0 24px;
          border-radius: 12px;
          overflow: hidden;
          background: #000;
          max-height: 360px;
        }
        .reader-banner-img {
          width: 100%;
          height: 100%;
          max-height: 360px;
          object-fit: cover;
          display: block;
        }
        .reader-body {
          margin-bottom: 28px;
        }
        .reader-lead {
          font-size: 1.05rem;
          font-weight: 500;
          line-height: 1.65;
          color: #f8fafc;
          margin-bottom: 18px;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .reader-text p {
          font-size: 0.98rem;
          line-height: 1.75;
          color: #cbd5e1;
          margin-bottom: 16px;
        }
        .reader-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
          padding-top: 18px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          flex-wrap: wrap;
        }

        /* Responsive Mobile Breakpoint */
        @media (max-width: 640px) {
          .blog-hero-banner {
            padding: 20px 16px;
            margin: 10px 0 18px;
          }
          .blog-controls-row {
            flex-direction: column;
            align-items: stretch;
          }
          .blog-search-box {
            max-width: 100%;
          }
          .blog-category-chips {
            overflow-x: auto;
            padding-bottom: 6px;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            flex-wrap: nowrap;
          }
          .blog-category-chips::-webkit-scrollbar {
            display: none;
          }
          .blogs-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .reader-modal-dialog {
            padding: 20px 16px;
            max-height: 94vh;
            border-radius: 16px;
          }
          .reader-header {
            padding-right: 36px;
          }
          .reader-footer {
            flex-direction: column;
            align-items: stretch;
          }
          .reader-footer .btn {
            width: 100%;
            justify-content: center;
          }
        }
      `})]})}export{w as default};