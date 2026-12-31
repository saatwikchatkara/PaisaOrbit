// Browser stand-ins for the features the Android wrapper used to provide.
(function(){
function choose(accept,many,done){var i=document.createElement('input');i.type='file';i.accept=accept;i.multiple=many;i.onchange=function(){done(Array.from(i.files))};i.click()}
function read(f,how){return new Promise(function(ok){var r=new FileReader();r.onload=function(){ok(r.result)};r[how](f)})}
window.Droid={
 saveFile:function(t,n){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t]));a.download=n;a.click()},
 openFile:function(){choose('.json',false,function(f){read(f[0],'readAsText').then(loaded)})},
 pickImages:function(){choose('image/*',true,function(f){Promise.all(f.slice(0,6).map(function(x){return read(x,'readAsDataURL')})).then(gotImages)})},
 share:function(t){if(navigator.share)navigator.share({text:t}).catch(function(){});else navigator.clipboard.writeText(t).then(function(){say('Copied')})}
};
})();
