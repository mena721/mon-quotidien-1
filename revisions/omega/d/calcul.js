/* Calculatrice rapide (analyse de l'expression, sans eval) et formules générales de maths */
window.CALC=(()=>{const CALC={ans:0,deg:false};
function evaluate(src){
  const s=src.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/,/g,'.');
  const toks=[];let i=0;
  while(i<s.length){const c=s[i];
    if(/\s/.test(c)){i++;continue}
    if(/[0-9.]/.test(c)){let j=i;while(j<s.length&&/[0-9.]/.test(s[j]))j++;if(s[j]==='E'&&/[-+0-9]/.test(s[j+1]||'')){j++;if(/[-+]/.test(s[j]))j++;while(j<s.length&&/[0-9]/.test(s[j]))j++}const n=Number(s.slice(i,j));if(!isFinite(n))throw 0;toks.push({t:'n',v:n});i=j;continue}
    const w=s.slice(i).match(/^(sin|cos|tan|asin|acos|atan|ln|log|sqrt|abs|ans|π|pi|e|√)/);
    if(w){const x=w[1];i+=x.length;if(x==='π'||x==='pi')toks.push({t:'n',v:Math.PI});else if(x==='e')toks.push({t:'n',v:Math.E});else if(x==='ans')toks.push({t:'n',v:CALC.ans});else toks.push({t:'f',v:x==='√'?'sqrt':x});continue}
    if('+-*/^()!%'.includes(c)){toks.push({t:c});i++;continue}
    throw 0}
  let p=0;const pk=()=>toks[p],nx=()=>toks[p++];
  const starts=t=>t&&(t.t==='n'||t.t==='f'||t.t==='(');
  const ang=x=>CALC.deg?x*Math.PI/180:x,iang=x=>CALC.deg?x*180/Math.PI:x;
  const F={sin:x=>Math.sin(ang(x)),cos:x=>Math.cos(ang(x)),tan:x=>Math.tan(ang(x)),asin:x=>iang(Math.asin(x)),acos:x=>iang(Math.acos(x)),atan:x=>iang(Math.atan(x)),ln:Math.log,log:Math.log10,sqrt:Math.sqrt,abs:Math.abs};
  const fact=n=>{if(n<0||!Number.isInteger(n)||n>170)throw 0;let r=1;for(let k=2;k<=n;k++)r*=k;return r};
  function expr(){let v=term();while(pk()&&(pk().t==='+'||pk().t==='-')){const o=nx().t,w=term();v=o==='+'?v+w:v-w}return v}
  function term(){let v=unary();for(;;){const t=pk();if(t&&(t.t==='*'||t.t==='/')){nx();const w=unary();v=t.t==='*'?v*w:v/w}else if(starts(t)){v*=unary()}else return v}}
  function unary(){if(pk()?.t==='-'){nx();return -unary()}if(pk()?.t==='+'){nx();return unary()}return power()}
  function power(){const b=post();if(pk()?.t==='^'){nx();return Math.pow(b,unary())}return b}
  function post(){let v=prim();for(;;){if(pk()?.t==='!'){nx();v=fact(v)}else if(pk()?.t==='%'){nx();v=v/100}else return v}}
  function prim(){const t=nx();if(!t)throw 0;
    if(t.t==='n')return t.v;
    if(t.t==='('){const v=expr();if(pk()?.t===')')nx();return v}
    if(t.t==='f'){const a=pk()?.t==='('?(nx(),(()=>{const v=expr();if(pk()?.t===')')nx();return v})()):power();return F[t.v](a)}
    throw 0}
  const v=expr();if(p<toks.length)throw 0;return v;
}
const fmtN=v=>{if(!isFinite(v))throw 0;if(Math.abs(v)<1e-12)return '0';const a=Math.abs(v);let s=a>=1e12||a<1e-6?v.toExponential(8).replace(/\.?0+e/,'e'):String(+v.toPrecision(12));return s.replace('.',',')};
const FORM=[
 ['Dérivées usuelles',[['(xⁿ)′','n·xⁿ⁻¹'],['(1/x)′','−1/x²'],['(√x)′','1/(2√x)'],['(eˣ)′','eˣ'],['(ln x)′','1/x'],['(sin x)′','cos x'],['(cos x)′','−sin x'],['(tan x)′','1 + tan²x = 1/cos²x'],['(arctan x)′','1/(1 + x²)'],['(arcsin x)′','1/√(1 − x²)']]],
 ['Règles de dérivation',[['(u + v)′','u′ + v′'],['(u·v)′','u′v + uv′'],['(u/v)′','(u′v − uv′)/v²'],['(f∘g)′','g′ · (f′∘g)'],['(uⁿ)′','n·u′·uⁿ⁻¹'],['(eᵘ)′','u′·eᵘ'],['(ln u)′','u′/u']]],
 ['Primitives usuelles',[['xⁿ (n ≠ −1)','xⁿ⁺¹/(n + 1)'],['1/x','ln|x|'],['eˣ','eˣ'],['cos x','sin x'],['sin x','−cos x'],['1/(1 + x²)','arctan x'],['1/√(1 − x²)','arcsin x'],['u′/u','ln|u|'],['u′·eᵘ','eᵘ'],['u′·uⁿ (n ≠ −1)','uⁿ⁺¹/(n + 1)']],'On ajoute toujours une constante C.'],
 ['Trigonométrie',[['cos²x + sin²x','1'],['cos(a + b)','cos a cos b − sin a sin b'],['sin(a + b)','sin a cos b + cos a sin b'],['cos 2a','cos²a − sin²a = 2cos²a − 1 = 1 − 2sin²a'],['sin 2a','2 sin a cos a'],['cos(−x) · sin(−x)','cos x · −sin x']],null,'trig'],
 ['Développements limités en 0',[['eˣ','1 + x + x²/2! + … + xⁿ/n! + o(xⁿ)'],['ln(1 + x)','x − x²/2 + x³/3 − … + (−1)ⁿ⁺¹xⁿ/n + o(xⁿ)'],['1/(1 − x)','1 + x + x² + … + xⁿ + o(xⁿ)'],['(1 + x)^α','1 + αx + α(α − 1)x²/2 + o(x²)'],['sin x','x − x³/6 + x⁵/120 + o(x⁵)'],['cos x','1 − x²/2 + x⁴/24 + o(x⁴)']]],
 ['Logarithme et exponentielle',[['ln(ab)','ln a + ln b'],['ln(a/b)','ln a − ln b'],['ln(aⁿ)','n ln a'],['eᵃ⁺ᵇ','eᵃ · eᵇ'],['aˣ','eˣ ˡⁿ ᵃ'],['ln 1 · ln e','0 · 1']]],
 ['Nombres complexes',[['e^(iθ)','cos θ + i sin θ'],['|z|²','z · z̄'],['(cos θ + i sin θ)ⁿ','cos nθ + i sin nθ (Moivre)'],['z = a + ib','|z| = √(a² + b²)']]],
 ['Matrices 2×2',[['det [[a, b], [c, d]]','ad − bc'],['inverse (si det ≠ 0)','(1/det) · [[d, −b], [−c, a]]']]]];

return Object.assign(CALC,{evaluate,fmtN,FORM})})();
