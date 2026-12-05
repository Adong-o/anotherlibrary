// The in-page editor. It is injected into preview iframes only (never exported). It lets a person click any element
// in the preview to select it, click again (or double click) to type over its words, and press Delete to remove it
// (icons, photos, buttons, whole blocks). Every change is reported to the page that hosts the preview, which keeps the
// edit model and regenerates the code, so the code panels update as you type.
//
// iframe -> parent  { al:'edit', op:'select'|'text'|'remove'|'text-end', sec, key, ... }
// parent -> iframe  { al:'cmd', cmd:'parent'|'clear'|'text'|'remove'|'select', key }

export const EDITOR_CSS = `#al-ed-sel,#al-ed-hov{position:fixed;z-index:2147483000;pointer-events:none;display:none;box-sizing:border-box;border-radius:3px}
#al-ed-hov{outline:1.5px dashed rgba(59,130,246,.75);outline-offset:1px}
#al-ed-sel{outline:2px solid #2563eb;outline-offset:1px;box-shadow:0 0 0 4px rgba(37,99,235,.2)}
#al-ed-sel b{position:absolute;left:-2px;bottom:100%;margin-bottom:5px;padding:2px 7px;border-radius:5px;background:#2563eb;color:#fff;font:600 11px/1.5 system-ui,sans-serif;white-space:nowrap;letter-spacing:0;text-transform:none}
#al-ed-sel.al-top b{bottom:auto;top:100%;margin:5px 0 0}
[data-al-et]{outline:2px solid #2563eb;outline-offset:2px;border-radius:2px;cursor:text;user-select:text;-webkit-user-select:text}
html.al-editing,html.al-editing *{cursor:default}html.al-editing [data-al-et]{cursor:text}`;

export const EDITOR_JS = `(function(){
var cfg=window.__ALED||{},sel=null,ed=null,hov=null;
function P(m){m.al='edit';m.name=window.name;try{parent.postMessage(m,'*')}catch(e){}}
function mk(id){var d=document.createElement('div');d.id=id;d.setAttribute('aria-hidden','true');document.body.appendChild(d);return d}
var bS=mk('al-ed-sel'),bH=mk('al-ed-hov'),bT=document.createElement('b');bS.appendChild(bT);
document.documentElement.classList.add('al-editing');
var NAMES={h1:'Heading',h2:'Heading',h3:'Heading',h4:'Heading',h5:'Heading',h6:'Heading',p:'Paragraph',span:'Text',li:'List item',ul:'List',ol:'List',button:'Button',svg:'Icon',figure:'Photo',input:'Field',label:'Label',select:'Select',textarea:'Text area',form:'Form',nav:'Navigation',header:'Header',footer:'Footer',section:'Section',blockquote:'Quote',small:'Small text',strong:'Bold text',b:'Bold text',em:'Italic text',dt:'Term',dd:'Detail',summary:'Summary',details:'Details',table:'Table',img:'Image',time:'Date',code:'Code'};
function q(sc,k){return document.querySelector('[data-sec="'+sc+'"] [data-e="'+k+'"]')}
function elOf(t){return t&&t.closest?t.closest('[data-e]'):null}
function txt(el){for(var c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&c.nodeValue.trim())return true;return false}
function kind(el){var t=el.tagName.toLowerCase();if(t==='svg')return'icon';if(t==='figure')return'photo';if(t==='a')return/(^|\\s)al-btn(\\s|$)/.test(el.getAttribute('class')||'')?'button':'link';if(t==='button')return'button';return txt(el)?'text':'block'}
function label(el,k){var t=el.tagName.toLowerCase();if(k==='button')return'Button';if(k==='link')return'Link';return NAMES[t]||'Block'}
function sec(el){var r=el.closest('[data-sec]');return r?+r.getAttribute('data-sec'):0}
function img(el){return el.querySelector('img')}
function tinfo(el){var ti=-1,n=0,i=0,v='';for(var c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3){if(c.nodeValue.trim()){if(ti<0){ti=i;v=c.nodeValue}n++}i++}return{ti:ti,nt:n,val:v}}
function info(el){var k=kind(el),t=el.tagName.toLowerCase(),p=el.parentElement&&el.parentElement.closest('[data-e]'),i=k==='photo'?img(el):null,x=tinfo(el);
return{op:'select',sec:sec(el),key:el.getAttribute('data-e'),tag:t,kind:k,label:label(el,k),text:(k==='text'||k==='button'||k==='link')?el.textContent.trim().slice(0,240):'',href:t==='a'?(el.getAttribute('href')||''):null,alt:i?(i.getAttribute('alt')||''):null,canText:txt(el),ti:x.ti,nt:x.nt,val:x.val,hasParent:!!p}}
function place(){
if(sel&&!document.contains(sel))sel=null;
if(sel){var r=sel.getBoundingClientRect();bS.style.cssText='display:block;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';bS.className=r.top<28?'al-top':''}else bS.style.display='none';
if(hov&&document.contains(hov)&&hov!==sel){var h=hov.getBoundingClientRect();bH.style.cssText='display:block;left:'+h.left+'px;top:'+h.top+'px;width:'+h.width+'px;height:'+h.height+'px'}else bH.style.display='none'}
function select(el,quiet){sel=el||null;if(sel){var k=kind(sel);bT.textContent=label(sel,k)}place();if(!quiet)P(sel?info(sel):{op:'select',none:true})}
function pick(el,ev){var n=null;try{if(ev&&document.caretRangeFromPoint){var r=document.caretRangeFromPoint(ev.clientX,ev.clientY);if(r&&r.startContainer.nodeType===3)n=r.startContainer}else if(ev&&document.caretPositionFromPoint){var q=document.caretPositionFromPoint(ev.clientX,ev.clientY);if(q&&q.offsetNode&&q.offsetNode.nodeType===3)n=q.offsetNode}}catch(e){}
if(!n||n.parentNode!==el||!n.nodeValue.trim()){n=null;for(var c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&c.nodeValue.trim()){n=c;break}}return n}
function startText(el,ev){endText();var n=pick(el,ev);if(!n)return false;var idx=0;for(var c=el.firstChild;c&&c!==n;c=c.nextSibling)if(c.nodeType===3)idx++;
var s=document.createElement('span');s.setAttribute('data-al-et','');try{s.contentEditable='plaintext-only'}catch(e){}if(s.contentEditable!=='plaintext-only')s.contentEditable='true';
s.textContent=n.nodeValue;n.parentNode.replaceChild(s,n);ed={el:el,span:s,idx:idx,sec:sec(el)};s.focus();
try{var g=getSelection(),r=document.createRange();r.selectNodeContents(s);g.removeAllRanges();g.addRange(r)}catch(e){}
s.addEventListener('input',function(){P({op:'text',sec:ed.sec,key:ed.el.getAttribute('data-e')+':t'+ed.idx,value:s.textContent});place()});
s.addEventListener('paste',function(e){e.preventDefault();var t=(e.clipboardData||window.clipboardData).getData('text').replace(/\\s*\\n\\s*/g,' ');document.execCommand('insertText',false,t)});
s.addEventListener('beforeinput',function(e){if(e.inputType==='insertParagraph'||e.inputType==='insertLineBreak'){e.preventDefault();endText()}});
s.addEventListener('blur',function(){setTimeout(endText,0)});place();return true}
function endText(){if(!ed)return;var e=ed;ed=null;if(e.span.parentNode){var t=document.createTextNode(e.span.textContent);e.span.parentNode.replaceChild(t,e.span)}place();P({op:'text-end'})}
function removeSel(){if(!sel)return;var m={op:'remove',sec:sec(sel),key:sel.getAttribute('data-e')};sel.remove();select(null,true);P(m)}
function parentSel(){if(!sel)return;var p=sel.parentElement&&sel.parentElement.closest('[data-e]');if(p)select(p)}
addEventListener('mouseover',function(e){if(ed)return;hov=elOf(e.target);place()},true);
document.addEventListener('mouseleave',function(){hov=null;place()});
addEventListener('click',function(e){if(ed&&ed.span.contains(e.target))return;var el=elOf(e.target);e.preventDefault();if(!el){endText();select(null);return}
e.stopPropagation();if(el===sel&&txt(el)&&!ed){startText(el,e);return}endText();select(el)},true);
addEventListener('dblclick',function(e){var el=elOf(e.target);if(!el||(ed&&ed.span.contains(e.target)))return;e.preventDefault();if(el!==sel)select(el);if(txt(el))startText(el,e)},true);
addEventListener('keydown',function(e){
if(ed){if(e.key==='Enter'||e.key==='Escape'){e.preventDefault();endText()}return}
if(!sel||/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName||''))return;
if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();removeSel()}
else if(e.key==='Escape'){select(null)}
else if(e.key==='Enter'&&txt(sel)){e.preventDefault();startText(sel)}
else if(e.altKey&&e.key==='ArrowUp'){e.preventDefault();parentSel()}},true);
addEventListener('message',function(e){var d=e.data;if(!d||d.al!=='cmd')return;
if(d.cmd==='parent')parentSel();else if(d.cmd==='clear'){endText();select(null)}
else if(d.cmd==='text'&&sel)startText(sel);else if(d.cmd==='remove')removeSel();
else if(d.cmd==='settext'){var t=q(d.sec||0,d.key);if(t){var j=0;for(var c=t.firstChild;c;c=c.nextSibling)if(c.nodeType===3){if(j===d.ti){c.nodeValue=d.value;break}j++}place()}}
else if(d.cmd==='attr'){var u=q(d.sec||0,d.key);if(u){if(d.name==='alt'){var m=u.querySelector('img');if(m)m.setAttribute('alt',d.value)}else u.setAttribute(d.name,d.value)}}
else if(d.cmd==='select'){var el=q(d.sec||0,d.key);if(el)select(el)}});
addEventListener('scroll',place,true);addEventListener('resize',place);
if(window.ResizeObserver)new ResizeObserver(place).observe(document.body);
setInterval(place,400);
if(cfg.sel){setTimeout(function(){var m=String(cfg.sel).split(':');var el=m.length>1?q(m[0],m[1]):null;if(el)select(el)},60)}
})();`;
