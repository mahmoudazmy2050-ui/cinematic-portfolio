/* on-brand ambient background: light SVG particles, transform-only animation, off for reduced motion and ?lite */
(function(){var A=window.AMB;if(!A||matchMedia('(prefers-reduced-motion:reduce)').matches||/[?&]lite/.test(location.search))return;
var c=A.c,n=A.n||14,m=A.m,dir=A.d||'fall';
var S={
beans:function(a,b){return '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="20" rx="13" ry="18" fill="'+a+'" transform="rotate(30 20 20)"/><path d="M12 8C22 16 16 26 28 33" stroke="'+b+'" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>'},
petals:function(a,b){return '<svg viewBox="0 0 40 40"><path d="M20 3C32 12 33 28 20 37 7 28 8 12 20 3z" fill="'+a+'"/><path d="M20 8v26" stroke="'+b+'" stroke-width="1.8"/></svg>'},
sprinkles:function(a,b){return '<svg viewBox="0 0 40 40"><rect x="15" y="3" width="10" height="34" rx="5" fill="'+a+'"/></svg>'},
bubbles:function(a,b){return '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="none" stroke="'+a+'" stroke-width="3"/><circle cx="14" cy="14" r="4" fill="'+b+'" opacity=".8"/></svg>'},
leaves:function(a,b){return '<svg viewBox="0 0 40 40"><path d="M6 34C4 16 16 5 35 5 36 24 26 36 6 34z" fill="'+a+'"/><path d="M8 32C16 22 24 14 32 8" stroke="'+b+'" stroke-width="2" fill="none"/></svg>'},
drops:function(a,b){return '<svg viewBox="0 0 40 40"><path d="M20 3C28 15 33 22 33 27a13 13 0 0 1-26 0C7 22 12 15 20 3z" fill="'+a+'"/><ellipse cx="14" cy="26" rx="3" ry="5" fill="'+b+'" opacity=".6"/></svg>'},
dust:function(a,b){return '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="6" fill="'+a+'"/></svg>'},
embers:function(a,b){return '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="'+b+'" opacity=".35"/><circle cx="20" cy="20" r="6" fill="'+a+'"/></svg>'},
sparks:function(a,b){return '<svg viewBox="0 0 40 40"><path d="M6 34L34 6" stroke="'+a+'" stroke-width="4" stroke-linecap="round"/><path d="M14 30L30 14" stroke="'+b+'" stroke-width="2" stroke-linecap="round"/></svg>'},
fruit:function(a,b){return '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="'+a+'"/><circle cx="24" cy="24" r="16" fill="'+b+'"/><g stroke="'+a+'" stroke-width="2.4"><line x1="24" y1="9" x2="24" y2="39"/><line x1="9" y1="24" x2="39" y2="24" /><line x1="13" y1="13" x2="35" y2="35"/><line x1="35" y1="13" x2="13" y2="35"/></g></svg>'},
stars:function(a,b){return '<svg viewBox="0 0 40 40"><path d="M20 2C21 13 27 19 38 20 27 21 21 27 20 38 19 27 13 21 2 20 13 19 19 13 20 2z" fill="'+a+'"/></svg>'},
bokeh:function(a,b){return '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="'+a+'" opacity=".5"/><circle cx="20" cy="20" r="18" fill="none" stroke="'+b+'" stroke-width="1.5"/></svg>'},
coins:function(a,b){return '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="'+a+'"/><circle cx="20" cy="20" r="11" fill="none" stroke="'+b+'" stroke-width="2.4"/></svg>'},
gems:function(a,b){return '<svg viewBox="0 0 40 40"><path d="M8 14L14 5h12l6 9-12 21z" fill="'+a+'"/><path d="M8 14h24M14 5l6 9 6-9M20 14v21" stroke="'+b+'" stroke-width="1.6" fill="none"/></svg>'},
notes:function(a,b){return '<svg viewBox="0 0 40 40"><path d="M15 30V8l16-4v22" stroke="'+a+'" stroke-width="3.4" fill="none" stroke-linejoin="round"/><ellipse cx="11" cy="30" rx="6" ry="4.6" fill="'+a+'"/><ellipse cx="27" cy="26" rx="6" ry="4.6" fill="'+a+'"/></svg>'},
bits:function(a,b){return '<svg viewBox="0 0 40 40"><rect x="8" y="8" width="24" height="24" rx="3" fill="none" stroke="'+a+'" stroke-width="3"/><rect x="16" y="16" width="8" height="8" fill="'+b+'"/></svg>'},
rings:function(a,b){return '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="none" stroke="'+a+'" stroke-width="2"/><circle cx="20" cy="20" r="8" fill="none" stroke="'+b+'" stroke-width="2"/></svg>'},
paws:function(a,b){return '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="27" rx="9" ry="7.5" fill="'+a+'"/><circle cx="9" cy="17" r="4" fill="'+a+'"/><circle cx="16" cy="10" r="4" fill="'+a+'"/><circle cx="24" cy="10" r="4" fill="'+a+'"/><circle cx="31" cy="17" r="4" fill="'+a+'"/></svg>'},
confetti:function(a,b){return '<svg viewBox="0 0 40 40"><rect x="6" y="14" width="28" height="9" rx="2" fill="'+a+'"/><rect x="6" y="14" width="10" height="9" rx="2" fill="'+b+'"/></svg>'}
};
var f=S[m]||S.dust,d=document.createElement('div');d.className='amb amb-'+dir;d.setAttribute('aria-hidden','true');
var h='';for(var i=0;i<n;i++){var sz=(m==='dust'?8:20)+((i*17)%(m==='dust'?10:26)),x=(i*73+11)%96,t=(dir==='twinkle'?4:16)+((i*7)%11),dl=-((i*5)%t),w=(i%2?1:-1)*(12+i%4*6),r=(i%2?1:-1)*(m==='dust'||m==='bokeh'?0:120+i*20),y=(i*37+7)%92;
 h+='<i style="--x:'+x+'vw;--y:'+y+'vh;--s:'+sz+'px;--t:'+t+'s;--d:'+dl+'s;--r:'+r+'deg;--w:'+w+'px">'+f(c[i%c.length],c[(i+1)%c.length])+'</i>'}
d.innerHTML=h;document.body.appendChild(d)})();
