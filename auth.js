(function(){
var SCOPE='openid email profile https://www.googleapis.com/auth/drive.appdata',NAME='paisaorbit.json';
var user=ls('mmu',null),token='',until=0,client,busy=false,state='';
var gate=document.createElement('div');gate.id='gate';
gate.style.cssText='position:fixed;inset:0;z-index:50;background:var(--bg);overflow:auto;padding:48px 24px;text-align:center';
function showGate(msg){gate.innerHTML='<img src="./icon-192.png" alt="" style="width:112px;border-radius:28px"><h1 style="font-size:40px;margin:14px 0 2px">Paisa<span style="color:var(--a)">Orbit</span></h1><p class=m>Money in. Money out. All in orbit.</p><button style="max-width:420px" class=p id=gin>Continue with Google</button><p class=m role=status>'+(msg||'')+'</p><small>Your data is saved in a private app folder in your own Google Drive, with a copy on this device so it works offline.</small>';document.body.appendChild(gate);document.getElementById('gin').onclick=signIn}
function need(){if(!window.GOOGLE_CLIENT_ID)return'Setup needed: add the Google Client ID to config.js.';if(!window.google)return'Google sign-in has not loaded. Check your internet and reload.'}
function getToken(){return new Promise(function(ok,no){var e=need();if(e)return no(Error(e));if(token&&Date.now()<until)return ok();
 client=google.accounts.oauth2.initTokenClient({client_id:GOOGLE_CLIENT_ID,scope:SCOPE,hint:user&&user.email,
  callback:function(r){if(r.error||!google.accounts.oauth2.hasGrantedAllScopes(r,'https://www.googleapis.com/auth/drive.appdata'))return no(Error('Please allow access to the app’s Drive folder.'));token=r.access_token;until=Date.now()+(r.expires_in-60)*1000;ok()},
  error_callback:function(){no(Error('Sign-in window was closed or blocked.'))}});
 client.requestAccessToken()})}
async function api(url,opt){opt=opt||{};opt.headers=Object.assign({Authorization:'Bearer '+token},opt.headers);var r=await fetch('https://www.googleapis.com/'+url,opt);if(r.status==401)token='';if(!r.ok)throw Error('Google Drive error '+r.status);return r}
async function find(){var r=await(await api('drive/v3/files?spaces=appDataFolder&fields=files(id,modifiedTime)&orderBy=modifiedTime desc&q='+encodeURIComponent("name='"+NAME+"'"))).json();return r.files[0]}
function key(){return'mm_'+user.sub}
function local(){return localStorage.getItem(key())||''}
function seen(){return ls('mms_'+user.sub,{m:'',d:''})}
function mark(m,d){localStorage.setItem('mms_'+user.sub,JSON.stringify({m:m,d:d}))}
function dirty(){return local()!==''&&local()!==seen().d}
async function push(file){var body=local(),id=file&&file.id;
 if(!id)id=(await(await api('drive/v3/files',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:NAME,parents:['appDataFolder']})})).json()).id;
 var r=await(await api('upload/drive/v3/files/'+id+'?uploadType=media&fields=modifiedTime',{method:'PATCH',headers:{'Content-Type':'application/json'},body:body})).json();mark(r.modifiedTime,body)}
async function pull(file){var t=await(await api('drive/v3/files/'+file.id+'?alt=media')).text();var o=JSON.parse(t);if(!o.a||!o.t)throw Error('The cloud file is damaged. Nothing was replaced.');localStorage.setItem(key(),t);mark(file.modifiedTime,t)}
async function sync(){if(!user||busy||!token||Date.now()>=until||!navigator.onLine)return;busy=true;var reload=false;
 try{var f=await find();if(f&&f.modifiedTime!==seen().m){
   if(dirty()&&!confirm('This account was changed on another device.\n\nOK: use the Google copy.\nCancel: keep what is on this device.'))await push(f);else{await pull(f);reload=true}}
  else if(dirty())await push(f);state='Saved to Google '+new Date().toLocaleTimeString()}
 catch(e){state='Not synced: '+e.message}busy=false;if(reload)location.reload()}
async function signIn(){try{await getToken();var me=await(await api('oauth2/v3/userinfo')).json();user={sub:me.sub,email:me.email,name:me.name};
  var f=await find();if(f)await pull(f);localStorage.setItem('mmu',JSON.stringify(user));localStorage.setItem('mmk',key());location.reload()}
 catch(e){user=ls('mmu',null);showGate(e.message)}}
window.cloudNow=async function(){try{await getToken();await sync();draw();say(state)}catch(e){say(e.message)}};
window.signOut=async function(){if(!sure('out'))return;try{await getToken();await sync()}catch(e){}if(dirty())return say('Changes are not saved to Google yet. Connect and tap Sync first.');
 [key(),'mms_'+user.sub,'mmu','mmk','mmpin'].forEach(function(k){localStorage.removeItem(k)});location.reload()};
window.deleteAccount=async function(){if(!sure('del'))return;try{await getToken();var f=await find();if(f)await api('drive/v3/files/'+f.id,{method:'DELETE'});[key(),'mms_'+user.sub,'mmu','mmk','mmpin'].forEach(function(k){localStorage.removeItem(k)});user=null;location.reload()}catch(e){say(e.message)}};
var p0=parts;parts=function(){var o=p0();delete o.Profiles;delete o['Study abroad mode'];delete o['Automatic backup'];return Object.assign({'Google account':'<div class=c><b>'+esc(user?user.name:'')+'</b><br><small>'+esc(user?user.email:'')+'</small><p class=m>'+esc(state||(dirty()?'Changes waiting to sync':'Tap Sync to check Google'))+'</p><button class=p onclick="cloudNow()">Sync now</button><button onclick="signOut()">Sign out</button><button class=d onclick="deleteAccount()">Delete my account and data</button></div>'},o)};
var h0=V.Home;V.Home=function(){var h=h0();return user&&dirty()?h.replace('</header>','<button class=l onclick="cloudNow()">Sync</button></header>'):h};
var f0=fix;fix=function(){f0();if(!D.sa.seen){D.sa.seen=1;D.sa.on=1}};fix();
if(!user)showGate();else draw();
setInterval(sync,8000);document.addEventListener('visibilitychange',sync);addEventListener('online',sync);
})();
