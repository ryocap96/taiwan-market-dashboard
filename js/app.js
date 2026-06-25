async function loadData(){
  const res = await fetch('data/market.json?ts=' + Date.now());
  const d = await res.json();
  document.getElementById('updated').textContent = 'Last update：' + d.updated;
  document.getElementById('score').textContent = d.marketScore;
  document.getElementById('twse-price').textContent = d.twse.price.toLocaleString();
  document.getElementById('twse-change').textContent = `${d.twse.change} (${d.twse.changePct})`;
  document.getElementById('health-bar').style.width = d.marketScore + '%';
  renderSignals(d.signals); renderRows('smart-money', d.smartMoney); renderRows('global', d.global); renderRows('ai-chain', d.aiChain);
  document.getElementById('focus').innerHTML = d.focus.map(x=>`<li>${x}</li>`).join('');
  document.getElementById('advice').textContent = d.advice;
}
function color(status){return status==='多'?'green':status==='中性'?'yellow':'red'}
function renderSignals(signals){document.getElementById('signals').innerHTML=signals.map(s=>`<div class="signal"><span>${s.name}</span><span class="pill ${color(s.status)}">${s.status}</span></div>`).join('')}
function renderRows(id, rows){document.getElementById(id).innerHTML=rows.map(r=>`<div class="row"><span>${r.name}</span><strong class="${r.color||''}">${r.value}</strong></div>`).join('')}
loadData();
if(window.TradingView){new TradingView.widget({autosize:true,symbol:'TWSE:TAIEX',interval:'D',timezone:'Asia/Taipei',theme:'dark',style:'1',locale:'zh_TW',toolbar_bg:'#101722',enable_publishing:false,hide_top_toolbar:false,hide_side_toolbar:false,container_id:'tradingview_taiex'});}
