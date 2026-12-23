// Holiday closing notice. Shows at the top of every page and takes itself down after New Year's Day (Eastern time).
(function(){try{
  var d=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  if(d>'2027-01-01')return;
  var days=d<='2026-12-25'?'Christmas Eve, Christmas Day, New Year’s Eve & New Year’s Day':'New Year’s Eve & New Year’s Day';
  window.MH_HOLIDAY='Closed '+days;
  var e=document.createElement('div');e.id='holiday';e.setAttribute('role','note');
  e.style.cssText='background:#e9b949;color:#2a2622;text-align:center;font-weight:800;font-size:19px;line-height:1.35;padding:11px 14px';
  e.textContent='Mama Hen’s will be closed '+days;
  document.body.insertBefore(e,document.body.firstChild);
}catch(x){}})();
