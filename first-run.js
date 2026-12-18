/* نسخة المدير (ويب): أول تشغيل على جهاز جديد يحمّل بيانات المدرسة من الخادم بكود المدير */
(function(){
 async function tchFirst(){
  const act=EN(prompt('كود تفعيل المدرسة:')||'').trim();if(!act)return;
  const code=EN(prompt('كود المدير:')||'').trim().toLowerCase();if(!code)return;
  try{auMsg('جارٍ تحميل بيانات المدرسة…');
   const r=await sbRpc('school_pull',{p_act:act,p_code:code});
   if(!r||!r.data)throw new Error('لم تصل بيانات');
   if(r.role!='mgr'){auMsg('🚫 هذه نسخة المدير. المعلمون يستخدمون رابط المعلمين.');return}
   lsSet('school_sbact',act);sbTake(r);go();if(auOn()&&!auUser())auShowLogin();auMsg('✓ تم تحميل بيانات المدرسة');rm()
  }catch(e){auMsg('تعذر التحميل: '+(sbIsNet(e)?'لا يوجد إنترنت':e.message))}}
 window.tchFirst=tchFirst;
 const need=()=>{try{return !(db&&db.students&&db.students.length)&&!lsGet('school_sbact')}catch(e){return false}};
 let bar=null;const rm=()=>{if(bar){bar.remove();bar=null}};
 function show(){if(bar||!need())return;bar=document.createElement('div');bar.setAttribute('role','dialog');
  bar.style.cssText='position:fixed;inset:auto 12px 16px 12px;z-index:100001;background:#0e3a52;color:#fff;border-radius:14px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.35);font:15px/1.6 Tahoma,sans-serif;text-align:center;direction:rtl';
  bar.innerHTML='<b>👑 نسخة المدير</b><br>أول مرة على هذا الجهاز؟ يلزم إنترنت لتحميل بيانات المدرسة (كود تفعيل المدرسة + كود المدير)، وبعدها يعمل بدون إنترنت.<br><button type="button" style="margin-top:8px;padding:9px 18px;border:0;border-radius:10px;background:#d9a93a;color:#14283c;font:700 15px Tahoma,sans-serif">📥 تحميل بيانات المدرسة</button>';
  bar.querySelector('button').onclick=tchFirst;document.body.appendChild(bar)}
 setTimeout(show,900);setInterval(()=>{if(!need())rm();else show()},1500);
})();
