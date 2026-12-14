import{a as e,r as t,t as n}from"./jsx-runtime-BJlj-rJB.js";import{t as r}from"./check-CK_SabCW.js";import{n as i,t as a}from"./ticket-CcTwih5-.js";import{C as o,D as s,E as c,G as l,J as u,K as d,L as f,M as p,N as m,W as h,_ as g,a as _,z as v}from"./index-CJ71LICq.js";var y=e(t(),1),b=n();function x({movies:e=[],onSelectMovie:t,onPlayTrailer:n,onNavigate:x,bookmarks:S=[],onToggleBookmark:C}){let[w,T]=(0,y.useState)(`All`),[E,D]=(0,y.useState)(`All`),[O,k]=(0,y.useState)(`All`),[A,j]=(0,y.useState)(``),[M,N]=(0,y.useState)(`date-asc`),[P,F]=(0,y.useState)(24);(0,y.useEffect)(()=>{window.scrollTo({top:0,left:0,behavior:`instant`})},[]);let I=e=>{if(!e)return 0;if(e.releaseDate){let t=e.releaseDate.replace(/\(.*?\)/g,``).replace(/,/g,`, `).replace(/\s+/g,` `).trim(),n=Date.parse(t);if(!isNaN(n)&&n>0)return n;let r=t.match(/(\d{4})/);if(r)return new Date(parseInt(r[1],10),0,1).getTime()}if(e.year){let t=parseInt(e.year,10);if(!isNaN(t)&&t>0)return new Date(t,0,1).getTime()}return 0},L=e=>{if(!e)return null;let t=e.replace(/\(.*?\)/g,``).replace(/,/g,`, `).replace(/\s+/g,` `).trim(),n=Date.parse(t);if(isNaN(n)||n<=0)return null;let r=n-Date.now();if(r<=0)return`Premieres Soon`;let i=Math.ceil(r/864e5);return i===1?`Premieres Tomorrow`:`${i} Days to Premiere`},R=(0,y.useMemo)(()=>{if(!e||!Array.isArray(e))return[];let t=Date.now(),n=[];return e.filter(e=>{if(!e||!e.title)return!1;if(n.includes(e.id))return!0;let r=(e.status||``).toLowerCase().trim();if(r===`released`)return!1;if(r===`upcoming`)return!0;if(Array.isArray(e.ratings)&&e.ratings.length>0)return!1;let i=I(e);return i>0&&i>t})},[e]),z=(0,y.useMemo)(()=>!R||R.length===0?null:R.find(e=>e.id===`Digger`||e.title&&e.title.toLowerCase()===`digger`)||[...R].sort((e,t)=>(I(e)||1/0)-(I(t)||1/0))[0],[R]),B=(0,y.useMemo)(()=>{let e=new Set;return R.forEach(t=>{t.genre&&t.genre.split(/[,/]/).forEach(t=>{let n=t.trim();n&&e.add(n)})}),[`All`,...Array.from(e).sort()]},[R]),V=(0,y.useMemo)(()=>{let e=new Set;return R.forEach(t=>{if(t.language){let n=t.language.trim();n&&e.add(n)}}),[`All`,...Array.from(e).sort()]},[R]);(0,y.useEffect)(()=>{F(24)},[w,E,O,A,M]);let H=(0,y.useMemo)(()=>[...R.filter(e=>{if(w!==`All`){let t=e.category||``;if(w===`Indian`&&t!==`Indian`||w===`Hollywood`&&t!==`Hollywood`||w===`International`&&t!==`International`)return!1}if(E!==`All`&&!(e.genre||``).toLowerCase().includes(E.toLowerCase())||O!==`All`&&!(e.language||``).toLowerCase().includes(O.toLowerCase()))return!1;if(A.trim()){let t=A.toLowerCase().trim(),n=(e.title||``).toLowerCase(),r=Array.isArray(e.cast)?e.cast.map(e=>typeof e==`string`?e:e.actor).join(` `).toLowerCase():``,i=(e.director||``).toLowerCase(),a=(e.description||e.summary||e.plot||``).toLowerCase();if(!n.includes(t)&&!r.includes(t)&&!i.includes(t)&&!a.includes(t))return!1}return!0})].sort((e,t)=>{let n=e.releaseDate&&e.releaseDate.toLowerCase().includes(`postponed`)?1:0,r=t.releaseDate&&t.releaseDate.toLowerCase().includes(`postponed`)?1:0,i=e=>!e||!e.id?999:e.id===`Digger`?2:999;if(M===`date-asc`){let a=i(e),o=i(t);if(a!==o)return a-o;if(n!==r)return n-r;let s=I(e)||1/0,c=I(t)||1/0;return s===1/0&&c===1/0?0:s-c}if(M===`date-desc`){if(n!==r)return n-r;let i=I(e)||0;return(I(t)||0)-i}return M===`title-asc`?n===r?(e.title||``).localeCompare(t.title||``):n-r:M===`title-desc`?n===r?(t.title||``).localeCompare(e.title||``):n-r:0}),[R,w,E,O,A,M]),U=(0,y.useMemo)(()=>R.filter(e=>e.category===`Hollywood`).length,[R]),W=(0,y.useMemo)(()=>R.filter(e=>e.category===`Indian`).length,[R]),G=()=>{z&&(z.videos&&z.videos.length>0?n(z.videos[0]):n&&n({url:`https://www.youtube.com/watch?v=qORTe1wW3Wg`,title:`${z.title} - Official Trailer`}))},K=z&&S.some(e=>e.id===z.id);return(0,b.jsxs)(`div`,{className:`upcoming-view-root tab-view animate-fade-in container`,children:[(0,b.jsxs)(`div`,{className:`upcoming-header-banner glass-panel`,children:[(0,b.jsxs)(`div`,{className:`upcoming-badge-row`,children:[(0,b.jsxs)(`div`,{className:`badge badge-gold`,children:[(0,b.jsx)(i,{size:14,className:`badge-flame-icon`}),(0,b.jsx)(`span`,{children:`IN THEATERS SOON • OFFICIAL PREMIERES`})]}),(0,b.jsxs)(`span`,{className:`upcoming-verified-tag`,children:[(0,b.jsx)(o,{size:13,className:`text-gold`}),(0,b.jsx)(`span`,{children:`Official OakShow Calendar`})]})]}),(0,b.jsx)(`h1`,{className:`upcoming-main-title`,children:`Upcoming Movies & Premiere Countdown`}),(0,b.jsx)(`p`,{className:`upcoming-subtitle`,children:`Explore confirmed theatrical premieres, upcoming studio blockbusters, advance booking alerts, and official trailers across Hollywood, Indian Cinema, and World Entertainment.`}),(0,b.jsx)(`div`,{className:`upcoming-quick-chips`,children:[{id:`All`,label:`🌐 All Upcoming (${R.length})`},{id:`Hollywood`,label:`🎬 Hollywood (${U})`},{id:`Indian`,label:`🇮🇳 Indian Cinema (${W})`}].map(e=>(0,b.jsx)(`button`,{className:`upcoming-chip ${w===e.id?`upcoming-chip-active`:``}`,onClick:()=>T(e.id),children:e.label},e.id))})]}),z&&(0,b.jsx)(`section`,{className:`upcoming-spotlight-section`,children:(0,b.jsxs)(`div`,{className:`upcoming-spotlight-card`,children:[(0,b.jsx)(`div`,{className:`upcoming-spotlight-bg`,style:{backgroundImage:`url(${z.gallery?.[1]?.src?z.gallery[1].src.startsWith(`/`)?z.gallery[1].src:`/${z.gallery[1].src}`:z.poster?.startsWith(`/`)?z.poster:`/${z.poster}`})`}}),(0,b.jsx)(`div`,{className:`upcoming-spotlight-overlay`}),(0,b.jsxs)(`div`,{className:`upcoming-spotlight-inner`,children:[(0,b.jsx)(`div`,{className:`upcoming-spotlight-media-col`,children:(0,b.jsxs)(`div`,{className:`upcoming-spotlight-poster-wrap`,onClick:()=>t(z.filename?z.filename.replace(/\.html$/,``):`movie/${z.id}`),children:[(0,b.jsx)(`img`,{src:z.poster?.startsWith(`/`)?z.poster:`/${z.poster}`,alt:z.title,className:`upcoming-spotlight-poster`,onError:e=>{e.target.src=`/favicon.png`}}),(0,b.jsxs)(`div`,{className:`upcoming-poster-play-overlay`,onClick:e=>{e.stopPropagation(),G()},children:[(0,b.jsx)(`div`,{className:`upcoming-play-circle`,children:(0,b.jsx)(s,{size:20,className:`fill-current`})}),(0,b.jsx)(`span`,{children:`Watch Trailer`})]}),(0,b.jsxs)(`span`,{className:`upcoming-spotlight-countdown-chip`,children:[(0,b.jsx)(v,{size:12,className:`text-gold`}),(0,b.jsx)(`span`,{children:L(z.releaseDate)||`Premieres Soon`})]})]})}),(0,b.jsxs)(`div`,{className:`upcoming-spotlight-info`,children:[(0,b.jsxs)(`div`,{className:`upcoming-spotlight-meta-top`,children:[(0,b.jsxs)(`span`,{className:`spotlight-prem-badge`,children:[(0,b.jsx)(o,{size:12}),(0,b.jsx)(`span`,{children:`NEXT MAJOR PREMIERE`})]}),(0,b.jsx)(`span`,{className:`spotlight-cat-badge`,children:z.category||`Hollywood`}),z.year&&(0,b.jsxs)(`span`,{className:`upcoming-meta-tag`,children:[`• `,z.year]}),z.duration&&(0,b.jsxs)(`span`,{className:`upcoming-meta-tag`,children:[`• `,z.duration]})]}),(0,b.jsx)(`h2`,{className:`upcoming-spotlight-title`,onClick:()=>t(z.filename?z.filename.replace(/\.html$/,``):`movie/${z.id}`),children:z.title}),(0,b.jsxs)(`div`,{className:`upcoming-spotlight-credits`,children:[z.director&&(0,b.jsxs)(`span`,{className:`upcoming-credit-item`,children:[(0,b.jsx)(`strong`,{children:`Directed by:`}),` `,z.director]}),z.genre&&(0,b.jsxs)(`span`,{className:`upcoming-credit-item`,children:[(0,b.jsx)(`strong`,{children:`Genre:`}),` `,z.genre]})]}),Array.isArray(z.cast)&&z.cast.length>0&&(0,b.jsxs)(`div`,{className:`upcoming-spotlight-cast`,children:[(0,b.jsx)(`span`,{className:`cast-label`,children:`Starring:`}),(0,b.jsx)(`div`,{className:`cast-pills-wrap`,children:z.cast.slice(0,5).map((e,t)=>{let n=typeof e==`string`?e:e.actor;return(0,b.jsx)(`span`,{className:`cast-pill`,children:n},t)})})]}),(0,b.jsx)(`p`,{className:`upcoming-spotlight-desc`,children:z.summary||z.plot||z.description}),(0,b.jsxs)(`div`,{className:`upcoming-spotlight-date-row`,children:[(0,b.jsxs)(`div`,{className:`upcoming-date-box`,children:[(0,b.jsx)(l,{size:18,className:`text-gold`}),(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`span`,{className:`date-sub-label`,children:`Confirmed Theatrical Premiere`}),(0,b.jsx)(`strong`,{className:`date-value`,children:z.releaseDate||`${z.year} TBA`})]})]}),L(z.releaseDate)&&(0,b.jsxs)(`div`,{className:`upcoming-countdown-badge`,children:[(0,b.jsx)(i,{size:15,className:`badge-flame-icon`}),(0,b.jsx)(`span`,{children:L(z.releaseDate)})]})]}),(0,b.jsxs)(`div`,{className:`upcoming-spotlight-actions`,children:[(0,b.jsxs)(`button`,{className:`upcoming-btn-trailer`,onClick:G,title:`Watch Official Theatrical Trailer`,children:[(0,b.jsx)(s,{size:16,className:`fill-current`}),(0,b.jsx)(`span`,{children:`Watch Trailer`})]}),(0,b.jsxs)(`button`,{className:`upcoming-btn-details`,onClick:()=>t(z.filename?z.filename.replace(/\.html$/,``):`movie/${z.id}`),title:`View Full Movie Details, Stills & Cast`,children:[(0,b.jsx)(m,{size:16}),(0,b.jsx)(`span`,{children:`Movie Details`})]}),Array.isArray(z.bookings)&&z.bookings.length>0&&(0,b.jsxs)(`a`,{href:z.bookings[0].url,target:`_blank`,rel:`noopener noreferrer`,className:`upcoming-btn-booking`,title:`Advance Ticket Booking`,children:[(0,b.jsx)(a,{size:16}),(0,b.jsxs)(`span`,{children:[`Book on `,z.bookings[0].provider||`BookMyShow`]})]}),(0,b.jsx)(`button`,{className:`upcoming-bookmark-btn ${K?`bookmarked`:``}`,onClick:()=>C&&C(z),title:K?`Remove from Watchlist`:`Add to Watchlist`,children:K?(0,b.jsx)(r,{size:18,className:`text-emerald`}):(0,b.jsx)(d,{size:18})})]})]})]})]})}),(0,b.jsx)(`div`,{className:`upcoming-filters-bar glass-panel`,children:(0,b.jsxs)(`div`,{className:`upcoming-filters-grid`,children:[(0,b.jsxs)(`div`,{className:`filter-item`,children:[(0,b.jsx)(`label`,{children:`Industry`}),(0,b.jsxs)(`select`,{value:w,onChange:e=>T(e.target.value),children:[(0,b.jsx)(`option`,{value:`All`,children:`All Cinema`}),(0,b.jsxs)(`option`,{value:`Hollywood`,children:[`🎬 Hollywood (`,U,`)`]}),(0,b.jsxs)(`option`,{value:`Indian`,children:[`🇮🇳 Indian Cinema (`,W,`)`]})]})]}),(0,b.jsxs)(`div`,{className:`filter-item`,children:[(0,b.jsx)(`label`,{children:`Genre`}),(0,b.jsx)(`select`,{value:E,onChange:e=>D(e.target.value),children:B.map(e=>(0,b.jsx)(`option`,{value:e,children:e},e))})]}),(0,b.jsxs)(`div`,{className:`filter-item`,children:[(0,b.jsx)(`label`,{children:`Language`}),(0,b.jsx)(`select`,{value:O,onChange:e=>k(e.target.value),children:V.map(e=>(0,b.jsx)(`option`,{value:e,children:e},e))})]}),(0,b.jsxs)(`div`,{className:`filter-item`,children:[(0,b.jsx)(`label`,{children:`Sort By`}),(0,b.jsxs)(`select`,{value:M,onChange:e=>N(e.target.value),children:[(0,b.jsx)(`option`,{value:`date-asc`,children:`Premiere Date (Soonest First)`}),(0,b.jsx)(`option`,{value:`date-desc`,children:`Premiere Date (Furthest First)`}),(0,b.jsx)(`option`,{value:`title-asc`,children:`Movie Title (A to Z)`}),(0,b.jsx)(`option`,{value:`title-desc`,children:`Movie Title (Z to A)`})]})]}),(0,b.jsxs)(`div`,{className:`filter-item upcoming-search-item`,children:[(0,b.jsx)(`label`,{children:`Search Upcoming`}),(0,b.jsxs)(`div`,{className:`cal-search-input-wrap`,children:[(0,b.jsx)(c,{size:16,className:`text-muted`}),(0,b.jsx)(`input`,{type:`text`,placeholder:`Title, actor, director...`,value:A,onChange:e=>j(e.target.value),className:`cal-search-input`}),A&&(0,b.jsx)(`button`,{type:`button`,className:`cal-search-clear`,onClick:()=>j(``),title:`Clear Search`,children:(0,b.jsx)(g,{size:14})})]})]})]})}),(0,b.jsxs)(`div`,{className:`upcoming-results-meta`,children:[(0,b.jsxs)(`div`,{className:`results-count-group`,children:[(0,b.jsx)(v,{size:16,className:`text-gold`}),(0,b.jsxs)(`span`,{className:`results-count-text`,children:[`Showing `,(0,b.jsx)(`strong`,{children:H.length}),` upcoming `,H.length===1?`theatrical release`:`theatrical releases`]})]}),(w!==`All`||E!==`All`||O!==`All`||A)&&(0,b.jsx)(`button`,{className:`clear-all-filters-btn`,onClick:()=>{T(`All`),D(`All`),k(`All`),j(``)},children:`Reset Filters`})]}),H.length>0?(0,b.jsx)(`div`,{className:`upcoming-movies-grid`,children:H.slice(0,P).map(e=>(0,b.jsxs)(`div`,{className:`upcoming-card-wrapper`,children:[(0,b.jsx)(_,{movie:e,onSelect:e=>t(e.filename?e.filename.replace(/\.html$/,``):`movie/${e.id}`),onPlayTrailer:n,isBookmarked:S.some(t=>t.id===e.id),onToggleBookmark:C}),(0,b.jsxs)(`div`,{className:`upcoming-card-info-strip`,children:[(0,b.jsxs)(`span`,{className:`upcoming-date-badge`,children:[(0,b.jsx)(l,{size:13,className:`text-gold`}),(0,b.jsx)(`span`,{children:e.releaseDate||`${e.year} TBA`})]}),Array.isArray(e.bookings)&&e.bookings.length>0&&(0,b.jsxs)(`span`,{className:`upcoming-booking-chip`,title:`Advance Tickets Open`,children:[(0,b.jsx)(a,{size:11}),(0,b.jsx)(`span`,{children:`Booking Open`})]})]})]},e.id))}):(0,b.jsxs)(`div`,{className:`empty-catalog glass-panel`,children:[(0,b.jsx)(f,{size:44,className:`text-muted mb-2`}),(0,b.jsx)(`h3`,{children:`No Upcoming Movies Found`}),(0,b.jsx)(`p`,{children:`No upcoming movies matched your selected filters or search query.`}),(0,b.jsx)(`button`,{className:`btn btn-primary mt-3`,onClick:()=>{T(`All`),D(`All`),k(`All`),j(``)},children:`Show All Upcoming Movies`})]}),P<H.length&&(0,b.jsx)(`div`,{className:`load-more-wrap`,children:(0,b.jsxs)(`button`,{className:`btn btn-secondary load-more-btn`,onClick:()=>F(e=>e+24),children:[(0,b.jsxs)(`span`,{children:[`Load More Upcoming Movies (`,H.length-P,` remaining)`]}),(0,b.jsx)(h,{size:16})]})}),(0,b.jsxs)(`section`,{className:`upcoming-notice-section glass-panel`,children:[(0,b.jsxs)(`div`,{className:`upcoming-notice-content`,children:[(0,b.jsx)(`div`,{className:`upcoming-notice-icon-wrap`,children:(0,b.jsx)(p,{size:24,className:`text-cyan`})}),(0,b.jsxs)(`div`,{className:`upcoming-notice-text`,children:[(0,b.jsx)(`h4`,{children:`Looking for Movies Already in Theaters or on OTT?`}),(0,b.jsxs)(`p`,{children:[`Films that have premiered (including 2026 releases like `,(0,b.jsx)(`em`,{children:`I'm Game`}),`, `,(0,b.jsx)(`em`,{children:`Gail Daughtry`}),`, and `,(0,b.jsx)(`em`,{children:`Devadas & Chandra`}),`) are archived in our full `,(0,b.jsx)(`strong`,{children:`Cinema Release Calendars`}),` and verified `,(0,b.jsx)(`strong`,{children:`Editorial Critic Reviews`}),`.`]})]})]}),(0,b.jsxs)(`div`,{className:`upcoming-notice-links`,children:[(0,b.jsxs)(`button`,{className:`btn btn-secondary btn-sm`,onClick:()=>x?x(`releases`):null,children:[(0,b.jsx)(`span`,{children:`Browse Release Calendars`}),(0,b.jsx)(u,{size:14})]}),(0,b.jsxs)(`button`,{className:`btn btn-secondary btn-sm`,onClick:()=>x?x(`reviews`):null,children:[(0,b.jsx)(`span`,{children:`Verified Ratings & Reviews`}),(0,b.jsx)(u,{size:14})]})]})]}),(0,b.jsx)(`style`,{children:`
        .upcoming-view-root {
          padding-top: 10px;
          padding-bottom: 70px;
        }
        .badge-flame-icon {
          color: #ef4444;
          animation: flamePulse 1.8s infinite ease-in-out;
        }
        @keyframes flamePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.15); }
        }

        /* 1. Header Banner */
        .upcoming-header-banner {
          padding: 24px 28px;
          margin: 16px 0 24px;
          border-radius: var(--radius-lg, 16px);
          background: var(--bg-surface, rgba(15, 23, 42, 0.65));
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .upcoming-badge-row {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 8px;
        }
        .upcoming-verified-tag {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted, #94a3b8);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .upcoming-main-title {
          font-size: clamp(1.4rem, 3vw, 2rem);
          font-weight: 800;
          color: var(--text-heading, #ffffff);
          margin: 4px 0 8px;
          letter-spacing: -0.02em;
        }
        .upcoming-subtitle {
          font-size: 0.92rem;
          color: var(--text-muted, #94a3b8);
          line-height: 1.55;
          max-width: 860px;
          margin-bottom: 16px;
        }
        .upcoming-quick-chips {
          display: flex;
          align-items: center;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 4px;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }
        .upcoming-quick-chips::-webkit-scrollbar {
          display: none;
        }
        .upcoming-chip {
          padding: 8px 16px;
          border-radius: 9999px;
          font-size: 0.85rem;
          font-weight: 600;
          background: var(--bg-surface-elevated, rgba(255, 255, 255, 0.05));
          color: var(--text-secondary, #cbd5e1);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s ease;
        }
        .upcoming-chip:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: var(--accent-gold, #f59e0b);
          color: #ffffff;
        }
        .upcoming-chip-active {
          background: var(--accent-gold, #f59e0b) !important;
          color: #0f172a !important;
          border-color: var(--accent-gold, #f59e0b) !important;
          font-weight: 700 !important;
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.25);
        }

        /* 2. Spotlight Hero Card */
        .upcoming-spotlight-section {
          margin-bottom: 24px;
        }
        .upcoming-spotlight-card {
          position: relative;
          border-radius: var(--radius-lg, 16px);
          overflow: hidden;
          background: linear-gradient(140deg, #111827 0%, #0b0f19 100%);
          border: 1px solid rgba(245, 158, 11, 0.35);
          box-shadow: 0 16px 40px -10px rgba(0, 0, 0, 0.6), 0 0 28px rgba(245, 158, 11, 0.09);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        [data-theme="light"] .upcoming-spotlight-card {
          background: linear-gradient(140deg, #f1f5f9 0%, #e2e8f0 100%);
          border: 1px solid rgba(245, 158, 11, 0.35);
          box-shadow: 0 12px 36px rgba(15, 23, 42, 0.08), 0 0 24px rgba(245, 158, 11, 0.12);
        }
        .upcoming-spotlight-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center 25%;
          opacity: 0.55;
          transform: scale(1.02);
          transition: transform 0.6s ease;
        }
        [data-theme="light"] .upcoming-spotlight-bg {
          opacity: 0.35;
          filter: brightness(0.90) contrast(1.02);
        }
        .upcoming-spotlight-card:hover .upcoming-spotlight-bg {
          transform: scale(1.05);
        }
        .upcoming-spotlight-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.82) 0%, rgba(15, 23, 42, 0.60) 55%, rgba(15, 23, 42, 0.28) 100%);
        }
        [data-theme="light"] .upcoming-spotlight-overlay {
          background: linear-gradient(135deg, rgba(241, 245, 249, 0.90) 0%, rgba(241, 245, 249, 0.72) 55%, rgba(241, 245, 249, 0.38) 100%);
        }
        .upcoming-spotlight-inner {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 32px;
          padding: 32px;
          align-items: start;
        }
        .upcoming-spotlight-media-col {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .upcoming-spotlight-poster-wrap {
          width: 100%;
          position: relative;
          border-radius: var(--radius-md, 14px);
          overflow: hidden;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.14);
          cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .upcoming-spotlight-poster-wrap:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 38px rgba(0, 0, 0, 0.65);
        }
        .upcoming-spotlight-poster {
          width: 100%;
          aspect-ratio: 2/3;
          object-fit: cover;
          display: block;
        }
        .upcoming-poster-play-overlay {
          position: absolute;
          inset: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(3px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          opacity: 0;
          color: #ffffff;
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          transition: opacity 0.25s ease;
        }
        .upcoming-spotlight-poster-wrap:hover .upcoming-poster-play-overlay {
          opacity: 1;
        }
        .upcoming-play-circle {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: #0b0f19;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-left: 3px;
          box-shadow: 0 4px 16px rgba(245, 158, 11, 0.55);
          transition: transform 0.2s ease;
        }
        .upcoming-spotlight-poster-wrap:hover .upcoming-play-circle {
          transform: scale(1.1);
        }
        .upcoming-spotlight-countdown-chip {
          position: absolute;
          bottom: 10px;
          left: 10px;
          right: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          background: rgba(15, 23, 42, 0.92);
          backdrop-filter: blur(8px);
          color: #fbbf24;
          font-size: 0.74rem;
          font-weight: 800;
          padding: 6px 10px;
          border-radius: 8px;
          border: 1px solid rgba(245, 158, 11, 0.4);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
        }
        [data-theme="light"] .upcoming-spotlight-countdown-chip {
          background: rgba(241, 245, 249, 0.95);
          color: #92400e;
          border: 1px solid rgba(217, 119, 6, 0.35);
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
        }
        .upcoming-spotlight-info {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .upcoming-spotlight-meta-top {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .spotlight-prem-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: linear-gradient(135deg, rgba(245, 158, 11, 0.25) 0%, rgba(217, 119, 6, 0.25) 100%);
          border: 1px solid rgba(245, 158, 11, 0.6);
          color: #fbbf24;
          padding: 5px 12px;
          border-radius: 6px;
          font-size: 0.74rem;
          font-weight: 800;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          box-shadow: 0 0 16px rgba(245, 158, 11, 0.2);
        }
        [data-theme="light"] .spotlight-prem-badge {
          background: linear-gradient(135deg, rgba(245, 158, 11, 0.16) 0%, rgba(217, 119, 6, 0.16) 100%);
          color: #b45309;
          border-color: rgba(245, 158, 11, 0.6);
        }
        .spotlight-cat-badge {
          background: rgba(239, 68, 68, 0.2);
          border: 1px solid rgba(239, 68, 68, 0.5);
          color: #f87171;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 0.74rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        [data-theme="light"] .spotlight-cat-badge {
          background: rgba(239, 68, 68, 0.12);
          color: #dc2626;
          border-color: rgba(239, 68, 68, 0.4);
        }
        .upcoming-meta-tag {
          font-size: 0.84rem;
          font-weight: 700;
          color: var(--text-muted, #94a3b8);
        }
        .upcoming-spotlight-title {
          font-size: clamp(1.8rem, 3.5vw, 2.6rem);
          font-weight: 900;
          color: var(--text-heading, #ffffff);
          margin: 0;
          line-height: 1.15;
          letter-spacing: -0.02em;
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .upcoming-spotlight-title:hover {
          color: #f59e0b;
        }
        .upcoming-spotlight-credits {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          font-size: 0.88rem;
          color: var(--text-secondary, #cbd5e1);
        }
        [data-theme="light"] .upcoming-spotlight-title {
          color: #0f172a !important;
        }
        [data-theme="light"] .upcoming-spotlight-credits {
          color: #334155 !important;
        }
        [data-theme="light"] .upcoming-credit-item strong {
          color: #64748b !important;
        }
        .upcoming-credit-item strong {
          color: var(--text-muted, #94a3b8);
          margin-right: 5px;
          font-weight: 700;
        }
        .upcoming-spotlight-cast {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          font-size: 0.84rem;
        }
        .cast-label {
          color: var(--text-muted, #94a3b8);
          font-weight: 800;
          text-transform: uppercase;
          font-size: 0.72rem;
          letter-spacing: 0.6px;
        }
        .cast-pills-wrap {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }
        .cast-pill {
          background: rgba(255, 255, 255, 0.08);
          color: var(--text-heading, #f1f5f9);
          padding: 3px 10px;
          border-radius: 6px;
          font-size: 0.78rem;
          font-weight: 600;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        [data-theme="light"] .cast-pill {
          background: rgba(15, 23, 42, 0.05);
          color: #1e293b;
          border-color: rgba(15, 23, 42, 0.1);
        }
        .upcoming-spotlight-desc {
          font-size: 0.9rem;
          color: var(--text-muted, #94a3b8);
          line-height: 1.6;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .upcoming-spotlight-date-row {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          margin-top: 2px;
        }
        .upcoming-date-box {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: linear-gradient(135deg, rgba(245, 158, 11, 0.09) 0%, rgba(255, 255, 255, 0.03) 100%);
          border: 1px solid rgba(245, 158, 11, 0.38);
          padding: 10px 18px;
          border-radius: var(--radius-md, 12px);
          box-shadow: inset 0 0 14px rgba(245, 158, 11, 0.06);
        }
        [data-theme="light"] .upcoming-date-box {
          background: linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, #ffffff 100%);
          border-color: rgba(245, 158, 11, 0.45);
        }
        .date-sub-label {
          display: block;
          font-size: 0.68rem;
          text-transform: uppercase;
          color: var(--text-muted, #94a3b8);
          font-weight: 800;
          letter-spacing: 0.5px;
        }
        .date-value {
          display: block;
          font-size: 0.98rem;
          color: var(--text-heading, #ffffff);
          font-weight: 800;
        }
        .upcoming-countdown-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: linear-gradient(135deg, rgba(239, 68, 68, 0.24) 0%, rgba(249, 115, 22, 0.24) 100%);
          color: #fca5a5;
          border: 1px solid rgba(239, 68, 68, 0.55);
          padding: 10px 18px;
          border-radius: var(--radius-md, 12px);
          font-weight: 800;
          font-size: 0.9rem;
          box-shadow: 0 0 18px rgba(239, 68, 68, 0.2);
        }
        [data-theme="light"] .upcoming-countdown-badge {
          background: linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(249, 115, 22, 0.15) 100%);
          color: #b91c1c;
          border-color: rgba(239, 68, 68, 0.4);
        }
        .upcoming-spotlight-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 6px;
        }
        .upcoming-btn-trailer {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 22px;
          font-size: 0.92rem;
          font-weight: 800;
          border-radius: var(--radius-md, 10px);
          background: linear-gradient(135deg, #f59e0b 0%, #eab308 100%);
          color: #0b0f19 !important;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 18px rgba(245, 158, 11, 0.4);
          transition: all 0.2s ease;
        }
        .upcoming-btn-trailer:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 26px rgba(245, 158, 11, 0.6);
        }
        .upcoming-btn-details {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          font-size: 0.92rem;
          font-weight: 700;
          border-radius: var(--radius-md, 10px);
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: var(--text-heading, #f8fafc);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        [data-theme="light"] .upcoming-btn-details {
          background: #ffffff;
          border-color: rgba(15, 23, 42, 0.18);
          color: #0f172a;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
        }
        .upcoming-btn-details:hover {
          background: rgba(255, 255, 255, 0.16);
          border-color: rgba(255, 255, 255, 0.35);
          transform: translateY(-2px);
        }
        .upcoming-btn-booking {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          font-size: 0.92rem;
          font-weight: 800;
          border-radius: var(--radius-md, 10px);
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.24) 0%, rgba(5, 150, 105, 0.24) 100%);
          border: 1px solid #10b981;
          color: #34d399 !important;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        [data-theme="light"] .upcoming-btn-booking {
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.18) 0%, rgba(5, 150, 105, 0.18) 100%);
          color: #047857 !important;
        }
        .upcoming-btn-booking:hover {
          background: #10b981;
          color: #0b0f19 !important;
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(16, 185, 129, 0.4);
        }
        .upcoming-bookmark-btn {
          width: 44px;
          height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.18);
          color: var(--text-secondary, #cbd5e1);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        [data-theme="light"] .upcoming-bookmark-btn {
          background: #ffffff;
          border-color: rgba(15, 23, 42, 0.18);
          color: #64748b;
        }
        .upcoming-bookmark-btn:hover {
          background: rgba(255, 255, 255, 0.18);
          color: #ffffff;
          transform: scale(1.06);
        }
        .upcoming-bookmark-btn.bookmarked {
          background: rgba(16, 185, 129, 0.25);
          border-color: #10b981;
          color: #34d399;
        }

        /* 3. Filters Bar */
        .upcoming-filters-bar {
          padding: 16px 20px;
          margin-bottom: 20px;
          border-radius: var(--radius-lg, 16px);
          background: var(--bg-surface, rgba(15, 23, 42, 0.65));
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          box-shadow: var(--shadow-sm, 0 4px 12px rgba(0, 0, 0, 0.15));
        }
        .upcoming-filters-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr) 1.5fr;
          gap: 14px;
          align-items: end;
        }
        .upcoming-filters-bar .filter-item label {
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          color: var(--text-muted, #94a3b8);
          margin-bottom: 6px;
        }
        .upcoming-filters-bar select,
        .upcoming-filters-bar .cal-search-input {
          width: 100%;
          padding: 10px 14px;
          border-radius: var(--radius-md, 10px);
          background: var(--bg-surface-elevated, rgba(255, 255, 255, 0.05));
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
          color: var(--text-heading, #ffffff);
          font-size: 0.88rem;
          font-weight: 600;
          outline: none;
          transition: all 0.2s ease;
        }
        .upcoming-filters-bar select:focus,
        .upcoming-filters-bar select:hover,
        .upcoming-filters-bar .cal-search-input:focus {
          border-color: var(--accent-gold, #f59e0b);
          box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.15);
        }
        .cal-search-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .cal-search-input-wrap svg.text-muted {
          position: absolute;
          left: 12px;
          pointer-events: none;
        }
        .cal-search-input-wrap input {
          padding-left: 36px !important;
          padding-right: 32px !important;
        }
        .cal-search-clear {
          position: absolute;
          right: 10px;
          background: transparent;
          border: none;
          color: var(--text-muted, #94a3b8);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* 4. Results Meta */
        .upcoming-results-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          padding: 0 4px;
        }
        .results-count-group {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
          color: var(--text-secondary, #cbd5e1);
        }
        .results-count-group strong {
          color: var(--text-heading, #ffffff);
        }
        .clear-all-filters-btn {
          background: transparent;
          border: none;
          color: var(--accent-red, #ef4444);
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          text-decoration: underline;
        }

        /* 5. Responsive Grid */
        .upcoming-movies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
        }
        .upcoming-card-wrapper {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .upcoming-card-info-strip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 2px 4px;
          gap: 8px;
        }
        .upcoming-date-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--text-secondary, #cbd5e1);
          font-weight: 700;
          font-size: 0.8rem;
        }
        .upcoming-booking-chip {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.3);
          padding: 2px 7px;
          border-radius: 4px;
          font-weight: 700;
          font-size: 0.7rem;
        }

        /* 6. Notice Section */
        .upcoming-notice-section {
          margin-top: 36px;
          padding: 24px 28px;
          border-radius: var(--radius-lg, 16px);
          background: var(--bg-surface, rgba(15, 23, 42, 0.65));
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }
        .upcoming-notice-content {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          max-width: 700px;
        }
        .upcoming-notice-icon-wrap {
          padding: 10px;
          border-radius: 10px;
          background: rgba(6, 182, 212, 0.12);
          border: 1px solid rgba(6, 182, 212, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .upcoming-notice-text h4 {
          margin: 0 0 6px;
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--text-heading, #ffffff);
        }
        .upcoming-notice-text p {
          margin: 0;
          font-size: 0.86rem;
          color: var(--text-muted, #94a3b8);
          line-height: 1.5;
        }
        .upcoming-notice-links {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        /* 7. Mobile & Tablet Responsive Queries */
        @media (max-width: 992px) {
          .upcoming-spotlight-inner {
            grid-template-columns: 200px 1fr;
            gap: 22px;
            padding: 24px;
          }
          .upcoming-spotlight-title {
            font-size: 1.85rem;
          }
          .upcoming-filters-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .upcoming-search-item {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 640px) {
          .upcoming-view-root {
            padding-left: 12px;
            padding-right: 12px;
          }
          .upcoming-header-banner {
            padding: 16px;
            margin-top: 10px;
            margin-bottom: 16px;
          }
          .upcoming-spotlight-card {
            border-radius: var(--radius-md, 14px);
          }
          .upcoming-spotlight-inner {
            display: flex;
            flex-direction: column;
            padding: 16px;
            gap: 14px;
            align-items: stretch;
            text-align: left;
          }
          .upcoming-spotlight-media-col {
            display: flex;
            flex-direction: row;
            align-items: center;
            gap: 14px;
          }
          .upcoming-spotlight-poster-wrap {
            width: 110px;
            flex-shrink: 0;
            border-radius: 10px;
          }
          .upcoming-spotlight-poster {
            aspect-ratio: 2/3;
          }
          .upcoming-spotlight-title {
            font-size: 1.45rem;
            line-height: 1.2;
          }
          .upcoming-spotlight-desc {
            font-size: 0.84rem;
            -webkit-line-clamp: 3;
          }
          .upcoming-spotlight-date-row {
            flex-direction: column;
            align-items: stretch;
            gap: 8px;
          }
          .upcoming-date-box,
          .upcoming-countdown-badge {
            width: 100%;
            justify-content: flex-start;
            padding: 9px 12px;
          }
          .upcoming-spotlight-actions {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
            width: 100%;
          }
          .upcoming-btn-trailer,
          .upcoming-btn-details {
            width: 100%;
            justify-content: center;
            padding: 11px 12px;
            font-size: 0.86rem;
          }
          .upcoming-btn-booking {
            grid-column: 1 / -1;
            width: 100%;
            justify-content: center;
            padding: 11px 14px;
            font-size: 0.86rem;
          }
          .upcoming-bookmark-btn {
            grid-column: 1 / -1;
            width: 100%;
            border-radius: 10px;
            height: 40px;
          }
          .upcoming-filters-bar {
            padding: 14px 12px;
            border-radius: var(--radius-md, 12px);
          }
          .upcoming-filters-grid {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }
          .upcoming-search-item {
            grid-column: 1 / -1;
          }
          .upcoming-movies-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 10px !important;
          }
          .upcoming-notice-section {
            padding: 18px 16px;
            flex-direction: column;
            align-items: stretch;
          }
          .upcoming-notice-links {
            width: 100%;
            flex-direction: column;
          }
          .upcoming-notice-links .btn {
            width: 100%;
            justify-content: center;
          }
        }
      `})]})}export{x as default};