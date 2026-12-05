/* ============================================================
   Jazz Album Review · 首页专用脚本
   只做一件事：区块进入视口时淡入上移。脚本未执行时页面内容照常可见。
   ============================================================ */
(function(){
  var body = document.body;
  if(!body || !body.classList.contains('home')) return;

  var reduce = false;
  try{ reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}
  if(reduce) return;
  if(!('IntersectionObserver' in window)) return;

  var targets = [].slice.call(document.querySelectorAll('.home .sec'));
  if(!targets.length) return;

  targets.forEach(function(el){ el.classList.add('reveal'); });

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(!entry.isIntersecting) return;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    });
  },{rootMargin:'0px 0px -6% 0px', threshold:0.05});

  targets.forEach(function(el){ io.observe(el); });
})();
