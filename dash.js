(function(){
var css=document.createElement('style');css.textContent='.dash{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));align-items:stretch;margin-top:14px}.dash>.c{margin:0;min-width:0}.dash h3{margin:0 0 10px;font-size:14px;color:var(--mute);display:flex;justify-content:space-between}.hero{background:linear-gradient(135deg,var(--a),var(--a2));color:var(--on);border:0}.hero h3,.hero small,.hero .m,.hero i{color:var(--on)!important}.hero .tile{background:#ffffff40}input,select,textarea{font-size:16px}@media(min-width:900px){#m.wide{max-width:1180px}.hero{grid-column:span 2}}nav .brand{display:none}@media(min-width:900px){nav .brand{display:flex;align-items:center;gap:10px;font-size:20px;font-weight:700;padding:4px 6px 14px}nav .brand img{width:40px;border-radius:12px}}@media(max-width:899px){body{padding-bottom:calc(120px + env(safe-area-inset-bottom))}nav{bottom:calc(10px + env(safe-area-inset-bottom));left:8px;right:8px;gap:6px}nav button.fab{width:54px;height:54px}}';document.head.appendChild(css);
function box(t,h,extra,cls){return'<section class="c '+(cls||'')+'"><h3>'+t+(extra||'')+'</h3>'+h+'</section>'}
function empty(t){return'<small>'+t+'</small>'}
V.Home=function(){var tot=0,free=0;live().forEach(function(a){if(a.ty!='Card'){var b=bal(a);tot+=b;free+=b-inB(a)}});
 var mo=mkey(0),sp=sum('Expense',mo),by=byCat(mo),keys=Object.keys(by).sort(function(a,b){return by[b]-by[a]}),col=['var(--a2)','#8f7bff','#ffb84d','#4db8ff','#ff6b8a','#5ad1c0','#c9ccd1'],at=0;
 var seg=keys.map(function(k,i){var f=at;at+=by[k]/sp*100;return col[i%7]+' '+f+'% '+at+'%'}).join(',');
 var days=D.next?Math.round((new Date(D.next)-new Date(day()))/864e5):0;
 var due=D.b.map(function(b){return{n:b.n,d:b.d,v:b.v}}).concat((D.sa.l.dues||[]).map(function(x){return{n:x.n,d:x.d,v:x.v}})).sort(function(a,b){return a.d.localeCompare(b.d)}).slice(0,4);
 var rep=dueR().map(function(r){return row(esc(r.n),link('Enter amount',"go('Plan')"))}).join('');
 var h=box('Total balance','<div class=big>'+money(tot)+'</div><small>'+fm(free)+' free to use</small><div class=three style="margin-top:14px"><div class=tile><small>Money in</small><b>'+fm(sum('Income',mo))+'</b></div><div class=tile><small>Spent</small><b>'+fm(sp)+'</b></div></div>','','hero')
 +box('Safe to spend daily',(days>0?'<div class=big>'+money(Math.max(0,Math.floor(free/days)))+'</div><small>for '+days+' days, until your next money</small>':empty('Set the date your next pocket money arrives.'))+'<input type=date aria-label="Next money date" min="'+day()+'" value="'+(D.next||'')+'" onchange="D.next=this.value;save()">')
 +box('Where it went',sp?'<div class=donut style="background:conic-gradient('+seg+')"><div><small>This month</small><b>'+fm(sp)+'</b></div></div>'+keys.slice(0,4).map(function(k,i){return row('<span style="color:'+col[i%7]+'">●</span> '+esc(k),fm(by[k]))}).join(''):empty('Spending by category appears here.'),link('Reports',"go('rep')"))
 +box('Last six months',chart())
 +box('Coming up',rep+due.map(function(x){return row(esc(x.n)+'<br><small>'+nice(x.d)+'</small>',fm(x.v))}).join('')||empty('No bills or fees waiting.'),link('Plan',"go('Plan')"))
 +box('Goals',D.g.slice(0,3).map(function(g){return row(esc(g.n),fm(g.s)+' of '+fm(g.v))+bar(Math.min(g.s,g.v),g.v)}).join('')||empty('Save for a laptop, a trip or fees.'),link('Add',"go('Plan')"))
 +box('My accounts',live().map(function(a){return'<div onclick="go(\'one\','+a.id+')">'+row(esc(a.n),'<b>'+fm(bal(a))+'</b> ›')+'</div>'}).join('')||empty('Add your bank account or cash.'),link('+ Add',"go('acct')"))
 +box('Recent',rows(newest(D.t).slice(0,4))||empty('Press + to add your first entry.'),link('All',"go('Ledger')"))
 +box('Student tools',[['Term budget','term'],['Split with friends','owe'],['Scan a bill or statement','sms']].map(function(x){return btn(x[0],"go('"+x[1]+"')")}).join(''));
 return'<header><span class=av>'+esc(D.name.charAt(0).toUpperCase())+'</span><span class=g style="font-size:17px"><small style="font-weight:400">Welcome back</small><br>'+esc(D.name)+'</span></header>'+acts(0)+'<div class=dash>'+h+'</div>'};
P.abroad='M12 3a9 9 0 100 18 9 9 0 000-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18';
var d0=draw;draw=function(){d0();var m=$('m');if(!m.querySelectorAll)return;
 m.querySelectorAll('button.item').forEach(function(b){if(/'abroad'/.test(b.getAttribute('onclick'))){var l=b.parentNode;b.remove();if(!l.children.length)l.remove()}});
 var n=$('n');n.querySelectorAll('.dock button').forEach(function(b){if(/abroad$/.test(b.textContent))b.lastChild.textContent='Abroad'});
 var dock=n.querySelector('.dock');if(dock)dock.insertAdjacentHTML('afterbegin','<div class=brand><img src="./icon-192.png" alt="">PaisaOrbit</div>')};
})();
