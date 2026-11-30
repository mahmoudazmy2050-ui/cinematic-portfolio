/* Naqsh i18n: Arabic is the source markup, English is swapped in before main.js runs */
(function(){
var EN={
'تخطّى للمحتوى':'Skip to content','الشغل':'Work','التقنيات':'Stack','عني':'About','العرض':'Offer','كلمني واتساب':'WhatsApp me',
'موقعك':'Your site','شوف الشغل':'See the work','ابدأ مشروعك':'Start your project',
'الفكرة':'The idea',
'الموقع مش صفحات ورا بعض. الموقع مشهد بيتحكي مع كل سكرول. بنصمم كل موقع بهوية لوحده، وبحركة وراها سبب، وبتفاصيل تخلي الزائر يكمّل لآخر شاشة، ويبقى زبون.':'A website is not pages stacked behind each other. It is a scene that unfolds with every scroll. We give every site its own identity, motion with a reason, and details that keep the visitor to the last screen and turn them into a client.',
'بشتغل إزاي':'How we work',
'كل موقع بيتبني من الصفر بفكرته وألوانه وحركته. مفيش قوالب متكررة ولا أقسام منسوخة. كل مشروع فولدر واحد فيه كل حاجة، جاهز يتشغّل ويتعدّل.':'Every site is built from scratch with its own idea, colors and motion. No repeated templates, no copied sections. Each project is one folder with everything in it, ready to run and edit.',
'كلمني وهجهز لك نموذج لمشروعك':'Message me and I will prepare a mockup for your project',
'الحيط':'The wall','كل شاشة':'Every screen','مشهد.':'a scene.',
'دي لقطات من جوه المواقع نفسها وإنت بتسكرول. وفي ورانا مجموعة من':'These are frames from inside the sites themselves as you scroll. And we have a collection of',
'58 فكرة موقع':'58 site concepts','نقدر نطوّعها على شغلك، كل واحدة بفكرتها.':'that we can adapt to your business, each with its own idea.',
'الأدوات اللي':'The tools we ','بنبني بيها.':'build with.',
'الخطوات':'Process','من الفكرة':'From idea ','للإطلاق.':'to launch.',
'نسمع منك':'We listen','بتحكيلي عن شغلك وزبونك وإيه اللي عايز يتحس بيه الموقع.':'You tell me about your business, your client and what the site should make them feel.',
'نموذج لمشروعك':'A mockup for your project','بجهز لك نموذج على شكل مشروعك قبل ما تدفع، عشان تشوف بعينك.':'I prepare a mockup shaped like your project before you pay, so you see it with your own eyes.',
'نبني ونحرّك':'We build and animate','تصميم، صور، حركة سكرول وتأثيرات، واختبار على الموبايل والكمبيوتر.':'Design, images, scroll motion and effects, tested on mobile and desktop.',
'نستضيف ونتابع':'We host and follow up','استضافة سنة كاملة وخدمة ما بعد البيع سنة. أي تعديل أو سؤال، أنا موجود.':'A full year of hosting and a year of after-sales service. Any edit or question, I am here.',
'جنيه':'EGP','للموقع الواحد':'per site',
'استضافة سنة':'1 year of hosting','الموقع يفضل شغال أونلاين سنة كاملة.':'Your site stays online for a full year.',
'خدمة بعد البيع سنة':'1 year of after-sales','تعديلات وصيانة ومتابعة طول السنة.':'Edits, maintenance and follow-up all year.',
'تشوف شكل الموقع على اسم شغلك قبل القرار.':'See the site with your business name on it before you decide.',
'كلمني على واتساب':'Message me on WhatsApp','خلّينا نعمل':'Let us build ','موقعك.':'your site.',
'تواصل':'Contact','واتساب: wa.me/201274316731':'WhatsApp: wa.me/201274316731','الإسكندرية، مصر':'Alexandria, Egypt','من 4 العصر لـ 1 بعد نص الليل':'4 PM to 1 AM',
'روابط':'Links','للحلول المتكاملة':'Integrated Solutions',
'للحلول المتكاملة':'Integrated Solutions'
};
var l=window.LANG||'ar';window.I18N={EN:EN};
if(l!=='en')return;
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,list=[];
while(n=w.nextNode())list.push(n);
list.forEach(function(t){var k=t.nodeValue.trim();if(!k)return;
 if(t.parentNode.closest('.name .shine,.loader-name,.logo'))return;
 var key=k;
 if(EN[key]!==undefined){t.nodeValue=t.nodeValue.replace(k,EN[key])}});
/* English mode: the brand is Naqsh everywhere, no Arabic word */
(function(){var q=function(s){return document.querySelector(s)};
var ln=q('.loader-name');if(ln){ln.textContent='Naqsh';ln.setAttribute('data-t','Naqsh')}
var sh=q('.name .shine');if(sh)sh.textContent='Naqsh';
var h1=q('h1.name');if(h1)h1.setAttribute('aria-label','Naqsh');
var lg=q('.logo span');if(lg)lg.textContent='Naqsh';
var lat=q('.latin');if(lat)lat.style.display='none';
document.querySelectorAll('.foot h5, footer h5').forEach(function(e){if(e.textContent.indexOf('نقش')>-1)e.textContent='Naqsh'});
var cp=q('.copy');if(cp){var d=cp.querySelector('.desc');cp.firstChild.nodeValue='\u00a9 2026 Naqsh ';}
})();
document.title='Naqsh | Cinematic websites that move like film';
var m=document.querySelector('meta[name=description]');if(m)m.content='Naqsh for Integrated Solutions: cinematic websites with GSAP and Three.js motion, brand identity, content, networks and security. Alexandria, Egypt.';
document.querySelectorAll('[aria-label="صوت"]').forEach(function(e){e.setAttribute('aria-label','Sound')});
})();
