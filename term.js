// Term budget that answers: how much can I still spend this week, and will the money last?
(function(){
var FIXED=['Fees','Mess','Travel'];
function at(d){return new Date(d+'T12:00')}
function gap(a,b){return Math.round((at(b)-at(a))/864e5)}
function move(d,n){var x=at(d);x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)}
function plan(){var T=D.term;if(!T.from||!T.to)return null;
 var now=day(),monday=move(now,-((at(now).getDay()+6)%7)),income=0,flex=0,week=0,spent=0,by={};
 D.t.forEach(function(t){if(t.d<T.from||t.d>T.to)return;if(t.k=='Income')income+=t.v;if(t.k!='Expense')return;spent+=t.v;
  if(FIXED.indexOf(t.c)>=0)by[t.c]=(by[t.c]||0)+t.v;else{flex+=t.v;if(t.d>=monday&&t.d<=now)week+=t.v}});
 var have=T.money||income,held=0,set=0;FIXED.forEach(function(c){var b=T.p[c]||0,s=by[c]||0;set+=Math.max(b,s);held+=Math.max(0,b-s)});
 var left=have-set-flex,weeks=Math.max(1,Math.ceil((gap(monday>T.from?monday:T.from,T.to)+1)/7)),allow=Math.max(0,Math.floor((left+week)/weeks));
 var past=Math.max(7,gap(T.from,now<T.to?now:T.to)+1),pace=flex/past,out='';
 if(pace&&left>0&&now<=T.to){var end=move(now,Math.floor(Math.min(3650,left/pace)));if(end<T.to)out=end}
 return{have:have,held:held,left:left,spent:spent,by:by,week:week,allow:allow,weeks:weeks,out:out,state:now<T.from?'before':now>T.to?'after':'on'}}
function status(p){
 if(!p.have)return'<small>Add your pocket money, or record it as income.</small>';
 if(p.state=='before')return'<div class=big>'+money(p.allow)+'</div><small>a week once term starts on '+nice(D.term.from)+'</small>';
 if(p.state=='after')return'<div class=big>'+money(p.have-p.spent)+'</div><small>left at the end of the term. Set up the next one.</small>';
 var rest=p.allow-p.week;
 return'<div class=big>'+money(Math.max(0,rest))+'</div><small>'+(p.left<0?'Your plan is short by '+fm(-p.left)+'. Lower a budget or add money.':rest<0?'Over this week by '+fm(-rest)+'. Next week gets smaller.':'left to spend this week, out of '+fm(p.allow))+'</small>'+bar(p.week,p.allow||1)
  +(p.out?'<p style="color:var(--bad)">At your pace the money runs out around '+nice(p.out)+', before term ends.</p>':p.left>=0?'<p class=pill>On track to last the term</p>':'')}
V.term=function(){var T=D.term,p=plan();
 var form=inp('tf','Term starts','date',T.from)+inp('tt','Term ends','date',T.to)+inp('tm','Money for the whole term (blank: use recorded income)','number',T.money/100||'')+FIXED.map(function(c){return inp('t'+c,c+' for the whole term','number',T.p[c]/100||'')}).join('')+btn('Save term','saveTerm()','p');
 if(!p)return title('Term budget')+'<p class=m>Enter your term dates and money. PaisaOrbit keeps fees, mess and travel aside, then tells you what you can spend each week.</p>'+card(form);
 return title('Term budget')+card('<small>This week · '+p.weeks+' week'+(p.weeks>1?'s':'')+' to go</small>'+status(p))
  +card(row('Term money',fm(p.have))+row('Spent so far',fm(p.spent))+row('Kept aside for fees, mess, travel',fm(p.held))+row('Free for everything else',fm(p.left)))
  +head('Planned costs')+FIXED.map(function(c){var b=T.p[c]||0,s=p.by[c]||0;return card(row(c,fm(s)+(b?' of '+fm(b):''))+(b?bar(s,b)+(s>b?'<small>Over by '+fm(s-b)+'</small>':''):'')+btn('Record '+c.toLowerCase()+' payment',"payTerm('"+c+"')"))}).join('')
  +'<details><summary>Change term dates and budgets</summary>'+card(form)+'</details>'};
window.payTerm=function(c){if(!live().length)return say('Add an account first');tx('Expense',0);pickC(c)};
var h0=V.Home;V.Home=function(){var p=plan(),s='<section class="c" onclick="go(\'term\')"><h3>This week (term budget)<span>›</span></h3>'+(p?status(p):'<small>Set up your term to get a weekly spending amount.</small>')+'</section>';return h0().replace('<div class=dash>','<div class=dash>'+s)};
})();
