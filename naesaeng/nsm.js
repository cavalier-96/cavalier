/* 내 생산성 — 회사 '장비기사 생산성' 화면 위에 '한 달'을 띄워요.
   - 회사 화면에서 즐겨찾기(북마크)를 누르면 이 파일이 실행돼요.
   - 하루씩 회사 화면을 조회해서 그날 회사 표(모든 기사 줄)를 이 브라우저에만 저장해요. 어디로도 보내지 않아요.
   - 그래서 위쪽 이름 칸에 아무 이름이나 쓰면 그 사람 한 달이 바로 나와요.
   - 지난 날(그저께까지)은 한 번 가져오면 다시 조회하지 않아요. 오늘·어제는 30분이 지나야 다시 가져와요. */
(function () {
  'use strict';
  var TEMPLATE = "\u003c!doctype html\u003e\n\u003chtml lang=\"ko\"\u003e\u003chead\u003e\u003cmeta charset=\"utf-8\"\u003e\n\u003cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1\"\u003e\n\u003ctitle\u003e내 생산성 — 내 한 달\u003c/title\u003e\n\u003cstyle\u003e\n:root{\n  --page:#f3f2ef; --surface:#fcfcfb; --card:#ffffff; --line:#e2e0da; --grid:#ebe9e4;\n  --ink:#0b0b0b; --ink2:#52514e; --ink3:#8a8984; --ink4:#b9b8b2;\n  --bar:#6da7ec; --bar-strong:#1c5cab; --bar-today:#b7d3f6; --bar-group:#b9b8b2;\n  --good:#0a7d0a; --bad:#b3261e; --warn:#a3460f; --warnbg:#fdeee6;\n}\n*{box-sizing:border-box}\nbody{margin:0;background:var(--page);font-family:\"Malgun Gothic\",\"맑은 고딕\",sans-serif;color:var(--ink)}\n.wrap{max-width:1180px;margin:0 auto;padding:18px 22px 28px}\n.toprow{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px}\n.who{font-size:21px;font-weight:700}\n.month{display:flex;align-items:center;gap:6px;font-size:19px}\n.month button{border:1px solid var(--line);background:#fff;border-radius:6px;padding:3px 10px;color:var(--ink2);font-size:14px;cursor:pointer;font-family:inherit}\n.month button:disabled{opacity:.35;cursor:default}\n.fetched{font-size:13px;color:var(--ink2);margin-left:auto}\n.btn{border:1px solid #b9c9de;background:#eef4fc;color:#184f95;border-radius:7px;padding:7px 14px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit}\n.notice{background:var(--warnbg);border:1px solid #f3c9b3;color:var(--warn);border-radius:8px;padding:8px 12px;font-size:14px;margin-bottom:12px}\n.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:14px}\n.tile{border:1px solid var(--line);border-radius:9px;padding:12px 14px;background:var(--card)}\n.tile .k{font-size:13px;color:var(--ink2)}\n.tile .v{font-size:30px;font-weight:700;margin-top:2px;letter-spacing:-.5px;font-variant-numeric:tabular-nums}\n.tile .v span{font-size:15px;font-weight:400;color:var(--ink2);margin-left:3px}\n.tile .v.up{color:var(--good)} .tile .v.down{color:var(--bad)} .tile .v.none{color:var(--ink3);font-size:20px;padding:7px 0 3px}\n.tile .s{font-size:12.5px;color:var(--ink2);margin-top:2px}\n.grid2{display:grid;grid-template-columns:1.75fr 1fr;gap:14px}\n.panel{border:1px solid var(--line);border-radius:9px;background:var(--card);padding:12px 14px;position:relative}\n.panel h3{margin:0 0 6px;font-size:15px}\n.panel h3 small{font-weight:400;color:var(--ink2);font-size:12.5px;margin-left:6px}\nsvg text{font-family:\"Malgun Gothic\",sans-serif}\n.legendline{font-size:12px;color:var(--ink2);display:flex;flex-wrap:wrap;gap:14px;margin-top:2px}\n.sw{display:inline-block;width:11px;height:11px;border-radius:2px;vertical-align:-1px;margin-right:4px}\ntable.t{border-collapse:collapse;width:100%;font-size:13px;margin-top:4px;font-variant-numeric:tabular-nums}\ntable.t th,table.t td{border-bottom:1px solid var(--grid);padding:5px 6px;text-align:right;white-space:nowrap}\ntable.t th{color:var(--ink2);font-weight:400;font-size:12px;position:sticky;top:0;background:var(--card)}\ntable.t td:first-child,table.t th:first-child{text-align:left}\ntable.t td.sum{font-weight:700}\ntable.t tr.miss td{color:var(--warn)} table.t tr.off td,table.t tr.none td{color:var(--ink3)}\n.tablebox{max-height:330px;overflow:auto}\n.cmpnote{font-size:13px;color:var(--ink2);margin-bottom:6px;line-height:1.5}\n.hidebtn{position:absolute;right:10px;top:10px;border:none;background:none;color:var(--ink3);font-size:12px;cursor:pointer;font-family:inherit}\n.showcmp{font-size:12.5px;color:var(--ink3);cursor:pointer;border:none;background:none;font-family:inherit;padding:0}\n#tip{position:fixed;pointer-events:none;background:#fff;border:1px solid #cfcdc6;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,.14);padding:8px 10px;font-size:12.5px;line-height:1.55;display:none;z-index:9;min-width:150px}\n#tip b{font-size:13.5px}\n.foot{font-size:12px;color:var(--ink3);margin-top:14px;line-height:1.6}\n@media (max-width:820px){.tiles{grid-template-columns:repeat(2,1fr)}.grid2{grid-template-columns:1fr}}\n.grid2\u003e*,.tiles\u003e*{min-width:0}@media (max-width:820px){.wrap{padding:12px 10px 20px}.panel h3 small{display:block;margin:2px 0 0}.tile .v{font-size:25px}.fetched{margin-left:0}}\u003c/style\u003e\u003c/head\u003e\n\u003cbody\u003e\u003cdiv class=\"wrap\"\u003e\n  \u003cdiv class=\"toprow\"\u003e\n    \u003cdiv class=\"who\" id=\"who\"\u003e\u003c/div\u003e\n    \u003cdiv class=\"month\"\u003e\u003cbutton id=\"prev\" title=\"지난달\"\u003e◀\u003c/button\u003e \u003cspan id=\"mlabel\"\u003e\u003c/span\u003e \u003cbutton id=\"next\" title=\"다음 달\"\u003e▶\u003c/button\u003e\u003c/div\u003e\n    \u003cdiv class=\"fetched\" id=\"fetched\"\u003e\u003c/div\u003e\n    \u003cbutton class=\"btn\" id=\"excel\"\u003e엑셀로 저장\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv class=\"notice\" id=\"notice\" style=\"display:none\"\u003e\u003c/div\u003e\n  \u003cdiv class=\"tiles\" id=\"tiles\"\u003e\u003c/div\u003e\n  \u003cdiv class=\"grid2\"\u003e\n    \u003cdiv class=\"panel\"\u003e\n      \u003ch3\u003e날마다 합계 \u003csmall\u003e막대에 마우스를 올리면 그날 항목이 나와요\u003c/small\u003e\u003c/h3\u003e\n      \u003csvg id=\"daily\" width=\"100%\" height=\"236\" viewBox=\"0 0 640 236\" preserveAspectRatio=\"none\"\u003e\u003c/svg\u003e\n      \u003cdiv class=\"legendline\"\u003e\u003cspan\u003e\u003cspan class=\"sw\" style=\"background:var(--bar)\"\u003e\u003c/span\u003e근무한 날\u003c/span\u003e\u003cspan\u003e\u003cspan class=\"sw\" style=\"background:var(--bar-strong)\"\u003e\u003c/span\u003e가장 많이 한 날\u003c/span\u003e\u003cspan id=\"lgToday\"\u003e\u003cspan class=\"sw\" style=\"background:var(--bar-today)\"\u003e\u003c/span\u003e오늘(진행 중)\u003c/span\u003e\u003cspan\u003e쉼 = 내 기록 없음\u003c/span\u003e\u003cspan style=\"color:var(--warn)\"\u003e? = 못 가져옴(나중에 채움)\u003c/span\u003e\u003cspan\u003e· = 아직 안 가져옴\u003c/span\u003e\u003c/div\u003e\n    \u003c/div\u003e\n    \u003cdiv class=\"panel\"\u003e\n      \u003ch3\u003e항목별 합계 \u003csmall id=\"itemsub\"\u003e이번 달\u003c/small\u003e\u003c/h3\u003e\n      \u003csvg id=\"items\" width=\"100%\" height=\"250\"\u003e\u003c/svg\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n  \u003cdiv class=\"grid2\" style=\"margin-top:14px\"\u003e\n    \u003cdiv class=\"panel\"\u003e\n      \u003ch3\u003e날짜별 표 \u003csmall\u003e위가 최근 · \u0027엑셀로 저장\u0027을 누르면 이 표가 나가요\u003c/small\u003e\u003c/h3\u003e\n      \u003cdiv class=\"tablebox\"\u003e\u003ctable class=\"t\" id=\"tbl\"\u003e\u003c/table\u003e\u003c/div\u003e\n    \u003c/div\u003e\n    \u003cdiv class=\"panel\" id=\"cmpPanel\"\u003e\n      \u003cbutton class=\"hidebtn\" id=\"hideCmp\" title=\"이 칸 숨기기\"\u003e숨기기 ✕\u003c/button\u003e\n      \u003ch3\u003e같은 구분 평균과 비교\u003c/h3\u003e\n      \u003cdiv class=\"cmpnote\" id=\"cmpNote\"\u003e\u003c/div\u003e\n      \u003csvg id=\"cmp\" width=\"100%\" height=\"120\"\u003e\u003c/svg\u003e\n      \u003cdiv style=\"font-size:14px;margin-top:4px\" id=\"cmpText\"\u003e\u003c/div\u003e\n    \u003c/div\u003e\n    \u003cdiv id=\"cmpHidden\" style=\"display:none;align-self:start\"\u003e\u003cbutton class=\"showcmp\" id=\"showCmp\"\u003e같은 구분 평균과 비교 보이기\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n  \u003cdiv class=\"foot\" id=\"foot\"\u003e\u003c/div\u003e\n\u003c/div\u003e\n\u003cdiv id=\"tip\"\u003e\u003c/div\u003e\n\u003cscript\u003e\nconst DATA = /*__DATA__*/null;\n(function(){\nconst NS=\u0027http://www.w3.org/2000/svg\u0027;\nfunction el(tag,attrs,parent,text){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(text!=null)e.textContent=text;if(parent)parent.appendChild(e);return e;}\nfunction fmt(n){return n==null?\u0027\u0027:Math.round(n).toLocaleString(\u0027ko-KR\u0027);}\nfunction fmt1(n){return n==null?\u0027\u0027:(Math.round(n*10)/10).toLocaleString(\u0027ko-KR\u0027);}\nconst WD=[\u0027일\u0027,\u0027월\u0027,\u0027화\u0027,\u0027수\u0027,\u0027목\u0027,\u0027금\u0027,\u0027토\u0027];\nfunction pad(n){return (n\u003c10?\u00270\u0027:\u0027\u0027)+n;}\nfunction ymd(y,m,d){return y+\u0027-\u0027+pad(m)+\u0027-\u0027+pad(d);}\nfunction dow(s){const p=s.split(\u0027-\u0027);return WD[new Date(+p[0],+p[1]-1,+p[2]).getDay()];}\nfunction dim(y,m){return new Date(y,m,0).getDate();}\nfunction roundRectBar(x,y0,y1,w,r){if(y0-y1\u003cr)r=Math.max(0,y0-y1);return `M${x},${y0} V${y1+r} Q${x},${y1} ${x+r},${y1} H${x+w-r} Q${x+w},${y1} ${x+w},${y1+r} V${y0} Z`;}\nfunction hbar(x,y,w,h,r){if(w\u003cr)r=w/2;return `M${x},${y} H${x+w-r} Q${x+w},${y} ${x+w},${y+r} V${y+h-r} Q${x+w},${y+h} ${x+w-r},${y+h} H${x} Z`;}\n\nconst D=DATA||{name:\u0027\u0027,today:\u0027\u0027,items:[],days:[]};\nconst byDay={}; D.days.forEach(r=\u003ebyDay[r.d]=r);\nconst items=D.items\u0026\u0026D.items.length?D.items:[\u0027선적\u0027,\u0027양하\u0027,\u0027이적선적\u0027,\u0027이적양하\u0027,\u0027반입\u0027,\u0027반출\u0027,\u0027구내상차\u0027,\u0027구내장치\u0027,\u0027베이이적\u0027];\nconst T=D.today.split(\u0027-\u0027).map(Number);\nconst todayStr=D.today;\n// 볼 수 있는 달: 가장 이른 기록 달 ~ 이번 달\nlet first=D.days.length?D.days[0].d.slice(0,7):todayStr.slice(0,7);\nconst months=[];{let [y,m]=first.split(\u0027-\u0027).map(Number);while(y\u003cT[0]||(y===T[0]\u0026\u0026m\u003c=T[1])){months.push([y,m]);m++;if(m\u003e12){m=1;y++;}}}\nlet mi=months.length-1;\n// 이번 달에 아직 일한 날이 없으면(월초) 지난달부터 보여 줘요. ▶ 로 이번 달을 볼 수 있어요.\n{const cur=todayStr.slice(0,7);if(mi\u003e0\u0026\u0026!D.days.some(r=\u003er.d.slice(0,7)===cur\u0026\u0026r.s===\u0027성공\u0027\u0026\u0026r.t!=null))mi--;}\nlet showCmp=true; try{showCmp=localStorage.getItem(\u0027nsps_cmp\u0027)!==\u0027off\u0027;}catch(e){}\n\ndocument.getElementById(\u0027who\u0027).textContent=D.name||\u0027\u0027;\ndocument.getElementById(\u0027fetched\u0027).textContent=D.lastFetch?(\u0027마지막으로 가져온 때: \u0027+D.lastFetch):\u0027아직 가져온 기록이 없어요\u0027;\nif(D.notice){const n=document.getElementById(\u0027notice\u0027);n.textContent=D.notice;n.style.display=\u0027block\u0027;}\ndocument.getElementById(\u0027foot\u0027).textContent=D.foot||(\u0027이 화면은 이 브라우저에 모아 둔 기록으로 보여 줘요. 다른 기사 한 명 한 명의 기록은 저장하지 않고, 어디로도 보내지 않아요. 만든 때: \u0027+(D.generated||\u0027\u0027));\n\nfunction monthStats(y,m){\n  const n=dim(y,m), isCur=(y===T[0]\u0026\u0026m===T[1]);\n  const lastDay=isCur?T[2]:n;\n  const recs=[];for(let d=1;d\u003c=n;d++)recs.push(byDay[ymd(y,m,d)]||null);\n  const worked=recs.filter(r=\u003er\u0026\u0026r.s===\u0027성공\u0027\u0026\u0026r.t!=null);\n  const todayRec=isCur?byDay[todayStr]:null;\n  const partial=todayRec\u0026\u0026todayRec.s===\u0027성공\u0027\u0026\u0026!todayRec.f\u0026\u0026todayRec.same?todayRec:null; // 오늘 진행 중\n  const done=worked.filter(r=\u003er!==partial);\n  const sum=worked.reduce((a,r)=\u003ea+r.t,0);\n  const doneSum=done.reduce((a,r)=\u003ea+r.t,0);\n  let best=null; worked.forEach(r=\u003e{if(!best||r.t\u003ebest.t)best=r;});\n  // 지난달 같은 때\n  const pm=m===1?12:m-1, py=m===1?y-1:y;\n  let cmpUpto=isCur?T[2]-1:n, pLabel;\n  let thisCmp=0, prevCmp=0, prevHave=0;\n  if(isCur){ for(let d=1;d\u003c=cmpUpto;d++){const r=byDay[ymd(y,m,d)];if(r\u0026\u0026r.s===\u0027성공\u0027\u0026\u0026r.t!=null)thisCmp+=r.t;} }\n  else thisCmp=sum;\n  const pUpto=isCur?Math.min(cmpUpto,dim(py,pm)):dim(py,pm);\n  for(let d=1;d\u003c=pUpto;d++){const r=byDay[ymd(py,pm,d)];if(r){prevHave++; if(r.s===\u0027성공\u0027\u0026\u0026r.t!=null)prevCmp+=r.t;}}\n  pLabel=isCur?(\u0027지난달 같은 때(1~\u0027+cmpUpto+\u0027일)보다\u0027):\u0027지난달보다\u0027;\n  const items_={};items.forEach(k=\u003eitems_[k]=0);worked.forEach(r=\u003e{for(const k in r.it){items_[k]=(items_[k]||0)+r.it[k];}});\n  // 같은 구분 비교 (다 끝난 날, 내 구분 평균)\n  const gdays=done.filter(r=\u003er.ga!=null);\n  const gcount={};gdays.forEach(r=\u003egcount[r.g]=(gcount[r.g]||0)+1);\n  let gname=\u0027\u0027;let gc=0;for(const k in gcount)if(gcount[k]\u003egc){gc=gcount[k];gname=k;}\n  const myAvgG=gdays.length?gdays.reduce((a,r)=\u003ea+r.t,0)/gdays.length:null;\n  const grpAvg=gdays.length?gdays.reduce((a,r)=\u003ea+r.ga,0)/gdays.length:null;\n  return {y,m,n,isCur,lastDay,recs,worked,done,partial,sum,doneSum,best,thisCmp,prevCmp,prevHave,pUpto,cmpUpto,pLabel,items:items_,gname,myAvgG,grpAvg,gdays};\n}\n\nfunction tile(k,v,unit,s,cls){return \u0027\u003cdiv class=\"tile\"\u003e\u003cdiv class=\"k\"\u003e\u0027+k+\u0027\u003c/div\u003e\u003cdiv class=\"v\u0027+(cls?\u0027 \u0027+cls:\u0027\u0027)+\u0027\"\u003e\u0027+v+(unit?\u0027\u003cspan\u003e\u0027+unit+\u0027\u003c/span\u003e\u0027:\u0027\u0027)+\u0027\u003c/div\u003e\u003cdiv class=\"s\"\u003e\u0027+s+\u0027\u003c/div\u003e\u003c/div\u003e\u0027;}\n\nfunction render(){\n  const [y,m]=months[mi];const S=monthStats(y,m);\n  document.getElementById(\u0027mlabel\u0027).textContent=y+\u0027년 \u0027+m+\u0027월\u0027;\n  document.getElementById(\u0027prev\u0027).disabled=mi===0;\n  document.getElementById(\u0027next\u0027).disabled=mi===months.length-1;\n  document.getElementById(\u0027itemsub\u0027).textContent=S.isCur?\u0027이번 달\u0027:(m+\u0027월\u0027);\n  document.getElementById(\u0027lgToday\u0027).style.display=S.partial?\u0027\u0027:\u0027none\u0027;\n  // 타일\n  let h=\u0027\u0027;\n  h+=tile(S.isCur?\u0027이번 달 누계\u0027:m+\u0027월 누계\u0027,fmt(S.sum),\u0027개\u0027,S.worked.length+\u0027일 근무\u0027+(S.partial?\u0027 · 오늘 \u0027+fmt(S.partial.t)+\u0027 포함\u0027:\u0027\u0027));\n  const avg=S.done.length?S.doneSum/S.done.length:null;\n  h+=tile(\u0027하루 평균\u0027,avg==null?\u0027—\u0027:fmt(avg),avg==null?\u0027\u0027:\u0027개\u0027,S.done.length?(\u0027다 끝난 \u0027+S.done.length+\u0027일 기준\u0027):\u0027아직 다 끝난 근무일이 없어요\u0027);\n  h+=tile(\u0027가장 많이 한 날\u0027,S.best?fmt(S.best.t):\u0027—\u0027,S.best?\u0027개\u0027:\u0027\u0027,S.best?(+S.best.d.slice(5,7)+\u0027월 \u0027+(+S.best.d.slice(8))+\u0027일(\u0027+S.best.w+\u0027)\u0027):\u0027—\u0027);\n  if(S.isCur\u0026\u0026S.cmpUpto\u003c1) h+=tile(\u0027지난달 같은 때보다\u0027,\u0027아직 비교할 날이 없어요\u0027,\u0027\u0027,\u0027달이 바뀐 첫날이에요\u0027,\u0027none\u0027);\n  else if(S.prevHave===0) h+=tile(S.pLabel,\u0027지난달 기록 없음\u0027,\u0027\u0027,\u0027위쪽 [지난달 가져오기]를 누르면 비교돼요\u0027,\u0027none\u0027);\n  else if(S.prevCmp===0) h+=tile(S.pLabel,\u0027—\u0027,\u0027\u0027,\u0027지난달 그 기간 내 기록이 없어요\u0027,\u0027none\u0027);\n  else { const pct=(S.thisCmp-S.prevCmp)/S.prevCmp*100; const pm=m===1?12:m-1;\n    h+=tile(S.pLabel,(pct\u003e=0?\u0027+\u0027:\u0027\u0027)+Math.round(pct)+\u0027%\u0027,\u0027\u0027,pm+\u0027월 \u0027+(S.isCur?\u00271~\u0027+S.pUpto+\u0027일 \u0027:\u0027\u0027)+fmt(S.prevCmp)+\u0027개\u0027+(S.prevHave\u003cS.pUpto?\u0027 (그달 기록 \u0027+S.prevHave+\u0027날만 있음)\u0027:\u0027\u0027),pct\u003e=0?\u0027up\u0027:\u0027down\u0027); }\n  document.getElementById(\u0027tiles\u0027).innerHTML=h;\n  drawDaily(S); drawItems(S); drawTable(S); drawCmp(S);\n}\n\nconst tip=document.getElementById(\u0027tip\u0027);\nfunction showTip(ev,html){tip.innerHTML=html;tip.style.display=\u0027block\u0027;const x=ev.clientX+14,y=ev.clientY+14;tip.style.left=Math.min(x,innerWidth-tip.offsetWidth-8)+\u0027px\u0027;tip.style.top=Math.min(y,innerHeight-tip.offsetHeight-8)+\u0027px\u0027;}\nfunction hideTip(){tip.style.display=\u0027none\u0027;}\nfunction dayTip(r){\n  if(!r) return \u0027\u0027;\n  let h=\u0027\u003cb\u003e\u0027+(+r.d.slice(5,7))+\u0027월 \u0027+(+r.d.slice(8))+\u0027일(\u0027+r.w+\u0027)\u003c/b\u003e\u003cbr\u003e\u0027;\n  if(r.s===\u0027성공\u0027){h+=\u0027합계 \u003cb\u003e\u0027+fmt(r.t)+\u0027\u003c/b\u003e개\u0027+(r.same\u0026\u0026!r.f?\u0027 (진행 중)\u0027:\u0027\u0027)+\u0027\u003cbr\u003e\u0027;\n    items.forEach(k=\u003e{if(r.it[k])h+=k+\u0027 \u0027+fmt(r.it[k])+\u0027\u003cbr\u003e\u0027;});\n    if(r.rk) h+=\u0027\u003cspan style=\"color:#52514e\"\u003e\u0027+r.g+\u0027 \u0027+r.gc+\u0027명 중 \u0027+r.rk+\u0027위 (상위 \u0027+fmt1(r.tp)+\u0027%)\u003c/span\u003e\u0027;}\n  else h+=({\u0027기록없음\u0027:\u0027내 기록 없음 (쉬는 날?)\u0027,\u0027서버기록없음\u0027:\u0027서버에 그날 기록 없음\u0027}[r.s]||(\u0027못 가져옴 — \u0027+(r.memo||r.s)+\u0027, 나중에 다시 가져와요\u0027));\n  return h;\n}\nfunction drawDaily(S){\n  const s=document.getElementById(\u0027daily\u0027);s.innerHTML=\u0027\u0027;\n  const W=640,H=236,L=36,R=8,Tp=16,B=34,pw=W-L-R,ph=H-Tp-B;\n  let max=0;S.worked.forEach(r=\u003emax=Math.max(max,r.t));\n  const step=max\u003c=50?10:max\u003c=100?25:max\u003c=250?50:max\u003c=600?100:200; const top=Math.max(step,Math.ceil(max*1.08/step)*step);\n  const y=v=\u003eTp+ph-(v/top)*ph;\n  for(let v=0;v\u003c=top;v+=step){el(\u0027line\u0027,{x1:L,x2:W-R,y1:y(v),y2:y(v),stroke:\u0027#ebe9e4\u0027},s);el(\u0027text\u0027,{x:L-6,y:y(v)+4,\u0027text-anchor\u0027:\u0027end\u0027,\u0027font-size\u0027:11,fill:\u0027#8a8984\u0027},s,v);}\n  const n=S.n,stp=pw/n,bw=Math.max(3,stp-4);\n  for(let d=1;d\u003c=n;d++){\n    const x=L+(d-1)*stp+(stp-bw)/2, ds=ymd(S.y,S.m,d), r=byDay[ds];\n    const isToday=ds===todayStr, future=S.isCur\u0026\u0026d\u003eS.lastDay;\n    const lab=(d===1||d%5===0||isToday)?d:\u0027\u0027;\n    el(\u0027text\u0027,{x:x+bw/2,y:H-B+15,\u0027text-anchor\u0027:\u0027middle\u0027,\u0027font-size\u0027:11,fill:future?\u0027#b9b8b2\u0027:(isToday?\u0027#0b0b0b\u0027:\u0027#52514e\u0027),\u0027font-weight\u0027:isToday?700:400},s,lab);\n    if(future) continue;\n    const g=el(\u0027g\u0027,{},s);\n    if(!r){ if(!isToday) el(\u0027text\u0027,{x:x+bw/2,y:y(0)-4,\u0027text-anchor\u0027:\u0027middle\u0027,\u0027font-size\u0027:12,fill:\u0027#b9b8b2\u0027},g,\u0027·\u0027); }\n    else if(r.s===\u0027성공\u0027\u0026\u0026r.t!=null){\n      const fill=S.best\u0026\u0026r===S.best?\u0027#1c5cab\u0027:(r===S.partial?\u0027#b7d3f6\u0027:\u0027#6da7ec\u0027);\n      el(\u0027path\u0027,{d:roundRectBar(x,y(0),y(r.t),bw,Math.min(4,bw/2)),fill},g);\n      if((S.best\u0026\u0026r===S.best)||r===S.partial) el(\u0027text\u0027,{x:x+bw/2,y:y(r.t)-5,\u0027text-anchor\u0027:\u0027middle\u0027,\u0027font-size\u0027:12,\u0027font-weight\u0027:700,fill:\u0027#0b0b0b\u0027},g,fmt(r.t));\n    }\n    else if(r.s===\u0027기록없음\u0027) el(\u0027text\u0027,{x:x+bw/2,y:y(0)-4,\u0027text-anchor\u0027:\u0027middle\u0027,\u0027font-size\u0027:10,fill:\u0027#a9a8a2\u0027},g,\u0027쉼\u0027);\n    else if(r.s===\u0027서버기록없음\u0027) el(\u0027text\u0027,{x:x+bw/2,y:y(0)-4,\u0027text-anchor\u0027:\u0027middle\u0027,\u0027font-size\u0027:10,fill:\u0027#a9a8a2\u0027},g,\u0027–\u0027);\n    else el(\u0027text\u0027,{x:x+bw/2,y:y(0)-5,\u0027text-anchor\u0027:\u0027middle\u0027,\u0027font-size\u0027:14,\u0027font-weight\u0027:700,fill:\u0027#a3460f\u0027},g,\u0027?\u0027);\n    if(r){ const hit=el(\u0027rect\u0027,{x:L+(d-1)*stp,y:Tp,width:stp,height:ph+4,fill:\u0027transparent\u0027},g);\n      hit.addEventListener(\u0027mousemove\u0027,ev=\u003eshowTip(ev,dayTip(r))); hit.addEventListener(\u0027mouseleave\u0027,hideTip); }\n  }\n  el(\u0027line\u0027,{x1:L,x2:W-R,y1:y(0),y2:y(0),stroke:\u0027#8a8984\u0027},s);\n  if(S.done.length){const a=S.doneSum/S.done.length;\n    el(\u0027line\u0027,{x1:L,x2:W-R,y1:y(a),y2:y(a),stroke:\u0027#52514e\u0027,\u0027stroke-dasharray\u0027:\u00275 4\u0027,\u0027stroke-width\u0027:1.2,\u0027pointer-events\u0027:\u0027none\u0027},s);\n    el(\u0027text\u0027,{x:W-R-2,y:y(a)-5,\u0027text-anchor\u0027:\u0027end\u0027,\u0027font-size\u0027:11.5,fill:\u0027#52514e\u0027,\u0027pointer-events\u0027:\u0027none\u0027},s,\u0027하루 평균 \u0027+fmt(a));}\n  el(\u0027text\u0027,{x:L,y:H-4,\u0027font-size\u0027:11,fill:\u0027#8a8984\u0027},s,S.m+\u0027월 (일)\u0027);\n}\nfunction drawItems(S){\n  const s=document.getElementById(\u0027items\u0027);s.innerHTML=\u0027\u0027;\n  const list=items.map(k=\u003e[k,S.items[k]||0]).sort((a,b)=\u003eb[1]-a[1]);\n  const W=s.clientWidth||360,L=74,R=50,rowH=Math.min(26,240/Math.max(1,list.length));const pw=W-L-R;let max=0;list.forEach(i=\u003emax=Math.max(max,i[1]));\n  s.setAttribute(\u0027height\u0027,Math.max(60,list.length*rowH+10));\n  list.forEach((it,i)=\u003e{const yy=6+i*rowH;const w=max?Math.max(it[1]?2:0,pw*it[1]/max):0;\n    el(\u0027text\u0027,{x:L-8,y:yy+14,\u0027text-anchor\u0027:\u0027end\u0027,\u0027font-size\u0027:13,fill:\u0027#52514e\u0027},s,it[0]);\n    if(w\u003e0) el(\u0027path\u0027,{d:hbar(L,yy+3,w,16,4),fill:\u0027#6da7ec\u0027},s);\n    el(\u0027text\u0027,{x:L+w+6,y:yy+15,\u0027font-size\u0027:13,\u0027font-weight\u0027:700,fill:it[1]?\u0027#0b0b0b\u0027:\u0027#b9b8b2\u0027},s,fmt(it[1]));});\n}\nfunction drawTable(S){\n  const t=document.getElementById(\u0027tbl\u0027);\n  let h=\u0027\u003ctr\u003e\u003cth\u003e날짜\u003c/th\u003e\u0027+items.map(k=\u003e\u0027\u003cth\u003e\u0027+k+\u0027\u003c/th\u003e\u0027).join(\u0027\u0027)+\u0027\u003cth\u003e합계\u003c/th\u003e\u003c/tr\u003e\u0027;\n  for(let d=S.lastDay;d\u003e=1;d--){const ds=ymd(S.y,S.m,d),r=byDay[ds],lab=S.m+\u0027/\u0027+d+\u0027(\u0027+dow(ds)+\u0027)\u0027;\n    if(!r){h+=\u0027\u003ctr class=\"none\"\u003e\u003ctd\u003e\u0027+lab+\u0027\u003c/td\u003e\u003ctd colspan=\"\u0027+(items.length+1)+\u0027\" style=\"text-align:left\"\u003e\u0027+(ds===todayStr?\u0027오늘 — 아직 안 가져옴\u0027:\u0027아직 안 가져옴 ([지난달 가져오기])\u0027)+\u0027\u003c/td\u003e\u003c/tr\u003e\u0027;continue;}\n    if(r.s===\u0027성공\u0027){h+=\u0027\u003ctr\u003e\u003ctd\u003e\u0027+lab+(r===S.partial?\u0027 \u003cspan style=\"color:#8a8984;font-size:11px\"\u003e진행 중\u003c/span\u003e\u0027:\u0027\u0027)+\u0027\u003c/td\u003e\u0027+items.map(k=\u003e\u0027\u003ctd\u003e\u0027+(r.it[k]?fmt(r.it[k]):\u0027·\u0027)+\u0027\u003c/td\u003e\u0027).join(\u0027\u0027)+\u0027\u003ctd class=\"sum\"\u003e\u0027+fmt(r.t)+\u0027\u003c/td\u003e\u003c/tr\u003e\u0027;continue;}\n    if(r.s===\u0027기록없음\u0027){h+=\u0027\u003ctr class=\"off\"\u003e\u003ctd\u003e\u0027+lab+\u0027\u003c/td\u003e\u003ctd colspan=\"\u0027+(items.length+1)+\u0027\" style=\"text-align:left\"\u003e쉼 (내 기록 없음)\u003c/td\u003e\u003c/tr\u003e\u0027;continue;}\n    if(r.s===\u0027서버기록없음\u0027){h+=\u0027\u003ctr class=\"off\"\u003e\u003ctd\u003e\u0027+lab+\u0027\u003c/td\u003e\u003ctd colspan=\"\u0027+(items.length+1)+\u0027\" style=\"text-align:left\"\u003e서버에 그날 기록 없음\u003c/td\u003e\u003c/tr\u003e\u0027;continue;}\n    h+=\u0027\u003ctr class=\"miss\"\u003e\u003ctd\u003e\u0027+lab+\u0027\u003c/td\u003e\u003ctd colspan=\"\u0027+(items.length+1)+\u0027\" style=\"text-align:left\"\u003e? 못 가져옴 — \u0027+(r.memo||r.s)+\u0027, 나중에 다시 가져와요\u003c/td\u003e\u003c/tr\u003e\u0027;}\n  if(S.worked.length){h+=\u0027\u003ctr\u003e\u003ctd\u003e\u003cb\u003e합계\u003c/b\u003e\u003c/td\u003e\u0027+items.map(k=\u003e\u0027\u003ctd\u003e\u003cb\u003e\u0027+(S.items[k]?fmt(S.items[k]):\u0027·\u0027)+\u0027\u003c/b\u003e\u003c/td\u003e\u0027).join(\u0027\u0027)+\u0027\u003ctd class=\"sum\"\u003e\u0027+fmt(S.sum)+\u0027\u003c/td\u003e\u003c/tr\u003e\u0027;}\n  t.innerHTML=h;\n}\nfunction drawCmp(S){\n  document.getElementById(\u0027cmpPanel\u0027).style.display=showCmp?\u0027\u0027:\u0027none\u0027;\n  document.getElementById(\u0027cmpHidden\u0027).style.display=showCmp?\u0027none\u0027:\u0027\u0027;\n  if(!showCmp) return;\n  const s=document.getElementById(\u0027cmp\u0027);s.innerHTML=\u0027\u0027;\n  const note=document.getElementById(\u0027cmpNote\u0027),txt=document.getElementById(\u0027cmpText\u0027);\n  if(!S.gdays.length){note.textContent=\u0027이 달에 다 끝난 근무일이 아직 없어서 비교할 수 없어요.\u0027;txt.textContent=\u0027\u0027;return;}\n  note.textContent=(D.other?D.name+\u0027님이\u0027:\u0027내가\u0027)+\u0027 일한 \u0027+S.gdays.length+\u0027일 동안, 그날그날 같은 구분(\u0027+S.gname+\u0027) 기사들의 하루 평균과 \u0027+(D.other?D.name+\u0027님\u0027:\u0027내\u0027)+\u0027 하루 평균을 비교해요.\u0027;\n  const rows=[[D.other?D.name:\u0027나\u0027,S.myAvgG,\u0027#1c5cab\u0027],[S.gname+\u0027 평균\u0027,S.grpAvg,\u0027#b9b8b2\u0027]];const W=s.clientWidth||340,L=74,R=54,max=Math.max(S.myAvgG,S.grpAvg)*1.1||1,pw=W-L-R;\n  rows.forEach((r,i)=\u003e{const yy=10+i*44;const w=Math.max(2,pw*r[1]/max);\n    el(\u0027text\u0027,{x:L-8,y:yy+19,\u0027text-anchor\u0027:\u0027end\u0027,\u0027font-size\u0027:13.5,fill:\u0027#52514e\u0027},s,r[0]);\n    el(\u0027path\u0027,{d:hbar(L,yy+4,w,24,4),fill:r[2]},s);\n    el(\u0027text\u0027,{x:L+w+6,y:yy+21,\u0027font-size\u0027:14,\u0027font-weight\u0027:700,fill:\u0027#0b0b0b\u0027},s,fmt(r[1]));});\n  el(\u0027text\u0027,{x:L,y:112,\u0027font-size\u0027:11.5,fill:\u0027#8a8984\u0027},s,\u0027하루 평균 (개)\u0027);\n  const pct=S.grpAvg?(S.myAvgG-S.grpAvg)/S.grpAvg*100:0;\n  txt.innerHTML=(D.other?D.name+\u0027님\u0027:\u0027내\u0027)+\u0027 하루 평균이 \u0027+S.gname+\u0027 평균보다 \u003cb style=\"color:\u0027+(pct\u003e=0?\u0027#0a7d0a\u0027:\u0027#b3261e\u0027)+\u0027\"\u003e\u0027+Math.abs(Math.round(pct))+\u0027% \u0027+(pct\u003e=0?\u0027많아요\u0027:\u0027적어요\u0027)+\u0027\u003c/b\u003e\u0027;\n}\nfunction csvCell(v){v=v==null?\u0027\u0027:String(v);return /[\",\\n]/.test(v)?\u0027\"\u0027+v.replace(/\"/g,\u0027\"\"\u0027)+\u0027\"\u0027:v;}\ndocument.getElementById(\u0027excel\u0027).addEventListener(\u0027click\u0027,()=\u003e{\n  const [y,m]=months[mi];const S=monthStats(y,m);\n  const rows=[[\u0027날짜\u0027,\u0027요일\u0027,\u0027상태\u0027].concat(items).concat([\u0027합계\u0027,\u0027구분\u0027,\u0027같은구분_기사수\u0027,\u0027같은구분_평균\u0027,\u0027내순위\u0027,\u0027상위퍼센트\u0027])];\n  for(let d=1;d\u003c=S.lastDay;d++){const ds=ymd(y,m,d),r=byDay[ds];\n    if(!r){rows.push([ds,dow(ds),\u0027아직 안 가져옴\u0027]);continue;}\n    const st={\u0027성공\u0027:r===S.partial?\u0027성공(진행 중)\u0027:\u0027성공\u0027,\u0027기록없음\u0027:\u0027기록 없음(쉬는 날?)\u0027,\u0027서버기록없음\u0027:\u0027서버에 기록 없음\u0027}[r.s]||\u0027못 가져옴\u0027;\n    rows.push([ds,r.w,st].concat(items.map(k=\u003er.s===\u0027성공\u0027?(r.it[k]||0):\u0027\u0027)).concat([r.s===\u0027성공\u0027?r.t:\u0027\u0027,r.g||\u0027\u0027,r.gc||\u0027\u0027,r.ga!=null?r.ga:\u0027\u0027,r.rk||\u0027\u0027,r.tp!=null?r.tp:\u0027\u0027]));}\n  rows.push([]);rows.push([\u0027이번 달 누계\u0027,S.sum]);rows.push([\u0027근무일\u0027,S.worked.length]);\n  const csv=\u0027﻿\u0027+rows.map(r=\u003er.map(csvCell).join(\u0027,\u0027)).join(\u0027\\r\\n\u0027);\n  const a=document.createElement(\u0027a\u0027);a.href=URL.createObjectURL(new Blob([csv],{type:\u0027text/csv;charset=utf-8\u0027}));a.download=\u0027내생산성-\u0027+y+\u0027-\u0027+pad(m)+\u0027.csv\u0027;document.body.appendChild(a);a.click();setTimeout(()=\u003e{URL.revokeObjectURL(a.href);a.remove();},1000);\n});\ndocument.getElementById(\u0027prev\u0027).addEventListener(\u0027click\u0027,()=\u003e{if(mi\u003e0){mi--;render();}});\ndocument.getElementById(\u0027next\u0027).addEventListener(\u0027click\u0027,()=\u003e{if(mi\u003cmonths.length-1){mi++;render();}});\ndocument.getElementById(\u0027hideCmp\u0027).addEventListener(\u0027click\u0027,()=\u003e{showCmp=false;try{localStorage.setItem(\u0027nsps_cmp\u0027,\u0027off\u0027);}catch(e){}render();});\ndocument.getElementById(\u0027showCmp\u0027).addEventListener(\u0027click\u0027,()=\u003e{showCmp=true;try{localStorage.setItem(\u0027nsps_cmp\u0027,\u0027on\u0027);}catch(e){}render();});\naddEventListener(\u0027resize\u0027,()=\u003erender());\nrender();\ndocument.body.setAttribute(\u0027data-ready\u0027,\u00271\u0027);\n})();\n\u003c/script\u003e\n\u003c/body\u003e\u003c/html\u003e\n";
  var GAP_MS = 1500, TIMEOUT_MS = 60000, REFRESH_MIN = 30, KEEP_DAYS = 120;
  var WD = ['일', '월', '화', '수', '목', '금', '토'];
  var ITEMS0 = ['선적', '양하', '이적선적', '이적양하', '반입', '반출', '구내상차', '구내장치', '베이이적'];

  if (window.__nsmOpen) { window.__nsmOpen(); return; }
  if (!window.__NSM_BASE && !/gwct\.co\.kr$/i.test(location.hostname)) {
    if (confirm('회사 생산성 화면에서 눌러야 해요. 지금 회사 화면을 열까요?\n(열린 뒤 로그인하고, 즐겨찾기를 한 번 더 눌러 주세요)')) location.href = 'http://www.gwct.co.kr:8090/driver-productivity';
    return;
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function now() { return window.__NSM_NOW ? new Date(window.__NSM_NOW) : new Date(); }
  function todayD() { var n = now(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function stamp(d) { return ymd(d) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); }
  function clean(s) { return (s || '').replace(/\s+/g, ''); }
  function num(s) { var v = parseFloat(String(s || '').replace(/,/g, '').trim()); return isNaN(v) ? 0 : v; }
  function daysBetween(a, b) { return Math.round((b - a) / 86400000); }
  var P = 'nsm_';
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(P + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem(P + k); } catch (e) {} },
    keys: function (pre) { var out = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(P + pre) === 0) out.push(k.slice(P.length)); } } catch (e) {} return out; }
  };
  // 예전 판(이름별 기록)은 지워요. 이제는 회사 표를 날마다 하나씩 저장해요.
  store.keys('days_').forEach(store.del);

  // ── 회사 화면 주소 ──
  var BASE = window.__NSM_BASE || (location.origin + (/driver-productivity/.test(location.pathname) ? location.pathname : '/driver-productivity'));
  function dayUrl(d) {
    var y = d.getFullYear(), m = pad(d.getMonth() + 1), dd = pad(d.getDate());
    return BASE + '?driver_TYPE=All&from_Y=' + y + '&from_M=' + m + '&from_D=' + dd + '&to_Y=' + y + '&to_M=' + m + '&to_D=' + dd;
  }

  // ── 회사 표 읽기 (PC 모으기 프로그램과 같은 방법) ──
  function readTable(html, day) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    if (/Proxy Error|502 Bad Gateway/i.test(html)) return { s: '느림', memo: '회사 사이트가 502(시간 초과)를 냄' };
    var heads = null, rows = null, tables = doc.querySelectorAll('table');
    for (var t = 0; t < tables.length && !heads; t++) {
      var h = null, body = [], trs = tables[t].querySelectorAll('tr');
      for (var i = 0; i < trs.length; i++) {
        if (trs[i].closest('tfoot')) continue;
        var cells = trs[i].querySelectorAll('th,td'), vals = [], isHead = false;
        if (!cells.length) continue;
        for (var c = 0; c < cells.length; c++) { vals.push(cells[c].textContent.replace(/\s+/g, ' ').trim()); if (cells[c].tagName === 'TH') isHead = true; }
        if (!h && isHead) { h = vals; continue; }
        if (h && !isHead && vals.length === h.length) body.push(vals);
      }
      if (h && h.indexOf('성명') >= 0 && h.indexOf('합계') >= 0) { heads = h; rows = body; }
    }
    if (!heads) {
      if (doc.querySelector('input[type=password]') || doc.querySelector('form[action*="login"]')) return { s: '로그인필요' };
      return { s: '오류', memo: html.trim() ? '표를 못 찾음' : '빈 화면' };
    }
    var want = { from_Y: String(day.getFullYear()), from_M: pad(day.getMonth() + 1), from_D: pad(day.getDate()) };
    for (var k in want) {
      var opt = doc.querySelector('select[name=' + k + '] option[selected]');
      if (opt && opt.value !== want[k]) return { s: '오류', memo: '회사 화면 날짜가 다름' };
    }
    return { s: 'ok', h: heads, r: rows };
  }

  function fetchDay(day) {
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, TIMEOUT_MS);
    var t0 = Date.now();
    return fetch(dayUrl(day), { credentials: 'include', signal: ctl ? ctl.signal : undefined, cache: 'no-store' })
      .then(function (res) { return res.text(); })
      .then(function (html) { clearTimeout(timer); return readTable(html, day); },
        function () { clearTimeout(timer); return { s: '느림', memo: (Date.now() - t0 >= TIMEOUT_MS - 500 ? '60초 넘게 걸려서 멈춤' : '회사 화면을 못 열었음') }; });
  }

  // ── 저장: 하루 = 회사 표 하나 ('t_날짜') ──
  function tableKey(ds) { return 't_' + ds; }
  function loadTable(ds) { return store.get(tableKey(ds), null); }
  function saveTable(ds, tb) {
    if (store.set(tableKey(ds), tb)) return true;
    // 저장 공간이 모자라면 오래된 날부터 지우고 다시
    var ks = store.keys('t_').sort();
    for (var i = 0; i < ks.length && i < 60; i++) { store.del(ks[i]); if (store.set(tableKey(ds), tb)) return true; }
    return false;
  }
  function prune() {
    var cut = ymd(new Date(todayD().getTime() - KEEP_DAYS * 86400000));
    store.keys('t_').forEach(function (k) { if (k.slice(2) < cut) store.del(k); });
  }
  // 다시 조회할 날인지
  function needs(ds, today) {
    var tb = loadTable(ds);
    if (!tb) return true;
    if (tb.f) return false;
    if (daysBetween(parse(ds), today) >= 2) return true;
    var at = new Date(tb.at.replace(' ', 'T'));
    return (now() - at) / 60000 >= REFRESH_MIN;
  }

  // ── 이름 맞추기와 그날 숫자 ──
  function isName(nm, name) {
    nm = clean(nm);
    if (nm === name) return true;
    return nm.length > name.length && nm.length - name.length <= 3 && nm.slice(-name.length) === name && /^[A-Za-z]+$/.test(nm.slice(0, nm.length - name.length));
  }
  function dayFor(ds, tb, name) {
    var day = parse(ds);
    var v = { d: ds, w: WD[day.getDay()], f: !!tb.f, same: tb.at.slice(0, 10) === ds };
    var heads = tb.h, rows = tb.r;
    var iGu = heads.indexOf('구분'), iName = heads.indexOf('성명'), iId = heads.indexOf('사번'), iSum = heads.indexOf('합계');
    var items = [];
    heads.forEach(function (x, i) { if (i !== iGu && i !== iName && i !== iId && i !== iSum) items.push(x); });
    v.items = items;
    if (!rows.length) { v.s = '서버기록없음'; return v; }
    var mine = rows.filter(function (row) { return iName >= 0 && isName(row[iName], name); });
    if (!mine.length) { v.s = '기록없음'; return v; }
    var sum = 0, it = {}, best = -1;
    mine.forEach(function (row) {
      items.forEach(function (x) { var n = num(row[heads.indexOf(x)]); if (n) it[x] = (it[x] || 0) + n; });
      var me = num(row[iSum]); sum += me;
      var g = iGu >= 0 ? row[iGu] : '전체', cnt = 0, higher = 0, tot = 0;
      rows.forEach(function (o) { if ((iGu >= 0 ? o[iGu] : '전체') !== g) return; cnt++; var n = num(o[iSum]); tot += n; if (n > me) higher++; });
      if (me > best && cnt) { best = me; v.g = g; v.rk = higher + 1; v.gc = cnt; v.tp = Math.round((higher + 1) * 1000 / cnt) / 10; v.ga = Math.round(tot * 10 / cnt) / 10; }
    });
    v.s = '성공'; v.t = sum; v.it = it;
    return v;
  }

  // ── 화면 ──
  var box, frame, bar, state = { me: '', name: '', busy: false, stop: false };

  function css() {
    return '#nsm-box{position:fixed;inset:0;z-index:2147483646;background:#f3f2ef;display:flex;flex-direction:column;font-family:"Malgun Gothic","맑은 고딕",-apple-system,sans-serif;color:#0b0b0b}' +
      '#nsm-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px;background:#fff;border-bottom:1px solid #e2e0da;font-size:14px}' +
      '#nsm-bar .sp{flex:1}#nsm-bar .msg{color:#52514e}' +
      '#nsm-bar input{font:inherit;font-size:16px;width:130px;padding:6px 9px;border:1px solid #cfcdc6;border-radius:7px}' +
      '#nsm-bar button{font:inherit;border:1px solid #b9c9de;background:#eef4fc;color:#184f95;border-radius:7px;padding:6px 11px;cursor:pointer;font-weight:700}' +
      '#nsm-bar button.go{background:#1c5cab;border-color:#1c5cab;color:#fff}' +
      '#nsm-bar button.x{background:#fff;border-color:#e2e0da;color:#52514e}' +
      '#nsm-bar button:disabled{opacity:.45;cursor:default}' +
      '#nsm-frame{flex:1;border:0;width:100%;background:#f3f2ef}' +
      '#nsm-ask{max-width:420px;margin:60px auto;background:#fff;border:1px solid #e2e0da;border-radius:12px;padding:20px}' +
      '#nsm-ask h2{margin:0 0 6px;font-size:20px}#nsm-ask p{color:#52514e;font-size:14px;margin:0 0 12px;line-height:1.5}' +
      '#nsm-ask input{width:100%;box-sizing:border-box;font-size:18px;padding:10px 12px;border:1px solid #cfcdc6;border-radius:8px}' +
      '#nsm-ask button{margin-top:12px;width:100%;font:inherit;font-size:17px;font-weight:700;padding:12px;border:0;border-radius:8px;background:#1c5cab;color:#fff;cursor:pointer}';
  }
  function el(tag, attrs, text) { var e = document.createElement(tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; }

  function build() {
    var st = el('style', {}); st.textContent = css(); document.head.appendChild(st);
    box = el('div', { id: 'nsm-box' });
    bar = el('div', { id: 'nsm-bar' });
    box.appendChild(bar);
    document.body.appendChild(box);
    document.documentElement.style.overflow = 'hidden';
  }
  function setBar(msg) {
    bar.innerHTML = '';
    var inp = el('input', { type: 'text', placeholder: '이름', autocomplete: 'off', 'aria-label': '볼 사람 이름', list: 'nsm-recent' });
    inp.value = state.name;
    var dl = el('datalist', { id: 'nsm-recent' });
    store.get('recent', []).forEach(function (n) { dl.appendChild(el('option', { value: n })); });
    var go = el('button', { type: 'button', 'class': 'go' }, '보기');
    function show() { var v = clean(inp.value); if (!v) { inp.focus(); return; } view(v); }
    go.onclick = show; inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') show(); });
    go.disabled = state.busy;
    bar.appendChild(inp); bar.appendChild(dl); bar.appendChild(go);
    if (state.me && state.name !== state.me) {
      var mine = el('button', { type: 'button', 'class': 'x' }, '내 기록');
      mine.disabled = state.busy; mine.onclick = function () { view(state.me); };
      bar.appendChild(mine);
    }
    bar.appendChild(el('span', { 'class': 'msg' }, msg || ''));
    bar.appendChild(el('span', { 'class': 'sp' }));
    var prev = el('button', { type: 'button' }, '지난달 가져오기');
    prev.disabled = state.busy; prev.onclick = fetchPrevMonth;
    var again = el('button', { type: 'button' }, '새로 가져오기');
    again.disabled = state.busy; again.onclick = function () { run(thisMonthDays()); };
    var x = el('button', { type: 'button', 'class': 'x' }, '닫기 ✕');
    x.onclick = close;
    bar.appendChild(prev); bar.appendChild(again); bar.appendChild(x);
  }
  function close() { state.stop = true; state.busy = false; box.style.display = 'none'; document.documentElement.style.overflow = ''; }
  window.__nsmOpen = function () { box.style.display = 'flex'; document.documentElement.style.overflow = 'hidden'; if (state.name && !state.busy) run(thisMonthDays()); };

  function askName() {
    if (frame) { frame.remove(); frame = null; }
    bar.style.display = 'none';
    var a = el('div', { id: 'nsm-ask' });
    a.appendChild(el('h2', {}, '내 이름을 넣어 주세요'));
    a.appendChild(el('p', {}, '회사 화면에 나오는 이름 그대로 써 주세요. 영문이 붙은 이름(예: HS홍길동)은 한글 이름만 써도 돼요. 다른 사람은 나중에 위쪽 이름 칸에 쓰면 돼요.'));
    var inp = el('input', { type: 'text', placeholder: '예: 홍길동', autocomplete: 'off' });
    var b = el('button', { type: 'button' }, '내 한 달 보기');
    function go() { var v = clean(inp.value); if (!v) { inp.focus(); return; } a.remove(); bar.style.display = ''; state.me = v; store.set('name', v); view(v, true); }
    b.onclick = go; inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    a.appendChild(inp); a.appendChild(b); box.appendChild(a); setTimeout(function () { inp.focus(); }, 50);
  }

  function remember(name) {
    if (name === state.me) return;
    var r = store.get('recent', []).filter(function (n) { return n !== name; });
    r.unshift(name); store.set('recent', r.slice(0, 8));
  }

  function render(notice) {
    var name = state.name, list = [], items = [], last = '', found = false, any = false;
    store.keys('t_').sort().forEach(function (k) {
      var ds = k.slice(2), tb = loadTable(ds);
      if (!tb || !tb.h) return;
      any = true;
      var v = dayFor(ds, tb, name);
      v.items.forEach(function (x) { if (items.indexOf(x) < 0) items.push(x); });
      delete v.items;
      if (v.s === '성공') found = true;
      if (tb.at > last) last = tb.at;
      list.push(v);
    });
    if (!notice && any && !found && !state.busy)
      notice = '\'' + name + '\' 이름을 모아 둔 회사 표에서 못 찾았어요. 회사 화면에 나오는 이름과 한 글자도 다르지 않은지 확인해 주세요.';
    var lf = '';
    if (last) { var d = new Date(last.replace(' ', 'T')); lf = (d.getMonth() + 1) + '월 ' + d.getDate() + '일(' + WD[d.getDay()] + ') ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
    var meta = { name: name, today: ymd(todayD()), generated: stamp(now()).slice(0, 16), lastFetch: lf, items: items.length ? items : ITEMS0, days: list, notice: notice || '', other: name !== state.me };
    var html = TEMPLATE.replace('/*__DATA__*/null', JSON.stringify(meta).replace(/</g, '\\u003c'));
    var f = el('iframe', { id: 'nsm-frame', title: name + ' 한 달' });
    f.srcdoc = html;
    if (frame) box.replaceChild(f, frame); else box.appendChild(f);
    frame = f;
  }

  function view(name, first) {
    state.name = name; remember(name);
    render(); setBar('');
    if (first || !state.busy) run(thisMonthDays());
  }

  function thisMonthDays() {
    var t = todayD(), out = [];
    for (var d = new Date(t.getFullYear(), t.getMonth(), 1); d <= t; d.setDate(d.getDate() + 1)) out.push(new Date(d));
    return out;
  }
  function fetchPrevMonth() {
    var t = todayD();
    var cur = thisMonthDays().filter(function (d) { return needs(ymd(d), t); });
    if (cur.length) { run(cur); return; }
    // 이번 달부터 거꾸로, 표가 다 차지 않은 첫 달
    for (var back = 1; back <= 12; back++) {
      var m0 = new Date(t.getFullYear(), t.getMonth() - back, 1), out = [];
      for (var d = new Date(m0); d.getMonth() === m0.getMonth(); d.setDate(d.getDate() + 1)) if (needs(ymd(d), t)) out.push(new Date(d));
      if (out.length) { run(out, (m0.getMonth() + 1) + '월'); return; }
    }
    setBar('1년 안쪽은 이미 다 가져왔어요.');
  }

  function run(dayList, label) {
    if (state.busy) return;
    var t = todayD();
    var todo = dayList.filter(function (d) { return d <= t && needs(ymd(d), t); });
    if (!todo.length) { setBar(label ? label + '은 이미 다 가져왔어요.' : ''); return; }
    state.busy = true; state.stop = false;
    var i = 0, fails = 0, notice = '';
    setBar((label ? label + ' ' : '') + '가져오는 중 0/' + todo.length + ' (하루 5초쯤)');
    function next() {
      if (state.stop) return;
      if (i >= todo.length) return finish();
      var day = todo[i], ds = ymd(day);
      fetchDay(day).then(function (r) {
        if (state.stop) return;
        if (r.s === '로그인필요') { notice = '회사 로그인이 풀렸어요. 회사 화면에서 접속 코드를 넣어 로그인한 뒤, 즐겨찾기를 다시 눌러 주세요.'; return finish(); }
        i++;
        if (r.s === 'ok') {
          fails = 0;
          if (!saveTable(ds, { at: stamp(now()), f: daysBetween(day, t) >= 2, h: r.h, r: r.r })) { notice = '이 브라우저 저장 공간이 꽉 찼어요.'; return finish(); }
        } else fails++;
        if (fails >= 2) { notice = '회사 사이트가 느려서 멈췄어요. 조금 뒤에 \'새로 가져오기\'를 눌러 주세요.'; return finish(); }
        setBar((label ? label + ' ' : '') + '가져오는 중 ' + i + '/' + todo.length);
        setTimeout(next, GAP_MS);
      });
    }
    function finish() {
      state.busy = false;
      prune();
      render(notice);
      setBar(notice ? '' : i + '날 가져왔어요.');
    }
    next();
  }

  build();
  state.me = store.get('name', '') || clean(window.__NSM_NAME || '');
  if (state.me) { store.set('name', state.me); view(state.me, true); } else askName();
})();
