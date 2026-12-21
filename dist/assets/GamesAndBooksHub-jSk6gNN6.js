import{a as e,n as t,r as n,t as r}from"./jsx-runtime-BJlj-rJB.js";import{t as i}from"./sliders-horizontal-C6CPMqRp.js";import{C as a,E as o,I as s,J as c,_ as l}from"./index-B0Xns4qr.js";var u=t(`book`,[[`path`,{d:`M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20`,key:`k3hazp`}]]),d=e(n(),1),f=r();function p({games:e=[],books:t=[],onNavigate:n,initialTab:r=`games`}){let[p,m]=(0,d.useState)(r||`games`),[h,g]=(0,d.useState)(``),[_,v]=(0,d.useState)(`newest`);(0,d.useEffect)(()=>{r&&m(r)},[r]);let y=e=>{let t=e.moreLink?e.moreLink.replace(`.html`,``):e.title?e.title.replace(/[^a-zA-Z0-9]/g,``):`game`;n&&n(`game/${t}`)},b=e=>{let t=e.id||(e.title?e.title.replace(/[^a-zA-Z0-9]/g,``):`book`);n&&n(`book/${t}`)},x=(0,d.useMemo)(()=>{let t=(e||[]).filter(e=>{let t=h.toLowerCase();return!t||e.title?.toLowerCase().includes(t)||e.genre?.toLowerCase().includes(t)||e.platform?.toLowerCase().includes(t)||e.developer?.toLowerCase().includes(t)});return t.sort((e,t)=>{if(_===`oldest`){let n=parseInt(e.releaseDate,10)||9999,r=parseInt(t.releaseDate,10)||9999;return n===r?(e.title||``).localeCompare(t.title||``):n-r}if(_===`title-desc`)return(t.title||``).localeCompare(e.title||``);if(_===`title-asc`)return(e.title||``).localeCompare(t.title||``);let n=parseInt(e.releaseDate,10)||0,r=parseInt(t.releaseDate,10)||0;return r===n?(e.title||``).localeCompare(t.title||``):r-n}),t},[e,h,_]),S=(0,d.useMemo)(()=>{let e=(t||[]).filter(e=>{let t=h.toLowerCase();return!t||e.title?.toLowerCase().includes(t)||e.genre?.toLowerCase().includes(t)||e.author?.toLowerCase().includes(t)||e.description?.toLowerCase().includes(t)});return e.sort((e,t)=>{if(_===`oldest`){let n=parseInt(t.releaseDate,10)||9999,r=parseInt(t.releaseDate,10)||9999;return n===r?(e.title||``).localeCompare(t.title||``):n-r}if(_===`title-desc`)return(t.title||``).localeCompare(e.title||``);if(_===`title-asc`)return(e.title||``).localeCompare(t.title||``);let n=parseInt(e.releaseDate,10)||0,r=parseInt(t.releaseDate,10)||0;return r===n?(e.title||``).localeCompare(t.title||``):r-n}),e},[t,h,_]);return(0,f.jsxs)(`div`,{className:`games-books-root`,children:[(0,f.jsxs)(`div`,{className:`games-books-banner`,children:[(0,f.jsxs)(`div`,{className:`badge badge-cyan`,children:[(0,f.jsx)(a,{size:14}),`INTERACTIVE ENTERTAINMENT & LITERATURE`]}),(0,f.jsx)(`h2`,{className:`main-heading`,children:`Video Games & Literature`}),(0,f.jsx)(`p`,{className:`subtext`,children:`Explore critically acclaimed games across PlayStation, Xbox, PC & Mobile, alongside notable book summaries.`}),(0,f.jsxs)(`div`,{className:`switch-tabs`,children:[(0,f.jsxs)(`button`,{className:`tab-btn ${p===`games`?`tab-btn-active`:``}`,onClick:()=>m(`games`),children:[(0,f.jsx)(s,{size:16}),(0,f.jsxs)(`span`,{children:[`Video Games (`,e?.length||0,`)`]})]}),(0,f.jsxs)(`button`,{className:`tab-btn ${p===`books`?`tab-btn-active`:``}`,onClick:()=>m(`books`),children:[(0,f.jsx)(u,{size:16}),(0,f.jsxs)(`span`,{children:[`Books (`,t?.length||0,`)`]})]})]}),(0,f.jsxs)(`div`,{className:`gb-controls-bar`,children:[(0,f.jsxs)(`div`,{className:`gb-search-wrap`,children:[(0,f.jsx)(o,{size:16,className:`gb-search-icon`}),(0,f.jsx)(`input`,{type:`text`,placeholder:`Search ${p===`games`?`games by title, genre, developer...`:`books by title, author, genre...`}`,value:h,onChange:e=>g(e.target.value),className:`gb-search-input`}),h&&(0,f.jsx)(`button`,{onClick:()=>g(``),className:`gb-clear-btn`,"aria-label":`Clear Search`,children:(0,f.jsx)(l,{size:14})})]}),(0,f.jsxs)(`div`,{className:`gb-sort-wrap`,children:[(0,f.jsx)(i,{size:16,className:`text-muted`}),(0,f.jsxs)(`select`,{value:_,onChange:e=>v(e.target.value),className:`gb-sort-dropdown`,children:[(0,f.jsx)(`option`,{value:`newest`,children:`Latest Releases (Newest First) (Default)`}),(0,f.jsx)(`option`,{value:`oldest`,children:`Earliest Releases (Oldest First)`}),(0,f.jsx)(`option`,{value:`title-asc`,children:`Title (A to Z)`}),(0,f.jsx)(`option`,{value:`title-desc`,children:`Title (Z to A)`})]})]})]})]}),p===`games`&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`div`,{className:`items-grid`,children:x.map((e,t)=>{let n=e.poster?e.poster.startsWith(`/`)?e.poster:`/${e.poster}`:null;return(0,f.jsxs)(`div`,{className:`gb-card glass-card clickable`,onClick:()=>y(e),children:[(0,f.jsxs)(`div`,{className:`gb-poster-wrap`,children:[n?(0,f.jsx)(`img`,{src:n,alt:e.title,className:`gb-poster-img`,loading:`lazy`,onError:e=>{e.target.src=`/favicon.png`}}):(0,f.jsx)(`div`,{className:`gb-fallback`,children:(0,f.jsx)(s,{size:40})}),e.platform&&(0,f.jsx)(`span`,{className:`gb-platform-pill`,children:e.platform})]}),(0,f.jsxs)(`div`,{className:`gb-content`,children:[(0,f.jsx)(`h3`,{className:`gb-title`,children:e.title}),(0,f.jsxs)(`div`,{className:`gb-meta-tags`,children:[e.genre&&(0,f.jsx)(`span`,{className:`badge badge-gold`,children:e.genre}),e.releaseDate&&(0,f.jsx)(`span`,{className:`badge badge-cyan`,children:e.releaseDate})]}),e.developer&&(0,f.jsxs)(`p`,{className:`gb-detail-line`,children:[(0,f.jsx)(`strong`,{children:`Developer:`}),` `,e.developer]}),e.publisher&&(0,f.jsxs)(`p`,{className:`gb-detail-line`,children:[(0,f.jsx)(`strong`,{children:`Publisher:`}),` `,e.publisher]}),(0,f.jsx)(`div`,{className:`gb-actions`,children:(0,f.jsxs)(`button`,{className:`btn btn-secondary btn-sm gb-action-btn`,children:[(0,f.jsx)(`span`,{children:`View Game Hub & Share`}),(0,f.jsx)(c,{size:14})]})})]})]},t)})}),x.length===0&&(0,f.jsxs)(`div`,{className:`gb-empty-state glass-panel`,children:[(0,f.jsx)(s,{size:42,className:`gb-empty-icon`}),(0,f.jsx)(`h3`,{children:`No games match your search`}),(0,f.jsx)(`p`,{children:`Try searching by different title or clearing the search bar.`}),(0,f.jsx)(`button`,{className:`btn btn-secondary`,onClick:()=>g(``),children:`Clear Search`})]})]}),p===`books`&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`div`,{className:`items-grid`,children:S.map((e,t)=>{let n=e.poster?e.poster.startsWith(`/`)?e.poster:`/${e.poster}`:null;return(0,f.jsxs)(`div`,{className:`gb-card glass-card clickable`,onClick:()=>b(e),children:[(0,f.jsx)(`div`,{className:`gb-poster-wrap`,children:n?(0,f.jsx)(`img`,{src:n,alt:e.title,className:`gb-poster-img`,loading:`lazy`,onError:e=>{e.target.src=`/favicon.png`}}):(0,f.jsx)(`div`,{className:`gb-fallback`,children:(0,f.jsx)(u,{size:40})})}),(0,f.jsxs)(`div`,{className:`gb-content`,children:[(0,f.jsx)(`h3`,{className:`gb-title`,children:e.title}),(0,f.jsxs)(`div`,{className:`gb-meta-tags`,children:[e.genre&&(0,f.jsx)(`span`,{className:`badge badge-emerald`,children:e.genre}),e.releaseDate&&(0,f.jsx)(`span`,{className:`badge badge-dark`,children:e.releaseDate})]}),e.author&&(0,f.jsxs)(`p`,{className:`gb-detail-line`,children:[(0,f.jsx)(`strong`,{children:`Author:`}),` `,e.author]}),e.description&&(0,f.jsxs)(`p`,{className:`gb-synopsis`,children:[e.description.slice(0,140),`...`]}),(0,f.jsx)(`div`,{className:`gb-actions`,children:(0,f.jsxs)(`button`,{className:`btn btn-secondary btn-sm gb-action-btn`,children:[(0,f.jsx)(`span`,{children:`View Book Details & Share`}),(0,f.jsx)(c,{size:14})]})})]})]},t)})}),S.length===0&&(0,f.jsxs)(`div`,{className:`gb-empty-state glass-panel`,children:[(0,f.jsx)(u,{size:42,className:`gb-empty-icon`}),(0,f.jsx)(`h3`,{children:`No books match your search`}),(0,f.jsx)(`p`,{children:`Try searching by different title or author.`}),(0,f.jsx)(`button`,{className:`btn btn-secondary`,onClick:()=>g(``),children:`Clear Search`})]})]}),(0,f.jsx)(`style`,{children:`
        .games-books-root {
          padding-top: 10px;
          padding-bottom: 70px;
        }

        /* 1. Header Banner */
        .games-books-banner {
          padding: 28px 32px;
          margin: 16px 0 28px;
          border-radius: var(--radius-lg, 16px);
          background: linear-gradient(135deg, rgba(20, 24, 39, 0.85) 0%, rgba(15, 23, 42, 0.8) 100%);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);
        }
        .games-books-banner .main-heading {
          font-size: clamp(1.5rem, 3vw, 2.2rem);
          font-weight: 800;
          color: #ffffff;
          margin: 12px 0 10px;
          letter-spacing: -0.02em;
          line-height: 1.25;
        }
        .games-books-banner .subtext {
          font-size: 0.95rem;
          color: var(--text-muted, #94a3b8);
          line-height: 1.6;
          max-width: 840px;
          margin-bottom: 22px;
        }

        /* Switch Tabs */
        .switch-tabs {
          display: flex;
          align-items: center;
          gap: 8px;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .switch-tabs::-webkit-scrollbar {
          display: none;
        }
        .tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 10px;
          font-size: 0.88rem;
          font-weight: 700;
          background: rgba(255, 255, 255, 0.05);
          color: #94a3b8;
          border: 1px solid rgba(255, 255, 255, 0.1);
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }
        .tab-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }
        .tab-btn-active {
          background: #06b6d4;
          color: #000000;
          border-color: #06b6d4;
          font-weight: 700;
        }

        /* Controls Bar */
        .gb-controls-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          align-items: center;
          justify-content: space-between;
          margin-top: 20px;
          padding-top: 18px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .gb-search-wrap {
          position: relative;
          display: flex;
          align-items: center;
          flex: 1 1 280px;
          max-width: 440px;
          background: rgba(10, 14, 26, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          padding: 0 12px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .gb-search-wrap:focus-within {
          border-color: #06b6d4;
          box-shadow: 0 0 0 2px rgba(6, 182, 212, 0.2);
        }
        .gb-search-icon {
          color: #94a3b8;
          margin-right: 8px;
          flex-shrink: 0;
        }
        .gb-search-input {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: #ffffff;
          font-size: 0.9rem;
          padding: 10px 0;
        }
        .gb-search-input::placeholder {
          color: #64748b;
        }
        .gb-clear-btn {
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
        }
        .gb-sort-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .gb-sort-dropdown {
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

        /* 2. Grid & Cards */
        .items-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 22px;
          margin-top: 10px;
        }
        .gb-card {
          display: flex;
          flex-direction: column;
          border-radius: 16px;
          overflow: hidden;
          background: rgba(18, 24, 38, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          cursor: pointer;
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .gb-card:hover {
          transform: translateY(-4px);
          border-color: rgba(6, 182, 212, 0.4);
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(6, 182, 212, 0.15);
        }
        .gb-poster-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #0b0f19;
        }
        .gb-poster-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .gb-card:hover .gb-poster-img {
          transform: scale(1.04);
        }
        .gb-fallback {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
          background: rgba(15, 23, 42, 0.9);
        }
        .gb-platform-pill {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(10, 14, 26, 0.88);
          color: #38bdf8;
          font-size: 0.74rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
          backdrop-filter: blur(8px);
          border: 1px solid rgba(56, 189, 248, 0.3);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
        }
        .gb-content {
          padding: 18px 20px 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .gb-title {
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
        .gb-meta-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 12px;
        }
        .gb-detail-line {
          font-size: 0.84rem;
          color: #cbd5e1;
          margin: 0 0 6px;
        }
        .gb-detail-line strong {
          color: #94a3b8;
        }
        .gb-synopsis {
          font-size: 0.85rem;
          color: #94a3b8;
          line-height: 1.5;
          margin: 6px 0 12px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }
        .gb-actions {
          margin-top: auto;
          padding-top: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }
        .gb-action-btn {
          width: 100%;
          justify-content: center;
          gap: 8px;
        }
        .gb-empty-state {
          text-align: center;
          padding: 60px 20px;
          border-radius: 16px;
          margin-top: 20px;
        }
        .gb-empty-icon {
          color: #64748b;
          margin-bottom: 14px;
        }

        /* Mobile Breakpoints */
        @media (max-width: 640px) {
          .games-books-banner {
            padding: 20px 16px;
            margin: 10px 0 18px;
          }
          .switch-tabs {
            width: 100%;
          }
          .tab-btn {
            flex: 1;
            justify-content: center;
            padding: 9px 12px;
            font-size: 0.82rem;
          }
          .gb-controls-bar {
            flex-direction: column;
            align-items: stretch;
          }
          .gb-search-wrap {
            max-width: 100%;
          }
          .gb-sort-dropdown {
            width: 100%;
          }
          .items-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }
      `})]})}export{p as default};