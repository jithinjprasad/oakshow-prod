import{n as e,r as t,t as n}from"./jsx-runtime-BJlj-rJB.js";import{K as r,L as i,_ as a}from"./index-CJ71LICq.js";var o=e(`cloud`,[[`path`,{d:`M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z`,key:`p7xjir`}]]),s=e(`trash-2`,[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]]);t();var c=n();function l({isOpen:e,onClose:t,bookmarkedMovies:n,bookmarks:l,onSelectMovie:u,onRemoveBookmark:d,onClearAll:f,currentUser:p,onOpenAuth:m}){return e?(0,c.jsxs)(`div`,{className:`bookmarks-backdrop animate-fade-in`,onClick:t,children:[(0,c.jsxs)(`div`,{className:`bookmarks-drawer`,onClick:e=>e.stopPropagation(),children:[(0,c.jsxs)(`div`,{className:`bookmarks-header`,children:[(0,c.jsxs)(`div`,{className:`bookmarks-title-group`,children:[(0,c.jsx)(r,{size:20,fill:`#ffb800`,color:`#ffb800`}),(0,c.jsxs)(`h3`,{children:[`Your Watchlist (`,(Array.isArray(n)?n:Array.isArray(l)?l:[]).length,`)`]})]}),(0,c.jsx)(`button`,{className:`bookmarks-close-btn`,onClick:t,children:(0,c.jsx)(a,{size:20})})]}),p?(0,c.jsxs)(`div`,{className:`watchlist-cloud-status-banner`,children:[(0,c.jsx)(o,{size:14,className:`text-emerald`}),(0,c.jsx)(`span`,{children:`Watchlist synced with your account`})]}):(0,c.jsxs)(`div`,{className:`watchlist-signin-prompt-banner`,children:[(0,c.jsx)(`span`,{children:`Save across devices?`}),(0,c.jsx)(`button`,{type:`button`,className:`watchlist-signin-link`,onClick:()=>{t(),m&&m(`signin`)},children:`Sign in to sync`})]}),(0,c.jsx)(`div`,{className:`bookmarks-body`,children:n.length>0?(0,c.jsx)(`div`,{className:`bookmarks-list`,children:n.map(e=>{let n=e.poster?e.poster.startsWith(`/`)?e.poster:`/${e.poster}`:null,r=e.filename?e.filename.startsWith(`/`)?e.filename:`/${e.filename}`:`/${e.id}.html`;return(0,c.jsxs)(`a`,{href:r,className:`bookmark-row`,onClick:n=>{n.metaKey||n.ctrlKey||n.shiftKey||n.button===1||(n.preventDefault(),u(e),t())},children:[(0,c.jsx)(`div`,{className:`bookmark-poster`,children:n?(0,c.jsx)(`img`,{src:n,alt:e.title,onError:e=>{e.target.src=`/favicon.png`}}):(0,c.jsx)(i,{size:18})}),(0,c.jsxs)(`div`,{className:`bookmark-meta`,children:[(0,c.jsx)(`h4`,{className:`bookmark-movie-title`,children:e.title}),(0,c.jsxs)(`div`,{className:`bookmark-tags`,children:[e.year&&(0,c.jsx)(`span`,{children:e.year}),e.language&&(0,c.jsxs)(`span`,{children:[`• `,e.language.split(` `)[0]]})]})]}),(0,c.jsx)(`button`,{className:`bookmark-delete-btn`,onClick:t=>{t.stopPropagation(),d(e.id)},title:`Remove`,children:(0,c.jsx)(s,{size:16})})]},e.id)})}):(0,c.jsxs)(`div`,{className:`bookmarks-empty`,children:[(0,c.jsx)(r,{size:40,className:`empty-bm-icon`}),(0,c.jsx)(`h4`,{children:`Your Watchlist is empty`}),(0,c.jsx)(`p`,{children:`Click the bookmark icon on any movie or show card to save it for quick access.`})]})}),n.length>0&&(0,c.jsx)(`div`,{className:`bookmarks-footer`,children:(0,c.jsxs)(`button`,{className:`clear-all-btn`,onClick:f,children:[(0,c.jsx)(s,{size:14}),(0,c.jsx)(`span`,{children:`Clear Entire Watchlist`})]})})]}),(0,c.jsx)(`style`,{children:`
        .bookmarks-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(3, 5, 8, 0.75);
          backdrop-filter: blur(8px);
          z-index: 1050;
          display: flex;
          justify-content: flex-end;
        }
        .bookmarks-drawer {
          width: 100%;
          max-width: 420px;
          height: 100%;
          background: var(--bg-surface);
          border-left: 1px solid var(--border-subtle);
          box-shadow: var(--shadow-lg);
          display: flex;
          flex-direction: column;
          animation: slideInRight 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .bookmarks-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          border-bottom: 1px solid var(--border-subtle);
          background: var(--bg-surface-elevated);
        }
        .watchlist-cloud-status-banner {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 24px;
          background: rgba(5, 150, 105, 0.08);
          border-bottom: 1px solid rgba(5, 150, 105, 0.2);
          font-size: 0.76rem;
          font-weight: 700;
          color: var(--accent-emerald);
        }
        .watchlist-signin-prompt-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 24px;
          background: rgba(2, 132, 199, 0.08);
          border-bottom: 1px solid rgba(2, 132, 199, 0.2);
          font-size: 0.76rem;
          color: var(--text-muted);
        }
        .watchlist-signin-link {
          background: none;
          border: none;
          padding: 0;
          color: var(--accent-primary);
          font-weight: 800;
          cursor: pointer;
          font-size: 0.76rem;
        }
        .watchlist-signin-link:hover {
          text-decoration: underline;
        }
        .bookmarks-title-group {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .bookmarks-title-group h3 {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-heading);
        }
        .bookmarks-close-btn {
          color: var(--text-muted);
          padding: 4px;
        }
        .bookmarks-close-btn:hover {
          color: var(--text-main);
        }
        .bookmarks-body {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
        }
        .bookmarks-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .bookmark-row {
          text-decoration: none;
          color: inherit;
          display: flex;
          align-items: center;
          gap: 12px;
          background: var(--bg-primary);
          border: 1px solid var(--border-subtle);
          padding: 10px;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .bookmark-row:visited,
        .bookmark-row:hover,
        .bookmark-row:active,
        .bookmark-row:focus {
          text-decoration: none;
          color: inherit;
        }
        .bookmark-row:hover {
          background: var(--bg-surface-elevated);
          border-color: var(--accent-primary);
          transform: translateX(-3px);
        }
        .bookmark-poster {
          width: 44px;
          height: 60px;
          border-radius: var(--radius-sm);
          overflow: hidden;
          background: var(--bg-surface-elevated);
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-dim);
        }
        .bookmark-poster img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .bookmark-meta {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .bookmark-movie-title {
          font-size: 0.92rem;
          font-weight: 700;
          color: var(--text-heading);
          line-height: 1.3;
        }
        .bookmark-tags {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .bookmark-delete-btn {
          color: var(--text-dim);
          padding: 6px;
          border-radius: 4px;
          transition: color var(--transition-fast);
        }
        .bookmark-delete-btn:hover {
          color: var(--accent-red);
        }
        .bookmarks-empty {
          text-align: center;
          padding: 60px 20px;
          color: var(--text-muted);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
        .empty-bm-icon {
          color: var(--accent-gold);
          opacity: 0.5;
        }
        .bookmarks-footer {
          padding: 16px 24px;
          border-top: 1px solid var(--border-subtle);
          background: var(--bg-surface-elevated);
        }
        .clear-all-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: var(--accent-red);
          font-size: 0.85rem;
          font-weight: 600;
          padding: 8px;
        }
        .clear-all-btn:hover {
          text-decoration: underline;
        }
      `})]}):null}export{l as default};