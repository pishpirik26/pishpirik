/* Butoni Back i telefonit (thirret nga MainActivity). Kthen 'exit' kur duhet mbyllur aplikacioni. */
(function(){
  function $(id){ return document.getElementById(id); }
  function topOverlay(){
    var o = Array.prototype.filter.call(document.querySelectorAll('.overlay'), function(x){ return !x.hidden; });
    return o.length ? o[o.length - 1] : null;
  }
  window.__androidBack = function(){
    var r = topOverlay();
    if (r){
      if (r.id === 'sumOv'){ $('bSumMenu').click(); return 'ok'; }
      if (r.id === 'mmOv'){ $('mmCancel').click(); return 'ok'; }     // kërkimi i lojtarit: Back = Anulo
      var c = r.querySelector('[data-close]');
      if (c) c.click(); else r.hidden = true;
      return 'ok';
    }
    var scr = document.body.dataset.screen;
    if (scr === 'game'){ $('bBack').click(); return 'ok'; }
    if (scr === 'lobby'){ $('bHome').click(); return 'ok'; }
    return 'exit';
  };
})();
