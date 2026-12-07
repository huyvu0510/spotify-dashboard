globalThis.process||={env:{},platform:'browser',versions:{},argv:[],cwd:()=>'/'};
import{b as p,c as z,d as v,e as m,f as _,g as y,h as F}from"./chunk-TUPOJFAQ.js";var S=p(z());var e=p(v()),A="#121212",L="#181818",w="#2E2E2E",f="#FFFFFF",a="#B3B3B3",g="#9CA3AF",n="#1DB954",s="Model A: Overall average",d="Model B: Genre-based average",B=[{title:"Reduce the average absolute miss",description:"Mean absolute error; lower is better.",modelAField:"model_a_mae",modelBField:"model_b_mae",differenceField:"mae_b_minus_a",differenceTitle:"MAE difference (B - A)",format:".2f",lowerIsBetter:!0},{title:"Limit large prediction errors",description:"Root mean squared error; lower is better.",modelAField:"model_a_rmse",modelBField:"model_b_rmse",differenceField:"rmse_b_minus_a",differenceTitle:"RMSE difference (B - A)",format:".2f",lowerIsBetter:!0},{title:"Keep predictions close to neutral",description:"Signed bias; positive values mean overprediction.",modelAField:"model_a_bias",modelBField:"model_b_bias",differenceField:"bias_b_minus_a",differenceTitle:"Bias difference (B - A)",format:"+.2f",lowerIsBetter:null},{title:"Increase predictions within 10 points",description:"Share of test rows within 10 popularity points; higher is better.",modelAField:"model_a_within_10",modelBField:"model_b_within_10",differenceField:"within_10_b_minus_a",differenceTitle:"Within-10 difference (B - A)",format:".1%",differenceFormat:"+.1%",lowerIsBetter:!1}],T={background:"transparent",view:{stroke:"transparent"},axis:{labelColor:a,titleColor:a,gridColor:"#292929",domainColor:"#3A3A3A",tickColor:"#3A3A3A",labelFontSize:11,titleFontSize:11}};function D(t){let i=t.differenceFormat||t.format;return{height:520,padding:{top:8,right:24,bottom:8,left:8},config:T,transform:[{fold:[t.modelAField,t.modelBField],as:["model_key","value"]},{calculate:`datum.model_key === '${t.modelAField}' ? '${s}' : '${d}'`,as:"model_label"}],mark:{type:"bar",cornerRadiusEnd:3,tooltip:!0},encoding:{y:{field:"track_genre",type:"nominal",sort:"-x",title:null,axis:{labelLimit:160}},yOffset:{field:"model_label",type:"nominal",scale:{domain:[s,d]}},x:{field:"value",type:"quantitative",title:null,scale:{zero:!0},axis:{format:t.format}},color:{field:"model_label",type:"nominal",scale:{domain:[s,d],range:[g,n]},legend:null},tooltip:[{field:"track_genre",type:"nominal",title:"Genre"},{field:"model_label",type:"nominal",title:"Model"},{field:"value",type:"quantitative",title:"Metric value",format:t.format},{field:"model_a_test_count",type:"quantitative",title:"Model A test rows",format:",.0f"},{field:"model_b_test_count",type:"quantitative",title:"Model B test rows",format:",.0f"},{field:t.differenceField,type:"quantitative",title:t.differenceTitle,format:i}]}}}function u(t,i){if(t==null||!Number.isFinite(Number(t)))return"\u2014";let o=Number(t);return i&&i.indexOf("%")>=0?`${(o*100).toFixed(1)}%`:i&&i.indexOf("+")>=0&&o>0?`+${o.toFixed(2)}`:o.toFixed(2)}function N(t){return t==null||!Number.isFinite(Number(t))?"\u2014":Number(t).toLocaleString()}function R(t,i){if(t.lowerIsBetter==null||i==null)return"neutral";let o=Number(i);return!Number.isFinite(o)||o===0?"neutral":(t.lowerIsBetter?o<0:o>0)?"better":"worse"}function I({metric:t,row:i}){let o=i[t.differenceField],l=t.differenceFormat||t.format,c=R(t,o);return(0,e.jsxs)("article",{className:"evaluation-card",children:[(0,e.jsx)("h2",{children:t.title}),(0,e.jsx)("p",{className:"card-description",children:t.description}),(0,e.jsxs)("div",{className:"metric-values",children:[(0,e.jsxs)("div",{className:"model-value model-a",children:[(0,e.jsx)("span",{children:"Model A"}),(0,e.jsx)("strong",{children:u(i[t.modelAField],t.format)})]}),(0,e.jsxs)("div",{className:"model-value model-b",children:[(0,e.jsx)("span",{children:"Model B"}),(0,e.jsx)("strong",{children:u(i[t.modelBField],t.format)})]})]}),(0,e.jsxs)("div",{className:`difference ${c}`,children:[(0,e.jsx)("span",{children:"Difference (B - A)"}),(0,e.jsx)("strong",{children:u(o,l)})]}),(0,e.jsxs)("div",{className:"sample-size",children:["Test rows: A ",N(i.model_a_test_count)," \xB7 B ",N(i.model_b_test_count)]})]})}function O({metric:t,rows:i}){return(0,e.jsxs)("article",{className:"chart-card",children:[(0,e.jsx)("h2",{children:t.title}),(0,e.jsx)("p",{className:"card-description",children:t.description}),i.length===0?(0,e.jsx)("div",{className:"empty-chart",children:"No genres match the selected filters."}):(0,e.jsx)(y,{spec:D(t),data:i})]})}function h({dashboard:t,givens:i}){let{rows:o,loading:l,error:c}=m({query:"model_evaluation_kpis",givens:i}),{rows:b,loading:M,error:k}=m({query:"model_evaluation_by_genre",givens:i}),$=o?.[0]??{},E=Array.isArray(b)?b:[],x=c||k,C=l||M;return(0,e.jsxs)("main",{className:"evaluation-page",children:[(0,e.jsx)("style",{children:`
        html, body { margin: 0; background: ${A}; color: ${f}; }
        .evaluation-page {
          min-height: 100vh;
          box-sizing: border-box;
          padding: 28px;
          background: ${A};
          color: ${f};
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .evaluation-header { margin-bottom: 20px; }
        .evaluation-header h1 { margin: 0; font-size: 26px; letter-spacing: -0.02em; }
        .evaluation-header p { max-width: 900px; margin: 8px 0 0; color: ${a}; font-size: 13px; }
        .model-legend { display: flex; flex-wrap: wrap; gap: 18px; margin: 18px 0; color: ${a}; font-size: 12px; }
        .legend-item { display: inline-flex; align-items: center; gap: 7px; }
        .legend-swatch { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
        .evaluation-kpis, .evaluation-charts {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
          gap: 14px;
          margin: 18px 0;
        }
        .evaluation-card, .chart-card {
          min-width: 0;
          background: ${L};
          border: 1px solid ${w};
          border-radius: 12px;
          padding: 18px;
        }
        .evaluation-card { border-top: 3px solid ${n}; }
        .evaluation-card h2, .chart-card h2 { margin: 0; font-size: 15px; line-height: 1.4; }
        .card-description { min-height: 32px; margin: 6px 0 14px; color: ${a}; font-size: 12px; line-height: 1.45; }
        .metric-values { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .model-value { display: flex; flex-direction: column; gap: 5px; }
        .model-value span, .difference span { color: ${a}; font-size: 11px; }
        .model-value strong { font-size: 24px; line-height: 1.2; }
        .model-a strong { color: ${g}; }
        .model-b strong { color: ${n}; }
        .difference { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin-top: 14px; padding-top: 12px; border-top: 1px solid ${w}; }
        .difference strong { font-size: 16px; }
        .difference.better strong { color: ${n}; }
        .difference.worse strong { color: #FCA5A5; }
        .difference.neutral strong { color: ${f}; }
        .sample-size { margin-top: 10px; color: ${a}; font-size: 11px; }
        .chart-card { overflow: hidden; }
        .chart-card .card-description { min-height: 18px; margin-bottom: 8px; }
        .empty-chart { height: 300px; display: grid; place-items: center; color: ${a}; font-size: 13px; }
        .evaluation-note { color: ${a}; font-size: 12px; line-height: 1.6; }
        .query-error { margin: 12px 0; padding: 12px 16px; border: 1px solid #F87171; border-radius: 8px; background: #2A1215; color: #FECACA; font-size: 13px; }
        @media (max-width: 640px) {
          .evaluation-page { padding: 18px 14px 28px; }
          .evaluation-header h1 { font-size: 22px; }
        }
      `}),(0,e.jsxs)("header",{className:"evaluation-header",children:[(0,e.jsx)("h1",{children:t?.title||"Choose a popularity model by genre"}),(0,e.jsx)("p",{children:"Compare the overall-average baseline with the genre-based estimate on the same held-out track-genre rows. Model A is neutral gray; Model B is green."})]}),(0,e.jsx)(_,{}),(0,e.jsxs)("div",{className:"model-legend","aria-label":"Model legend",children:[(0,e.jsxs)("span",{className:"legend-item",children:[(0,e.jsx)("span",{className:"legend-swatch",style:{background:g}}),s]}),(0,e.jsxs)("span",{className:"legend-item",children:[(0,e.jsx)("span",{className:"legend-swatch",style:{background:n}}),d]})]}),x&&(0,e.jsxs)("div",{className:"query-error",children:["Query error: ",String(x)]}),C&&(0,e.jsx)("p",{className:"evaluation-note",children:"Loading held-out model results\u2026"}),(0,e.jsx)("section",{className:"evaluation-kpis","aria-label":"Overall model comparison",children:B.map(r=>(0,e.jsx)(I,{metric:r,row:$},r.differenceField))}),(0,e.jsx)("p",{className:"evaluation-note",children:"Differences are Model B minus Model A. Negative MAE/RMSE differences indicate lower error; positive within-10 differences indicate more predictions within 10 points. The test-row range filters the genre charts, which show up to the 20 genres with the largest Model A test sample. The genre selector scopes both charts and KPI cards."}),(0,e.jsx)("section",{className:"evaluation-charts","aria-label":"Model performance by genre",children:B.map(r=>(0,e.jsx)(O,{metric:r,rows:E},r.differenceField))})]})}F(h);
