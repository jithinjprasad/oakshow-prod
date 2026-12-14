import{a as e,r as t,t as n}from"./jsx-runtime-BJlj-rJB.js";import{t as r}from"./video-Df3ujtM9.js";import{B as i,D as a,E as o,J as s}from"./index-DYS6ZfEs.js";var c=e(t(),1),l=n();function u({trailersData:e,onPlayVideo:t,onSelectMovie:n}){let[u,d]=(0,c.useState)(``),[f,p]=(0,c.useState)(`all`),m=(e||[]).flatMap(e=>e.videos&&e.videos.length>0?e.videos.map((t,n)=>({id:`${e.id}-${n}`,title:t.title||e.title,youtubeId:t.youtubeId||(t.url?.includes(`v=`)?t.url.split(`v=`)[1]?.split(`&`)[0]:null),relatedMovie:e.relatedMovie||e.id,filename:e.filename,raw:t})):[{id:e.id,title:e.title,youtubeId:e.youtubeId||(e.url?.includes(`v=`)?e.url.split(`v=`)[1]?.split(`&`)[0]:null),relatedMovie:e.relatedMovie||e.id,filename:e.filename,raw:e}]).filter(e=>e.youtubeId).filter(e=>e.title.toLowerCase().includes(u.toLowerCase())||e.relatedMovie&&e.relatedMovie.toLowerCase().includes(u.toLowerCase()));return(0,l.jsxs)(`div`,{className:`trailers-hub-root tab-view animate-fade-in`,children:[(0,l.jsxs)(`div`,{className:`trailers-hero-banner glass-panel`,children:[(0,l.jsxs)(`div`,{className:`badge badge-red`,children:[(0,l.jsx)(i,{size:14}),(0,l.jsx)(`span`,{children:`OFFICIAL VIDEO VAULT & TRAILERS`})]}),(0,l.jsx)(`h2`,{className:`trailers-main-title`,children:`Trending Movie & Series Trailers`}),(0,l.jsx)(`p`,{className:`trailers-subtitle`,children:`Watch high-definition teasers, official trailer launches, sneak peeks, and viral clips directly inside OakShow.`}),(0,l.jsxs)(`div`,{className:`trailers-search-bar`,children:[(0,l.jsx)(o,{size:18,className:`trailers-search-icon`}),(0,l.jsx)(`input`,{type:`text`,placeholder:`Search by movie title, series or trailer...`,value:u,onChange:e=>d(e.target.value),className:`trailers-search-input`}),u&&(0,l.jsx)(`button`,{className:`trailers-clear-btn`,onClick:()=>d(``),"aria-label":`Clear Search`,children:(0,l.jsx)(X,{size:14})})]})]}),m.length>0&&(0,l.jsxs)(`div`,{className:`trailers-spotlight-box glass-panel`,children:[(0,l.jsx)(`div`,{className:`tsb-video-frame`,children:(0,l.jsx)(`iframe`,{src:`https://www.youtube-nocookie.com/embed/${m[0].youtubeId}?rel=0`,title:m[0].title,allow:`accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture`,allowFullScreen:!0,className:`tsb-iframe`})}),(0,l.jsxs)(`div`,{className:`tsb-info`,children:[(0,l.jsx)(`span`,{className:`badge badge-gold`,children:`SPOTLIGHT TRAILER`}),(0,l.jsx)(`h3`,{className:`tsb-title`,children:m[0].title}),(0,l.jsx)(`p`,{className:`tsb-desc`,children:`Click below to explore full details and ratings for this title on OakShow.`}),m[0].relatedMovie&&(0,l.jsxs)(`button`,{className:`btn btn-secondary tsb-action-btn`,onClick:()=>n&&n(m[0].relatedMovie),children:[(0,l.jsx)(`span`,{children:`View Title Details`}),(0,l.jsx)(s,{size:14})]})]})]}),(0,l.jsxs)(`div`,{className:`trailers-grid-section`,children:[(0,l.jsx)(`div`,{className:`section-header`,children:(0,l.jsxs)(`div`,{className:`section-title-group`,children:[(0,l.jsx)(r,{size:20,className:`text-gold`}),(0,l.jsxs)(`h3`,{children:[`Trailers Archive (`,m.length,`)`]})]})}),m.length>0?(0,l.jsx)(`div`,{className:`trailers-cards-grid`,children:m.slice(0,48).map(e=>(0,l.jsxs)(`div`,{className:`trailer-card glass-card clickable`,onClick:()=>t&&t(e.youtubeId,e.title),children:[(0,l.jsxs)(`div`,{className:`trailer-thumbnail-wrap`,children:[(0,l.jsx)(`img`,{src:`https://img.youtube.com/vi/${e.youtubeId}/hqdefault.jpg`,alt:e.title,className:`trailer-thumb-img`,loading:`lazy`}),(0,l.jsx)(`div`,{className:`trailer-play-overlay`,children:(0,l.jsx)(`div`,{className:`play-icon-circle`,children:(0,l.jsx)(a,{size:22,fill:`#ffffff`,color:`#ffffff`})})})]}),(0,l.jsxs)(`div`,{className:`trailer-card-body`,children:[(0,l.jsx)(`h4`,{className:`trailer-card-title`,children:e.title}),(0,l.jsxs)(`div`,{className:`trailer-card-footer`,children:[(0,l.jsx)(`span`,{className:`trailer-provider-badge`,children:`YouTube HD`}),e.relatedMovie&&(0,l.jsxs)(`button`,{className:`trailer-movie-link`,onClick:t=>{t.stopPropagation(),n&&n(e.relatedMovie)},children:[(0,l.jsx)(`span`,{children:`Movie Hub`}),(0,l.jsx)(s,{size:12})]})]})]})]},e.id))}):(0,l.jsxs)(`div`,{className:`trailers-empty-state glass-panel`,children:[(0,l.jsx)(i,{size:42,className:`trailers-empty-icon`}),(0,l.jsx)(`h3`,{children:`No trailers match your search`}),(0,l.jsx)(`p`,{children:`Try searching for a different movie title or reset your search query.`}),(0,l.jsx)(`button`,{className:`btn btn-secondary`,onClick:()=>d(``),children:`Clear Search`})]})]}),(0,l.jsx)(`style`,{children:`
        .trailers-hub-root {
          padding-top: 10px;
          padding-bottom: 70px;
        }

        /* 1. Header Banner */
        .trailers-hero-banner {
          padding: 28px 32px;
          margin: 16px 0 28px;
          border-radius: var(--radius-lg, 16px);
          background: linear-gradient(135deg, rgba(20, 24, 39, 0.85) 0%, rgba(15, 23, 42, 0.8) 100%);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);
        }
        .trailers-main-title {
          font-size: clamp(1.5rem, 3vw, 2.2rem);
          font-weight: 800;
          color: #ffffff;
          margin: 12px 0 10px;
          letter-spacing: -0.02em;
          line-height: 1.25;
        }
        .trailers-subtitle {
          font-size: 0.95rem;
          color: var(--text-muted, #94a3b8);
          line-height: 1.6;
          max-width: 840px;
          margin-bottom: 22px;
        }
        .trailers-search-bar {
          position: relative;
          display: flex;
          align-items: center;
          max-width: 520px;
          background: rgba(10, 14, 26, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          padding: 0 14px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .trailers-search-bar:focus-within {
          border-color: #ef4444;
          box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2);
        }
        .trailers-search-icon {
          color: #94a3b8;
          margin-right: 10px;
          flex-shrink: 0;
        }
        .trailers-search-input {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: #ffffff;
          font-size: 0.92rem;
          padding: 12px 0;
        }
        .trailers-search-input::placeholder {
          color: #64748b;
        }
        .trailers-clear-btn {
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
        }

        /* 2. Spotlight Box */
        .trailers-spotlight-box {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 24px;
          padding: 24px;
          border-radius: 18px;
          background: linear-gradient(135deg, rgba(24, 18, 30, 0.85) 0%, rgba(15, 23, 42, 0.85) 100%);
          border: 1px solid rgba(239, 68, 68, 0.25);
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4), 0 0 25px rgba(239, 68, 68, 0.08);
          margin-bottom: 32px;
          align-items: center;
        }
        .tsb-video-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 12px;
          overflow: hidden;
          background: #000;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
        }
        .tsb-iframe {
          width: 100%;
          height: 100%;
          border: none;
          display: block;
        }
        .tsb-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
        }
        .tsb-title {
          font-size: clamp(1.2rem, 2vw, 1.6rem);
          font-weight: 800;
          color: #ffffff;
          margin: 0;
          line-height: 1.3;
        }
        .tsb-desc {
          font-size: 0.92rem;
          color: #94a3b8;
          line-height: 1.6;
          margin: 0;
        }
        .tsb-action-btn {
          margin-top: 4px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        /* 3. Trailers Archive Grid */
        .trailers-grid-section {
          margin-top: 16px;
        }
        .section-header {
          margin-bottom: 20px;
        }
        .section-title-group {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .section-title-group h3 {
          font-size: 1.3rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0;
        }
        .trailers-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }
        .trailer-card {
          display: flex;
          flex-direction: column;
          border-radius: 14px;
          overflow: hidden;
          background: rgba(18, 24, 38, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          cursor: pointer;
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .trailer-card:hover {
          transform: translateY(-4px);
          border-color: rgba(239, 68, 68, 0.4);
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.45), 0 0 20px rgba(239, 68, 68, 0.15);
        }
        .trailer-thumbnail-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #0b0f19;
        }
        .trailer-thumb-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .trailer-card:hover .trailer-thumb-img {
          transform: scale(1.05);
        }
        .trailer-play-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s ease;
        }
        .trailer-card:hover .trailer-play-overlay {
          background: rgba(0, 0, 0, 0.15);
        }
        .play-icon-circle {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: rgba(239, 68, 68, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 16px rgba(239, 68, 68, 0.5);
          transition: transform 0.25s ease, background 0.25s ease;
        }
        .trailer-card:hover .play-icon-circle {
          transform: scale(1.12);
          background: #ef4444;
        }
        .trailer-card-body {
          padding: 14px 16px 16px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .trailer-card-title {
          font-size: 0.96rem;
          font-weight: 700;
          color: #f1f5f9;
          line-height: 1.4;
          margin: 0 0 10px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }
        .trailer-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 10px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }
        .trailer-provider-badge {
          font-size: 0.72rem;
          font-weight: 700;
          color: #ef4444;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.25);
          padding: 2px 8px;
          border-radius: 4px;
        }
        .trailer-movie-link {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: none;
          border: none;
          color: #94a3b8;
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .trailer-movie-link:hover {
          color: #ffffff;
        }
        .trailers-empty-state {
          text-align: center;
          padding: 60px 20px;
          border-radius: 16px;
          margin-top: 20px;
        }
        .trailers-empty-icon {
          color: #64748b;
          margin-bottom: 14px;
        }

        /* Mobile Breakpoints */
        @media (max-width: 768px) {
          .trailers-spotlight-box {
            grid-template-columns: 1fr;
            gap: 18px;
            padding: 18px;
          }
          .tsb-info {
            width: 100%;
          }
          .tsb-action-btn {
            width: 100%;
            justify-content: center;
          }
        }
        @media (max-width: 640px) {
          .trailers-hero-banner {
            padding: 20px 16px;
            margin: 10px 0 18px;
          }
          .trailers-search-bar {
            max-width: 100%;
          }
          .trailers-cards-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
          .trailer-card-body {
            padding: 10px 12px 12px;
          }
          .trailer-card-title {
            font-size: 0.85rem;
            line-height: 1.35;
            margin-bottom: 8px;
          }
          .play-icon-circle {
            width: 38px;
            height: 38px;
          }
        }
        @media (max-width: 420px) {
          .trailers-cards-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}export{u as default};