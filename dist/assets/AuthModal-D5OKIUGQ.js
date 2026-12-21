import{a as e,n as t,r as n,t as r}from"./jsx-runtime-BJlj-rJB.js";import{t as i}from"./circle-check-C12hOSBu.js";import{J as a,L as o,V as s,_ as c,j as l,v as u,w as d}from"./index-CLqvGKJK.js";import{loginWithEmail as f,loginWithGoogle as p,registerWithEmail as m,resetPassword as h}from"./firebase-C3O8FmAO.js";var g=t(`bookmark-check`,[[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`,key:`oz39mx`}],[`path`,{d:`m9 10 2 2 4-4`,key:`1gnqz4`}]]),_=t(`lock`,[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]),v=e(n(),1),y=r();function b({isOpen:e,onClose:t,onSuccess:n,initialMode:r=`signin`}){let[b,x]=(0,v.useState)(r),[S,C]=(0,v.useState)(``),[w,T]=(0,v.useState)(``),[E,D]=(0,v.useState)(``),[O,k]=(0,v.useState)(!1),[A,j]=(0,v.useState)(!1),[M,N]=(0,v.useState)(null),[P,F]=(0,v.useState)(!1);return e?(0,y.jsxs)(`div`,{className:`auth-modal-backdrop animate-fade-in`,onClick:t,children:[(0,y.jsxs)(`div`,{className:`auth-modal-card glass-panel`,onClick:e=>e.stopPropagation(),children:[(0,y.jsx)(`button`,{className:`auth-close-btn`,onClick:t,title:`Close`,children:(0,y.jsx)(c,{size:18})}),(0,y.jsxs)(`div`,{className:`auth-header text-center`,children:[(0,y.jsxs)(`div`,{className:`auth-brand-badge`,children:[(0,y.jsx)(`img`,{src:`/favicon.png`,alt:`OakShow`,className:`auth-brand-logo`}),(0,y.jsx)(`span`,{children:`OAKSHOW ACCOUNT`})]}),(0,y.jsxs)(`h3`,{className:`auth-title`,children:[b===`signup`&&`Create Your OakShow Account`,b===`signin`&&`Welcome Back to OakShow`,b===`forgot`&&`Reset Your Password`]}),(0,y.jsxs)(`p`,{className:`auth-subtitle`,children:[b===`signup`&&`Save movies to your cloud Watchlist, track reviews, and explore cinema.`,b===`signin`&&`Sign in to access your synced Watchlist across all your devices.`,b===`forgot`&&`Enter your email to receive a password reset link.`]})]}),b!==`forgot`&&(0,y.jsxs)(`div`,{className:`auth-perks-bar`,children:[(0,y.jsxs)(`div`,{className:`perk-item`,children:[(0,y.jsx)(g,{size:13,className:`text-gold`}),(0,y.jsx)(`span`,{children:`Cloud Watchlist`})]}),(0,y.jsx)(`div`,{className:`perk-divider`,children:`•`}),(0,y.jsxs)(`div`,{className:`perk-item`,children:[(0,y.jsx)(o,{size:13,className:`text-accent`}),(0,y.jsx)(`span`,{children:`Synced Reviews`})]}),(0,y.jsx)(`div`,{className:`perk-divider`,children:`•`}),(0,y.jsxs)(`div`,{className:`perk-item`,children:[(0,y.jsx)(d,{size:13,className:`text-emerald`}),(0,y.jsx)(`span`,{children:`Free Forever`})]})]}),M&&(0,y.jsxs)(`div`,{className:`auth-error-banner animate-fade-in`,children:[(0,y.jsx)(s,{size:16}),(0,y.jsx)(`span`,{children:M})]}),P&&b===`forgot`&&(0,y.jsxs)(`div`,{className:`auth-success-banner animate-fade-in`,children:[(0,y.jsx)(i,{size:18,className:`text-emerald`}),(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`strong`,{children:`Reset link sent!`}),(0,y.jsx)(`p`,{children:`Check your email inbox for instructions to reset your password.`})]})]}),b!==`forgot`&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)(`button`,{type:`button`,className:`google-signin-btn`,onClick:async()=>{N(null),j(!0);try{let e=await p();n&&n(e),t()}catch(e){console.error(`Google sign-in error:`,e),e.code===`auth/popup-closed-by-user`?N(`Sign-in cancelled. Please try again.`):e.code===`auth/configuration-not-found`||e.code===`auth/operation-not-allowed`?N(`Google Sign-In is not enabled yet in Firebase Console. Please enable Google provider in Authentication.`):N(e.message||`Failed to sign in with Google.`)}finally{j(!1)}},disabled:A||O,children:[A?(0,y.jsx)(`span`,{className:`spinner-border spinner-border-sm me-2`}):(0,y.jsxs)(`svg`,{className:`google-icon`,viewBox:`0 0 24 24`,width:`18`,height:`18`,children:[(0,y.jsx)(`path`,{fill:`#4285F4`,d:`M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z`}),(0,y.jsx)(`path`,{fill:`#34A853`,d:`M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z`}),(0,y.jsx)(`path`,{fill:`#FBBC05`,d:`M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z`}),(0,y.jsx)(`path`,{fill:`#EA4335`,d:`M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z`})]}),(0,y.jsx)(`span`,{children:`Continue with Google`})]}),(0,y.jsxs)(`div`,{className:`auth-separator`,children:[(0,y.jsx)(`div`,{className:`separator-line`}),(0,y.jsx)(`span`,{className:`separator-text`,children:`OR WITH EMAIL`}),(0,y.jsx)(`div`,{className:`separator-line`})]})]}),(0,y.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault(),N(null),k(!0);try{if(b===`signup`){if(!S.trim())throw Error(`Please enter your name.`);if(E.length<6)throw Error(`Password must be at least 6 characters.`);let e=await m(w,E,S.trim());n&&n(e),t()}else if(b===`signin`){let e=await f(w,E);n&&n(e),t()}else b===`forgot`&&(await h(w),F(!0))}catch(e){console.error(`Auth error:`,e);let t=e.message;e.code===`auth/user-not-found`||e.code===`auth/wrong-password`||e.code===`auth/invalid-credential`?t=`Invalid email or password.`:e.code===`auth/email-already-in-use`?t=`An account with this email already exists. Try signing in.`:e.code===`auth/weak-password`?t=`Password should be at least 6 characters.`:e.code===`auth/invalid-email`&&(t=`Please enter a valid email address.`),N(t)}finally{k(!1)}},className:`auth-form`,children:[b===`signup`&&(0,y.jsxs)(`div`,{className:`auth-input-group`,children:[(0,y.jsx)(`label`,{className:`auth-label`,children:`Full Name`}),(0,y.jsxs)(`div`,{className:`input-wrap`,children:[(0,y.jsx)(u,{size:16,className:`input-icon`}),(0,y.jsx)(`input`,{type:`text`,className:`auth-input`,placeholder:`e.g. John Doe`,value:S,onChange:e=>C(e.target.value),required:!0})]})]}),(0,y.jsxs)(`div`,{className:`auth-input-group`,children:[(0,y.jsx)(`label`,{className:`auth-label`,children:`Email Address`}),(0,y.jsxs)(`div`,{className:`input-wrap`,children:[(0,y.jsx)(l,{size:16,className:`input-icon`}),(0,y.jsx)(`input`,{type:`email`,className:`auth-input`,placeholder:`name@example.com`,value:w,onChange:e=>T(e.target.value),required:!0})]})]}),b!==`forgot`&&(0,y.jsxs)(`div`,{className:`auth-input-group`,children:[(0,y.jsxs)(`div`,{className:`label-with-action`,children:[(0,y.jsx)(`label`,{className:`auth-label`,children:`Password`}),b===`signin`&&(0,y.jsx)(`button`,{type:`button`,className:`forgot-link`,onClick:()=>{x(`forgot`),N(null)},children:`Forgot password?`})]}),(0,y.jsxs)(`div`,{className:`input-wrap`,children:[(0,y.jsx)(_,{size:16,className:`input-icon`}),(0,y.jsx)(`input`,{type:`password`,className:`auth-input`,placeholder:`At least 6 characters`,value:E,onChange:e=>D(e.target.value),required:!0})]})]}),(0,y.jsxs)(`button`,{type:`submit`,className:`btn btn-primary auth-submit-btn`,disabled:O||A,children:[O?(0,y.jsx)(`span`,{className:`spinner-border spinner-border-sm me-2`}):null,(0,y.jsxs)(`span`,{children:[b===`signup`&&`Create Free Account`,b===`signin`&&`Sign In to OakShow`,b===`forgot`&&`Send Reset Link`]}),!O&&(0,y.jsx)(a,{size:16,className:`ms-2`})]})]}),(0,y.jsxs)(`div`,{className:`auth-footer text-center`,children:[b===`signin`&&(0,y.jsxs)(`p`,{children:[`Don't have an account yet?`,` `,(0,y.jsx)(`button`,{type:`button`,className:`auth-mode-switch`,onClick:()=>{x(`signup`),N(null)},children:`Sign up free`})]}),b===`signup`&&(0,y.jsxs)(`p`,{children:[`Already have an account?`,` `,(0,y.jsx)(`button`,{type:`button`,className:`auth-mode-switch`,onClick:()=>{x(`signin`),N(null)},children:`Sign in`})]}),b===`forgot`&&(0,y.jsxs)(`p`,{children:[`Remember your password?`,` `,(0,y.jsx)(`button`,{type:`button`,className:`auth-mode-switch`,onClick:()=>{x(`signin`),N(null)},children:`Back to Sign in`})]})]})]}),(0,y.jsx)(`style`,{children:`
        .auth-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .auth-modal-card {
          width: 100%;
          max-width: 440px;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          padding: 36px 32px;
          position: relative;
          box-shadow: var(--shadow-lg);
          animation: modalPop 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes modalPop {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }

        .auth-close-btn {
          position: absolute;
          top: 18px;
          right: 18px;
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          color: var(--text-muted);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .auth-close-btn:hover {
          color: var(--text-main);
          border-color: var(--accent-primary);
          transform: rotate(90deg);
        }

        .auth-brand-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(2, 132, 199, 0.08);
          border: 1px solid rgba(2, 132, 199, 0.2);
          padding: 4px 12px;
          border-radius: var(--radius-full);
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: var(--accent-primary);
          margin-bottom: 12px;
        }

        .auth-brand-logo {
          width: 16px;
          height: 16px;
          border-radius: 3px;
        }

        .auth-title {
          font-size: 1.45rem;
          font-weight: 800;
          color: var(--text-heading);
          margin-bottom: 6px;
        }

        .auth-subtitle {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.45;
          margin: 0;
        }

        .auth-perks-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin: 18px 0;
          padding: 8px 12px;
          background: var(--bg-surface-elevated);
          border-radius: var(--radius-md);
          font-size: 0.74rem;
          font-weight: 700;
          color: var(--text-muted);
        }

        .perk-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .perk-divider {
          color: var(--border-subtle);
        }

        .google-signin-btn {
          width: 100%;
          padding: 11px 16px;
          border-radius: var(--radius-md);
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          color: var(--text-main);
          font-size: 0.92rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          transition: all var(--transition-fast);
          box-shadow: var(--shadow-sm);
        }

        .google-signin-btn:hover:not(:disabled) {
          background: var(--bg-surface-elevated);
          border-color: var(--accent-primary);
          transform: translateY(-1px);
        }

        .auth-separator {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 18px 0;
        }

        .separator-line {
          flex: 1;
          height: 1px;
          background: var(--border-subtle);
        }

        .separator-text {
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: var(--text-dim);
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .auth-input-group {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .label-with-action {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .auth-label {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-heading);
          margin: 0;
        }

        .forgot-link {
          background: none;
          border: none;
          padding: 0;
          color: var(--accent-primary);
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
          transition: color var(--transition-fast);
        }

        .forgot-link:hover {
          text-decoration: underline;
        }

        .input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 12px;
          color: var(--text-dim);
          pointer-events: none;
        }

        .auth-input {
          width: 100%;
          padding: 10px 14px 10px 38px;
          border-radius: var(--radius-md);
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          color: var(--text-main);
          font-size: 0.9rem;
          outline: none;
          transition: all var(--transition-fast);
        }

        .auth-input:focus {
          border-color: var(--accent-primary);
          background: var(--bg-surface);
          box-shadow: 0 0 0 3px var(--border-glow);
        }

        .auth-submit-btn {
          width: 100%;
          padding: 11px 18px;
          font-size: 0.94rem;
          font-weight: 800;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 6px;
          box-shadow: var(--shadow-sm);
        }

        .auth-footer {
          margin-top: 18px;
          font-size: 0.84rem;
          color: var(--text-muted);
        }

        .auth-mode-switch {
          background: none;
          border: none;
          padding: 0;
          color: var(--accent-primary);
          font-weight: 700;
          cursor: pointer;
        }

        .auth-mode-switch:hover {
          text-decoration: underline;
        }

        .auth-error-banner {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 12px;
          background: rgba(225, 29, 72, 0.1);
          border: 1px solid rgba(225, 29, 72, 0.25);
          color: var(--accent-red);
          border-radius: var(--radius-md);
          font-size: 0.82rem;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .auth-success-banner {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 12px 14px;
          background: rgba(5, 150, 105, 0.1);
          border: 1px solid rgba(5, 150, 105, 0.25);
          border-radius: var(--radius-md);
          font-size: 0.82rem;
          margin-bottom: 12px;
          color: var(--text-main);
        }

        .auth-success-banner p {
          margin: 3px 0 0;
          color: var(--text-muted);
        }
      `})]}):null}export{b as default};