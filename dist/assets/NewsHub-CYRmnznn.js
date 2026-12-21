import{a as e,r as t,t as n}from"./jsx-runtime-BJlj-rJB.js";import{t as r}from"./sliders-horizontal-C6CPMqRp.js";import{E as i,G as a,J as o,O as s,R as c,W as l,_ as u,v as d}from"./index-B0Xns4qr.js";var f=e(t(),1),p=n();function m({news:e=[],onNavigate:t}){let[n,m]=(0,f.useState)(`All`),[h,g]=(0,f.useState)(``),[_,v]=(0,f.useState)(`newest`),[y,b]=(0,f.useState)(12),[x,S]=(0,f.useState)(null),C=[{id:`All`,label:`All Bulletins & Reports`},{id:`Current Affairs`,label:`Current Affairs`},{id:`Monthly Wrap-ups`,label:`Monthly Archives`},{id:`Weekly Bulletins`,label:`Weekly Reports`},{id:`Cinema Reports`,label:`Cinema & Box Office`}],w=(0,f.useMemo)(()=>{let t=(e||[]).filter(e=>{let t=h.toLowerCase();return!t||e.title&&e.title.toLowerCase().includes(t)||e.summary&&e.summary.toLowerCase().includes(t)||e.category&&e.category.toLowerCase().includes(t)||e.date&&e.date.toLowerCase().includes(t)?n===`All`?!0:n===`Current Affairs`?e.category&&e.category.toLowerCase().includes(`current affairs`)||e.title?.toLowerCase().includes(`current affairs`):n===`Monthly Wrap-ups`?e.title?.toLowerCase().includes(`january`)||e.title?.toLowerCase().includes(`december`)||e.link?.includes(`january-`)||e.link?.includes(`december-`):n===`Weekly Bulletins`?e.title?.toLowerCase().includes(`from`)||e.link?.includes(`-to-`)||e.title?.includes(`-`):n!==`Cinema Reports`||e.category&&e.category.toLowerCase().includes(`cinema`)||e.title?.toLowerCase().includes(`cinema`)||e.title?.toLowerCase().includes(`movie`):!1});return t.sort((e,t)=>{if(_===`newest`){let n=e.date?new Date(e.date.split(`-`).reverse().join(`-`)).getTime():0;return(t.date?new Date(t.date.split(`-`).reverse().join(`-`)).getTime():0)-n}return _===`oldest`?(e.date?new Date(e.date.split(`-`).reverse().join(`-`)).getTime():0)-(t.date?new Date(t.date.split(`-`).reverse().join(`-`)).getTime():0):_===`title-desc`?(t.title||``).localeCompare(e.title||``):(e.title||``).localeCompare(t.title||``)}),t},[e,h,n,_]);return(0,p.jsxs)(`div`,{className:`news-hub-root tab-view animate-fade-in`,children:[(0,p.jsxs)(`div`,{className:`news-hub-banner glass-panel`,children:[(0,p.jsxs)(`div`,{className:`badge badge-gold`,children:[(0,p.jsx)(s,{size:14}),(0,p.jsx)(`span`,{children:`OAKSHOW NEWSROOM & ARCHIVE VAULT`})]}),(0,p.jsx)(`h1`,{className:`news-main-heading`,children:`OakShow News & Current Affairs Reports`}),(0,p.jsx)(`p`,{className:`news-subtext`,children:`Curated cinema headlines, box office milestones, and weekly current affairs summaries (100% genuine information from verified sources).`}),(0,p.jsxs)(`div`,{className:`news-metrics-strip`,children:[(0,p.jsxs)(`div`,{className:`news-metric-pill`,children:[(0,p.jsx)(`span`,{className:`nmp-num`,children:e.length}),(0,p.jsx)(`span`,{className:`nmp-lbl`,children:`Total Archived Bulletins`})]}),(0,p.jsxs)(`div`,{className:`news-metric-pill`,children:[(0,p.jsx)(`span`,{className:`nmp-num`,children:`100%`}),(0,p.jsx)(`span`,{className:`nmp-lbl`,children:`Fact-Checked Sources`})]}),(0,p.jsxs)(`div`,{className:`news-metric-pill`,children:[(0,p.jsx)(`span`,{className:`nmp-num`,children:`Weekly & Monthly`}),(0,p.jsx)(`span`,{className:`nmp-lbl`,children:`Chronological Coverage`})]})]}),(0,p.jsxs)(`div`,{className:`news-controls-bar`,children:[(0,p.jsxs)(`div`,{className:`news-search-bar`,children:[(0,p.jsx)(i,{size:18,className:`text-muted`}),(0,p.jsx)(`input`,{type:`text`,placeholder:`Search reports by headline, month, or keyword (e.g. September 2019, January 2020)...`,value:h,onChange:e=>{g(e.target.value),b(12)},className:`news-search-input`}),h&&(0,p.jsx)(`button`,{className:`search-clear-btn`,onClick:()=>g(``),"aria-label":`Clear Search`,children:(0,p.jsx)(u,{size:16})})]}),(0,p.jsxs)(`div`,{className:`news-sort-selector`,children:[(0,p.jsx)(r,{size:16,className:`text-muted`}),(0,p.jsxs)(`select`,{value:_,onChange:e=>v(e.target.value),children:[(0,p.jsx)(`option`,{value:`newest`,children:`Latest Date (Newest First) (Default)`}),(0,p.jsx)(`option`,{value:`oldest`,children:`Oldest Date (Earliest First)`}),(0,p.jsx)(`option`,{value:`title-asc`,children:`Headline (A to Z)`}),(0,p.jsx)(`option`,{value:`title-desc`,children:`Headline (Z to A)`})]})]})]}),(0,p.jsx)(`div`,{className:`news-categories-tabs`,children:C.map(e=>(0,p.jsx)(`button`,{className:`news-cat-btn ${n===e.id?`active`:``}`,onClick:()=>{m(e.id),b(12)},children:e.label},e.id))})]}),(0,p.jsx)(`div`,{className:`news-grid`,children:w.slice(0,y).map((e,t)=>{let n=e.image?e.image.startsWith(`/`)?e.image:`/${e.image}`:`/favicon.png`;return(0,p.jsxs)(`article`,{className:`news-card glass-card clickable`,onClick:()=>S(e),children:[(0,p.jsxs)(`div`,{className:`news-img-wrap`,children:[(0,p.jsx)(`img`,{src:n,alt:e.title,className:`news-img`,loading:`lazy`,onError:e=>{e.target.src=`/favicon.png`}}),(0,p.jsx)(`span`,{className:`news-badge`,children:e.category||`Current Affairs`})]}),(0,p.jsxs)(`div`,{className:`news-content`,children:[(0,p.jsxs)(`div`,{className:`news-meta-row`,children:[(0,p.jsxs)(`span`,{className:`news-date`,children:[(0,p.jsx)(a,{size:12,className:`inline-icon`}),` `,e.date]}),(0,p.jsxs)(`span`,{className:`news-author`,children:[(0,p.jsx)(d,{size:12,className:`inline-icon`}),` `,e.author||`OakShow Editorial`]})]}),(0,p.jsx)(`h3`,{className:`news-title`,children:e.title}),e.summary&&(0,p.jsx)(`p`,{className:`news-excerpt`,children:e.summary}),(0,p.jsxs)(`div`,{className:`news-card-footer`,children:[(0,p.jsxs)(`button`,{className:`news-read-btn`,onClick:t=>{t.stopPropagation(),S(e)},children:[(0,p.jsx)(`span`,{children:`Read Full Report`}),(0,p.jsx)(o,{size:13})]}),e.link&&(0,p.jsx)(`a`,{href:e.link.startsWith(`http`)?e.link:`/${e.link}`,target:`_blank`,rel:`noreferrer`,className:`news-external-link`,onClick:e=>e.stopPropagation(),title:`Open Original Source / Page`,children:(0,p.jsx)(c,{size:13})})]})]})]},e.id||t)})}),w.length===0&&(0,p.jsxs)(`div`,{className:`empty-state-panel glass-panel text-center`,children:[(0,p.jsx)(s,{size:48,className:`text-muted mb-3`}),(0,p.jsxs)(`h3`,{children:[`No reports matching "`,h,`"`]}),(0,p.jsx)(`p`,{className:`text-muted`,children:`Try a different keyword or reset filters.`}),(0,p.jsx)(`button`,{className:`btn btn-secondary mt-3`,onClick:()=>{g(``),m(`All`)},children:`Reset Filters`})]}),y<w.length&&(0,p.jsx)(`div`,{className:`load-more-wrap text-center mt-4`,children:(0,p.jsxs)(`button`,{className:`btn btn-secondary load-more-btn`,onClick:()=>b(e=>e+12),children:[(0,p.jsxs)(`span`,{children:[`Load More Reports (`,w.length-y,` remaining)`]}),(0,p.jsx)(l,{size:16})]})}),x&&(0,p.jsx)(`div`,{className:`reader-modal-backdrop animate-fade-in`,onClick:()=>S(null),children:(0,p.jsxs)(`div`,{className:`reader-modal-dialog glass-panel`,onClick:e=>e.stopPropagation(),children:[(0,p.jsx)(`button`,{className:`reader-close-btn`,onClick:()=>S(null),"aria-label":`Close`,children:(0,p.jsx)(u,{size:22})}),(0,p.jsxs)(`div`,{className:`reader-header`,children:[(0,p.jsx)(`span`,{className:`badge badge-gold`,children:x.category||`OakShow Report`}),(0,p.jsx)(`h2`,{className:`reader-title`,children:x.title}),(0,p.jsxs)(`div`,{className:`reader-byline`,children:[(0,p.jsxs)(`span`,{children:[`By `,(0,p.jsx)(`strong`,{children:x.author||`OakShow Editorial Team`})]}),(0,p.jsx)(`span`,{children:`•`}),(0,p.jsxs)(`span`,{children:[(0,p.jsx)(a,{size:13,className:`inline-icon`}),` `,x.date]})]})]}),x.image&&(0,p.jsx)(`div`,{className:`reader-banner-wrap`,children:(0,p.jsx)(`img`,{src:x.image.startsWith(`/`)?x.image:`/${x.image}`,alt:x.title,className:`reader-banner-img`,onError:e=>{e.target.style.display=`none`}})}),(0,p.jsxs)(`div`,{className:`reader-body`,children:[(0,p.jsx)(`p`,{className:`reader-lead`,children:x.summary||x.title}),(0,p.jsxs)(`div`,{className:`reader-report-details`,children:[(0,p.jsx)(`p`,{children:`This official report was documented by the OakShow Editorial desk covering key entertainment breakthroughs, weekly headlines, box office milestones, and public affairs.`}),(0,p.jsx)(`p`,{children:`All reports are cataloged chronologically to maintain a complete history of entertainment and cinema records.`})]}),x.link&&(0,p.jsxs)(`div`,{className:`reader-source-box glass-card`,children:[(0,p.jsx)(`h4`,{children:`Original Bulletin Reference:`}),(0,p.jsxs)(`a`,{href:x.link.startsWith(`http`)?x.link:`/${x.link}`,target:`_blank`,rel:`noreferrer`,className:`btn btn-secondary btn-sm`,children:[(0,p.jsxs)(`span`,{children:[`View Archival File (`,x.link,`)`]}),(0,p.jsx)(c,{size:14})]})]})]}),(0,p.jsx)(`div`,{className:`reader-footer`,children:(0,p.jsx)(`button`,{className:`btn btn-primary`,onClick:()=>S(null),children:`Close Report`})})]})}),(0,p.jsx)(`style`,{children:`
        .news-hub-root {
          padding-top: 10px;
          padding-bottom: 70px;
        }

        /* 1. Header Banner */
        .news-hub-banner {
          padding: 28px 32px;
          margin: 16px 0 28px;
          border-radius: var(--radius-lg, 16px);
          background: linear-gradient(135deg, rgba(20, 24, 39, 0.85) 0%, rgba(15, 23, 42, 0.8) 100%);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);
        }
        .news-main-heading {
          font-size: clamp(1.5rem, 3vw, 2.2rem);
          font-weight: 800;
          color: #ffffff;
          margin: 12px 0 10px;
          letter-spacing: -0.02em;
          line-height: 1.25;
        }
        .news-subtext {
          font-size: 0.95rem;
          color: var(--text-muted, #94a3b8);
          line-height: 1.6;
          max-width: 840px;
          margin-bottom: 20px;
        }

        /* Metrics Strip */
        .news-metrics-strip {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 22px;
        }
        .news-metric-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .nmp-num {
          font-size: 0.85rem;
          font-weight: 800;
          color: #f59e0b;
        }
        .nmp-lbl {
          font-size: 0.78rem;
          color: #94a3b8;
          font-weight: 500;
        }

        /* Controls Bar */
        .news-controls-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 16px;
        }
        .news-search-bar {
          position: relative;
          display: flex;
          align-items: center;
          flex: 1 1 280px;
          max-width: 480px;
          background: rgba(10, 14, 26, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          padding: 0 12px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .news-search-bar:focus-within {
          border-color: #f59e0b;
          box-shadow: 0 0 0 2px rgba(245, 158, 11, 0.2);
        }
        .news-search-bar .text-muted {
          margin-right: 8px;
          flex-shrink: 0;
        }
        .news-search-input {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: #ffffff;
          font-size: 0.9rem;
          padding: 10px 0;
        }
        .news-search-input::placeholder {
          color: #64748b;
        }
        .search-clear-btn {
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .news-sort-selector {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .news-sort-selector select {
          background: rgba(10, 14, 26, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #ffffff;
          padding: 9px 14px;
          border-radius: 8px;
          font-size: 0.84rem;
          font-weight: 600;
          outline: none;
          cursor: pointer;
        }

        /* Category Tabs */
        .news-categories-tabs {
          display: flex;
          align-items: center;
          gap: 8px;
          overflow-x: auto;
          scrollbar-width: none;
          padding-top: 4px;
        }
        .news-categories-tabs::-webkit-scrollbar {
          display: none;
        }
        .news-cat-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #94a3b8;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }
        .news-cat-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }
        .news-cat-btn.active {
          background: #f59e0b;
          color: #000000;
          border-color: #f59e0b;
          font-weight: 700;
        }

        /* 2. News Grid & Cards */
        .news-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 22px;
          margin-top: 8px;
        }
        .news-card {
          display: flex;
          flex-direction: column;
          border-radius: 16px;
          overflow: hidden;
          background: rgba(18, 24, 38, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          cursor: pointer;
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .news-card:hover {
          transform: translateY(-4px);
          border-color: rgba(245, 158, 11, 0.4);
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(245, 158, 11, 0.15);
        }
        .news-img-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #0b0f19;
        }
        .news-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .news-card:hover .news-img {
          transform: scale(1.04);
        }
        .news-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(10, 14, 26, 0.88);
          color: #fbbf24;
          font-size: 0.74rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
          backdrop-filter: blur(8px);
          border: 1px solid rgba(251, 191, 36, 0.3);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
        }
        .news-content {
          padding: 18px 20px 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .news-meta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.78rem;
          color: #94a3b8;
          margin-bottom: 10px;
        }
        .news-date, .news-author {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .news-title {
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
        .news-excerpt {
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
        .news-card-footer {
          margin-top: auto;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .news-read-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: none;
          border: none;
          font-size: 0.85rem;
          font-weight: 600;
          color: #f59e0b;
          cursor: pointer;
          padding: 0;
          transition: gap 0.2s ease, color 0.2s ease;
        }
        .news-card:hover .news-read-btn {
          color: #fbbf24;
          gap: 11px;
        }
        .news-external-link {
          color: #94a3b8;
          display: inline-flex;
          align-items: center;
          padding: 4px;
          border-radius: 6px;
          transition: color 0.2s ease;
        }
        .news-external-link:hover {
          color: #ffffff;
        }

        /* 3. Empty & Load More */
        .empty-state-panel {
          padding: 60px 20px;
          border-radius: 16px;
          margin-top: 20px;
        }
        .load-more-wrap {
          display: flex;
          justify-content: center;
          margin-top: 32px;
        }
        .load-more-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: 12px;
          font-size: 0.9rem;
          font-weight: 700;
        }

        /* 4. Reader Modal */
        .reader-report-details p {
          font-size: 0.96rem;
          line-height: 1.7;
          color: #cbd5e1;
          margin-bottom: 12px;
        }
        .reader-source-box {
          margin-top: 20px;
          padding: 16px 20px;
          border-radius: 12px;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .reader-source-box h4 {
          font-size: 0.85rem;
          color: #94a3b8;
          margin: 0 0 10px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Mobile Breakpoints */
        @media (max-width: 640px) {
          .news-hub-banner {
            padding: 20px 16px;
            margin: 10px 0 18px;
          }
          .news-metrics-strip {
            gap: 8px;
          }
          .news-metric-pill {
            padding: 5px 10px;
            font-size: 0.75rem;
          }
          .news-controls-bar {
            flex-direction: column;
            align-items: stretch;
          }
          .news-search-bar {
            max-width: 100%;
          }
          .news-sort-selector select {
            width: 100%;
          }
          .news-categories-tabs {
            overflow-x: auto;
            padding-bottom: 6px;
            -webkit-overflow-scrolling: touch;
          }
          .news-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .reader-modal-dialog {
            padding: 20px 16px;
            max-height: 94vh;
            border-radius: 16px;
          }
          .reader-banner-wrap {
            margin: -20px -16px 16px;
            max-height: 220px;
          }
        }
      `})]})}export{m as default};