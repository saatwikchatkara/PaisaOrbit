(function(){
var css=document.createElement('style');css.textContent='.cols>div{min-width:0}@media(min-width:900px){body{padding:28px 32px 40px 250px}#m{display:block;max-width:980px;margin:0 auto}#m:not(.wide){max-width:640px}.cols{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:start}.cols>div:last-child>h2:first-child{margin-top:10px}nav{top:20px;right:auto;left:20px;bottom:20px;width:200px;flex-direction:column;align-items:stretch}nav .dock{flex-direction:column;flex:0;border-radius:26px}nav .dock button{display:flex;align-items:center;gap:12px;font-size:15px;padding:13px 14px}nav .dock svg{margin:0}nav button.fab{width:100%;height:54px;border-radius:30px}#msg{left:auto;right:24px;bottom:24px;max-width:420px}button{cursor:pointer}}';document.head.appendChild(css);

var h0=V.Home;V.Home=function(){
 var free=0;live().forEach(function(a){if(a.ty!='Card')free+=bal(a)-inB(a)});
 var days=D.next?Math.round((new Date(D.next)-new Date(day()))/864e5):0;
 var first=day();D.t.forEach(function(t){if(t.d<first)first=t.d});
 var streak=0,x=new Date(day()+'T12:00');while(streak<366){x.setDate(x.getDate()-1);var k=x.toISOString().slice(0,10);if(k<first||sum('Expense',k))break;streak++}
 var c=card((days>0?'<small>You can spend about</small><div class=big>'+money(Math.max(0,Math.floor(free/days)))+'</div><small>a day for '+days+' days, until your next money</small>':'<small>When does your next pocket money or stipend arrive?</small>')
  +'<input type=date aria-label="Next money date" min="'+day()+'" value="'+(D.next||'')+'" onchange="D.next=this.value;save()">'+(streak>1?'<p class=pill>'+streak+' days in a row without spending</p>':''));
 return h0().replace('<h2>Accounts',c+'<h2>Accounts')};

var d0=draw;draw=function(){d0();var m=$('m');if(!m.classList)return;var home=D.on&&S[S.length-1]=='Home'&&innerWidth>=900;m.classList.toggle('wide',!!home);if(!home)return;
 var head2=Array.prototype.filter.call(m.children,function(e){return e.tagName=='H2'&&/^Accounts/.test(e.textContent)})[0];if(!head2)return;
 var wrap=document.createElement('div'),l=document.createElement('div'),r=document.createElement('div');wrap.className='cols';
 var header=m.querySelector('header'),side=false;Array.from(m.children).forEach(function(e){if(e===header)return;if(e===head2)side=true;(side?r:l).appendChild(e)});wrap.append(l,r);m.appendChild(wrap)};
var wide=innerWidth>=900;addEventListener('resize',function(){if((innerWidth>=900)!==wide){wide=!wide;draw()}});

function rows_(t){var out=[],row=[],c='',q=false;for(var i=0;i<t.length;i++){var ch=t[i];if(q){if(ch=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=ch}else if(ch=='"')q=true;else if(ch==','){row.push(c);c=''}else if(ch=='\n'){row.push(c);out.push(row);row=[];c=''}else if(ch!='\r')c+=ch}row.push(c);out.push(row);return out}
window.readCsv=function(text){if(!live().length)return say('Add an account first');var R=rows_(text.replace(/^\ufeff/,'')),H=-1,col={};
 for(var i=0;i<Math.min(R.length,40)&&H<0;i++){var h=R[i].map(function(s){return s.toLowerCase().trim()});var f=function(re){return h.findIndex(function(s){return re.test(s)})};
  var c={d:f(/date/),n:f(/narration|description|particular|remark|detail|note|title|merchant/),out:f(/debit|withdraw|^dr\b/),inn:f(/credit|deposit|^cr\b/),amt:f(/^amount|amount \(/),ty:f(/type|dr ?\/ ?cr|cr ?\/ ?dr/)};
  if(c.d>=0&&(c.amt>=0||c.out>=0||c.inn>=0)){H=i;col=c}}
 if(H<0)return say('Could not find Date and Amount columns in this file');
 var seen={},bad=0,last=get('a',+localStorage.getItem('mmla'+K)),acc=(last&&!last.x?last:live()[0]).id,n$=function(s){return Math.round(parseFloat(String(s||'').replace(/[^0-9.\-]/g,''))*100)||0};
 found=[];R.slice(H+1).forEach(function(r){if(!r.join('').trim())return;var d=mdate(r[col.d]||''),o=col.out>=0?Math.abs(n$(r[col.out])):0,inn=col.inn>=0?Math.abs(n$(r[col.inn])):0,k=inn?'Income':'Expense',v=inn||o;
  if(!v&&col.amt>=0){var a=n$(r[col.amt]),t=(col.ty>=0?r[col.ty]:'').toLowerCase();v=Math.abs(a);k=/cr|income|credit/.test(t)?'Income':/dr|debit|expense/.test(t)||a<0?'Expense':'Income'}
  if(!d||!v){bad++;return}var name=(r[col.n]||'Bank entry').trim().slice(0,60),base='csv|'+d+'|'+v+'|'+k+'|'+name.toLowerCase(),key=base+'|'+(seen[base]=(seen[base]||0)+1);
  var dup=D.t.some(function(t){return t.sk==key})?'Already added':D.t.some(function(t){return t.d==d&&t.v==v&&t.k==k})?'Possible duplicate':'';
  found.push({k:k,v:v,d:d,dg:'',n:name,key:key,a:acc,to:0,c:k=='Expense'?guess(name)||'Other':'',dup:dup,on:!dup})});
 skipped=bad+Math.max(0,found.length-150);found=found.slice(0,150);if(!found.length)return say('No entries found in this file');S=['Home'];go('rv')};
function readFile(f){var r=new FileReader();if(/^image\//.test(f.type)){r.onload=function(){gotImages([r.result])};r.readAsDataURL(f)}else{r.onload=function(){readCsv(r.result)};r.readAsText(f)}}
window.pickCsv=function(){var i=document.createElement('input');i.type='file';i.accept='.csv,text/csv';i.onchange=function(){if(i.files[0])readFile(i.files[0])};i.click()};
var s0=V.sms;V.sms=function(){return s0().replace('<p id=ost',btn('Import a bank statement (CSV)','pickCsv()')+'<p class=m>On a laptop you can also drag a statement or screenshot onto this window.</p><p id=ost')};
addEventListener('dragover',function(e){e.preventDefault()});
addEventListener('drop',function(e){e.preventDefault();var f=e.dataTransfer.files[0];if(f&&D.on&&!locked&&!document.getElementById('gate'))readFile(f)});
addEventListener('keydown',function(e){if(!D.on||locked||document.getElementById('gate')||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key=='Escape'){back();return}if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(e.key=='n'){S=['Home'];tx('Expense',0);e.preventDefault()}if(e.key=='/'){e.preventDefault();go('Ledger');var q=document.querySelector('#m input');if(q)q.focus()}});
})();
