window.CODES=[{"n": "style.css", "l": [".hstrip{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:1px solid var(--line);font-family:\"Cairo\"}", ".hstrip div{display:flex;gap:10px;padding:14px 16px 0 0}", ".hero .mega.name{font-size:clamp(96px,29vw,170px);line-height:.86}", ".hero-in{padding-top:84px;padding-bottom:28px}", ".hero-foot{position:relative;margin:0 var(--pad) 24px}", ".cta{display:flex;gap:14px}", ".btn{border-radius:30px;padding:14px 26px}", ".chisel i{height:3px;background:linear-gradient(90deg,transparent,var(--sage) 45%,var(--acc))}"]}, {"n": "main.dart", "l": ["class StoreApp extends StatelessWidget {", "  Widget build(BuildContext c) {", "    return MaterialApp(", "      theme: ThemeData(", "        colorSchemeSeed: Color(0xFF2F5597),", "        useMaterial3: true,", "      ),", "      home: Scaffold(", "        appBar: AppBar(title: Text('Naqsh')),", "        body: ListView(children: [", "          ProductCard(title: 'Linen shirt'),", "          ProductCard(title: 'Canvas bag'),", "          ProductCard(title: 'Ceramic cup'),", "        ]),"]}, {"n": "reel.timeline", "l": ["# reel.timeline  1080x1920 @30", "V1  clip_a.mp4     00:00 - 00:03", "V1  clip_b.mp4     00:03 - 00:07", "V2  title.motion   00:01 - 00:05", "A1  voice.wav      00:00 - 00:09", "A2  music.wav      00:00 - 00:09", "grade  soft contrast, calm blue", "export  h264  9:16  1080p"]}, {"n": "router.cfg", "l": ["R1# configure terminal", "R1(config)# interface g0/0", "R1(config-if)# ip address 192.168.1.1 255.255.255.0", "R1(config-if)# no shutdown", "R1(config)# vlan 10", "R1(config-vlan)# name STAFF", "R1(config)# vlan 20", "R1(config-vlan)# name CAMERAS", "R1(config)# ip access-list extended FW-IN", "R1(config-ext-nacl)# deny ip any any log", "SW1(config)# interface range f0/1-8", "SW1(config-if)# switchport mode access", "SW1(config-if)# switchport access vlan 20", "R1# show ip route"]}, {"n": "brand.guide", "l": ["brand/", "  mark.svg        8-point khatam star", "  wordmark.svg    Naqsh", "palette", "  ink       #14262b", "  petrol    #1f5c66", "  off-white #f3f1ec", "  sage      #5d8a79", "grid  8px  clearspace = star / 2", "usage  carved, engraved, delicate"]}];
(function(){
var pre=document.getElementById('cpcode'),nm=document.getElementById('cpname');if(!pre)return;
var RMo=matchMedia('(prefers-reduced-motion:reduce)').matches;
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function hl(l){var e=esc(l);var m=e.match(/^(\s*)([a-zA-Z-]+):(.*)$/);
 if(/\{$/.test(e)||/^\s*(class|#|R1#|SW1|V1|V2|A1|A2|brand|palette|home)/.test(e))return '<b class=s>'+e+'</b>';
 if(m)return m[1]+'<b class=p>'+m[2]+'</b>:<b class=v>'+m[3]+'</b>';
 return e.replace(/(#[0-9a-fA-F]{6}|\d+[.:]\d+[.:\d\/]*|'[^']*')/g,'<b class=v>$1</b>')}
var f=0,li=0,ch=0,done=false;
function paint(){var L=window.CODES[f].l,o=[];for(var i=0;i<li;i++)o.push('<i>'+(i+1)+'</i>'+hl(L[i]));
 if(li<L.length)o.push('<i>'+(li+1)+'</i>'+hl(L[li].slice(0,ch))+'<u></u>');else o.push('<u></u>');pre.innerHTML=o.join('\n')}
function tick(){if(document.hidden){return setTimeout(tick,500)}
 var L=window.CODES[f].l;
 if(li>=L.length){setTimeout(function(){f=(f+1)%window.CODES.length;li=0;ch=0;nm.textContent=window.CODES[f].n;tick()},2600);paint();return}
 ch+=2;if(ch>=L[li].length){li++;ch=0}
 paint();setTimeout(tick,li<L.length?34:60)}
nm.textContent=window.CODES[0].n;
if(RMo){li=window.CODES[0].l.length;paint()}else tick();
})();
