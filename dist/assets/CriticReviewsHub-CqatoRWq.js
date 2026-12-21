import{a as e,r as t,t as n}from"./jsx-runtime-BJlj-rJB.js";import{t as r}from"./award-CAIE7yWD.js";import{t as i}from"./users-B03tHirw.js";import{E as a,G as o,H as s,J as c,L as l,R as u,U as d,_ as f,g as p,m,q as h,v as g}from"./index-B0Xns4qr.js";import _ from"./critics-4cnQKOgv.js";var v=e(t(),1),y=n(),b=10;function x({reviews:e,onNavigate:t,onSelectCritic:n}){let[x,S]=(0,v.useState)(`all-reviews`),[C,w]=(0,v.useState)(`All`),[T,E]=(0,v.useState)(`All`),[D,O]=(0,v.useState)(`date-desc`),[k,A]=(0,v.useState)(``),[j,M]=(0,v.useState)(1),[N,P]=(0,v.useState)(null),F=(0,v.useMemo)(()=>_?_.map(e=>e.name):[],[]),I=(0,v.useMemo)(()=>e?e.filter(e=>{let t=p(e.score==null?e.remark:e.score),n=C===`All`||e.remark===C||t.shortLabel===C||t.title===C||t.key===C,r=T===`All`||e.author===T,i=!k.trim()||e.title?.toLowerCase().includes(k.toLowerCase())||e.author?.toLowerCase().includes(k.toLowerCase())||e.targetTitle?.toLowerCase().includes(k.toLowerCase())||e.fullReview?.toLowerCase().includes(k.toLowerCase());return n&&r&&i}).sort((e,t)=>{let n=e=>{if(!e)return 0;let t=e.split(`-`);return t.length===3?new Date(t[2],t[1]-1,t[0]).getTime():new Date(e).getTime()||0},r=e.timestamp||n(e.date),i=t.timestamp||n(t.date);return D===`date-desc`?i-r:D===`date-asc`?r-i:D===`rating-desc`?(t.score||0)-(e.score||0):D===`rating-asc`?(e.score||0)-(t.score||0):D===`title-desc`?(t.targetTitle||t.title||``).localeCompare(t.targetTitle||t.title||``):D===`title-asc`?(e.targetTitle||e.title||``).localeCompare(t.targetTitle||t.title||``):0}):[],[e,C,T,D,k]);(0,v.useEffect)(()=>{M(1)},[C,T,D,k]);let L=Math.max(1,Math.ceil(I.length/b)),R=(0,v.useMemo)(()=>{let e=(j-1)*b;return I.slice(e,e+b)},[I,j]),z=e=>{e<1||e>L||(M(e),window.scrollTo({top:400,behavior:`smooth`}))},B=(e,n)=>{let r=e||n?.replace(`.html`,``).replace(/^\/+/,``);r&&t&&t(`movie/${r}`)},V=e=>{let r=_.find(t=>t.name.toLowerCase()===e?.toLowerCase()||t.id===e);r&&(n?n(r):t&&t(`critic/${r.id}`))},H=e=>{if(!e)return`#`;if(e.link){let t=e.link.replace(/^\/+/,``);return`/${t.endsWith(`.html`)?t:`${t}.html`}`}return e.id?`/${e.id}.html`:e.movieId?`/${e.movieId}.html`:e.targetId?`/${e.targetId}.html`:`#`},U=(e,n)=>{if(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.button===1)return;e.preventDefault(),e.stopPropagation()}let r=n.id||(n.link?n.link.replace(`.html`,``):n.targetId);r&&t?t(r):n.targetId&&t&&t(`movie/${n.targetId}`)};return(0,y.jsxs)(`div`,{className:`container critic-hub-root animate-fade-in`,children:[(0,y.jsxs)(`div`,{className:`catalog-header-banner glass-panel`,children:[(0,y.jsxs)(`div`,{className:`badge badge-gold`,children:[(0,y.jsx)(r,{size:14}),`VERIFIED CRITIC OPINIONS`]}),(0,y.jsx)(`h2`,{className:`catalog-main-title`,children:`OakShow Editorial & Critic Reviews`}),(0,y.jsx)(`p`,{className:`catalog-subtitle`,children:`Unbiased, in-depth film criticism, legacy ratings, and certified recommendations by OakShow reviewers.`})]}),(0,y.jsxs)(`div`,{className:`critic-hub-actions-bar glass-panel`,style:{padding:`16px 24px`,marginBottom:`24px`,borderRadius:`16px`},children:[(0,y.jsxs)(`div`,{className:`critic-hub-tabs-row`,children:[(0,y.jsxs)(`button`,{className:`critic-hub-tab-btn ${x===`all-reviews`?`active`:``}`,onClick:()=>S(`all-reviews`),children:[(0,y.jsx)(h,{size:16}),(0,y.jsxs)(`span`,{children:[`All Published Reviews (`,e?.length||0,`)`]})]}),(0,y.jsxs)(`button`,{className:`critic-hub-tab-btn ${x===`critics`?`active`:``}`,onClick:()=>S(`critics`),children:[(0,y.jsx)(i,{size:16}),(0,y.jsxs)(`span`,{children:[`Meet Our Critics (`,_.length,`)`]})]})]}),(0,y.jsxs)(`button`,{className:`btn btn-secondary remarks-guide-btn`,onClick:()=>t(`remarks`),title:`Learn about OakShow's 4 Official Verdict Remarks`,children:[(0,y.jsx)(r,{size:16,className:`text-gold`}),(0,y.jsx)(`span`,{children:`OakShow Remarks Guide`})]})]}),x===`critics`&&(0,y.jsxs)(`div`,{className:`critics-profiles-view animate-fade-in`,children:[(0,y.jsxs)(`div`,{className:`section-header-row mb-3`,children:[(0,y.jsxs)(`div`,{className:`section-title-wrap`,children:[(0,y.jsx)(i,{size:20,className:`text-gold`}),(0,y.jsx)(`h2`,{children:`OakShow Film Critics & Editorial Panel`})]}),(0,y.jsx)(`span`,{className:`section-hint`,children:`Click on any critic profile to view their biography and all reviews organized by publication date`})]}),(0,y.jsx)(`div`,{className:`critics-grid`,children:_.map(t=>{let n=t.avatar?t.avatar.startsWith(`/`)?t.avatar:`/${t.avatar}`:`/favicon.png`,r=e?.filter(e=>e.criticId===t.id||e.author===t.name).length||0;return(0,y.jsxs)(`div`,{className:`critic-profile-card glass-card`,onClick:()=>V(t.id),children:[(0,y.jsx)(`div`,{className:`c-card-avatar-wrap`,children:(0,y.jsx)(`img`,{src:n,alt:t.name,className:`c-card-avatar`,onError:e=>{e.target.src=`/favicon.png`}})}),(0,y.jsxs)(`div`,{className:`c-card-info`,children:[(0,y.jsx)(`h3`,{className:`c-card-name`,children:t.name}),(0,y.jsx)(`span`,{className:`c-card-desig`,children:t.designation}),(0,y.jsx)(`span`,{className:`c-card-loc`,children:t.location}),(0,y.jsx)(`p`,{className:`c-card-bio-snippet`,children:t.bio}),(0,y.jsxs)(`div`,{className:`c-card-meta-row`,children:[(0,y.jsxs)(`span`,{className:`c-card-pill`,children:[(0,y.jsx)(`strong`,{children:r}),` Reviews`]}),(0,y.jsxs)(`span`,{className:`c-card-pill pill-gold`,children:[`⭐ `,(0,y.jsx)(`strong`,{children:t.avgRating}),` Avg`]})]}),(0,y.jsxs)(`button`,{className:`c-card-view-btn`,onClick:e=>{e.stopPropagation(),V(t.id)},children:[(0,y.jsx)(`span`,{children:`View Profile & Reviews`}),(0,y.jsx)(c,{size:14})]})]})]},t.id)})})]}),x===`all-reviews`&&(0,y.jsxs)(`div`,{className:`reviews-feed-view animate-fade-in`,children:[(0,y.jsxs)(`div`,{className:`glass-panel`,style:{marginBottom:`24px`,padding:`24px 32px`,borderRadius:`20px`,display:`flex`,flexDirection:`column`,gap:`24px`},children:[(0,y.jsxs)(`div`,{className:`critic-search-wrap`,style:{margin:0},children:[(0,y.jsx)(a,{size:16,className:`search-icon`}),(0,y.jsx)(`input`,{type:`text`,placeholder:`Search reviews by movie title, keyword, or critic...`,value:k,onChange:e=>A(e.target.value),className:`critic-search-input`}),k&&(0,y.jsx)(`button`,{className:`clear-search-btn`,onClick:()=>A(``),children:(0,y.jsx)(f,{size:14})})]}),(0,y.jsxs)(`div`,{className:`critic-filters-row`,children:[(0,y.jsxs)(`div`,{className:`filter-chip-group`,children:[(0,y.jsx)(`span`,{className:`filter-title`,children:`Verdict:`}),(0,y.jsx)(`button`,{className:`critic-filter-btn ${C===`All`?`active`:``}`,onClick:()=>w(`All`),children:`All Verdicts`}),m.map(e=>(0,y.jsxs)(`button`,{className:`critic-filter-btn ${C===e.shortLabel||C===e.title?`active`:``}`,onClick:()=>w(e.shortLabel),title:e.meaning,children:[(0,y.jsx)(`img`,{src:e.icon,alt:e.title,className:`filter-cert-icon`}),(0,y.jsx)(`span`,{children:e.shortLabel})]},e.key))]}),(0,y.jsxs)(`div`,{className:`filter-chip-group`,children:[(0,y.jsx)(`span`,{className:`filter-title`,children:`Critic:`}),(0,y.jsx)(`button`,{className:`critic-filter-btn ${T===`All`?`active`:``}`,onClick:()=>E(`All`),children:`All Critics`}),F.map(e=>(0,y.jsx)(`button`,{className:`critic-filter-btn ${T===e?`active`:``}`,onClick:()=>E(e),children:e},e))]}),(0,y.jsxs)(`div`,{className:`filter-chip-group sort-group`,children:[(0,y.jsx)(`span`,{className:`filter-title`,children:`Sort:`}),(0,y.jsxs)(`select`,{value:D,onChange:e=>O(e.target.value),className:`critic-sort-dropdown`,children:[(0,y.jsx)(`option`,{value:`date-desc`,children:`Latest Date (Newest First) (Default)`}),(0,y.jsx)(`option`,{value:`date-asc`,children:`Oldest to Newest Date`}),(0,y.jsx)(`option`,{value:`rating-desc`,children:`Highest Rated to Lowest`}),(0,y.jsx)(`option`,{value:`rating-asc`,children:`Lowest Rated to Highest`}),(0,y.jsx)(`option`,{value:`title-asc`,children:`Movie Title (A to Z)`}),(0,y.jsx)(`option`,{value:`title-desc`,children:`Movie Title (Z to A)`})]})]})]})]}),(0,y.jsxs)(`div`,{className:`reviews-results-header`,children:[(0,y.jsxs)(`span`,{className:`results-count`,children:[`Showing `,(0,y.jsxs)(`strong`,{children:[I.length===0?0:(j-1)*b+1,`–`,Math.min(j*b,I.length)]}),` of `,(0,y.jsx)(`strong`,{children:I.length}),` reviews (10 per page)`]}),C!==`All`||T!==`All`||k?(0,y.jsx)(`button`,{className:`reset-filters-btn`,onClick:()=>{w(`All`),E(`All`),A(``)},children:`Clear Filters`}):null]}),R.length>0?(0,y.jsx)(`div`,{className:`reviews-grid`,children:R.map((e,t)=>{let n=e.banner?e.banner.startsWith(`/`)?e.banner:`/${e.banner}`:`/favicon.png`,r=p(e.score==null?e.remark:e.score),i=H(e);return(0,y.jsxs)(`div`,{className:`review-card glass-card clickable`,onClick:t=>U(t,e),children:[(0,y.jsxs)(`div`,{className:`review-banner-wrap`,children:[(0,y.jsx)(`img`,{src:n,alt:e.title,className:`review-banner-img`,loading:`lazy`,onError:e=>{e.target.src=`/favicon.png`}}),(0,y.jsxs)(`div`,{className:`verdict-badge ${r.badgeClass}`,title:r.meaning,children:[(0,y.jsx)(`img`,{src:r.icon,alt:r.title,className:`verdict-badge-icon`}),(0,y.jsx)(`span`,{children:r.title})]})]}),(0,y.jsxs)(`div`,{className:`review-content-body`,children:[(0,y.jsxs)(`div`,{className:`review-rating-score-row`,children:[(0,y.jsxs)(`div`,{className:`rating-pill`,children:[(0,y.jsx)(`img`,{src:r.icon,alt:r.title,className:`oakshow-cert-icon-inline`}),(0,y.jsx)(`span`,{children:e.score==null?e.rating:`${e.score}/5`})]}),e.date&&(0,y.jsxs)(`span`,{className:`review-date`,children:[(0,y.jsx)(o,{size:12}),e.date]})]}),(0,y.jsx)(`a`,{href:i,className:`review-card-title-link`,onClick:t=>U(t,e),style:{textDecoration:`none`,color:`inherit`},children:(0,y.jsx)(`h3`,{className:`review-card-title`,children:e.title})}),(0,y.jsxs)(`div`,{className:`review-author-meta hover-link`,onClick:t=>{t.stopPropagation(),V(e.criticId||e.author)},children:[(0,y.jsx)(g,{size:13,className:`author-icon`}),(0,y.jsxs)(`span`,{children:[`By `,(0,y.jsx)(`strong`,{children:e.author||`OakShow Critic`})]})]}),(0,y.jsx)(`p`,{className:`review-card-excerpt`,children:e.excerpt||`Click to read this full review analysis.`}),(0,y.jsx)(`div`,{className:`review-card-footer`,children:(0,y.jsxs)(`a`,{href:i,className:`read-review-btn`,onClick:t=>U(t,e),style:{textDecoration:`none`},children:[(0,y.jsx)(h,{size:14}),(0,y.jsx)(`span`,{children:`Read Full Review`})]})})]})]},t)})}):(0,y.jsxs)(`div`,{className:`empty-reviews-state glass-panel text-center py-5`,children:[(0,y.jsx)(h,{size:36,className:`text-muted mb-2`}),(0,y.jsx)(`h3`,{children:`No reviews match your filters`}),(0,y.jsx)(`p`,{children:`Try adjusting your search query, critic, or verdict filter.`})]}),L>1&&(0,y.jsxs)(`div`,{className:`pagination-wrapper`,children:[(0,y.jsxs)(`div`,{className:`pagination-controls glass-panel`,children:[(0,y.jsxs)(`button`,{className:`page-btn page-nav-btn`,onClick:()=>z(j-1),disabled:j===1,title:`Previous Page`,children:[(0,y.jsx)(d,{size:16}),(0,y.jsx)(`span`,{children:`Prev`})]}),(0,y.jsx)(`div`,{className:`page-numbers-group`,children:Array.from({length:L},(e,t)=>t+1).map(e=>(0,y.jsx)(`button`,{className:`page-num-btn ${j===e?`active`:``}`,onClick:()=>z(e),children:e},e))}),(0,y.jsxs)(`button`,{className:`page-btn page-nav-btn`,onClick:()=>z(j+1),disabled:j===L,title:`Next Page`,children:[(0,y.jsx)(`span`,{children:`Next`}),(0,y.jsx)(s,{size:16})]})]}),(0,y.jsxs)(`span`,{className:`pagination-indicator`,children:[`Page `,j,` of `,L,` (10 reviews per page)`]})]})]}),N&&(0,y.jsx)(`div`,{className:`review-reader-backdrop animate-fade-in`,onClick:()=>P(null),children:(0,y.jsxs)(`div`,{className:`review-reader-dialog`,onClick:e=>e.stopPropagation(),children:[(0,y.jsx)(`button`,{className:`reader-close-btn`,onClick:()=>P(null),children:(0,y.jsx)(f,{size:20})}),N.banner&&(0,y.jsx)(`div`,{className:`reader-hero-img-wrap`,children:(0,y.jsx)(`img`,{src:N.banner.startsWith(`/`)?N.banner:`/${N.banner}`,alt:N.title,className:`reader-hero-img`,onError:e=>{e.target.style.display=`none`}})}),(0,y.jsx)(`div`,{className:`reader-body`,children:(()=>{let e=p(N.score==null?N.remark:N.score);return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)(`div`,{className:`reader-meta-bar`,children:[(0,y.jsxs)(`div`,{className:`rating-pill`,children:[(0,y.jsx)(`img`,{src:e.icon,alt:e.title,className:`oakshow-cert-icon-inline`}),(0,y.jsxs)(`span`,{children:[`Rating: `,N.score==null?N.rating:`${N.score}/5`]})]}),(0,y.jsxs)(`div`,{className:`badge ${e.badgeClass}`,title:e.meaning,children:[(0,y.jsx)(`img`,{src:e.icon,alt:e.title,className:`verdict-badge-icon`}),(0,y.jsx)(`span`,{children:e.title})]}),(0,y.jsxs)(`button`,{className:`reader-author-btn`,onClick:()=>{P(null),V(N.criticId||N.author)},children:[`By `,(0,y.jsx)(`strong`,{children:N.author}),(0,y.jsx)(u,{size:11,className:`ms-1`})]}),N.date&&(0,y.jsxs)(`span`,{children:[`• `,N.date]})]}),(0,y.jsx)(`h2`,{className:`reader-title`,children:N.title}),(0,y.jsx)(`div`,{className:`reader-article-content`,children:N.fullReview.split(`

`).map((e,t)=>(0,y.jsx)(`p`,{children:e},t))}),(0,y.jsx)(`div`,{className:`reader-footer-actions`,children:N.targetId&&(0,y.jsxs)(`button`,{className:`btn btn-gold`,onClick:()=>{P(null),B(N.targetId,N.movieSlug)},children:[(0,y.jsx)(l,{size:16}),(0,y.jsxs)(`span`,{children:[`View `,N.targetTitle||`Movie`,` Hub, Ratings & Bookings`]}),(0,y.jsx)(c,{size:14})]})})]})})()})]})}),(0,y.jsx)(`style`,{children:`
        .critic-hub-root {
          padding-top: 30px;
          padding-bottom: 80px;
        }

        /* 1. Header Actions Bar */
        .critic-hub-actions-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding-top: 18px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .critic-hub-tabs-row {
          display: flex;
          align-items: center;
          gap: 8px;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .critic-hub-tabs-row::-webkit-scrollbar {
          display: none;
        }
        .critic-hub-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 10px;
          font-size: 0.88rem;
          font-weight: 700;
          background: var(--bg-surface, rgba(255, 255, 255, 0.05));
          color: var(--text-muted, #94a3b8);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }
        .critic-hub-tab-btn:hover {
          background: var(--bg-hover, rgba(255, 255, 255, 0.1));
          color: var(--text-heading, #ffffff);
        }
        .critic-hub-tab-btn.active {
          background: #f59e0b;
          color: #000000;
          border-color: #f59e0b;
        }
        .remarks-guide-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          padding: 10px 18px;
          border-radius: 10px;
        }

        /* 2. Meet Our Critics Profiles View */
        .section-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 20px;
        }
        .section-title-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .section-title-wrap h2 {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-heading, #ffffff);
          margin: 0;
        }
        .section-hint {
          font-size: 0.9rem;
          color: var(--text-muted, #94a3b8);
        }
        .critics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 28px;
        }
        .critic-profile-card {
          display: flex;
          gap: 16px;
          padding: 20px;
          border-radius: 16px;
          background: var(--bg-surface, rgba(18, 24, 38, 0.7));
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          cursor: pointer;
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .critic-profile-card:hover {
          transform: translateY(-4px);
          border-color: rgba(245, 158, 11, 0.4);
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(245, 158, 11, 0.12);
        }
        .c-card-avatar-wrap {
          flex-shrink: 0;
        }
        .c-card-avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid #f59e0b;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
        }
        .c-card-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .c-card-name {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-heading, #ffffff);
          margin: 0 0 4px;
        }
        .c-card-desig {
          font-size: 0.82rem;
          font-weight: 600;
          color: #f59e0b;
          margin-bottom: 2px;
        }
        .c-card-loc {
          font-size: 0.78rem;
          color: var(--text-muted, #94a3b8);
          margin-bottom: 10px;
        }
        .c-card-bio-snippet {
          font-size: 0.85rem;
          color: var(--text-main, #cbd5e1);
          line-height: 1.5;
          margin-bottom: 14px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .c-card-meta-row {
          display: flex;
          gap: 8px;
          margin-bottom: 14px;
        }
        .c-card-pill {
          font-size: 0.76rem;
          padding: 4px 10px;
          border-radius: 6px;
          background: var(--bg-hover, rgba(255, 255, 255, 0.06));
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
          color: var(--text-main, #e2e8f0);
        }
        .c-card-pill.pill-gold {
          background: rgba(245, 158, 11, 0.12);
          border-color: rgba(245, 158, 11, 0.3);
          color: #fbbf24;
        }
        .c-card-view-btn {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          font-weight: 600;
          color: #f59e0b;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          transition: gap 0.2s ease;
        }
        .critic-profile-card:hover .c-card-view-btn {
          gap: 10px;
          color: #fbbf24;
        }

        /* 3. Filters Specifics */
        .critic-search-wrap {
          position: relative;
          display: flex;
          align-items: center;
          background: var(--bg-surface-hover, rgba(0, 0, 0, 0.03));
          border: 1px solid var(--border-subtle, rgba(0, 0, 0, 0.1));
          border-radius: 12px;
          padding: 4px 18px;
          transition: all 0.2s ease;
        }
        .critic-search-wrap:focus-within {
          border-color: #f59e0b;
          background: var(--bg-surface, #ffffff);
          box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.15);
        }
        .critic-search-wrap .search-icon {
          color: var(--text-muted, #94a3b8);
          margin-right: 12px;
          flex-shrink: 0;
        }
        .critic-search-input {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: var(--text-heading, #ffffff);
          font-size: 0.95rem;
          padding: 10px 0;
        }
        .critic-search-input::placeholder {
          color: var(--text-muted, #64748b);
        }
        .clear-search-btn {
          background: var(--bg-surface-hover, rgba(0,0,0,0.05));
          border-radius: 50%;
          border: none;
          color: var(--text-muted, #94a3b8);
          cursor: pointer;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }
        .clear-search-btn:hover {
          background: var(--bg-hover, rgba(0,0,0,0.1));
          color: var(--text-main, #333);
        }
        .critic-filters-row {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          align-items: center;
        }
        .filter-chip-group {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .filter-title {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-muted, #94a3b8);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-right: 2px;
        }
        .critic-filter-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 12px;
          border-radius: 8px;
          font-size: 0.82rem;
          font-weight: 600;
          background: var(--bg-surface, rgba(255, 255, 255, 0.05));
          color: var(--text-muted, #94a3b8);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .critic-filter-btn:hover {
          background: var(--bg-hover, rgba(255, 255, 255, 0.1));
          color: var(--text-heading, #ffffff);
        }
        .critic-filter-btn.active {
          background: #f59e0b;
          color: #000000;
          border-color: #f59e0b;
          font-weight: 700;
        }
        .filter-cert-icon {
          width: 16px;
          height: 16px;
          object-fit: contain;
        }
        .critic-sort-dropdown {
          background: var(--bg-surface, rgba(10, 14, 26, 0.85));
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.12));
          color: var(--text-main, #ffffff);
          padding: 7px 12px;
          border-radius: 8px;
          font-size: 0.82rem;
          font-weight: 600;
          outline: none;
          cursor: pointer;
        }
        .reviews-results-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 16px;
          font-size: 0.88rem;
          color: var(--text-muted, #94a3b8);
        }
        .reset-filters-btn {
          background: none;
          border: none;
          color: #f59e0b;
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          text-decoration: underline;
        }

        /* 4. Reviews Grid (10 items per page) */
        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
          gap: 32px;
        }
        .review-card {
          display: flex;
          flex-direction: column;
          border-radius: 20px;
          overflow: hidden;
          background: var(--bg-surface, rgba(18, 24, 38, 0.6));
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.05));
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
        .review-card:hover {
          transform: translateY(-4px) scale(1.005);
          border-color: var(--accent-primary, rgba(255, 255, 255, 0.15));
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15), 0 0 16px var(--accent-primary-glow, rgba(245, 158, 11, 0.08));
          background: var(--bg-surface-elevated, rgba(18, 24, 38, 0.85));
        }
        .review-banner-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #0b0f19;
        }
        .review-banner-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .review-card:hover .review-banner-img {
          transform: scale(1.04);
        }
        .verdict-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 8px;
          font-size: 0.76rem;
          font-weight: 700;
          background: rgba(10, 14, 26, 0.88);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #ffffff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
        }
        .verdict-badge-icon {
          width: 16px;
          height: 16px;
          object-fit: contain;
        }
        .review-content-body {
          padding: 24px 28px 28px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .review-rating-score-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }
        .rating-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 700;
          color: #fbbf24;
          background: rgba(245, 158, 11, 0.12);
          border: 1px solid rgba(245, 158, 11, 0.3);
          padding: 3px 10px;
          border-radius: 6px;
        }
        .oakshow-cert-icon-inline {
          width: 15px;
          height: 15px;
          object-fit: contain;
        }
        .review-date {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.78rem;
          color: var(--text-muted, #94a3b8);
        }
        .review-card-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-heading, #f8fafc);
          line-height: 1.35;
          margin: 0 0 10px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          letter-spacing: -0.01em;
          transition: color 0.2s ease;
        }
        .review-card:hover .review-card-title {
          color: var(--accent-primary, #fbbf24);
        }
        .review-author-meta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          color: var(--text-muted, #94a3b8);
          margin-bottom: 12px;
          transition: color 0.2s ease;
        }
        .review-author-meta:hover {
          color: var(--accent-primary, #f59e0b);
        }
        .review-card-excerpt {
          font-size: 0.88rem;
          color: var(--text-muted, #94a3b8);
          line-height: 1.55;
          margin-bottom: 16px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }
        .review-card-footer {
          margin-top: auto;
          padding-top: 12px;
          border-top: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.06));
        }
        .read-review-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: none;
          border: none;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--accent-primary, #f59e0b);
          cursor: pointer;
          padding: 0;
          transition: gap 0.2s ease, color 0.2s ease;
        }
        .review-card:hover .read-review-btn {
          color: var(--accent-primary-hover, #fbbf24);
          gap: 12px;
        }

        /* 5. Pagination Controls */
        .pagination-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          margin-top: 36px;
        }
        .pagination-controls {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 10px;
          border-radius: 12px;
          background: rgba(18, 24, 38, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .page-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 8px 14px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ffffff;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .page-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }
        .page-btn:not(:disabled):hover {
          background: rgba(255, 255, 255, 0.15);
        }
        .page-numbers-group {
          display: flex;
          gap: 4px;
          overflow-x: auto;
          max-width: 320px;
          padding: 2px;
        }
        .page-num-btn {
          min-width: 36px;
          height: 36px;
          border-radius: 8px;
          background: transparent;
          border: 1px solid transparent;
          color: #94a3b8;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }
        .page-num-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }
        .page-num-btn.active {
          background: #f59e0b;
          color: #000000;
          font-weight: 800;
        }
        .pagination-indicator {
          font-size: 0.82rem;
          color: #94a3b8;
        }

        /* 6. Reader Modal */
        .review-reader-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.82);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .review-reader-dialog {
          position: relative;
          width: 100%;
          max-width: 820px;
          max-height: 90vh;
          overflow-y: auto;
          border-radius: 20px;
          background: #0e1320;
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85), 0 0 40px rgba(245, 158, 11, 0.12);
          padding: 32px;
          color: #e2e8f0;
          -webkit-overflow-scrolling: touch;
        }
        .reader-hero-img-wrap {
          margin: -32px -32px 24px;
          max-height: 320px;
          overflow: hidden;
          background: #000;
        }
        .reader-hero-img {
          width: 100%;
          height: 100%;
          max-height: 320px;
          object-fit: cover;
        }
        .reader-meta-bar {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 14px;
          font-size: 0.85rem;
          color: #94a3b8;
        }
        .reader-author-btn {
          background: none;
          border: none;
          color: #f59e0b;
          cursor: pointer;
          font-size: 0.85rem;
          display: inline-flex;
          align-items: center;
        }
        .reader-article-content p {
          font-size: 1rem;
          line-height: 1.75;
          color: #cbd5e1;
          margin-bottom: 16px;
        }
        .reader-footer-actions {
          margin-top: 24px;
          padding-top: 18px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        /* Mobile Breakpoints */
        @media (max-width: 640px) {
          .critic-hub-banner {
            padding: 20px 16px;
            margin: 10px 0 18px;
          }
          .critic-hub-actions-bar {
            flex-direction: column;
            align-items: stretch;
          }
          .critic-hub-tabs-row {
            width: 100%;
          }
          .critic-hub-tab-btn {
            flex: 1;
            justify-content: center;
            padding: 9px 12px;
            font-size: 0.82rem;
          }
          .remarks-guide-btn {
            width: 100%;
            justify-content: center;
          }
          .critics-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }
          .critic-profile-card {
            padding: 16px;
          }
          .critic-filters-bar {
            padding: 16px 12px;
          }
          .critic-filters-row {
            flex-direction: column;
            align-items: stretch;
          }
          .filter-chip-group {
            overflow-x: auto;
            padding-bottom: 4px;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            flex-wrap: nowrap;
          }
          .filter-chip-group::-webkit-scrollbar {
            display: none;
          }
          .reviews-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .review-reader-dialog {
            padding: 20px 16px;
            max-height: 94vh;
            border-radius: 16px;
          }
          .reader-hero-img-wrap {
            margin: -20px -16px 16px;
            max-height: 220px;
          }
          .reader-footer-actions .btn {
            width: 100%;
            justify-content: center;
          }
          .pagination-controls {
            width: 100%;
            max-width: 360px;
            justify-content: space-between;
          }
          .page-numbers-group {
            max-width: 180px;
          }
        }
      `})]})}export{x as default};