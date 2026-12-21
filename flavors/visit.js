// Counts one look at a flavor page. Same counter, visitor ID and 30-minute rule as logVisit in the shop's index.html.
(function(){function count(){try{
  if(/[?&]nocount/.test(location.search))localStorage.setItem('mhNoCount','1');
  if(localStorage.getItem('mhNoCount')||navigator.webdriver||/bot|crawl|spider/i.test(navigator.userAgent))return;
  var f=location.pathname.match(/\/flavors\/([a-z0-9-]+)\/?(?:index\.html)?$/);if(!f)return;
  var page=('p/'+f[1]).slice(0,60),now=Date.now(),m={};
  try{m=JSON.parse(localStorage.getItem('mhSeen')||'{}')||{}}catch(e){}
  for(var k in m)if(!(now-m[k]<18e5))delete m[k];
  if(m[page])return;m[page]=now;localStorage.setItem('mhSeen',JSON.stringify(m));
  var v=localStorage.getItem('mhVisitor');if(!v){v=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+now).replace(/-/g,'').slice(0,24);localStorage.setItem('mhVisitor',v)}
  var ref='',q=new URLSearchParams(location.search),src=q.get('src')||q.get('utm_source');
  if(src)ref='src:'+src.toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,30);
  else if(document.referrer){try{var u=new URL(document.referrer);if(u.host!==location.host)ref=u.host}catch(e){}}
  fetch('https://ojcttimxwjngbcbvqbfb.supabase.co/rest/v1/shop_visits',{method:'POST',keepalive:true,headers:{'content-type':'application/json',apikey:'sb_publishable_T1_kT6jkC79dnRKnvKdzyg_GBHVvO-w',Prefer:'return=minimal'},body:JSON.stringify({visitor:v,page:page,ref:ref.slice(0,120),device:/Mobi|Android|iPhone/i.test(navigator.userAgent)?'phone':'computer'})}).catch(function(){})
}catch(e){}}
if(document.prerendering)document.addEventListener('prerenderingchange',count,{once:true});else count()})();
