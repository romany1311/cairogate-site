(function(){
  var hdr=document.querySelector('.hdr');
  if(hdr && !hdr.classList.contains('solid')){
    var onScroll=function(){
      if(window.scrollY>90){hdr.style.background='rgba(10,10,10,.72)';}
      else{hdr.style.background='transparent';}
    };
    window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  }
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(el){io.observe(el);});
  } else { els.forEach(function(el){el.classList.add('in');}); }

  var chips=document.querySelectorAll('.chip');
  var cards=document.querySelectorAll('[data-area]');
  if(chips.length && cards.length){
    chips.forEach(function(ch){
      ch.addEventListener('click',function(){
        chips.forEach(function(c){c.classList.remove('on');});
        ch.classList.add('on');
        var f=ch.getAttribute('data-filter');
        cards.forEach(function(cd){
          var ok=(f==='all')||(cd.getAttribute('data-area')===f);
          cd.style.display=ok?'':'none';
        });
      });
    });
    var q=new URLSearchParams(location.search);
    var a=q.get('area'), t=q.get('type');
    if(a){
      var target=null;
      chips.forEach(function(c){if(c.getAttribute('data-filter')===a)target=c;});
      if(target){target.click();}
    } else if(t){
      cards.forEach(function(cd){cd.style.display=(cd.getAttribute('data-type')===t)?'':'none';});
    }
  }
})();
