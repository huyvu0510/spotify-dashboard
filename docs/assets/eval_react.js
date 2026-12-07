globalThis.process||={env:{},platform:'browser',versions:{},argv:[],cwd:()=>'/'};
import{b as _,c as O,d as A,e as E,f as $,h as k}from"./chunk-TUPOJFAQ.js";var F=_(O());var e=_(A()),B="#121212",T="#181818",N="#2E2E2E",s="#FFFFFF",l="#B3B3B3",I="#292929",C="#9CA3AF",R="#1DB954",v="Model A: Overall average",f="Model B: Genre-based average",t={width:920,left:150,right:24,top:10,rowHeight:28,barHeight:9};function n(o){let r=Number(o);return Number.isFinite(r)?r:0}function m(o){return n(o).toFixed(2)}function w(o){return n(o).toLocaleString()}function z(o){return(n(o.model_a_mae)+n(o.model_b_mae))/2}function P({rows:o}){let[r,c]=(0,F.useState)(null),d=o.slice().sort((a,i)=>z(i)-z(a)||String(a.track_genre).localeCompare(String(i.track_genre))),g=Math.max(1,...d.flatMap(a=>[n(a.model_a_mae),n(a.model_b_mae)])),p=Math.ceil(g/5)*5||5,b=t.width-t.left-t.right,h=t.top+d.length*t.rowHeight+50,D=[0,.25,.5,.75,1];function x(a,i){c({...a,hoveredModel:i})}return(0,e.jsxs)("div",{className:"react-chart-container",onPointerLeave:()=>c(null),children:[r?(0,e.jsxs)("aside",{className:"react-tooltip","aria-live":"polite",children:[(0,e.jsxs)("div",{className:"react-tooltip-heading",children:[(0,e.jsx)("strong",{children:r.track_genre}),(0,e.jsxs)("span",{children:["Hovered: ",r.hoveredModel]})]}),(0,e.jsxs)("div",{className:"react-tooltip-metrics",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("span",{children:"Model A MAE"}),(0,e.jsx)("strong",{children:m(r.model_a_mae)})]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("span",{children:"Model B MAE"}),(0,e.jsx)("strong",{children:m(r.model_b_mae)})]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("span",{children:"MAE difference (B - A)"}),(0,e.jsxs)("strong",{children:[n(r.mae_b_minus_a)>0?"+":"",m(r.mae_b_minus_a)]})]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("span",{children:"Test rows (A / B)"}),(0,e.jsxs)("strong",{children:[w(r.model_a_test_count)," / ",w(r.model_b_test_count)]})]})]})]}):(0,e.jsx)("div",{className:"react-tooltip-placeholder",children:"Hover or focus a bar to compare both MAEs, their difference, and sample sizes."}),(0,e.jsx)("div",{className:"react-chart-scroll",children:(0,e.jsxs)("svg",{className:"react-mae-chart",viewBox:`0 0 ${t.width} ${h}`,role:"group","aria-label":"Paired horizontal bar chart of mean absolute error by genre",children:[D.map(a=>{let i=t.left+b*a;return(0,e.jsxs)("g",{children:[(0,e.jsx)("line",{x1:i,x2:i,y1:t.top-4,y2:h-35,stroke:I,strokeWidth:"1"}),(0,e.jsx)("text",{x:i,y:h-19,fill:l,fontSize:"11",textAnchor:"middle",children:(p*a).toFixed(0)})]},a)}),d.map((a,i)=>{let u=t.top+i*t.rowHeight,M=S=>t.left+n(S)/p*b,H=u+2,L=u+14;return(0,e.jsxs)("g",{children:[(0,e.jsx)("text",{x:t.left-12,y:u+15,fill:s,fontSize:"11",textAnchor:"end",dominantBaseline:"middle",children:a.track_genre}),(0,e.jsx)("rect",{x:t.left,y:H,width:Math.max(0,M(a.model_a_mae)-t.left),height:t.barHeight,rx:"3",fill:C,tabIndex:"0",role:"img","aria-label":`${a.track_genre}, ${v}, MAE ${m(a.model_a_mae)}`,onPointerEnter:()=>x(a,v),onFocus:()=>x(a,v)}),(0,e.jsx)("rect",{x:t.left,y:L,width:Math.max(0,M(a.model_b_mae)-t.left),height:t.barHeight,rx:"3",fill:R,tabIndex:"0",role:"img","aria-label":`${a.track_genre}, ${f}, MAE ${m(a.model_b_mae)}`,onPointerEnter:()=>x(a,f),onFocus:()=>x(a,f)})]},a.track_genre)}),(0,e.jsx)("text",{x:t.left+b/2,y:h-3,fill:l,fontSize:"11",textAnchor:"middle",children:"Mean absolute error (lower is better)"})]})})]})}function y({dashboard:o,givens:r}){let{rows:c,loading:d,error:g}=E({query:"eval_react",givens:r}),p=Array.isArray(c)?c:[];return(0,e.jsxs)("main",{className:"react-eval-page",children:[(0,e.jsx)("style",{children:`
        html, body { margin: 0; background: ${B}; color: ${s}; }
        .react-eval-page {
          min-height: 100vh;
          box-sizing: border-box;
          padding: 28px;
          background: ${B};
          color: ${s};
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .react-eval-header { margin-bottom: 18px; }
        .react-eval-header h1 { margin: 0; font-size: 26px; letter-spacing: -0.02em; }
        .react-eval-header p { max-width: 900px; margin: 8px 0 0; color: ${l}; font-size: 13px; }
        .react-eval-legend { display: flex; flex-wrap: wrap; gap: 18px; margin: 18px 0; color: ${l}; font-size: 12px; }
        .react-eval-legend-item { display: inline-flex; align-items: center; gap: 7px; }
        .react-eval-swatch { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
        .react-eval-card {
          background: ${T};
          border: 1px solid ${N};
          border-radius: 12px;
          padding: 18px;
        }
        .react-eval-card h2 { margin: 0; font-size: 16px; }
        .react-eval-note { margin: 7px 0 10px; color: ${l}; font-size: 12px; line-height: 1.5; }
        .react-tooltip, .react-tooltip-placeholder {
          min-height: 68px;
          margin: 12px 0;
          padding: 12px 14px;
          box-sizing: border-box;
          border: 1px solid ${N};
          border-radius: 8px;
          background: #202020;
        }
        .react-tooltip { display: grid; grid-template-columns: minmax(150px, 1fr) 3fr; gap: 12px; }
        .react-tooltip-heading { display: flex; flex-direction: column; gap: 5px; }
        .react-tooltip-heading strong { color: ${s}; font-size: 14px; }
        .react-tooltip-heading span, .react-tooltip-metrics span { color: ${l}; font-size: 11px; }
        .react-tooltip-metrics { display: grid; grid-template-columns: repeat(4, minmax(100px, 1fr)); gap: 10px; }
        .react-tooltip-metrics div { display: flex; flex-direction: column; gap: 5px; }
        .react-tooltip-metrics strong { color: ${s}; font-size: 13px; }
        .react-tooltip-placeholder { display: flex; align-items: center; color: ${l}; font-size: 12px; }
        .react-chart-scroll { overflow-x: auto; }
        .react-mae-chart { display: block; width: 100%; min-width: 680px; overflow: visible; }
        .react-mae-chart rect { cursor: pointer; outline: none; }
        .react-mae-chart rect:focus { stroke: ${s}; stroke-width: 2; }
        .react-eval-loading, .react-eval-empty { min-height: 280px; display: grid; place-items: center; color: ${l}; font-size: 13px; }
        .react-eval-error { margin: 12px 0; padding: 12px 16px; border: 1px solid #F87171; border-radius: 8px; background: #2A1215; color: #FECACA; font-size: 13px; }
        @media (max-width: 760px) {
          .react-eval-page { padding: 18px 14px 28px; }
          .react-eval-header h1 { font-size: 22px; }
          .react-tooltip { grid-template-columns: 1fr; }
          .react-tooltip-metrics { grid-template-columns: repeat(2, minmax(120px, 1fr)); }
        }
      `}),(0,e.jsxs)("header",{className:"react-eval-header",children:[(0,e.jsx)("h1",{children:o?.title||"Compare absolute error by genre (React)"}),(0,e.jsx)("p",{children:"Compare the existing held-out MAE measures for the overall-average baseline and genre-based estimate. Model A is gray; Model B is green."})]}),(0,e.jsx)($,{}),(0,e.jsxs)("div",{className:"react-eval-legend","aria-label":"Model legend",children:[(0,e.jsxs)("span",{className:"react-eval-legend-item",children:[(0,e.jsx)("span",{className:"react-eval-swatch",style:{background:C}}),v]}),(0,e.jsxs)("span",{className:"react-eval-legend-item",children:[(0,e.jsx)("span",{className:"react-eval-swatch",style:{background:R}}),f]})]}),g&&(0,e.jsxs)("div",{className:"react-eval-error",children:["Query error: ",String(g)]}),d?(0,e.jsx)("div",{className:"react-eval-loading",children:"Loading held-out MAE by genre..."}):(0,e.jsxs)("section",{className:"react-eval-card","aria-label":"Mean absolute error by genre",children:[(0,e.jsx)("h2",{children:"Choose the lower-error model by genre"}),(0,e.jsx)("p",{className:"react-eval-note",children:"Hover either bar for both MAE values, the Model B minus Model A difference, and both held-out sample sizes."}),p.length===0?(0,e.jsx)("div",{className:"react-eval-empty",children:"No genres match the selected filters."}):(0,e.jsx)(P,{rows:p})]})]})}k(y);
