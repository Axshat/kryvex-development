import{r as s,j as a,X as u,aM as f}from"./index-BZvvrrza.js";import{C as x}from"./check-B7OuXSh6.js";const e={primary:"#22d3ee",primaryGlow:"rgba(34, 211, 238, 0.14)",primaryBorder:"rgba(34, 211, 238, 0.35)",accent:"#f59e0b",accentGlow:"rgba(245, 158, 11, 0.14)",surface:"#0b101d",surfaceDeep:"#070b16",line:"rgba(255, 255, 255, 0.12)",muted:"#94a3b8",text:"#f1f5f9"},b=()=>a.jsx("style",{children:`
    @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=Exo+2:wght@400;500;600&display=swap');
    .zyn-sa * { box-sizing: border-box; font-family: 'Exo 2', sans-serif; }

    .zyn-sa-panel {
      animation: saIn 0.4s cubic-bezier(0.34,1.56,0.64,1) both;
    }
    @keyframes saIn {
      from { opacity:0; transform: scale(0.88) translateY(16px); }
      to   { opacity:1; transform: scale(1)    translateY(0);    }
    }
    .zyn-sa-out {
      animation: saOut 0.3s ease both;
    }
    @keyframes saOut {
      to { opacity:0; transform: scale(0.92) translateY(10px); }
    }

    /* Ripple */
    .zyn-sa-ripple {
      position: absolute; inset: 0; border-radius: 50%;
      animation: saRipple 2.2s ease-out infinite;
    }
    .zyn-sa-ripple:nth-child(2) { animation-delay: 0.7s; }
    @keyframes saRipple {
      0%   { transform: scale(1);    opacity: 0.4; }
      100% { transform: scale(2.4);  opacity: 0;   }
    }

    /* Check pop */
    .zyn-sa-check {
      animation: checkPop 0.45s cubic-bezier(0.34,1.56,0.64,1) 0.25s both;
    }
    @keyframes checkPop {
      from { transform: scale(0.3) rotate(-20deg); opacity:0; }
      to   { transform: scale(1)   rotate(0deg);   opacity:1; }
    }

    /* Progress bar */
    .zyn-sa-bar {
      animation: barDrain 5s linear both;
    }
    @keyframes barDrain {
      from { width: 100%; }
      to   { width: 0%;   }
    }

    /* Close btn */
    .zyn-sa-close { transition: all 0.2s ease; }
    .zyn-sa-close:hover { background: rgba(148,197,255,0.1) !important; color: #F1F6FF !important; }

    /* Continue btn */
    .zyn-sa-btn {
      position: relative; overflow: hidden;
      transition: all 0.25s ease;
      font-family: 'Rajdhani', sans-serif;
      letter-spacing: 0.06em;
    }
    .zyn-sa-btn::after {
      content:'';
      position: absolute; inset: 0;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent);
      transform: translateX(-100%);
      transition: transform 0.5s ease;
    }
    .zyn-sa-btn:hover::after  { transform: translateX(100%); }
    .zyn-sa-btn:hover         { box-shadow: 0 0 28px rgba(34, 211, 238, 0.45); }
    .zyn-sa-btn:active        { transform: scale(0.97); }

    /* Timer badge pulse */
    .zyn-sa-timer { animation: timerPulse 1s ease-in-out infinite; }
    @keyframes timerPulse {
      0%,100% { opacity: 1; }
      50%      { opacity: 0.6; }
    }

    /* Grid texture on panel */
    .zyn-sa-grid {
      background-image:
        linear-gradient(rgba(148,197,255,0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(148,197,255,0.05) 1px, transparent 1px);
      background-size: 24px 24px;
    }
  `});function k({message:i}){const[o,l]=s.useState(!0),[c,n]=s.useState(!1),[d,p]=s.useState(!1),[t,m]=s.useState(5);s.useEffect(()=>{setTimeout(()=>n(!0),80)},[]),s.useEffect(()=>{if(t>0){const y=setTimeout(()=>m(t-1),1e3);return()=>clearTimeout(y)}else r()},[t]);const r=()=>{p(!0),n(!1),setTimeout(()=>{l(!1),setTimeout(()=>window.location.reload(),500)},300)};return o?a.jsxs("div",{className:"zyn-sa fixed inset-0 z-50 flex items-center justify-center p-4",children:[a.jsx(b,{}),a.jsx("div",{className:"absolute inset-0",style:{background:"rgba(15, 23, 42, 0.4)",backdropFilter:"blur(4px)",opacity:c?1:0,transition:"opacity 0.4s ease"},onClick:r}),a.jsxs("div",{className:`zyn-sa-panel zyn-sa-grid relative w-full max-w-sm rounded-3xl overflow-hidden ${d?"zyn-sa-out":""}`,style:{background:`linear-gradient(180deg, ${e.surface} 0%, ${e.surfaceDeep} 100%)`,border:`1px solid ${e.line}`,boxShadow:`0 0 60px ${e.primaryGlow}, 0 0 24px ${e.accentGlow}, 0 20px 45px rgba(0,0,0,0.5)`},children:[a.jsx("div",{className:"h-[2px]",style:{background:`linear-gradient(90deg, ${e.primary}, ${e.accent})`}}),a.jsx("div",{className:"absolute top-4 left-4 z-10",children:a.jsxs("div",{className:"zyn-sa-timer flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",style:{background:e.primaryGlow,border:`1px solid ${e.primaryBorder}`,color:e.primary},children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full inline-block",style:{background:e.primary}}),"Auto-close ",t,"s"]})}),a.jsx("button",{onClick:r,className:"zyn-sa-close absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center",style:{background:"rgba(148,197,255,0.06)",color:e.muted},children:a.jsx(u,{className:"w-4 h-4"})}),a.jsxs("div",{className:"flex flex-col items-center pt-16 pb-6 px-6",children:[a.jsxs("div",{className:"relative flex items-center justify-center mb-6",style:{width:88,height:88},children:[a.jsx("div",{className:"zyn-sa-ripple",style:{border:`1.5px solid ${e.primary}`}}),a.jsx("div",{className:"zyn-sa-ripple",style:{border:`1.5px solid ${e.primary}`}}),a.jsx("div",{className:"relative z-10 w-[88px] h-[88px] rounded-full flex items-center justify-center",style:{background:e.primaryGlow,border:`2px solid ${e.primaryBorder}`},children:a.jsx(x,{className:"zyn-sa-check w-10 h-10",style:{color:e.primary},strokeWidth:2.5})})]}),a.jsxs("h2",{className:"text-3xl font-black mb-2 text-center",style:{fontFamily:"'Rajdhani', sans-serif",color:e.text,letterSpacing:"0.02em"},children:["Updated ",a.jsx("span",{style:{color:e.primary},children:"Successfully!"})]}),a.jsx("div",{className:"w-14 h-[2px] rounded-full mb-4",style:{background:`linear-gradient(90deg, ${e.primary}, ${e.accent})`}}),a.jsx("p",{className:"text-sm text-center leading-relaxed mb-8",style:{color:e.muted},children:i}),a.jsxs("button",{onClick:r,className:"zyn-sa-btn w-full py-4 rounded-xl font-black flex items-center justify-center gap-2 cursor-pointer border-none",style:{background:"linear-gradient(90deg, #22d3ee, #6366f1, #f59e0b)",color:"#05070e",fontSize:"14px",textTransform:"uppercase"},children:[a.jsx(f,{className:"w-4 h-4"}),"Continue"]})]}),a.jsx("div",{style:{background:e.line,height:"3px"},children:a.jsx("div",{className:"zyn-sa-bar h-full rounded-full",style:{background:`linear-gradient(90deg, ${e.primary}, ${e.accent})`}})})]})]}):null}export{k as S};
