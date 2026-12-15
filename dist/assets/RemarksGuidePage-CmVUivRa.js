import{a as e,r as t,t as n}from"./jsx-runtime-BJlj-rJB.js";import{t as r}from"./award-CAIE7yWD.js";import{m as i}from"./index-CThSAIeE.js";var a=e(t(),1),o=n();function s({onNavigate:e}){return(0,a.useEffect)(()=>{window.scrollTo(0,0)},[]),(0,o.jsxs)(`div`,{className:`remarks-page-container`,children:[(0,o.jsx)(`style`,{children:`
        .remarks-page-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 40px 20px 80px;
        }
        
        .remarks-page-header {
          text-align: center;
          margin-bottom: 48px;
        }

        .remarks-page-icon-wrap {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 80px;
          height: 80px;
          border-radius: var(--radius-full);
          background: rgba(245, 158, 11, 0.1);
          margin-bottom: 24px;
        }

        .remarks-page-title {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--text-heading);
          margin-bottom: 16px;
        }

        .remarks-page-subtitle {
          font-size: 1.2rem;
          color: var(--text-muted);
          max-width: 600px;
          margin: 0 auto 32px;
        }

        .remarks-intro-text {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--text-main);
          margin-bottom: 48px;
          text-align: center;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
        }

        .remarks-cards-grid {
          display: grid;
          gap: 24px;
        }

        .remarks-page-card {
          display: flex;
          gap: 24px;
          padding: 32px;
          border-radius: var(--radius-xl);
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          box-shadow: var(--shadow-md);
          align-items: center;
        }

        .remarks-page-card-icon {
          width: 100px;
          height: 100px;
          object-fit: contain;
          flex-shrink: 0;
        }

        .remarks-page-card-info {
          flex-grow: 1;
        }

        .remarks-page-card-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 12px;
        }

        .remarks-page-card-title {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-heading);
          margin: 0;
        }

        .remarks-page-card-desc {
          font-size: 1.1rem;
          line-height: 1.6;
          color: var(--text-main);
          margin: 0;
        }

        .remarks-page-card .verdict-badge {
          position: static;
        }

        @media (max-width: 768px) {
          .remarks-page-title {
            font-size: 2rem;
          }
          .remarks-page-card {
            flex-direction: column;
            text-align: center;
            padding: 24px;
          }
          .remarks-page-card-header {
            flex-direction: column;
            justify-content: center;
          }
        }
      `}),(0,o.jsxs)(`div`,{className:`remarks-page-header`,children:[(0,o.jsx)(`div`,{className:`remarks-page-icon-wrap`,children:(0,o.jsx)(r,{size:40,className:`text-gold`})}),(0,o.jsx)(`h1`,{className:`remarks-page-title`,children:`Various Remarks at OakShow and Their Meanings`}),(0,o.jsx)(`p`,{className:`remarks-page-subtitle`,children:`Official OakShow Verdict Certificates — Introduced July 24th, 2018`})]}),(0,o.jsxs)(`p`,{className:`remarks-intro-text`,children:[`Based on its performance and nature, we at `,(0,o.jsx)(`strong`,{children:`OakShow`}),` give 4 different remarks to each Movie, Series, Game, or Book. We introduced this concept from `,(0,o.jsx)(`strong`,{children:`July 24th, 2018`}),` to help users immediately identify critically acclaimed titles. The 4 official remarks and their meanings are:`]}),(0,o.jsx)(`div`,{className:`remarks-cards-grid`,children:i.map((e,t)=>(0,o.jsxs)(`div`,{className:`remarks-page-card ${e.badgeClass}`,children:[(0,o.jsx)(`img`,{src:e.icon,alt:e.title,className:`remarks-page-card-icon`,onError:e=>{e.target.src=`/favicon.png`}}),(0,o.jsxs)(`div`,{className:`remarks-page-card-info`,children:[(0,o.jsxs)(`div`,{className:`remarks-page-card-header`,children:[(0,o.jsx)(`h3`,{className:`remarks-page-card-title`,children:e.title}),(0,o.jsx)(`span`,{className:`verdict-badge ${e.badgeClass}`,children:e.range})]}),(0,o.jsx)(`p`,{className:`remarks-page-card-desc`,children:e.meaning})]})]},t))})]})}export{s as default};