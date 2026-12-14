import{a as e,r as t,t as n}from"./jsx-runtime-BJlj-rJB.js";import{t as r}from"./arrow-left-Bfx1pwpc.js";import{t as i}from"./award-CAIE7yWD.js";import{t as a}from"./circle-check-C12hOSBu.js";import{t as o}from"./map-pin-CvVkicNz.js";import{t as s}from"./sliders-horizontal-C6CPMqRp.js";import{F as c,G as l,J as u,L as d,R as f,S as p,g as m,q as h}from"./index-CJ71LICq.js";var g=e(t(),1),_=n();function v({critic:e,allReviews:t,onNavigate:n,onBack:v}){let[y,b]=(0,g.useState)(`date-desc`),x=e=>{let t=e.id||(e.link?e.link.replace(`.html`,``):e.targetId);t&&n?n(t):e.targetId&&n&&n(`movie/${e.targetId}`)},S=(0,g.useMemo)(()=>!t||!e?[]:[...t.filter(t=>t.criticId===e.id||t.author?.toLowerCase()===e.name?.toLowerCase())].sort((e,t)=>{let n=e=>{if(!e)return 0;let t=e.split(`-`);return t.length===3?new Date(t[2],t[1]-1,t[0]).getTime():new Date(e).getTime()||0},r=e.timestamp||n(e.date),i=t.timestamp||n(t.date);return y===`date-desc`?i-r:y===`date-asc`?r-i:y===`rating-desc`?(t.score||0)-(e.score||0):y===`rating-asc`?(e.score||0)-(t.score||0):0}),[t,e,y]);if(!e)return(0,_.jsxs)(`div`,{className:`container py-5 text-center`,children:[(0,_.jsx)(`h2`,{children:`Critic Profile Not Found`}),(0,_.jsx)(`button`,{className:`btn btn-primary mt-3`,onClick:()=>n?n(`reviews`):null,children:`Back to All Reviews`})]});let C=e.avatar?e.avatar.startsWith(`/`)?e.avatar:`/${e.avatar}`:`/favicon.png`;return e.coverImage&&(e.coverImage.startsWith(`/`)?e.coverImage:`${e.coverImage}`),(0,_.jsxs)(`div`,{className:`critic-profile-page-root animate-fade-in`,children:[(0,_.jsxs)(`div`,{className:`container`,children:[(0,_.jsx)(`div`,{className:`profile-top-nav`,children:(0,_.jsxs)(`button`,{className:`back-link-btn`,onClick:()=>v?v():n(`reviews`),children:[(0,_.jsx)(r,{size:16}),(0,_.jsx)(`span`,{children:`Back to Critic Reviews & Remarks`})]})}),(0,_.jsx)(`div`,{className:`critic-hero-card glass-card`,children:(0,_.jsxs)(`div`,{className:`critic-hero-body`,children:[(0,_.jsxs)(`div`,{className:`critic-avatar-wrapper`,children:[(0,_.jsx)(`img`,{src:C,alt:e.name,className:`critic-profile-avatar`,onError:e=>{e.target.src=`/favicon.png`}}),(0,_.jsx)(`div`,{className:`critic-verified-pill`,title:`OakShow Certified Reviewer`,children:(0,_.jsx)(a,{size:16,fill:`#00d26a`,color:`#0a0e17`})})]}),(0,_.jsxs)(`div`,{className:`critic-main-info`,children:[(0,_.jsxs)(`div`,{className:`critic-badge-row`,children:[(0,_.jsxs)(`span`,{className:`badge badge-gold`,children:[(0,_.jsx)(i,{size:13}),`OAKSHOW CERTIFIED CRITIC`]}),e.location&&(0,_.jsxs)(`span`,{className:`critic-location-tag`,children:[(0,_.jsx)(o,{size:13}),e.location]}),e.joiningDate&&(0,_.jsxs)(`span`,{className:`critic-date-tag`,children:[(0,_.jsx)(l,{size:13}),`Active Since: `,e.joiningDate]})]}),(0,_.jsx)(`h1`,{className:`critic-profile-name`,children:e.name}),(0,_.jsx)(`p`,{className:`critic-profile-designation`,children:e.designation||`OakShow Movie Critic & Reviewer`}),(0,_.jsx)(`p`,{className:`critic-profile-bio`,children:e.bio||`Unbiased, analytical cinema critique and authentic reviews.`}),e.socials&&e.socials.length>0&&(0,_.jsxs)(`div`,{className:`critic-socials-row`,children:[(0,_.jsx)(`span`,{className:`socials-label`,children:`Connect:`}),e.socials.map((e,t)=>(0,_.jsxs)(`a`,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,className:`critic-social-chip`,children:[(0,_.jsx)(c,{size:13}),(0,_.jsx)(`span`,{children:e.platform}),(0,_.jsx)(f,{size:11})]},t))]})]}),(0,_.jsxs)(`div`,{className:`critic-stats-column glass-panel`,children:[(0,_.jsxs)(`div`,{className:`c-stat-box`,children:[(0,_.jsx)(`span`,{className:`c-stat-num`,children:S.length}),(0,_.jsx)(`span`,{className:`c-stat-lbl`,children:`Reviews Published`})]}),(0,_.jsx)(`div`,{className:`c-stat-divider`}),(0,_.jsxs)(`div`,{className:`c-stat-box`,children:[(0,_.jsxs)(`span`,{className:`c-stat-num text-gold`,children:[e.avgRating||`3.5`,` / 5`]}),(0,_.jsx)(`span`,{className:`c-stat-lbl`,children:`Average Rating`})]}),e.hobbies&&(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(`div`,{className:`c-stat-divider`}),(0,_.jsxs)(`div`,{className:`c-stat-box hobbies-box`,children:[(0,_.jsx)(`span`,{className:`hobbies-lbl`,children:`Hobbies:`}),(0,_.jsx)(`span`,{className:`hobbies-txt`,children:e.hobbies})]})]})]})]})}),(0,_.jsxs)(`div`,{className:`critic-reviews-section`,children:[(0,_.jsxs)(`div`,{className:`section-header-row`,children:[(0,_.jsxs)(`div`,{className:`section-title-wrap`,children:[(0,_.jsx)(p,{size:20,className:`text-gold`}),(0,_.jsxs)(`h2`,{children:[`Reviews by `,e.name,` (`,S.length,` Publications)`]})]}),(0,_.jsxs)(`div`,{className:`reviews-sort-bar`,children:[(0,_.jsx)(s,{size:14,className:`text-muted`}),(0,_.jsx)(`label`,{htmlFor:`critic-sort`,children:`Sort By:`}),(0,_.jsxs)(`select`,{id:`critic-sort`,value:y,onChange:e=>b(e.target.value),className:`critic-sort-select`,children:[(0,_.jsx)(`option`,{value:`date-desc`,children:`Date of Publication (Newest First)`}),(0,_.jsx)(`option`,{value:`date-asc`,children:`Date of Publication (Oldest First)`}),(0,_.jsx)(`option`,{value:`rating-desc`,children:`Highest Rated First`}),(0,_.jsx)(`option`,{value:`rating-asc`,children:`Lowest Rated First`})]})]})]}),(0,_.jsxs)(`p`,{className:`section-subtitle`,children:[`All reviews written by `,e.name,`, organized chronologically by date of publication with authentic OakShow score ratings.`]}),S.length>0?(0,_.jsx)(`div`,{className:`critic-timeline-list`,children:S.map((e,t)=>{let r=m(e.score==null?e.remark:e.score),i=e.banner?e.banner.startsWith(`/`)?e.banner:`/${e.banner}`:`/favicon.png`;return(0,_.jsxs)(`div`,{className:`critic-timeline-item glass-card`,children:[(0,_.jsxs)(`div`,{className:`timeline-date-col`,children:[(0,_.jsxs)(`div`,{className:`date-badge-pill`,children:[(0,_.jsx)(l,{size:14}),(0,_.jsx)(`span`,{children:e.date||`Publication`})]}),(0,_.jsxs)(`span`,{className:`timeline-seq-num`,children:[`#`,S.length-t]})]}),(0,_.jsxs)(`div`,{className:`timeline-poster-wrap`,onClick:()=>x(e),children:[(0,_.jsx)(`img`,{src:i,alt:e.title,className:`timeline-poster-img`,loading:`lazy`,onError:e=>{e.target.src=`/favicon.png`}}),(0,_.jsxs)(`div`,{className:`verdict-ribbon ${r.badgeClass}`,title:r.meaning,children:[(0,_.jsx)(`img`,{src:r.icon,alt:r.title,className:`ribbon-cert-icon`}),(0,_.jsx)(`span`,{children:r.title})]})]}),(0,_.jsxs)(`div`,{className:`timeline-content-col`,children:[(0,_.jsxs)(`div`,{className:`timeline-header-meta`,children:[(0,_.jsxs)(`div`,{className:`legacy-rating-badge`,children:[(0,_.jsx)(`img`,{src:r.icon,alt:r.title,className:`oakshow-cert-icon-inline`}),(0,_.jsx)(`span`,{className:`score-val`,children:e.score==null?e.rating:`${e.score} / 5.0`})]}),e.targetTitle&&(0,_.jsxs)(`span`,{className:`target-movie-tag`,children:[(0,_.jsx)(d,{size:12}),e.targetTitle]})]}),(0,_.jsx)(`h3`,{className:`timeline-review-title`,onClick:()=>x(e),children:e.title}),(0,_.jsx)(`p`,{className:`timeline-review-excerpt`,children:e.excerpt}),(0,_.jsxs)(`div`,{className:`timeline-actions-row`,children:[(0,_.jsxs)(`button`,{className:`btn-read-review`,onClick:()=>x(e),children:[(0,_.jsx)(h,{size:14}),(0,_.jsx)(`span`,{children:`Read Full Review`})]}),e.targetId&&(0,_.jsxs)(`button`,{className:`btn-view-movie`,onClick:()=>n(`movie/${e.targetId}`),children:[(0,_.jsx)(d,{size:14}),(0,_.jsxs)(`span`,{children:[`View `,e.targetTitle||`Movie`,` Hub`]}),(0,_.jsx)(u,{size:13})]})]})]})]},t)})}):(0,_.jsxs)(`div`,{className:`empty-reviews-state glass-panel text-center py-5`,children:[(0,_.jsx)(h,{size:36,className:`text-muted mb-2`}),(0,_.jsx)(`p`,{children:`No reviews found for this critic.`})]})]})]}),(0,_.jsx)(`style`,{children:`
        .critic-profile-page-root {
          padding-top: 20px;
          padding-bottom: 80px;
        }
        .critic-hero-card {
          margin: 24px 0 40px;
          padding: 40px;
          border-radius: 24px;
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          box-shadow: var(--shadow-lg);
          position: relative;
          overflow: hidden;
        }
        .critic-hero-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 140px;
          background: linear-gradient(to right, rgba(245, 158, 11, 0.15), transparent);
          z-index: 0;
        }
        .critic-hero-body {
          position: relative;
          z-index: 1;
          display: flex;
          gap: 40px;
          align-items: flex-start;
        }
        .critic-avatar-wrapper {
          position: relative;
          flex-shrink: 0;
        }
        .critic-profile-avatar {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid #f59e0b;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5), 0 0 30px rgba(245, 158, 11, 0.2);
        }
        .critic-verified-pill {
          position: absolute;
          bottom: 10px;
          right: 5px;
          background: #ffffff;
          border-radius: 50%;
          display: flex;
          padding: 2px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.4);
        }
        .critic-main-info {
          flex: 1;
        }
        .critic-profile-name {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--text-heading);
          margin: 0 0 8px;
          letter-spacing: -0.02em;
        }
        .critic-profile-designation {
          font-size: 1.1rem;
          color: var(--accent-gold);
          font-weight: 600;
          margin-bottom: 16px;
        }
        .critic-profile-bio {
          font-size: 1.05rem;
          color: var(--text-main);
          line-height: 1.6;
          max-width: 600px;
          margin-bottom: 24px;
        }
        .critic-badge-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 20px;
        }
        .critic-location-tag, .critic-date-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          color: var(--text-muted);
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          padding: 6px 12px;
          border-radius: 8px;
        }
        .critic-stats-column {
          width: 240px;
          flex-shrink: 0;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: 16px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .c-stat-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .c-stat-num {
          font-size: 2rem;
          font-weight: 800;
          color: var(--text-heading);
        }
        .c-stat-lbl {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-top: 4px;
        }
        .c-stat-divider {
          height: 1px;
          background: var(--border-subtle);
          width: 100%;
        }
        
        .hobbies-lbl {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--text-muted);
          letter-spacing: 0.05em;
          margin-bottom: 4px;
        }
        .hobbies-txt {
          font-size: 0.95rem;
          color: var(--text-heading);
          font-weight: 500;
        }
        .socials-label {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 600;
        }
        .critic-social-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 20px;
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          color: var(--text-main);
          font-size: 0.8rem;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .critic-social-chip:hover {
          background: var(--bg-surface);
          border-color: var(--accent-gold);
          color: var(--accent-gold);
          transform: translateY(-2px);
        }
        .btn-view-movie:hover {
          background: var(--bg-surface-elevated);
          transform: translateY(-2px);
        }
        .back-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          color: var(--text-main);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-bottom: 24px;
        }
        .back-link-btn:hover {
          background: var(--bg-surface);
          border-color: var(--accent-gold);
          color: var(--accent-gold);
        }

        /* Timeline Items */
        .critic-timeline-item {
          display: flex;
          gap: 24px;
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          padding: 24px;
          border-radius: 20px;
          margin-bottom: 24px;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }
        .critic-timeline-item:hover {
          transform: translateY(-4px);
          border-color: var(--accent-gold);
          background: var(--bg-surface-elevated);
        }
        .timeline-date-col {
          width: 120px;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
        }
        .timeline-poster-wrap {
          width: 160px;
          flex-shrink: 0;
          border-radius: 12px;
          overflow: hidden;
          position: relative;
          cursor: pointer;
        }
        .timeline-poster-img {
          width: 100%;
          aspect-ratio: 2/3;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .timeline-poster-wrap:hover .timeline-poster-img {
          transform: scale(1.05);
        }
        .timeline-content-col {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .timeline-review-title {
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--text-heading);
          margin: 12px 0;
          cursor: pointer;
        }
        .timeline-review-title:hover {
          color: var(--accent-gold);
        }
        .timeline-review-excerpt {
          font-size: 0.95rem;
          color: var(--text-main);
          line-height: 1.6;
          margin-bottom: 20px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        @media (max-width: 900px) {
          .critic-hero-body {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .critic-hero-card {
            padding: 30px 20px;
          }
          .critic-stats-column {
            width: 100%;
            flex-direction: row;
            justify-content: space-around;
            padding: 16px;
          }
          .c-stat-divider {
            width: 1px;
            height: auto;
          }
          .critic-badge-row {
            justify-content: center;
          }
          .critic-timeline-item {
            flex-direction: column;
            gap: 16px;
          }
          .timeline-date-col {
            width: 100%;
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
          .timeline-poster-wrap {
            width: 100%;
            aspect-ratio: 16/9;
          }
          .timeline-poster-img {
            aspect-ratio: 16/9;
          }
        }
      `})]})}export{v as default};