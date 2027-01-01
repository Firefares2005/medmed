/* src/frontend/components/model-picker.js : بطاقة وقائمة اختيار الموديل (Cortex / Nephron / Shiro) ومستوى الجهد */
export const MODEL_PICKER_JS = String.raw`
  /* ===== اختيار الموديل (Shiro / Nephron / Cortex) والجهد (Low / Medium / High) ===== */
  function cUpdateModelBtn(){
    var b=$('cModelBtn');if(!b)return;
    var m=C_MODEL_LIST.filter(function(x){return x.id===C_MODEL;})[0]||C_MODEL_LIST[1];
    var effLbl={low:cTr('منخفض','Faible','Low'),medium:cTr('متوسط','Moyen','Medium'),high:cTr('عالي','Élevé','High')}[C_EFFORT]||'Medium';
    b.innerHTML='<b>'+esc(m.name)+'</b> <span class="c-eff-lbl">'+esc(effLbl)+'</span> <span style="font-size:10px;opacity:.7">▾</span>';
  }

  function cOpenEffortSub(anchor){
    if(C_SUB_EL){C_SUB_EL.remove();C_SUB_EL=null;}
    var r=anchor.getBoundingClientRect();
    var sub=document.createElement('div');
    sub.className='c-pop c-pop-sub';
    sub.style.minWidth='170px';
    [['low',cTr('منخفض (سريع)','Faible','Low')],
     ['medium',cTr('متوسط (متوازن)','Moyen','Medium')],
     ['high',cTr('عالي (تفكير عميق)','Élevé','High')]].forEach(function(e){
      btn(sub,'c-pop-it',
        '<span>'+esc(e[1])+'</span>'+(C_EFFORT===e[0]?'<span class="c-meta c-mp-chk">✓</span>':''),
        function(){C_EFFORT=e[0];set('c_effort',C_EFFORT);cUpdateModelBtn();cCloseMenus();}
      );
    });
    document.body.appendChild(sub);
    var left=rtl()?(r.left-sub.offsetWidth-6):(r.right+6);
    if(left<8||left+sub.offsetWidth>innerWidth-8)left=Math.max(8,Math.min(innerWidth-sub.offsetWidth-8,r.left));
    sub.style.left=left+'px';
    sub.style.top=Math.max(12,Math.min(innerHeight-sub.offsetHeight-12,r.top-10))+'px';
    C_SUB_EL=sub;
  }

  function cOpenModelMenu(anchor){
    cCloseMenus();
    anchor.classList.add('open');
    var r=anchor.getBoundingClientRect();
    var pop=document.createElement('div');
    pop.className='c-pop c-model-pop';
    C_MODEL_LIST.forEach(function(m){
      var b=btn(pop,'c-mp-it',
        '<div class="c-mp-txt"><div class="c-mp-top"><span>'+esc(m.name)+'</span><span class="c-mp-badge">'+esc(m.badge)+'</span></div><div class="c-mp-desc">'+esc(m.desc)+'</div></div>'+
        (C_MODEL===m.id?'<span class="c-mp-chk">✓</span>':''),
        function(){C_MODEL=m.id;set('c_model',C_MODEL);cUpdateModelBtn();cCloseMenus();}
      );
    });
    el(pop,'hr','');
    var effLbl={low:'Low',medium:'Medium',high:'High'}[C_EFFORT]||'Medium';
    var effBtn=btn(pop,'c-pop-it','<span>'+esc(cTr('الجهد (Effort)','Effort','Effort'))+'</span><span class="c-meta">'+esc(effLbl)+' '+ic(C_SVG.arrow)+'</span>',function(ev){
      ev.stopPropagation();cOpenEffortSub(effBtn);
    });
    effBtn.onmouseenter=function(){cOpenEffortSub(effBtn);};

    document.body.appendChild(pop);
    pop.style.top=Math.max(12,r.top-pop.offsetHeight-8)+'px';
    pop.style.left=Math.max(8,Math.min(innerWidth-pop.offsetWidth-8,rtl()?r.left:r.right-pop.offsetWidth))+'px';
    C_PLUS_EL=pop;
  }

  function cCloseMenus(){
    if(C_PLUS_EL){C_PLUS_EL.remove();C_PLUS_EL=null;}
    if(C_SUB_EL){C_SUB_EL.remove();C_SUB_EL=null;}
    if(C_TIP_EL){C_TIP_EL.remove();C_TIP_EL=null;}
`;
