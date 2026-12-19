import{r as e,t}from"./jsx-runtime-BJlj-rJB.js";import{_ as n,f as r}from"./index-Ca7k8c4k.js";e();var i=t();function a({video:e,onClose:t}){let a=r(e);return!e||!a?null:(0,i.jsxs)(`div`,{className:`video-modal-backdrop animate-fade-in`,onClick:t,children:[(0,i.jsxs)(`div`,{className:`video-modal-dialog`,onClick:e=>e.stopPropagation(),children:[(0,i.jsx)(`button`,{className:`video-modal-close-btn`,onClick:t,"aria-label":`Close`,children:(0,i.jsx)(n,{size:22})}),(0,i.jsx)(`div`,{className:`video-modal-iframe-wrap`,children:(0,i.jsx)(`iframe`,{title:e.title||`Trailer`,src:`https://www.youtube-nocookie.com/embed/${a}?autoplay=1`,frameBorder:`0`,allow:`accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture`,allowFullScreen:!0,className:`video-modal-iframe`})}),(0,i.jsx)(`div`,{className:`video-modal-info`,children:(0,i.jsx)(`h3`,{className:`video-modal-title`,children:e.title||`Official Trailer`})})]}),(0,i.jsx)(`style`,{children:`
        .video-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(3, 5, 8, 0.92);
          backdrop-filter: blur(16px);
          z-index: 1100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .video-modal-dialog {
          width: 100%;
          max-width: 900px;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          overflow: hidden;
          position: relative;
          box-shadow: 0 25px 80px rgba(0, 0, 0, 0.9), 0 0 30px rgba(229, 9, 20, 0.2);
        }
        .video-modal-close-btn {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 36px;
          height: 36px;
          border-radius: var(--radius-full);
          background: rgba(0, 0, 0, 0.7);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-subtle);
          z-index: 10;
          transition: all var(--transition-fast);
        }
        .video-modal-close-btn:hover {
          background: var(--accent-red);
          transform: scale(1.1);
        }
        .video-modal-iframe-wrap {
          position: relative;
          width: 100%;
          padding-top: 56.25%; /* 16:9 */
          background: #000000;
        }
        .video-modal-iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }
        .video-modal-info {
          padding: 16px 20px;
        }
        .video-modal-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: #ffffff;
        }
      `})]})}export{a as default};