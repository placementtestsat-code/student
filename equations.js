// Formatting for authored questions only. All other fields keep their existing escaping.
// The tokenizer emits known tags from fixed sets. Source strings never become attributes or DOM nodes.
const ExamText = (() => {
  'use strict';
  const inline=new Set('b strong i em u s sup sub small mark code var span br p'.split(' '));
  const math=new Set('math mrow mi mn mo mtext ms mfrac msqrt mroot msub msup msubsup mover munder munderover mtable mtr mtd mstyle mspace'.split(' '));
  const named=new Set('amp lt gt quot apos nbsp thinsp ensp emsp times divide plusmn minus middot deg infin radic sum int prod pi theta alpha beta gamma delta Delta lambda mu sigma Omega tau chi eta rho phi psi omega ge le geq leq ne neq asymp equiv approx prop cong sim rarr larr harr rArr hArr ang perp parallel frac12 frac14 frac34 sup1 sup2 sup3 prime Prime permil hellip ndash mdash lsquo rsquo ldquo rdquo bull cdot cap cup isin notin empty forall exist part nabla'.split(' '));
  const escapes={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
  function text(s) {
    return s.replace(/&(?:[a-zA-Z][a-zA-Z0-9]{0,14}|#(?:[0-9]{1,7}|x[a-fA-F0-9]{1,6}));|[&<>"']/g,
      x=>escapes[x]||(x[1]==='#'||named.has(x.slice(1,-1))?x:'&amp;'+x.slice(1)));
  }
  const mathCache=new Map();
  function typeset(tex,block) {
    const key=Number(block)+tex;
    if(mathCache.has(key))return mathCache.get(key);
    if(!tex||tex.length>2400)throw Error('ใส่สมการยาว 1–2,400 ตัวอักษร');
    if(/\\(?:href|url|includegraphics|html\w+|class|style|require|def|edef|gdef|xdef|let|newcommand|renewcommand|providecommand|global|futurelet|catcode)\b/i.test(tex))
      throw Error('ใช้เฉพาะคำสั่งคณิตศาสตร์ในสมการ');
    let rejected=false,body;
    try{
      body=katex.renderToString(tex,{displayMode:block,output:'htmlAndMathml',throwOnError:true,
        strict:'ignore',trust:()=>{rejected=true;return false},maxExpand:250,maxSize:12,macros:{}});
    } catch(e){
      const token=String(e.message).match(/Undefined control sequence:\s*(\\[a-z]+)/i);
      throw Error(token?'ไม่รู้จักคำสั่ง '+token[1]:'ตรวจคำสั่ง LaTeX และวงเล็บในสมการอีกครั้ง');
    }
    if(rejected||body.length>180000)throw Error('สมการนี้มีคำสั่งที่ไม่รองรับหรือซับซ้อนเกินไป');
    const out='<span class="eq7'+(block?' eqBlock7':'')+'">'+body+'</span>';
    if(mathCache.size>=48)mathCache.delete(mathCache.keys().next().value);
    if(out.length<30000)mathCache.set(key,out);
    return out;
  }
  const endOf=(s,start,close)=>{
    for(let pos=start;pos<s.length;pos++){
      if(s.startsWith(close,pos))return pos;
      if(s[pos]==='\\')pos++;
    }
    return -1;
  };
  const delimiters={'\\(':'\\)','\\[':'\\]','$$':'$$','$':'$'};
  function parse(input) {
    const s=String(input??'').replace(/\r\n?/g,'\n'),stack=[],issues=[];
    let out='',i=0,plain=0,formulas=0,inMath=false,rich=false;
    const flush=()=>{out+=text(s.slice(plain,i))};
    const fail=(msg,code)=>{if(!issues.length)issues.push(msg);out+=text(code)};
    while(i<s.length){
      const here=s[i],two=s.slice(i,i+2);
      if(two==='\\$'){flush();out+='$';i+=2;plain=i;continue}
      if(!inMath && (here==='$'||two==='\\('||two==='\\[')){
        const open=here==='$'&&two!=='$$'?'$':two,close=delimiters[open],start=i+open.length;
        if(open==='$'&&(/\s/.test(s[start]||'')||!s[start])){i++;continue}
        const pos=endOf(s,start,close);
        if(open==='$'&&(pos<0||/\s/.test(s[pos-1])||s.slice(start,pos).includes('\n'))){
          if(pos<0&&/^(?:\\[A-Za-z]+|[a-zA-Z]\^|[a-zA-Z][_+=])/.test(s.slice(start)))issues.push('ปิดสมการด้วย $');
          i++;continue;
        }
        flush();rich=true;
        if(pos<0){fail('ปิดสมการด้วย '+close,s.slice(i));i=s.length;plain=i;break}
        const tail=pos+close.length,tex=s.slice(start,pos).trim();
        try{
          if(++formulas>80 || out.length>480000)throw Error('แยกสมการออกเป็นหลายช่องเพื่อลดความซับซ้อน');
          out+=typeset(tex,open==='$$'||open==='\\[');
        }catch(e){fail(e.message,s.slice(i,tail))}
        i=tail;plain=i;continue;
      }
      if(here==='<'&&/^<\/?[A-Za-z]/.test(s.slice(i,i+3))){
        const found=/^<(\/?)([A-Za-z][\w-]*)([^<>]*)>/.exec(s.slice(i));
        if(!found){i++;continue}
        const [raw,slash,tag,attrs]=found,name=tag.toLowerCase(),a=attrs.trim(),self=a.endsWith('/');
        // Keep algebraic comparisons like a<b and c>d as literal text.
        if(!inline.has(name)&&!math.has(name)&&!slash&&name.length===1){i++;continue}
        flush();rich=true;
        const allowed=inMath?math.has(name)&&(!!slash||name!=='math'):inline.has(name)||name==='math';
        const rootAttrs=name==='math'&&!slash&&/^(?:(?:xmlns=["']http:\/\/www\.w3\.org\/1998\/Math\/MathML["']|display=["'](?:block|inline)["'])\s*){1,2}$/.test(a);
        if(!allowed||a&&!rootAttrs&&!(a==='/'&&!slash&&['br','mspace'].includes(name)))fail('ใช้เฉพาะแท็กจัดรูปแบบที่รองรับและไม่ใส่แอตทริบิวต์ · '+tag,raw);
        else if(slash){
          if(stack.at(-1)?.name!==name)fail('ตรวจลำดับแท็กปิด </'+tag+'>',raw);
          else {out+=stack.pop().close;if(name==='math')inMath=false}
        } else if(name==='br')out+='<br>';
        else if(self)out+='<mspace></mspace>';
        else if(stack.length>=48)fail('ลดจำนวนแท็กที่ซ้อนกัน',raw);
        else {
          let left='<'+name+'>',right='</'+name+'>';
          if(name==='p'){left='<span class="eqPara7">';right='</span>'}
          if(name==='math'){
            inMath=true;
            left='<span class="eq7'+(/display=["']block/.test(a)?' eqBlock7':'')+'"><math>';
            right='</math></span>';
          }
          out+=left;stack.push({name,close:right});
        }
        i+=raw.length;plain=i;continue;
      }
      i++;
    }
    flush();
    if(stack.length){
      issues.push('ปิดแท็ก </'+stack.at(-1).name+'> ให้ครบ');
      while(stack.length)out+=stack.pop().close;
    }
    return {html:out,error:issues[0]||'',rich:rich||out!==s&&/&(?:#\d+|[a-z]+);/i.test(s)};
  }
  function render(s){return '<span class="eqText7">'+parse(s).html+'</span>'}
  // Range offsets are measured on the rendered text, including KaTeX accessibility nodes.
  // Never split the renderer's markup when applying reading highlights.
  function highlight(parent,ranges){
    if(!Array.isArray(ranges)||!ranges.length)return;
    let pos=0;
    const visit=node=>{
      const atom=node.nodeType===1&&node.classList.contains('eq7');
      if(node.nodeType!==3&&!atom){for(const child of [...node.childNodes])visit(child);return}
      const s=node.textContent,start=pos;pos+=s.length;
      const hits=ranges.filter(r=>Array.isArray(r)&&Number.isInteger(r[0])&&Number.isInteger(r[1])&&r[0]<pos&&r[1]>start&&r[1]>r[0]);
      if(!hits.length)return;
      if(atom){node.classList.add('eqMarked7');return}
      const frag=document.createDocumentFragment();let i=0;
      for(const [a,b] of hits){
        const lo=Math.max(i,a-start),hi=Math.min(s.length,b-start);
        if(hi<=lo)continue;
        frag.append(s.slice(i,lo));const mark=document.createElement('mark');mark.textContent=s.slice(lo,hi);frag.append(mark);i=hi;
      }
      frag.append(s.slice(i));node.replaceWith(frag);
    };
    visit(parent);
  }
  return Object.freeze({parse,render,highlight});
})();
