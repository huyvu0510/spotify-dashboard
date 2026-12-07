globalThis.process||={env:{},platform:'browser',versions:{},argv:[],cwd:()=>'/'};
import{b as i,c as M,d as g,e as p,f as v,g as c,h as f}from"./chunk-TUPOJFAQ.js";var C=i(M());var e=i(g()),b="#121212",A="#181818",k="#2E2E2E",h="#FFFFFF",t="#B3B3B3",x="#9CA3AF",y="#1DB954",n="Model A: Overall average",d="Model B: Genre-based average";function u(a){return(Number(a.model_a_mae)+Number(a.model_b_mae))/2}function E(a){return a.slice().sort((l,o)=>u(o)-u(l)||String(l.track_genre).localeCompare(String(o.track_genre))).map(l=>l.track_genre)}function B(a){return{height:520,padding:{top:8,right:24,bottom:8,left:8},config:{background:"transparent",view:{stroke:"transparent"},axis:{labelColor:t,titleColor:t,gridColor:"#292929",domainColor:"#3A3A3A",tickColor:"#3A3A3A",labelFontSize:11,titleFontSize:11}},transform:[{fold:["model_a_mae","model_b_mae"],as:["model_key","mae"]},{calculate:"datum.model_key === 'model_a_mae' ? 'Model A: Overall average' : 'Model B: Genre-based average'",as:"model_label"}],mark:{type:"bar",cornerRadiusEnd:3,tooltip:!0},encoding:{y:{field:"track_genre",type:"nominal",sort:E(a),title:null,axis:{labelLimit:160}},yOffset:{field:"model_label",type:"nominal",scale:{domain:[n,d]}},x:{field:"mae",type:"quantitative",title:"Mean absolute error",scale:{zero:!0},axis:{format:".2f"}},color:{field:"model_label",type:"nominal",scale:{domain:[n,d],range:[x,y]},legend:null},tooltip:[{field:"track_genre",type:"nominal",title:"Genre"},{field:"model_label",type:"nominal",title:"Hovered model"},{field:"model_a_mae",type:"quantitative",title:"Model A MAE",format:".2f"},{field:"model_b_mae",type:"quantitative",title:"Model B MAE",format:".2f"},{field:"mae_b_minus_a",type:"quantitative",title:"Model B - Model A",format:"+.2f"},{field:"model_a_test_count",type:"quantitative",title:"Model A test rows",format:",.0f"},{field:"model_b_test_count",type:"quantitative",title:"Model B test rows",format:",.0f"}]}}}function s({dashboard:a,givens:l}){let{rows:o,loading:_,error:m}=p({query:"eval_vega",givens:l}),r=Array.isArray(o)?o:[];return(0,e.jsxs)("main",{className:"eval-vega-page",children:[(0,e.jsx)("style",{children:`
        html, body { margin: 0; background: ${b}; color: ${h}; }
        .eval-vega-page {
          min-height: 100vh;
          box-sizing: border-box;
          padding: 28px;
          background: ${b};
          color: ${h};
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .eval-vega-header { margin-bottom: 18px; }
        .eval-vega-header h1 { margin: 0; font-size: 26px; letter-spacing: -0.02em; }
        .eval-vega-header p { max-width: 900px; margin: 8px 0 0; color: ${t}; font-size: 13px; }
        .eval-vega-legend { display: flex; flex-wrap: wrap; gap: 18px; margin: 18px 0; color: ${t}; font-size: 12px; }
        .eval-vega-legend-item { display: inline-flex; align-items: center; gap: 7px; }
        .eval-vega-swatch { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
        .eval-vega-card {
          background: ${A};
          border: 1px solid ${k};
          border-radius: 12px;
          padding: 18px;
          overflow: hidden;
        }
        .eval-vega-card h2 { margin: 0; font-size: 16px; }
        .eval-vega-note { margin: 7px 0 10px; color: ${t}; font-size: 12px; line-height: 1.5; }
        .eval-vega-loading, .eval-vega-empty { min-height: 280px; display: grid; place-items: center; color: ${t}; font-size: 13px; }
        .eval-vega-error { margin: 12px 0; padding: 12px 16px; border: 1px solid #F87171; border-radius: 8px; background: #2A1215; color: #FECACA; font-size: 13px; }
        @media (max-width: 640px) {
          .eval-vega-page { padding: 18px 14px 28px; }
          .eval-vega-header h1 { font-size: 22px; }
        }
      `}),(0,e.jsxs)("header",{className:"eval-vega-header",children:[(0,e.jsx)("h1",{children:a?.title||"Compare absolute error by genre"}),(0,e.jsx)("p",{children:"Compare the existing held-out MAE measures for the overall-average baseline and genre-based estimate. Model A is gray; Model B is green."})]}),(0,e.jsx)(v,{}),(0,e.jsxs)("div",{className:"eval-vega-legend","aria-label":"Model legend",children:[(0,e.jsxs)("span",{className:"eval-vega-legend-item",children:[(0,e.jsx)("span",{className:"eval-vega-swatch",style:{background:x}}),n]}),(0,e.jsxs)("span",{className:"eval-vega-legend-item",children:[(0,e.jsx)("span",{className:"eval-vega-swatch",style:{background:y}}),d]})]}),m&&(0,e.jsxs)("div",{className:"eval-vega-error",children:["Query error: ",String(m)]}),_?(0,e.jsx)("div",{className:"eval-vega-loading",children:"Loading held-out MAE by genre\u2026"}):(0,e.jsxs)("section",{className:"eval-vega-card","aria-label":"Mean absolute error by genre",children:[(0,e.jsx)("h2",{children:"Choose the lower-error model by genre"}),(0,e.jsx)("p",{className:"eval-vega-note",children:"Hover either bar for both MAE values, the Malloy-calculated Model B minus Model A difference, and both held-out sample sizes."}),r.length===0?(0,e.jsx)("div",{className:"eval-vega-empty",children:"No genres match the selected filters."}):(0,e.jsx)(c,{spec:B(r),data:r})]})]})}f(s);
