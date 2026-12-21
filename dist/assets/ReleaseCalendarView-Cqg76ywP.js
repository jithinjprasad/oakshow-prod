import{a as e,n as t,r as n,t as r}from"./jsx-runtime-BJlj-rJB.js";import{E as i,G as a,W as o,a as s}from"./index-B0Xns4qr.js";var c=t(`arrow-up-right`,[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]),l=e(n(),1),u=r();function d({releases:e=[],movies:t=[],onSelectMovie:n,onPlayTrailer:r,onNavigate:d,bookmarks:f=[],onToggleBookmark:p}){let[m,h]=(0,l.useState)(`All`),[g,_]=(0,l.useState)(`All`),[v,y]=(0,l.useState)(`All`),[b,x]=(0,l.useState)(`All`),[S,C]=(0,l.useState)(``),[w,T]=(0,l.useState)(`latest-high`),[E,D]=(0,l.useState)(()=>{try{let e=sessionStorage.getItem(`oakshow_scroll_releases`);if(e){let t=JSON.parse(e);if(t.visibleCount)return Math.max(24,t.visibleCount)}}catch{}return 24});(0,l.useEffect)(()=>{let e=!1;try{let t=sessionStorage.getItem(`oakshow_scroll_releases`);if(t){let n=JSON.parse(t);n.scrollY>0&&(e=!0,requestAnimationFrame(()=>{window.scrollTo({top:n.scrollY,behavior:`instant`})}),setTimeout(()=>{window.scrollTo({top:n.scrollY,behavior:`instant`})},60))}}catch{}e||window.scrollTo({top:0,left:0,behavior:`instant`})},[]),(0,l.useEffect)(()=>{let e=null,t=()=>{e&&clearTimeout(e),e=setTimeout(()=>{try{let e=window.scrollY||window.pageYOffset||0;e>0&&sessionStorage.setItem(`oakshow_scroll_releases`,JSON.stringify({scrollY:e,visibleCount:E}))}catch{}},100)};return window.addEventListener(`scroll`,t,{passive:!0}),()=>{e&&clearTimeout(e),window.removeEventListener(`scroll`,t)}},[E]);let O=(0,l.useMemo)(()=>{let e=new Map;if(!t||!Array.isArray(t))return e;for(let n=0;n<t.length;n++){let r=t[n];r.id&&e.set(r.id.toLowerCase(),r),r.title&&e.set(r.title.toLowerCase().trim(),r),r.filename&&e.set(r.filename.toLowerCase().replace(/\.html$/,``),r),r.fileName&&e.set(r.fileName.toLowerCase().replace(/\.html$/,``),r)}return e},[t]),k=(0,l.useMemo)(()=>[`All`,`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],[]),A=(0,l.useMemo)(()=>{let n=[],r=new Set,i=e=>{if(!e||typeof e!=`string`)return``;let t=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],n=e.toLowerCase();for(let e of t)if(n.includes(e.toLowerCase())||n.includes(e.toLowerCase().slice(0,3)))return e;return``};if(t&&Array.isArray(t))for(let e=0;e<t.length;e++){let a=t[e];if(!a||!a.title||a.status&&a.status.toLowerCase()===`upcoming`)continue;let o=a.title.toLowerCase().trim(),s=a.year||(a.releaseDate?a.releaseDate.match(/\b(20\d\d)\b/)?.[1]:``)||``,c=i(a.releaseDate),l=`${o}:${s}`;r.add(l);let u=a.ratings?.find(e=>e.source===`OakShow`)?.score,d=typeof a.score==`number`?a.score:parseFloat(u||a.ratings?.[0]?.score)||0,f=parseInt(s,10)||0,p=a.category;if(!p){let e=(a.language||``).toLowerCase();p=e.includes(`hindi`)||e.includes(`tamil`)||e.includes(`telugu`)||e.includes(`malayalam`)||e.includes(`kannada`)?`Indian`:e.includes(`english`)?`Hollywood`:`International`}n.push({id:a.id||o.replace(/[^a-zA-Z0-9]/g,``),title:a.title,poster:a.poster,alt:a.alt||a.title,category:p,language:a.language||`English`,genre:a.genre||``,year:s,numericYear:f,month:c,releaseDate:a.releaseDate||(c?`${c} ${s}`:s),ratings:a.ratings||[],scoreNum:d,duration:a.duration,booking:a.booking,videos:a.videos||[],filename:a.filename||a.fileName||(a.id?`${a.id}.html`:``),calendarId:null,calendarTitle:null})}if(e&&Array.isArray(e))for(let t=0;t<e.length;t++){let i=e[t];if(!i.items||!Array.isArray(i.items))continue;let a=i.category||`Indian`,o=i.year||``,s=i.month||``;for(let e=0;e<i.items.length;e++){let t=i.items[e];if(!t||!t.title)continue;let c=t.title.toLowerCase().trim(),l=`${c}:${o}`,u=n.find(e=>e.title.toLowerCase().trim()===c&&(e.year===o||!e.year));if(u){!u.month&&s&&(u.month=s),!u.calendarId&&i.id&&(u.calendarId=i.id,u.calendarTitle=i.title);continue}if(r.has(l))continue;r.add(l);let d=t.moreLink?t.moreLink.replace(/\.html$/i,``).replace(/^.*\//,``):t.id||t.title.replace(/[^a-zA-Z0-9]/g,``),f=O.get(d.toLowerCase())||O.get(c),p=f?.ratings&&f.ratings.length>0?f.ratings:t.ratings||[],m=p.find(e=>e.source===`OakShow`)?.score,h=parseFloat(m||p[0]?.score)||(typeof f?.score==`number`?f.score:0),g=parseInt(t.year||f?.year||o,10)||0;n.push({id:f?.id||d,title:t.title,poster:f?.poster||t.poster,alt:t.alt||f?.alt||t.title,category:t.category||f?.category||a,language:t.language||f?.language||`English`,genre:t.genre||f?.genre||``,year:t.year||f?.year||o,numericYear:g,month:s,releaseDate:t.releaseDate||f?.releaseDate||(s?`${s} ${o}`:o),ratings:p,scoreNum:h,duration:f?.duration,booking:f?.booking,videos:t.trailerLink?[{title:`${t.title} — Official Trailer`,url:t.trailerLink}]:f?.videos||[],filename:t.moreLink||f?.filename||f?.fileName||`${d}.html`,calendarId:i.id,calendarTitle:i.title})}}return n},[t,e,O]),j=(0,l.useMemo)(()=>{let e=new Set;for(let t=0;t<A.length;t++)A[t].year&&e.add(A[t].year);return[`All`,...Array.from(e).sort((e,t)=>t.localeCompare(e))]},[A]),M=(0,l.useMemo)(()=>{let e=new Set;for(let t=0;t<A.length;t++){let n=A[t].genre;n&&(/time\s*loop/i.test(n)&&e.add(`Time Loop`),/time\s*travel/i.test(n)&&e.add(`Time Travel`),n.replace(/time\s*loop/gi,``).replace(/time\s*travel/gi,``).split(/[\/, ]+/).forEach(t=>{let n=t.trim();n&&n.length>2&&e.add(n)}))}return[`All`,...Array.from(e).sort()]},[A]);(0,l.useEffect)(()=>{D(24)},[m,g,v,b,S,w]);let N=(0,l.useMemo)(()=>{let e=A;if(g!==`All`&&(e=e.filter(e=>e.category===g)),v!==`All`){let t=v.toLowerCase();e=e.filter(e=>e.genre&&e.genre.toLowerCase().includes(t))}if(m!==`All`&&(e=e.filter(e=>e.year===m)),b!==`All`){let t=b.toLowerCase();e=e.filter(e=>e.month&&e.month.toLowerCase()===t)}if(S.trim()){let t=S.toLowerCase().trim();e=e.filter(e=>e.title&&e.title.toLowerCase().includes(t)||e.language&&e.language.toLowerCase().includes(t)||e.genre&&e.genre.toLowerCase().includes(t))}return[...e].sort((e,t)=>{if(w===`latest-high`)return t.numericYear===e.numericYear?t.scoreNum===e.scoreNum?e.title.localeCompare(t.title):t.scoreNum-e.scoreNum:t.numericYear-e.numericYear;if(w===`newest`)return t.numericYear===e.numericYear?e.title.localeCompare(t.title):t.numericYear-e.numericYear;if(w===`oldest`){let n=e.numericYear||9999,r=t.numericYear||9999;return n===r?e.title.localeCompare(t.title):n-r}return w===`rating-high`?t.scoreNum===e.scoreNum?t.numericYear-e.numericYear:t.scoreNum-e.scoreNum:w===`rating-low`?e.scoreNum===t.scoreNum?t.numericYear-e.numericYear:e.scoreNum-t.scoreNum:w===`title-desc`?t.title.localeCompare(e.title):e.title.localeCompare(t.title)})},[A,g,v,m,b,S,w]),P=(0,l.useMemo)(()=>N.slice(0,E),[N,E]),F=(0,l.useMemo)(()=>m===`All`||b===`All`?null:e.find(e=>{let t=e.year===m,n=e.month&&e.month.toLowerCase()===b.toLowerCase(),r=g===`All`||e.category===g;return t&&n&&r})||null,[e,m,b,g]);return(0,u.jsxs)(`div`,{className:`release-calendar-root animate-fade-in`,children:[(0,u.jsxs)(`div`,{className:`catalog-header-banner glass-panel`,children:[(0,u.jsxs)(`div`,{className:`badge badge-gold`,children:[(0,u.jsx)(a,{size:14}),(0,u.jsx)(`span`,{children:`OFFICIAL THEATRICAL RELEASE MATRIX (2015 – 2026)`})]}),(0,u.jsx)(`h2`,{className:`catalog-main-title`,children:`Movies Released`}),(0,u.jsx)(`p`,{className:`catalog-subtitle`,children:`Explore complete premiere schedules, monthly release calendars, verified critic reviews, ratings, and trailers across Indian Cinema, Hollywood, and International releases.`}),(0,u.jsx)(`div`,{className:`release-quick-chips`,children:[{id:`All`,label:`🌐 All Cinema`},{id:`Indian`,label:`🇮🇳 Indian Cinema`},{id:`Hollywood`,label:`🎬 Hollywood`},{id:`International`,label:`🌍 International`}].map(e=>(0,u.jsx)(`button`,{className:`release-chip ${g===e.id?`release-chip-active`:``}`,onClick:()=>_(e.id),children:e.label},e.id))})]}),(0,u.jsxs)(`div`,{className:`catalog-filters-bar glass-panel`,children:[(0,u.jsxs)(`div`,{className:`filter-item`,children:[(0,u.jsx)(`label`,{children:`Industry`}),(0,u.jsxs)(`select`,{value:g,onChange:e=>_(e.target.value),children:[(0,u.jsx)(`option`,{value:`All`,children:`All Cinema`}),(0,u.jsx)(`option`,{value:`Indian`,children:`🇮🇳 Indian Cinema`}),(0,u.jsx)(`option`,{value:`Hollywood`,children:`🎬 Hollywood`}),(0,u.jsx)(`option`,{value:`International`,children:`🌍 International`})]})]}),(0,u.jsxs)(`div`,{className:`filter-item`,children:[(0,u.jsx)(`label`,{children:`Genre`}),(0,u.jsx)(`select`,{value:v,onChange:e=>y(e.target.value),children:M.map(e=>(0,u.jsx)(`option`,{value:e,children:e===`All`?`All Genres`:e},e))})]}),(0,u.jsxs)(`div`,{className:`filter-item`,children:[(0,u.jsx)(`label`,{children:`Release Year`}),(0,u.jsx)(`select`,{value:m,onChange:e=>h(e.target.value),children:j.map(e=>(0,u.jsx)(`option`,{value:e,children:e===`All`?`All Years`:e},e))})]}),(0,u.jsxs)(`div`,{className:`filter-item`,children:[(0,u.jsx)(`label`,{children:`Release Month`}),(0,u.jsx)(`select`,{value:b,onChange:e=>x(e.target.value),children:k.map(e=>(0,u.jsx)(`option`,{value:e,children:e===`All`?`All Months`:e},e))})]}),(0,u.jsxs)(`div`,{className:`filter-item`,children:[(0,u.jsx)(`label`,{children:`Sort By`}),(0,u.jsxs)(`select`,{value:w,onChange:e=>T(e.target.value),children:[(0,u.jsx)(`option`,{value:`latest-high`,children:`Latest & Highest Rated (Default)`}),(0,u.jsx)(`option`,{value:`newest`,children:`Newest to Oldest (Release Year)`}),(0,u.jsx)(`option`,{value:`oldest`,children:`Oldest to Newest (Earliest Premieres)`}),(0,u.jsx)(`option`,{value:`rating-high`,children:`Highest Rated to Lowest`}),(0,u.jsx)(`option`,{value:`rating-low`,children:`Lowest Rated to Highest`}),(0,u.jsx)(`option`,{value:`title-asc`,children:`Movie Title (A to Z)`}),(0,u.jsx)(`option`,{value:`title-desc`,children:`Movie Title (Z to A)`})]})]}),(0,u.jsxs)(`div`,{className:`filter-item search-filter-item`,children:[(0,u.jsx)(`label`,{children:`Search Releases`}),(0,u.jsxs)(`div`,{className:`cal-search-input-wrap`,children:[(0,u.jsx)(i,{size:16,className:`text-muted`}),(0,u.jsx)(`input`,{type:`text`,placeholder:`Title, genre, language...`,value:S,onChange:e=>C(e.target.value),className:`cal-search-input`}),S&&(0,u.jsx)(`button`,{type:`button`,className:`cal-search-clear`,onClick:()=>C(``),title:`Clear search`,children:`✕`})]})]})]}),(0,u.jsxs)(`div`,{className:`calendar-results-meta`,children:[(0,u.jsx)(`div`,{className:`meta-left`,children:(0,u.jsxs)(`span`,{className:`results-count-text`,children:[`Showing `,(0,u.jsx)(`strong`,{className:`text-gold`,children:N.length}),` releases `,v===`All`?``:`in ${v} `,b===`All`?``:`for ${b} `,m===`All`?``:`${m} `,g===`All`?``:`(${g})`]})}),F&&d&&(0,u.jsx)(`div`,{className:`meta-right`,children:(0,u.jsxs)(`button`,{className:`btn btn-secondary btn-sm`,onClick:()=>d(`releases/${F.id}`),title:`Open dedicated ${b} ${m} monthly calendar archive`,children:[(0,u.jsxs)(`span`,{children:[`View Full `,b,` `,m,` Hub`]}),(0,u.jsx)(c,{size:14})]})})]}),N.length>0?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`div`,{className:`grid-movies`,children:P.map(e=>(0,u.jsx)(s,{movie:e,onSelect:e=>{try{sessionStorage.setItem(`oakshow_scroll_releases`,JSON.stringify({scrollY:window.scrollY||window.pageYOffset||0,visibleCount:E}))}catch{}n?n(e):d&&d(e.filename?e.filename.replace(/\.html$/,``):`movie/${e.id}`)},onPlayTrailer:r,isBookmarked:f.some(t=>t.id===e.id),onToggleBookmark:p||(()=>{})},`${e.id}-${e.year}-${e.month}`))}),E<N.length&&(0,u.jsx)(`div`,{className:`load-more-wrap`,children:(0,u.jsxs)(`button`,{className:`btn btn-secondary load-more-btn`,onClick:()=>D(e=>e+24),children:[(0,u.jsxs)(`span`,{children:[`Load More Movies (`,N.length-E,` remaining)`]}),(0,u.jsx)(o,{size:16})]})})]}):(0,u.jsxs)(`div`,{className:`calendar-empty glass-panel`,children:[(0,u.jsx)(a,{size:48,className:`text-gold`}),(0,u.jsx)(`h3`,{children:`No releases matched the selected filters`}),(0,u.jsx)(`p`,{children:`Try switching to another year, cinema industry, or reset your search query.`}),(0,u.jsx)(`button`,{className:`btn btn-primary`,onClick:()=>{h(`All`),_(`All`),y(`All`),x(`All`),C(``)},children:`Reset All Filters`})]}),(0,u.jsx)(`style`,{children:`
        .release-calendar-root {
          padding-bottom: 60px;
        }
        .release-quick-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 18px;
        }
        .release-chip {
          padding: 7px 16px;
          border-radius: var(--radius-full);
          font-size: 0.84rem;
          font-weight: 600;
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-muted);
          border: 1px solid var(--border-subtle);
          cursor: pointer;
          transition: all var(--transition-fast);
          white-space: nowrap;
        }
        .release-chip:hover {
          color: var(--text-heading);
          background: rgba(255, 255, 255, 0.1);
          border-color: var(--border-focus);
        }
        .release-chip-active {
          background: linear-gradient(135deg, #0284c7 0%, #05325d 100%) !important;
          color: #ffffff !important;
          border-color: var(--logo-sky) !important;
          font-weight: 700;
          box-shadow: 0 0 12px rgba(56, 189, 248, 0.35);
        }

        .cal-search-input-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 10px 14px;
          height: 42px;
          transition: border-color var(--transition-fast);
        }
        .cal-search-input-wrap:focus-within {
          border-color: var(--logo-sky);
        }
        .cal-search-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--text-main);
          font-size: 0.9rem;
          font-family: inherit;
        }
        .cal-search-clear {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 0.85rem;
          padding: 2px 6px;
          line-height: 1;
        }
        .cal-search-clear:hover {
          color: #ffffff;
        }
        .calendar-results-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 12px;
        }
        .results-count-text {
          font-size: 0.95rem;
          color: var(--text-muted);
        }
        .results-count-text strong {
          color: var(--text-heading);
        }
        .calendar-empty {
          padding: 60px 20px;
          text-align: center;
          color: var(--text-muted);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          border-radius: var(--radius-lg);
        }
        .calendar-empty h3 {
          font-size: 1.35rem;
          color: var(--text-heading);
          margin: 0;
        }
        .calendar-empty p {
          max-width: 500px;
          margin: 0;
          font-size: 0.92rem;
        }

        /* Mobile Optimization */
        @media (max-width: 768px) {
          .release-quick-chips {
            overflow-x: auto;
            flex-wrap: nowrap;
            padding-bottom: 6px;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            margin-top: 14px;
          }
          .release-quick-chips::-webkit-scrollbar {
            display: none;
          }
          .release-chip {
            padding: 6px 13px;
            font-size: 0.8rem;
            flex-shrink: 0;
          }
          .cal-search-input-wrap {
            height: 38px;
            padding: 8px 12px;
          }
          .cal-search-input {
            font-size: 0.84rem;
          }
          .calendar-results-meta {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
            margin-bottom: 14px;
          }
          .results-count-text {
            font-size: 0.86rem;
          }
        }
      `})]})}export{d as default};