const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/RoomEnvironment.iq8XhyO0.js","_astro/fflate.module.fYgmqc1O.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,B as n,D as r,E as i,J as a,K as o,L as s,M as c,Q as l,U as u,X as d,Z as f,a as p,at as m,c as h,ct as g,d as ee,dt as te,et as _,h as v,i as y,it as ne,j as re,k as ie,l as ae,lt as oe,m as se,mt as b,n as ce,nt as le,o as ue,ot as de,p as fe,pt as pe,q as me,r as he,rt as ge,s as _e,st as et,t as tt,u as nt,ut as rt,y as it,z as x}from"./fflate.module.fYgmqc1O.js";import{i as at}from"./config.DtYDXlSP.js";import{t as ot}from"./rank.BhIUrNya.js";import{t as st}from"./preload-helper.DujfdzVc.js";var ct={every:0},lt=[[-14.8,-2.2],[-14.6,0],[-13.3,2],[-10.9,3.9],[-7.8,5.6],[-4.2,7.1],[-.2,7.9],[4.3,8.1],[8.7,7.5],[13.2,6.3],[16.8,4.9],[19.7,3.5]],ut=[[19.7,3.5],[18.7,.9],[17.9,-1.8],[16.2,-4.6],[14.1,-7.1],[11.4,-9.2],[8.3,-10.6],[4.3,-11.4],[-.2,-11.8],[-4.6,-11.3],[-8.7,-9.8],[-11.8,-7.7],[-13.9,-4.9],[-14.8,-2.2]],dt=[[-17.5,-1],[-15.7,.5],[-13.6,2.2],...lt.slice(3)],ft=[[-17.5,-.8],[-15.2,1.7],[-12.9,4.1],[-10.4,6.8],[-7.3,8.9],[-3.3,10.6],[.7,11.6],[5.2,12.1],[9.6,12.1],[13.2,11.6],[16.3,10.5],[19,9.3],[22.1,7.7],[25.9,5.3]],pt=[[25.9,5.3],[23.3,3.2],[21.2,.7],[19.5,-2.1],[17.9,-4.5],[16.2,-6.1],[17.1,-3.8],[18,-1.6],[18.8,.9],[19.7,3.5]],mt=[[[10.1,11.1],[12.8,11.6],[14.6,12.4],[16.1,13.8]],[[15.4,9.3],[17.7,9.7],[19.6,10.7],[21.4,12.4]],[[-8.4,7.2],[-11.8,5.5],[-14.6,3.8],[-17.2,2.4]]],ht=[[5.6,14.8],[1.6,14.7],[-2.9,14.2],[-6.9,13.2],[-10.4,12],[-13.4,10.4],[-15.6,8.9]],gt=[[17.9,1508.8],[21.4,1510],[25.9,1511],[30.4,1511.9],[35.7,1512.6],[41.1,1513.1],[46.4,1513.3],[51.8,1513.2],[57.1,1512.7],[60.7,1512.3]],_t=[[2,1434.2],[4,1434.5],[6.2,1434.5],[8.5,1434.2],[10.9,1433.5]],en=[[0,1466.6],[-1.4,1465.7],[-3.2,1462.9],[-3.8,1460.7],[-2.2,1458.7],[-.7,1457.6],[.1,1458.4],[.2,1462.5]],tn=[[3.2,6.2],[.6,6.3],[-1.6,4.8],[-3.4,1.6],[-4.4,-1.8],[-4.3,-5.4],[-2.9,-8.7],[-.5,-11.3],[1.8,-12.3],[4.5,-12.9],[7.1,-14.5],[9.4,-16.5]],nn=[[10.7,-12.1],[8.5,-9.8],[5.7,-7.1],[4.3,-4.8],[4.5,-2.7],[6,-.3],[7.6,2.1],[7.4,4.9],[6.2,8.5],[4,12.2],[1.3,15.6],[-1.8,18.4]],rn=[[-1.8,18.4],[-4.5,17],[-6.8,14.3],[-8.5,10.7],[-9.3,7.1],[-9.2,3.1],[-8.5,0]],an=[[2.7,12.5],[1.5,10.9],[-1.3,9.9],[-3.8,11],[-4.7,13]],on=16,sn=11,cn=5,ln=8,un=12,dn=22,fn=32,pn=75,mn=90,hn=98,gn=110,_n=118,er=126,tr=148,nr=170,rr=182,ir=190;function ar(e,t,n){let r=Math.min(e.length-1.0001,t*(e.length-1)),i=Math.floor(r),a=r-i,o=e[i],s=e[i+1],c=i>0?e[i-1]:[2*o[0]-s[0],2*o[1]-s[1]],l=i+2<e.length?e[i+2]:[2*s[0]-o[0],2*s[1]-o[1]],u=(e,t,n,r)=>t+.5*a*(n-e+a*(2*e-5*t+4*n-r+a*(3*(t-n)+r-e)));return n.set(u(c[0],o[0],s[0],l[0]),u(c[1],o[1],s[1],l[1]))}var or=.075,sr=.1,cr=.18,lr=2.2;function ur(e){return-7.6+.018*e*e}function S(e){return`vec3(`+[16,8,0].map(t=>((e>>t&255)/255).toFixed(4)).join(`, `)+`)`}var dr=`
#define LIFT 1.22
#define LESS 1.06
uniform vec2 uCurve[${ir}];
/** Way to the viewer across her face, right and up, and how far her lids are closed. */
uniform vec2 uSlant;
uniform float uClosed;
/** How far she is seen from the side: 0 up to 18 degrees, then slowly up to 1 in profile, or -1 from her right. */
uniform float uSide;
/** 1 when she is seen from behind, where nothing of her face may peep past her temples. */
uniform float uBehind;
float gPixel;

float cover(float d) { return clamp(0.5 - d / gPixel, 0.0, 1.0); }
float oval(vec2 p, vec2 size) {
    vec2 q = p / size;
    float k = length(q);
    return k < 0.01 ? -min(size.x, size.y) : k * (k - 1.0) / length(q / size);
}
/** Distance to a closed outline, negative inside. */
float outlined(vec2 p, int from, int count) {
    float d = 1.0e6, s = 1.0;
    vec2 b = uCurve[from + count - 1];
    for (int i = 0; i < count; i++) {
        vec2 a = uCurve[from + i], e = b - a, w = p - a, near = w - e * clamp(dot(w, e) / max(dot(e, e), 1.0e-6), 0.0, 1.0);
        d = min(d, dot(near, near));
        bool above = p.y >= a.y, below = p.y < b.y, left = e.x * w.y > e.y * w.x;
        if ((above && below && left) || (!above && !below && !left)) { s = -s; }
        b = a;
    }
    return s * sqrt(d);
}
/** Distance to a brush line that is wide.x across where it starts and wide.z where it ends. */
float brushed(vec2 p, int from, int count, vec3 wide) {
    float d = 1.0e6;
    for (int i = 0; i < count - 1; i++) {
        vec2 a = uCurve[from + i], e = uCurve[from + i + 1] - a, w = p - a;
        float h = clamp(dot(w, e) / max(dot(e, e), 1.0e-6), 0.0, 1.0), t = (float(i) + h) / float(count - 1);
        d = min(d, length(w - e * h) - 0.5 * mix(mix(wide.x, wide.y, t), mix(wide.y, wide.z, t), t));
    }
    return d;
}

/** A four-pointed glint. */
float star(vec2 p, float size) {
    vec2 a = abs(p) / size;
    return smoothstep(1.0, 0.0, sqrt(a.x) + sqrt(a.y)) + 0.6 * smoothstep(0.34, 0.0, length(a));
}

/** A short stroke that thins out from a to b. */
float lashlet(vec2 p, vec2 a, vec2 b, float wide) {
    vec2 e = b - a, w = p - a;
    float h = clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    return length(w - e * h) - 0.5 * wide * (1.0 - 0.7 * h);
}

/** The coloured part, in flat bands from deep blue under the lid to sky blue at the bottom. d is measured from its middle, right and up as the viewer
    sees it, edge is the distance to its rim, negative inside. */
vec3 irisColor(vec2 d, float edge, float far) {
    float soft = max(0.35, 0.7 * gPixel), xx = d.x * d.x;
    vec3 c = mix(${S(4412575)}, ${S(3161996)}, smoothstep(1.0, 8.0, d.y));
    c = mix(c, ${S(6459362)}, smoothstep(-soft, soft, 0.1 - 0.018 * xx + 0.10 * d.x - d.y));
    c = mix(c, ${S(9225973)}, smoothstep(-soft, soft, -4.2 - 0.010 * xx - d.y));
    // Paler flecks either side under the pupil.
    c = mix(c, ${S(0xc2ebff)}, 0.85 * smoothstep(soft + 0.2, -soft - 0.2, oval(vec2(abs(d.x) - 5.3, d.y + 5.7), vec2(1.7, 1.0))));
    // Light that came in through the dome gathers across from the viewer, so the bright pool swings the other way round than the lights on top.
    float x = d.x + clamp(uSlant.x, -1.0, 1.0) * 2.4;
    c = mix(c, ${S(0xb4e2fd)}, smoothstep(soft + 0.4, -soft - 0.4, max(abs(x) - 3.4 - 0.45 * (-7.6 - d.y), d.y + 7.6)));
    // A dark rim, and a little shade inside it.
    c = mix(c, ${S(2768006)}, 0.55 * smoothstep(-3.2, -1.0, edge));
    c = mix(c, mix(${S(1189948)}, ${S(856624)}, smoothstep(-10.0, -4.0, d.y)), smoothstep(-1.25 - 0.6 * soft, -1.25 + 0.6 * soft, edge));
    // The pupil, a little lighter toward the bottom. On an eye seen from the side it fades.
    vec2 k = d - vec2(0.0, -0.6);
    float hole = oval(k, vec2(2.8, 3.6));
    vec3 deep = mix(${S(1711932)}, ${S(3358827)}, smoothstep(1.5, -3.0, k.y) * smoothstep(-0.3, -1.1, hole));
    return mix(c, deep, smoothstep(soft, -soft, hole) * mix(1.0, 0.80, far));
}

vec3 drawEar(vec3 c, vec2 p) {
    // Round the front rim, where the side toward her head begins, its place on the drawing jumps.
    if (abs(p.x) > 20.0 || abs(p.y) > 26.0 || fwidth(p.x) > 9.0 * fwidth(p.y)) { return c; }
    float soft = max(0.35, gPixel), inner = outlined(p, ${tr}, 34), bowl = outlined(p, ${er}, 44), fold = p.x + 1.3;
    c = mix(c, ${S(0xf0bfb5)}, 0.85 * smoothstep(soft, -soft, inner) * smoothstep(-8.0, 3.0, p.x));
    c = mix(c, ${S(0xe2aba4)}, smoothstep(soft, -soft, max(inner, 9.9 + 0.18 * fold * fold - p.y)));
    c = mix(c, ${S(0xe2a7a0)}, smoothstep(soft, -soft, bowl));
    float line = min(brushed(p, ${tr}, ${dn}, vec3(0.5, 1.2, 1.0)), brushed(p, ${er}, ${dn}, vec3(0.6, 1.2, 0.4)));
    line = min(line, min(brushed(p, ${nr}, ${un}, vec3(1.0, 0.9, 0.1)), brushed(p, ${rr}, ${ln}, vec3(0.3, 0.8, 0.2))));
    return mix(c, ${S(5187104)}, 0.90 * cover(line));
}

vec3 drawFeatures(vec3 skin, vec2 at, out float drawn) {
    vec3 c = pow(max(skin * LIFT, vec3(0.0)), vec3(1.0 / 2.2));
    float pixel = 0.5 * (length(dFdx(at)) + length(dFdy(at))), side = at.x < 0.0 ? -1.0 : 1.0;
    drawn = 0.0;
    // Where the drawing ends her place on it jumps, and everything would smear into that seam.
    if (pixel > 15.0) { return skin; }
    vec2 half_ = vec2(abs(at.x), at.y);
    gPixel = max(pixel, 0.001);
    if (at.x > 200.0) { return pow(drawEar(c, vec2(at.x - 300.0, at.y - ${1484.8.toFixed(1)})), vec3(2.2)) / LIFT; }
    if (uBehind >= 1.0 || half_.x > 70.0 || at.y < 1425.0 || at.y > 1522.0) { return skin; }
    // From afar a line keeps the width of a pixel, or her mouth would fade away.
    float least = pixel * 0.9;

    // Beside her nose lies a leaf of shade, on the side away from the light, with a short stroke under it. As she turns it stays on the side that is seen.
    vec2 nose = vec2((at.x - 8.0 * clamp(uSlant.x, 0.0, 0.7)) / (1.0 + 0.8 * min(0.6, abs(uSlant.x))), at.y);
    float clear = 1.0 - smoothstep(1.06, 1.19, abs(uSlant.x));
    c = mix(c, ${S(0xefbfb8)}, 0.95 * clear * smoothstep(0.35 + 0.5 * gPixel, -0.35 - 0.5 * gPixel, outlined(nose, ${_n}, ${ln})));
    c = mix(c, ${S(5718330)}, 0.90 * clear * cover(lashlet(vec2(at.x - 8.0 * clamp(uSlant.x, 0.0, 0.7), at.y), vec2(-1.4, 1457.7), vec2(-0.2, 1455.0), 0.85)));
    // Her mouth fades between the two strokes.
    c = mix(c, ${S(0xe9b7a9)}, 0.45 * smoothstep(1.0, 0.0, length((half_ - vec2(0.0, 1434.0)) / vec2(5.0, 1.2))));
    float mouth = cover(brushed(half_, ${gn}, ${ln}, max(vec3(0.5, 1.35, 0.9), vec3(least)))) * smoothstep(1.4, 4.6, half_.x) * (1.0 - smoothstep(0.85, 1.15, -side * uSlant.x));
    c = mix(c, mix(${S(8215120)}, ${S(4008229)}, smoothstep(3.0, 9.0, half_.x)), mouth);
    float aside = max(0.0, uSide * side), browed = 0.95 * cover(brushed(half_ - vec2(0.0, 3.2 * aside), ${hn}, ${un}, max(vec3(0.9, 3.0, 0.2), vec3(least, least, 0.2))));
    c = mix(c, ${S(2037783)}, browed);
    drawn = max(mouth, browed);

    vec2 p = vec2(half_.x - ${36.8.toFixed(1)}, at.y - ${1489.2.toFixed(1)});
    if (abs(p.x) > 34.0 || p.y < -16.0 || p.y > 22.0) { return pow(c, vec3(2.2)) / mix(LIFT, LESS, drawn); }
    // The eye farther from the viewer hides its inner lashes behind the bridge of the nose, and its outer ones reach round the side of her face.
    // On the nearer eye they end sooner until the cheek is pressed back, or her temple would draw them out into a spike.
    float far = smoothstep(0.35, 0.75, -side * uSlant.x), near = smoothstep(0.10, 0.50, side * uSlant.x) * (1.0 - aside);
    vec2 reach = vec2(p.x + (0.45 * near - 0.22 * far) * max(0.0, p.x - 17.0), p.y);
    float opening = outlined(p, 0, 32), lash = outlined(reach, ${fn}, 43);
    lash = min(lash, min(brushed(reach, ${pn}, ${cn}, vec3(2.2, 1.4, 0.1)), brushed(reach, 80, ${cn}, vec3(2.8, 1.5, 0.1))));
    lash = min(lash, 1.5 * far + brushed(p, 85, ${cn}, vec3(1.8, 1.4, 0.1)));

    // Toward the nose the white has no line and ends a little softly.
    float loose = 0.5 * smoothstep(-10.0, -14.0, p.x) * smoothstep(1.0, -3.0, p.y);
    float open = clamp(0.5 - opening / (gPixel + loose), 0.0, 1.0) * smoothstep(1.0, 0.86, uClosed);
    // The white is the whitest thing on her: a little blue against the warmth of her skin. Under the lid lies a band of grey shade with a clear edge.
    float brim = 1.4 + 0.10 * p.x - 0.0095 * p.x * p.x - 12.0 * uClosed + 4.4 * aside, soft = max(0.30, 0.7 * gPixel);
    vec3 ball = mix(${S(0xfbfdff)}, ${S(0xb9b8c8)}, smoothstep(-soft, soft, p.y - brim));
    float bright = 0.035;
    // The iris lies behind a clear dome, so it drifts toward whoever looks at her. The lights are reflections on the dome: they run across it as the view moves.
    // From the side it narrows to a slim oval, as eyes are drawn in profile.
    float slim = mix(1.0, 0.61 + 0.010 * clamp(p.y, -11.0, 8.0), aside);
    vec2 free = vec2(p.x * side / slim, p.y), deep = free - uSlant * vec2(1.1, 0.9), front = deep - uSlant * vec2(3.2, 2.4);
    float edge = oval(deep - vec2(0.0, 1.4), vec2(10.4, 13.1)), inside = cover(edge);
    ball = mix(ball, irisColor(deep, edge, far), inside); bright *= 1.0 - inside;
    // Darkest right under the lashes. It is what makes the eye look set into her face.
    ball *= mix(vec3(1.0), vec3(0.70, 0.69, 0.76), smoothstep(-3.0, 2.0, p.y) * smoothstep(2.6, 0.0, lash));
    float spark = smoothstep(0.45, -0.45, oval(front - vec2(-6.3, 2.2), vec2(2.25, 1.85)));
    // Smaller ones sit near the rim and slide less, and each flares up from its own direction: that is what makes a wet eye glisten.
    vec2 mid = deep - uSlant * vec2(1.4, 1.0);
    float turn = uSlant.x * 5.2 + uSlant.y * 3.1;
    spark = max(spark, inside * (0.20 + 0.80 * pow(0.5 + 0.5 * sin(turn + 0.6), 2.0)) * smoothstep(0.35, -0.35, length(mid - vec2(5.6, -5.2)) - 1.15));
    spark = max(spark, inside * pow(0.5 + 0.5 * sin(turn * 1.4 + 2.6), 3.0) * smoothstep(0.3, -0.3, length(mid - vec2(-5.8, -4.6)) - 1.1));
    spark = max(spark, inside * pow(0.5 + 0.5 * sin(turn * 1.2 + 4.4), 3.0) * smoothstep(0.3, -0.3, length(mid - vec2(-3.0, -8.4)) - 0.95));
    // And the big one throws a glint when she is seen about 25 degrees from either side.
    float glint = sin(turn * 0.65); glint *= glint;
    spark = max(spark, min(1.0, 1.6 * glint * glint * star(front - vec2(-6.3, 2.2), 9.5)));
    ball = mix(ball, vec3(1.0), spark);
    gBright = max(bright, (0.35 + 0.35 * glint) * spark) * open;
    c = mix(c, ball, open);

    // The lower lid: a fine line, darkest under the iris and faint toward the nose, so that white never runs into skin; and three short lashes outside.
    float rim = 0.75, under = smoothstep(9.0, 5.0, abs(p.x - 0.5));
    float lower = cover(abs(opening - rim * 0.5) - max(rim * 0.5, 0.45 * gPixel)) * smoothstep(0.0, -3.0, p.y) * mix(0.22, 0.80, max(under, 0.7 * smoothstep(0.0, 9.0, p.x)));
    c = mix(c, mix(${S(0xc78f80)}, ${S(7295304)}, under), lower * (1.0 - uClosed)); gBright *= 1.0 - lower;
    vec2 w = p - vec2(0.0, 3.0 * aside);
    float ticks = min(lashlet(w, vec2(8.8, -10.8), vec2(10.0, -12.5), 1.35), min(lashlet(w, vec2(11.7, -9.4), vec2(13.5, -10.8), 1.25), lashlet(w, vec2(14.7, -6.9), vec2(16.3, -7.9), 1.1)));
    ticks = cover(ticks) * (1.0 - uClosed) * (1.0 - far);
    c = mix(c, ${S(2891035)}, ticks);
    c = mix(c, ${S(6111546)}, 0.90 * cover(brushed(p, ${mn}, ${ln}, max(vec3(0.3, 1.15, 0.3), vec3(0.3, least, 0.3)))));
    // Near black, a little warmer at the outer point.
    float lashes = cover(lash);
    gBright *= 1.0 - lashes;
    c = mix(c, mix(${S(1512218)}, ${S(2823186)}, smoothstep(3.0, -4.0, p.y) * smoothstep(12.0, 17.0, p.x) * (1.0 - uClosed)), lashes);
    drawn = max(drawn, max(max(open, ticks), lashes));
    return pow(c, vec3(2.2)) / mix(LIFT, LESS, drawn);
}

vec3 drawFace(vec3 skin, vec2 at, out float drawn) {
    vec3 c = drawFeatures(skin, at, drawn);
    // From well to the side the far eye would show as a sliver past the bridge of her nose.
    float gone = at.x > 200.0 ? 0.0 : max(uBehind, smoothstep(0.74, 0.88, -sign(at.x) * uSide) * step(6.0, abs(at.x)));
    drawn *= 1.0 - gone; gBright *= 1.0 - gone;
    return mix(c, skin, gone);
}
`,fr={value:0},pr={value:0},mr={value:new b},hr={value:new b},gr=class{uniforms={uCurve:{value:[]},uSlant:{value:new pe},uClosed:{value:0},uSide:pr,uAhead:mr,uMiddle:hr,uBehind:{value:0}};head;rest=new _;turn=new _;way=new b;place=new b;dot=new pe;nextBlink=lr;since=-1;twice=!1;open=9;clock=0;shown=0;aside=0;asleep=!1;mood=0;constructor(e,t){this.head=e,t.updateMatrixWorld(!0),e.getWorldQuaternion(this.rest).invert().multiply(t.getWorldQuaternion(this.turn));for(let e=0;e<ir;e++)this.uniforms.uCurve.value.push(new pe);let n=[[en,_n,ln],[tn,er,dn],[nn,tr,dn],[rn,nr,un],[an,rr,ln]];for(let[e,t,r]of n)for(let n=0;n<r;n++)ar(e,n/(r-1),this.uniforms.uCurve.value[t+n]);this.close(0)}close(e){let t=this.uniforms.uCurve.value,n=this.dot,r=this.shown,i=this.aside;this.uniforms.uClosed.value=e;let a=e=>i*(2.9+(e>4?.0125:.006)*(e-4)*(e-4)),o=e=>3.4*i*s.smoothstep(-e,3,13);for(let c=0;c<on;c++){let l=c/15;ar(lt,l,n),n.y+=a(n.x),n.x+=o(n.x),n.y+=(ur(n.x)-n.y)*e,t[c].copy(n),ar(dt,l,n),n.y+=a(n.x),n.y+=(ur(n.x)-n.y)*e,t[74-c].copy(n),ar(ut,l,n),n.y+=1.1*r*s.smoothstep(-n.y,2,9)+s.lerp(3.4*i*s.smoothstep(n.x,-1,13),a(n.x),s.smoothstep(n.y,-5,3)),n.x+=o(n.x),n.y+=(ur(n.x)-.1-n.y)*e,t[on+c].copy(n),ar(ft,l,n),n.y+=a(n.x),n.y+=(ur(n.x)+.3+3.2*Math.sin(Math.PI*l**1.25)-n.y)*e,t[fn+c].copy(n)}for(let r=0;r<sn;r++)ar(pt,r/10,n),n.y+=a(n.x),n.x+=Math.max(0,19.7-n.x)*e,n.y+=(ur(n.x)-.2-n.y)*e,t[48+r].copy(n);for(let r=0;r<mt.length;r++)for(let o=0;o<cn;o++)ar(mt[r],o/4,n),n.y+=a(n.x)-(r<2?.5*o*i:0),n.y+=(ur(n.x)+(r<2?1+.5*o:1.7-.4*o)-n.y)*e,t[pn+cn*r+o].copy(n);for(let r=0;r<un;r++)ar(gt,r/11,n),n.y-=1.2*e,t[hn+r].copy(n);for(let i=0;i<ln;i++){let o=i/7;ar(ht,o,n),n.y+=a(n.x)-10*e,t[mn+i].copy(n),ar(_t,o,n),n.x+=1.2*r*o,n.y+=r*(2.6*o*o-.5),t[gn+i].copy(n)}}blink(){this.since<0&&(this.since=0,this.twice=!0)}blinkNow(){this.open>1.4&&this.blink()}update(e,t){let n=this.uniforms;n.uMiddle.value.copy(this.head.getWorldPosition(this.place)),this.way.copy(e.position).sub(this.place).normalize(),this.head.getWorldQuaternion(this.turn).multiply(this.rest).invert(),this.way.applyQuaternion(this.turn);let r=Math.abs(Math.atan2(this.way.x,this.way.z))*180/Math.PI;fr.value=s.smoothstep(r,36,76),n.uSide.value=Math.sign(this.way.x)*s.smoothstep(r,18,90)*(1-s.smoothstep(r,116,168)),n.uBehind.value=s.smoothstep(r,122,132),n.uAhead.value.set(0,0,.001*this.head.getWorldScale(this.place).x).applyQuaternion(this.turn.invert());let i=Math.max(.45,this.way.z);n.uSlant.value.set(Math.max(-1.2,Math.min(1.2,this.way.x/i)),Math.max(-1,Math.min(1,this.way.y/i))),this.clock+=t,ct.every>0&&this.clock>=ct.every&&(this.clock-=ct.every,this.nextBlink=lr,this.twice=!1);let a=Math.abs(n.uSide.value),o=this.shown!==this.mood||Math.abs(this.aside-a)>.01;if(o&&(this.shown=this.mood,this.aside=a),this.asleep&&(this.since=or,this.twice=!0),this.since>=0){if(this.open=0,this.since+=t,this.since>.355){this.since=-1;let e=.5+.5*Math.sin(this.clock*7.3);this.nextBlink=e<.18&&!this.twice?.1:1.7+2.1*e,this.twice=this.nextBlink<1}let e=this.since,n=e<0?0:e<or?e/or:e<.175?1:Math.max(0,1-(e-or-sr)/cr);this.close(n*n*(3-2*n))}else this.open+=t,o&&this.close(0),this.nextBlink-=t,this.nextBlink<=0&&!(ct.every>0&&this.clock>ct.every-.6)&&(this.since=0)}},_r=`
vec3 gSheet;
float crisp(float field) { float w = max(0.03, fwidth(field) * 0.7); return smoothstep(0.5 - w, 0.5 + w, field); }
vec3 decorate(vec3 base, float kind, out float drawn) {
    gSheet = texture2D(uMap, vArt).rgb * step(-0.5, vArt.x);
    drawn = crisp(gSheet.b);
    float dark = 1.0 - smoothstep(0.08, 0.16, dot(base, vec3(0.2126, 0.7152, 0.0722)));
    return mix(base, mix(base * vec3(0.33, 0.33, 0.42), vec3(0.80, 0.81, 0.86), dark), drawn);
}
vec3 finish(vec3 c, vec3 base, float kind, float lit, vec3 n, vec3 v) {
    if (kind != 1.0) { return c; }
    // In the drawings the coat is lit from the viewer's side whichever way she stands. Part of that is kept, so that her back is white and not one tone of shade.
    vec3 l = normalize(uKey * 0.80 + normalize(vec3(v.x, 0.30, v.z)));
    // The lining has its own part of the sheet, or no part at all. It is never lit.
    float lining = max(step(vArt.y, -2.0), step(0.507, vArt.x) * step(0.187, vArt.y) * step(vArt.y, 0.3047));
    float day = smoothstep(0.605, 0.630, dot(n, l) * 0.5 + 0.5) * (1.0 - lining);
    // Shadows of other things count where the key light would reach. Not on the skirt, or the points of her hair would lie on it like icicles: nothing but
    // she herself casts any in this room.
    float skirt = step(0.0, vArt.x) * step(0.4376, vArt.y) * smoothstep(0.852, 0.836, vArt.y);
    day *= mix(1.0, smoothstep(0.15, 0.85, getShadowMask()), 0.9 * smoothstep(0.10, 0.35, dot(n, uKey)) * (1.0 - skirt));
    vec3 pale = vec3(0.820, 0.838, 0.862), deep = vec3(0.655, 0.662, 0.750);
    float fold = crisp(gSheet.r);
    vec3 tone = mix(uKeyTint, mix(pale, deep, gSheet.g), fold);
    // The room's light, which \`toon\` lays over this, has that shadow in it as well.
    vec3 room = mix(uDusk, uAir, smoothstep(0.495, 0.525, dot(n, uKey) * 0.5 + 0.5)) / mix(uDusk, uAir, lit);
    return base * mix(deep * mix(1.0, 0.90, fold), tone, day) * mix(vec3(1.0), room, skirt);
}
`,ei=[[1.253,1.326,1630,1634,1637,1617,1623,1629],[1.161,1.227,1633,1634,1642,1626,1620,1625],[.947,1.161,1657,1645,1633,1629,1629,1626],[.866,.99,1622,1642,1656,1620,1629,1630],[.797,.866,1649,1642,1650,1633,1631,1638],[.582,.705,1642,1630,1625,1618,1613,1604],[.427,.571,1617,1618,1634,1604,1610,1612],[.32,.407,1613,1613,1620,1604,1604,1607],[.243,.283,1621,1618,1617,1602,1594,1590],[.038,.221,1604,1607,1617,1593,1598,1590],[-.019,.026,1610,1605,1604,1589,1593,1593],[-.247,-.103,1612,1605,1607,1593,1597,1594],[-.341,-.285,1613,1618,1622,1596,1602,1609],[-.548,-.349,1633,1614,1612,1609,1605,1596],[-.725,-.587,1644,1638,1630,1625,1621,1617],[-1.326,-1.253,1637,1634,1630,1629,1623,1617],[-1.227,-1.161,1642,1634,1633,1625,1620,1626],[-1.161,-.947,1633,1645,1657,1626,1629,1629],[-.99,-.866,1656,1642,1622,1630,1629,1620]],ti=[[1.027,1.1,1550,1566,1572,1540,1548,1562],[.829,1.006,1545,1549,1558,1538,1541,1550],[.688,.733,1558,1554,1546,1524,1520,1522],[.586,.685,1533,1534,1545,1518,1525,1524],[.428,.457,1530,1536,1530,1514,1510,1516],[.358,.422,1512,1518,1526,1508,1514,1514],[-.33,-.296,1524,1528,1522,1511,1506,1512],[-.443,-.414,1525,1530,1525,1512,1508,1514],[-.667,-.516,1542,1529,1525,1522,1518,1514],[-.694,-.668,1538,1542,1538,1525,1520,1525],[-1.1,-1.027,1572,1566,1550,1562,1548,1540],[-1.006,-.829,1558,1549,1545,1550,1541,1538]],ni=[[1.252,1.7,1327,1316,1312,1303,1303,1297],[.983,1.251,1312,1307,1303,1292,1297,1288],[.617,.865,1290,1293,1314,1268,1281,1277],[.296,.382,1297,1290,1277,1240,1246,1259],[.051,.244,1261,1263,1279,1241,1252,1242],[-.175,.051,1269,1257,1258,1242,1234,1244],[-.277,-.216,1272,1281,1288,1250,1237,1247],[-.68,-.496,1294,1279,1285,1271,1268,1253],[-.772,-.703,1281,1299,1310,1266,1268,1274],[-1.164,-.984,1307,1299,1310,1290,1270,1288],[-1.462,-1.157,1277,1303,1321,1272,1285,1292]],ri=[[-.28,-.16,1633,1629,1630,1607,1614,1607],[-.128,.048,1631,1625,1626,1605,1611,1609],[.056,.176,1626,1627,1633,1611,1612,1604],[.28,.433,1629,1629,1638,1625,1613,1610],[.384,.505,1644,1633,1625,1634,1625,1617],[-.593,-.4,1625,1636,1634,1618,1621,1611],[-.417,-.368,1625,1625,1627,1616,1618,1621]],ii=[[-.9,.15,1648,1636,1634,1632,1625,1612],[.15,.9,1638,1638,1650,1624,1628,1626]],ai=[[1.22,1617,1.138,1554,.0255],[.757,1593,.633,1484,.0255],[.978,1524,1.384,1426,.0195],[.467,1586,.512,1496,.0246],[.268,1586,.269,1524,.0205],[-.282,1604,-.37,1490,.0295],[.781,1538,1.125,1426,.0492],[.533,1470,.788,1358,.0246],[-.672,1406,-.857,1314,.0246],[-.4,1458,-.475,1382,.0131],[.466,1382,.508,1298,.0213],[-.426,1334,-.399,1242,.0164],[-.272,1233,-.32,1165,.024],[.201,1202,.204,1117,.0262],[.349,1241,.392,1165,.0225],[-1.088,1255,-1.062,1140,.03],[-.515,1255,-.478,1184,.015],[.685,1255,.561,1140,.018],[-.565,1622,-.858,1426,.0738],[-1.22,1617,-1.138,1554,.0255],[-.978,1524,-1.384,1426,.0195],[.444,1665,.165,1685,.0295],[.775,1684,.603,1690,.0197],[.027,1689,-.253,1681,.0197]],oi=[[.339,1590,.406,1571,.006],[-.595,1605,-.645,1588,.007],[.052,1610,.069,1584,.006],[-.502,1609,-.579,1587,.006],[-.2,1602,-.17,1572,.006],[.17,1600,.205,1568,.006]],si=[[-.42,1360,-.4,1338,.1],[-.16,1372,-.14,1336,.12],[.06,1366,.1,1328,.14],[.28,1374,.3,1342,.1],[.5,1358,.52,1334,.08]],ci=e=>e.map(e=>e.toFixed(4)).join(`, `),li=e=>e.map(e=>`pale = max(pale, hairPatch(p, w, ${ci(e)}));`).join(`
        `),ui=(e,t=`dark`)=>e.map(e=>`${t} = max(${t}, wedge(p, w, ${ci(e)}));`).join(`
        `),di=`
// How much of a spot \`w\` wide lies between \`a\` and \`b\`.
float within(float v, float a, float b, float w) { return clamp((min(v + 0.5 * w, b) - max(v - 0.5 * w, a)) / w, 0.0, 1.0); }
// Tips of fine hairs, no two alike.
float comb(float x) { float k = x * 14.0 + 0.4 * sin(x * 37.0), i = floor(k), f = fract(k), h = fract(sin(i * 91.7) * 437.5); return h * h * max(0.0, 1.0 - abs(f - 0.5) * 3.4); }
float hairPatch(vec2 p, vec2 w, float x0, float x1, float a, float b, float c, float d, float e, float f) {
    if (p.x < x0 - w.x || p.x > x1 + w.x) { return 0.0; }
    float t = clamp((p.x - x0) / (x1 - x0), 0.0, 1.0) * 2.0 - 1.0, k = pow(abs(t), 1.8);
    float top = mix(b, t < 0.0 ? a : c, k) + 5.0 * comb(p.x), low = mix(e, t < 0.0 ? d : f, k) - 5.0 * comb(p.x + 0.31);
    return within(p.x, x0, x1, w.x) * within(p.y, low, top, w.y);
}
float wedge(vec2 p, vec2 w, float x0, float y0, float x1, float y1, float wide) {
    float t = (p.y - y0) / (y1 - y0);
    if (t <= 0.0 || t >= 1.0) { return 0.0; }
    float x = mix(x0, x1, t), h = 2.0 * t * (1.0 - t) * wide;
    return within(p.x, x - h, x + h, w.x);
}
// A line through five points, each a height and a place across, from the top down.
float course(float y, vec2 a, vec2 b, vec2 c, vec2 d, vec2 e) {
    return y > b.x ? mix(b.y, a.y, clamp((y - b.x) / (a.x - b.x), 0.0, 1.0)) : y > c.x ? mix(c.y, b.y, (y - c.x) / (b.x - c.x)) : y > d.x ? mix(d.y, c.y, (y - d.x) / (c.x - d.x)) : mix(e.y, d.y, clamp((y - e.x) / (d.x - e.x), 0.0, 1.0));
}
vec3 decorate(vec3 base, float kind, out float drawn) {
    drawn = 0.0;
    float part = floor(vArt.x / 10.0), c = base.r * 50.0, wide = base.g * 2000.0, own = base.b * 50.0;
    vec2 at = vec2(vArt.x - part * 10.0 - 5.0, vArt.y * 1000.0), w = max(fwidth(at), vec2(1.0e-4)), p = at;
    float inside = (1.0 - abs(c)) * wide, fine = max(fwidth(inside), 1.0e-3), y = at.y;
    vec3 navy = mix(vec3(0.0385, 0.0490, 0.1180), vec3(0.0385, 0.0490, 0.1215), smoothstep(1520.0, 1260.0, y)), shade = vec3(0.0205, 0.0275, 0.0740), tint = vec3(0.0880, 0.1050, 0.2300), line = vec3(0.0050, 0.0060, 0.0160);
    float pale = 0.0, dark = 0.0, ink = 0.0;
    vec3 col = navy;
    // Where two strands part a line begins, thin at first.
    float edge = within(inside, -1.0, 0.95 * smoothstep(0.0, 0.15, own), fine) * smoothstep(0.0, 0.04, own);
    // The pale bands slide a little over her head as the eye rises.
    float slide = clamp(normalize(cameraPosition - vWorld).y, -0.6, 0.8) * 16.0;
    if (part == 0.0) {
        ${ui(ai)}
        // One sheet lies over the next in a V, and shades it.
        float l = course(y, vec2(1500.5, 0.252), vec2(1450.0, 0.229), vec2(1393.9, 0.172), vec2(1365.9, 0.106), vec2(1309.8, 0.000)), r = course(y, vec2(1490.1, -0.275), vec2(1450.0, -0.264), vec2(1418.0, -0.253), vec2(1385.9, -0.205), vec2(1333.9, -0.059));
        float hem = 1436.0 + (p.x > 0.007 ? (p.x - 0.007) * 309.9 : (0.007 - p.x) * 225.8) - 26.0 * max(0.0, 0.25 - abs(p.x - 0.007)) * abs(p.x - 0.007) * 16.0;
        float under = within(p.x, r, l, w.x) * within(y, 1310.0, hem, w.y);
        dark = max(dark, under * smoothstep(1372.0, 1418.0, y + 60.0 * abs(p.x)) * 1.12);
        ink = max(ink, max(within(p.x, l - 0.0055, l + 0.0055, w.x) * step(1310.0, y) * smoothstep(1500.0, 1455.0, y) * smoothstep(1310.0, 1335.0, y), within(p.x, r - 0.0050, r + 0.0050, w.x) * step(1334.0, y) * smoothstep(1495.0, 1455.0, y) * smoothstep(1334.0, 1355.0, y)));
        // Toward its point every strand darkens from its edges in.
        float left = 1.0 - pow(clamp((own + 0.20) / 1.02, 0.0, 1.0), 4.5);
        dark = max(dark, 0.92 * within(abs(c - 0.16 * sign(p.x) * step(0.1, abs(p.x)) * smoothstep(-0.2, 0.3, own)) * wide, left * wide, 1.0e4, fine));
        p.y -= slide;
        if (p.y > 1580.0) {
        ${li(ei)}
        } else if (p.y > 1490.0) {
        ${li(ti)}
        pale *= 0.50;
        } else if (p.y > 1225.0 && p.y < 1335.0) {
        ${li(ni)}
        pale *= 0.45;
        }
        pale *= 1.0 - 0.8 * dark;
    } else if (part == 1.0) {
        ${ui(oi)}
        edge *= step(abs(p.x), 0.72);
        // The locks shade it along their edge.
        dark = max(dark, 1.1 * within(abs(p.x), 0.145 + 0.0676 * sqrt(max(0.0, 1671.0 - y)) + 0.012 * max(0.0, y - 1671.0), 0.192 + 0.025 * smoothstep(1620.0, 1650.0, y) + 0.0591 * sqrt(max(0.0, 1675.0 - y)), w.x));
        // Each strand has a darker flank beside the one that lies over it.
        dark = max(dark, 0.8 * smoothstep(0.0, 0.04, own) * within((1.0 - c * sign(p.x)) * wide, -1.0, 3.0 * smoothstep(-0.02, 0.25, own) * smoothstep(1.0, 0.4, own), fine));
        p.y -= slide;
        ${li(ri)}
        pale *= 1.0 - dark;
    } else if (part == 2.0 && p.x < 1.5) {
        // At the crown it is one with the rest: only a short curved stroke shows where it begins.
        float root = within(y, 1683.0, 1697.0, w.y) * smoothstep(1682.0, 1689.0, y);
        edge = c < 0.0 ? within(inside, -1.0, 1.0, fine) * smoothstep(0.02, 0.05, own) : within(inside, -1.0, 1.0, fine) * max(root, smoothstep(0.10, 0.17, own));
        p.x = c;
        dark = max(dark, 0.8 * step(0.0, c) * smoothstep(1505.0, 1495.0, y) * within(inside, -1.0, 2.6 * smoothstep(1500.0, 1420.0, y) * smoothstep(1240.0, 1300.0, y), fine));
        float lit = 0.0;
        ${ui(si,`lit`)}
        pale = 0.75 * lit;
        p.y -= slide;
        ${li(ii)}
        pale *= 1.0 - dark;
    } else if (part == 3.0 || part == 6.0 || part == 8.0) {
        col = shade * 0.85;
        edge = 0.0;
    } else if (part > 3.5 && !(part == 7.0 && at.x > 1.5)) {
        // Her hair is blue on its inner side, darker up where little light comes in.
        col = mix(vec3(0.0500, 0.1230, 0.4700), vec3(0.0300, 0.0610, 0.2050), smoothstep(1440.0, 1490.0, y));
        col = mix(col, shade, part == 7.0 ? smoothstep(1452.0, 1470.0, y) : smoothstep(1510.0, 1535.0, y));
        float k = at.x * 6.0, i = floor(k), h = fract(sin(i * 57.3) * 311.7);
        ink = 0.85 * within(fract(k), 0.5, 0.5 + 0.055 * smoothstep(0.0, 40.0, y - 1100.0 - 160.0 * h) * step(0.45, h), max(fwidth(k), 1.0e-3));
        line = vec3(0.010, 0.022, 0.085);
    }
    col = mix(col, shade, min(1.0, dark));
    col = mix(col, tint, pale);
    return mix(col, line, max(ink, edge));
}
vec3 finish(vec3 c, vec3 base, float kind, float lit, vec3 n, vec3 v) {
    // In the drawings her hair is almost flat: what lies in shade is only a little darker, and its rim is not lighter.
    float rim = smoothstep(0.60, 0.80, 1.0 - max(0.0, dot(n, v)));
    return c + base * (vec3(0.32, 0.32, 0.20) * (1.0 - lit) - 0.75 * (0.10 + 0.30 * lit) * rim) - vec3(0.014, 0.017, 0.025) * rim;
}
`,fi=`
    float held = floor(color.a), near = max(0.0, uSide * (mod(held, 2.0) * 2.0 - 1.0)), moved = floor(held * 0.5);
    vPaint.a = color.a - held;
    // Seen from behind, the locks come straight toward the eye instead, which sees nothing of it: sideways, they would stand off her cheek there. Only their
    // roots stay over the edge of the fringe.
    float grown = length(uAhead), lock = step(2.0, mod(floor(uv.x / 10.0), 5.0)) * smoothstep(1.645, 1.570, uv.y);
    vec3 eye = normalize(cameraPosition - at.xyz) * grown, outward = mix(cross(vec3(0.0, 1.0, 0.0), uAhead) * sign(uSide), eye, lock * smoothstep(0.0, -0.22, dot(eye, uAhead) / (grown * grown)));
    at.xyz += near * (outward * floor(moved / 512.0) - uAhead * mod(moved, 512.0) / 8.0);
`,pi=`
vec3 decorate(vec3 base, float kind, out float drawn) {
    drawn = 0.0;
    if (vArt.x > 2.0) { gBright = vArt.x - 2.0; }
    if (vArt.x < 0.0 || vArt.x > 1.5) { return base; }
    vec4 t = texture2D(uMap, vArt);
    drawn = t.a;
    return mix(base, t.rgb, t.a);
}
vec3 finish(vec3 c, vec3 base, float kind, float lit, vec3 n, vec3 v) {
    if (vArt.x > 2.0) { return base; }
    float facing = max(0.0, dot(n, v)), leather = step(0.565, vArt.x) * step(0.38, vArt.y), gear = step(1.5, kind);
    // Leather has its lights on the sheet, and pale steel is bright enough: both lose most of the band of light that hard things catch.
    float pale = smoothstep(0.12, 0.30, dot(base, vec3(0.2126, 0.7152, 0.0722)));
    c -= gear * max(0.80 * leather, 0.75 * pale) * (base * 0.9 + 0.035) * smoothstep(0.90, 0.95, dot(n, normalize(v + uKey))) * (0.35 + 0.65 * lit);
    // A dark band with a clear edge where cloth and leather turn away, broader on the outside of the leg, and a faint light at the very rim.
    float round_ = max(1.0 - gear, leather), outer = mix(sin((vArt.x * 2048.0 - 576.0) / 1088.0 * 6.2832), sin((vArt.x * 2048.0 - 1600.0) / 832.0 * 6.2832), leather);
    float limit = 0.50 + 0.10 * outer, band = round_ * step(0.0, vArt.x) * smoothstep(limit + 0.03, limit - 0.03, facing);
    vec3 dark = base * mix(vec3(0.56, 0.56, 0.70), vec3(0.62, 0.62, 0.72), leather);
    return mix(c, min(c, dark) + (base * 0.25 + vec3(0.004, 0.005, 0.009)) * smoothstep(0.24, 0.16, facing), band);
}
`,mi=`
/** How much of a spot the drawing puts in shade, whatever the light does. */
float gShade;
/** Which sheet a spot is on, below 0 for a plain one, the place on it in millimetres, and how many of them a pixel covers. */
float gSheet;
vec2 gAt;
float gPixel;

float inside(float edge) { return clamp(0.5 - edge / gPixel, 0.0, 1.0); }
/** A pen line, thinning to nothing at both ends. */
float stroke(vec2 a, vec2 b, float wide) {
    vec2 d = b - a; float t = clamp(dot(gAt - a, d) / dot(d, d), 0.0, 1.0), w = wide * 0.5 * sqrt(max(0.0, 4.0 * t * (1.0 - t)));
    return inside(distance(gAt, a + d * t) - w) * min(1.0, 2.0 * w / gPixel);
}
/** The same bent through a third point. */
float bow(vec2 a, vec2 m, vec2 b, float wide) {
    // Close enough for the shallow curves drawn here: how far off the chord the middle lies, spread as a parabola.
    vec2 d = b - a; float t = clamp(dot(gAt - a, d) / dot(d, d), 0.0, 1.0), w = wide * 0.5 * sqrt(max(0.0, 4.0 * t * (1.0 - t)));
    vec2 off = m - (a + b) * 0.5;
    off -= d * dot(off, d) / dot(d, d);
    return inside(distance(gAt, a + d * t + off * 4.0 * t * (1.0 - t)) - w) * min(1.0, 2.0 * w / gPixel);
}
float corner(vec2 a, vec2 b) { return (b.x - a.x) * (gAt.y - a.y) - (b.y - a.y) * (gAt.x - a.x); }
/** A patch with three straight sides, its corners given against the clock. */
float patch3(vec2 a, vec2 b, vec2 c) { return inside(-min(min(corner(a, b) / distance(a, b), corner(b, c) / distance(b, c)), corner(c, a) / distance(c, a))); }
float line(float d, float wide) { return inside(abs(d) - wide * 0.5) * min(1.0, wide / gPixel); }

vec3 drawTop(vec3 base) {
    float x = abs(gAt.x), behind = step(0.5, gSheet);
    // The yoke above her collar bones lies in the shade of her chin, and behind in that of her hair.
    float bones = 1375.0 + 5.0 * smoothstep(0.0, 12.0, x) + 7.0 * smoothstep(10.0, 26.0, x) + 5.0 * smoothstep(24.0, 66.0, x);
    gShade = max(gShade, inside(mix(bones, 1392.0 - 22.0 * smoothstep(105.0, 40.0, x), behind) - gAt.y));
    // Under the bust, in a slow wave that runs out toward her back.
    float wave = 1252.0 + 8.0 * exp(-pow((x - 45.0) / 26.0, 2.0)) - 10.0 * smoothstep(70.0, 98.0, x);
    gShade = max(gShade, inside(gAt.y - mix(wave, 1242.0 - 80.0 * smoothstep(96.0, 50.0, x), behind)));
    if (behind > 0.5) { return base; }
    // Pulled cloth: a dart on her breastbone, a flat fold across the bust.
    gShade = max(gShade, 0.70 * inside(max(gAt.y - 1321.5, 1310.0 + 0.55 * abs(gAt.x) - gAt.y)));
    gShade = max(gShade, 0.70 * bow(vec2(-38.0, 1264.5), vec2(-2.0, 1262.2), vec2(32.0, 1262.0), 6.0));
    float pen = max(bow(vec2(0.0, 1224.0), vec2(20.0, 1214.5), vec2(43.0, 1209.0), 1.5), bow(vec2(-14.0, 1231.0), vec2(4.0, 1225.5), vec2(20.0, 1222.0), 1.1));
    pen = max(pen, bow(vec2(-104.0, 1224.0), vec2(-6.0, 1200.0), vec2(106.0, 1226.0), 1.7));
    pen = max(pen, max(bow(vec2(-62.0, 1392.5), vec2(-38.0, 1392.0), vec2(-17.0, 1385.5), 1.3), bow(vec2(62.0, 1392.5), vec2(38.0, 1392.0), vec2(17.0, 1385.5), 1.3)));
    return mix(base, vec3(0.006, 0.007, 0.012), 0.9 * pen);
}

vec3 drawSkin(vec3 base) {
    if (gSheet > 2.5 || abs(gAt.x) > 150.0) { return base; }
    float x = gAt.x, y = gAt.y, ax = abs(x);
    vec3 warm = vec3(0.93, 0.76, 0.72), c = base;
    if (y < 1200.0 && ax < 130.0) {
        // Ribs under the belt, the line down her middle, and the folds where her legs begin.
        float ribs = max(patch3(vec2(-78.0, 1172.0), vec2(-64.0, 1126.0), vec2(-42.0, 1172.0)), patch3(vec2(34.0, 1172.0), vec2(74.0, 1130.0), vec2(70.0, 1172.0)));
        c *= mix(vec3(1.0), warm, 0.30 * ribs);
        c *= mix(vec3(1.0), warm, 0.55 * line(x + 1.0 + 0.8 * sin(y * 0.05), 2.4) * smoothstep(1134.0, 1158.0, y));
        float hip = inside(max(abs(ax - 72.0 + (y - 1020.0) * 0.26) - 7.0 * smoothstep(1046.0, 1016.0, y), y - 1046.0));
        c *= mix(vec3(1.0), warm, 0.50 * hip);
        // Navel: a slit, its left wall in shade.
        c *= mix(vec3(1.0), vec3(0.84, 0.60, 0.54), bow(vec2(-1.2, 1087.0), vec2(-1.4, 1074.0), vec2(-1.2, 1063.0), 4.6));
        c = mix(c, vec3(0.120, 0.040, 0.034), 0.90 * bow(vec2(-1.2, 1088.5), vec2(1.3, 1074.0), vec2(-1.4, 1061.5), 1.7));
        // The shade of the belt, following its edge round her.
        float deep = 31.0 + 77.0 * sqrt(max(0.0, 1.0 - (x * x) / 7750.0)), edge = 1168.5 - (108.0 - deep) * 0.065;
        gShade = max(gShade, inside(edge - 6.0 - 3.0 * smoothstep(20.0, 80.0, ax) - y));
    }
    // The light on the round of her shoulder.
    vec2 spot = vec2(ax, y) - vec2(136.5, 1378.0);
    spot = vec2(spot.x * 0.80 + spot.y * 0.60, -spot.x * 0.60 + spot.y * 0.80);
    float glint = max(inside(length(spot / vec2(1.0, 1.7)) - 2.3), inside(length(vec2(ax, y) - vec2(140.0, 1371.0)) - 1.0));
    gBright = max(gBright, 0.12 * glint);
    return mix(c, vec3(1.0), glint);
}

vec3 drawGlove(vec3 base) {
    // Across, first finger's side up, and out along the fingers.
    float z = gAt.x, x = gAt.y, pen = 0.0;
    if (gSheet < 4.5) {
        // Three darts on the back of the hand run out from between the knuckles.
        pen = max(pen, stroke(vec2(12.0, 34.0), vec2(14.2, 62.0), 1.1)); pen = max(pen, stroke(vec2(0.2, 32.0), vec2(0.0, 62.0), 1.1)); pen = max(pen, stroke(vec2(-11.4, 32.0), vec2(-13.6, 58.0), 1.1));
        pen = max(pen, line(x + 6.0, 0.9)); pen = max(pen, 0.7 * line(x + 9.0, 0.6));
    }
    return mix(base, base * 0.22, 0.85 * pen);
}

vec3 drawStrap(vec3 base) {
    float x = abs(gAt.x), y = gAt.y;
    // Woven ribs, which fade before they could flicker, and a seam along both edges.
    float weave = (0.5 + 0.5 * sin(y * 1.90)) * clamp(1.6 - gPixel * 1.6, 0.0, 1.0);
    vec3 c = base * mix(1.0, 0.80, weave * step(x, 7.6));
    return mix(c, base * 0.25, 0.8 * line(x - 8.3, 0.8));
}

vec3 drawBelt(vec3 base) {
    float x = gAt.x, y = gAt.y, pen = max(line(abs(y) - 11.6, 0.8), 0.0);
    // The long flap in the middle with its stitching, and the turned ends beside it.
    float flap = max(line(x + 49.0, 1.0), max(line(x + 53.0, 0.7), max(line(x - 14.0, 0.8), line(x - 34.0, 1.0)))) * step(abs(y), 11.6);
    float stitch = line(abs(y) - 8.8, 0.7) * step(-46.0, x) * step(x, 31.0) * step(0.45, fract(x / 3.4));
    vec3 c = base * mix(1.0, 1.13, step(-49.0, x) * step(x, 34.0) * step(abs(y), 11.6));
    return mix(mix(c, base * 0.22, 0.85 * max(pen, flap)), base * 2.2, 0.45 * stitch);
}

vec3 decorate(vec3 base, float kind, out float drawn) {
    drawn = 0.0; gShade = 0.0;
    gSheet = vArt.x < -0.5 ? -1.0 : floor(vArt.x + 0.5);
    gAt = vec2(vArt.x - gSheet, vArt.y) * 1000.0;
    gPixel = max(0.02, 0.7 * length(fwidth(vArt)) * 1000.0);
    if (gSheet < -0.5) { return base; }
    if (gSheet < 1.5) { return drawTop(base); }
    if (gSheet < 3.5) { return drawSkin(base); }
    if (gSheet < 5.5) { return drawGlove(base); }
    return gSheet < 6.5 ? drawStrap(base) : drawBelt(base);
}

vec3 finish(vec3 c, vec3 base, float kind, float lit, vec3 n, vec3 v) {
    float facing = max(0.0, dot(n, v));
    if (kind < 0.5) {
        // Cooler and a little darker than the paint, as she was drawn. Her waist is shaded along both sides, wherever she is seen from.
        float side = gSheet > 1.5 && abs(gAt.x) < 150.0 && gAt.y < 1200.0 ? 1.0 - smoothstep(0.46, 0.50, facing) : 0.0;
        c *= mix(vec3(0.80, 0.83, 0.89), vec3(0.956, 0.941, 0.979), lit);
        return c * mix(vec3(1.0), vec3(0.80, 0.65, 0.65), max(side, gShade) * lit);
    }
    float edge = smoothstep(0.60, 0.80, 1.0 - facing);
    if (gSheet > -0.5 && gSheet < 1.5) {
        // The top: one deep tone of shade, whether the light or the drawing puts it there, and a soft sheen where the cloth is lit and faces the viewer. It has less
        // of the thin rim of light than other black things: on cloth this tight that would ring every curve.
        float on = lit * (1.0 - gShade), open = fract(vPaint.a * 4.0);
        vec3 dim = vec3(0.40, 0.40, 0.46) * (0.90 + 0.14 * facing) * mix(1.0, 0.80, smoothstep(0.50, 0.08, open));
        return base * mix(dim, uKeyTint * (1.0 + 0.22 * smoothstep(0.55, 0.95, facing)), on) + edge * 0.25 * (base * (0.10 + 0.30 * on) + vec3(0.020, 0.024, 0.036));
    }
    // Other black cloth is shaded deeper than the coat and the trousers too.
    return c * mix(vec3(0.84, 0.82, 0.78), vec3(1.0), lit);
}
`,hi={uKey:{value:new b(.34,.86,.46).normalize()},uKeyTint:{value:new fe().setRGB(1,.985,.97)},uAir:{value:new fe(1,1,1)},uDusk:{value:new fe(1,1,1)},uPixel:{value:.001}};function gi(){return{uAura:{value:new fe(0,0,0)},uKey:hi.uKey,uKeyTint:hi.uKeyTint,uAir:hi.uAir,uDusk:hi.uDusk}}var _i=(e,t)=>`
#include <common>
#include <skinning_pars_vertex>
varying vec4 vPaint;
varying vec2 vArt;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vLamp;
${e}
void main() {
    vPaint = color; vArt = uv;
    #include <skinbase_vertex>
    vec3 objectNormal = normal;
    #include <skinnormal_vertex>
    vec3 transformed = position;
    #include <skinning_vertex>
    vec4 at = modelMatrix * vec4(transformed, 1.0);
    ${t}
    vWorld = at.xyz;
    vN = normalize((modelMatrix * vec4(objectNormal, 0.0)).xyz);
    vec3 transformedNormal = normalize((viewMatrix * vec4(vN, 0.0)).xyz);
    vec4 mvPosition = viewMatrix * at;
    vLamp = vec3(0.0);
    gl_Position = projectionMatrix * mvPosition;

}`;function ea(e,t,n=``){return new m({uniforms:{...gi(),uMap:{value:t},uSide:pr,uAhead:mr},vertexColors:!0,vertexShader:_i(`uniform float uSide;
uniform vec3 uAhead;`,n),fragmentShader:ra(`uniform sampler2D uMap;
`+e)})}var ta=`
uniform float uSide;
uniform vec3 uAhead;
uniform vec3 uMiddle;
float cheek(vec3 at, vec2 spot) {
    if (uSide == 0.0 || spot.y < 1424.0 || spot.y > 1590.0 || abs(spot.x) > 90.0) { return 0.0; }
    // Only the near cheek at first. Close to true profile the far one goes with it, or a strip of it would show past her nose.
    float x = spot.x * sign(uSide), part = abs(uSide) * (x < 0.0 ? smoothstep(0.86, 1.0, abs(uSide)) : 1.0);
    x = abs(x);
    // How far forward the side drawing has the eye, and lower down the corner of the mouth.
    float o = x - 19.4, m = x - 14.0, eye = 70.8 - (o < 0.0 ? 1.6 * o : 0.356 * o + 0.0089 * o * o), mouth = 68.7 - (m < 0.0 ? 0.98 * m : 0.45 * m + 0.0080 * m * m) + 2.0 * max(0.0, 6.0 - x);
    // Above the brows her forehead comes forward again.
    float most = mix(mouth, eye, smoothstep(1438.0, 1462.0, spot.y)) + 1.1 * max(0.0, spot.y - 1516.0), ahead = dot(at - uMiddle, uAhead) / dot(uAhead, uAhead) - 6.0;
    return part * max(0.0, ahead - most) * smoothstep(1424.0, 1431.0, spot.y);
}
/** Her far ear draws in to her head: from below its lobe would show under her jaw like a bump on it. */
float tuck(vec3 at, vec2 spot) {
    return spot.x > 200.0 && spot.y > 1400.0 ? 0.35 * smoothstep(-0.70, -0.80, dot(normalize(at - uMiddle), normalize(cameraPosition - uMiddle))) : 0.0;
}`;function na(e){return new m({uniforms:{...gi(),uCurve:e.uniforms.uCurve,uSlant:e.uniforms.uSlant,uClosed:e.uniforms.uClosed,uSide:e.uniforms.uSide,uAhead:e.uniforms.uAhead,uMiddle:e.uniforms.uMiddle,uBehind:e.uniforms.uBehind},vertexColors:!0,vertexShader:_i(ta,`at.xyz -= uAhead * cheek(at.xyz, uv); at.xyz = mix(at.xyz, uMiddle, tuck(at.xyz, uv));`),fragmentShader:ra(dr+`
float gDrawn;
vec3 decorate(vec3 base, float kind, out float drawn) { vec3 c = drawFace(base, vArt, drawn); gDrawn = drawn; return c; }
vec3 finish(vec3 c, vec3 base, float kind, float lit, vec3 n, vec3 v) {
    // The shade under her jaw and beside her fringe, as models/head.ts painted it into the tone, with a clear edge. Eyes and brows stay clear of it.
    float under = (0.80 - 4.0 * vPaint.a) / 0.03;
    // Flat colour: neither being lit a little less nor the rim of light may draw a faint edge across her cheek.
    c = c * (1.0 + (1.0 - lit) * vec3(0.14, 0.31, 0.34)) - base * (0.02 + 0.06 * lit) * smoothstep(0.60, 0.80, 1.0 - max(0.0, dot(n, v)));
    return c * mix(vec3(1.0), vec3(0.80, 0.65, 0.65), (1.0 - gDrawn) * clamp((under - 0.5) / max(fwidth(under), 1.0e-4) + 0.5, 0.0, 1.0));
}`)})}function ra(e){return`
#include <common>
uniform vec3 uAura;
uniform vec3 uKey;
uniform vec3 uKeyTint;
uniform vec3 uAir;
uniform vec3 uDusk;
varying vec4 vPaint;
varying vec2 vArt;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vLamp;
/** How far a spot may shine past the limit below: the whites of her eyes a little, the lights in them a lot. */
float gBright;
float getShadowMask() { return 1.0; }
${e}
void main() {
    float code = clamp(vPaint.a, 0.0, 0.999) * 4.0, kind = floor(code), open = code - kind;
    float skin = step(kind, 0.5), gear = step(1.5, kind) * step(kind, 2.5), hair = step(2.5, kind), cloth = 1.0 - skin - gear - hair;
    float drawn;
    gBright = 0.0;
    vec3 paint = decorate(vPaint.rgb, kind, drawn), n = normalize(vN), v = normalize(cameraPosition - vWorld);
    // One tone of shade. The world's shadows join it instead of darkening it twice.
    float turned = dot(n, uKey) * 0.5 + 0.5 + (open - 0.5) * mix(0.9, 0.45, cloth);
    // Where things lie close together the model is painted less open (\`models/shade.ts\`): that shade stays, whichever way the light falls.
    float deep = smoothstep(0.50, 0.08, open);
    float lit = smoothstep(mix(0.47, 0.495, cloth), mix(0.57, 0.525, cloth), turned);
    lit *= 1.0 - 0.75 * deep * cloth;
    // White cloth is shaded in lavender, black things in deep blue.
    float dark = smoothstep(0.30, 0.10, dot(paint, vec3(0.2126, 0.7152, 0.0722)));
    // Her face, painted with the most open tone, is lit from wherever it is seen.
    lit = mix(lit, max(lit, 0.92), skin * step(0.76, open));
    vec3 shade = skin * vec3(0.93, 0.76, 0.73) + cloth * mix(vec3(0.640, 0.620, 0.780), vec3(0.50, 0.50, 0.62), dark) + gear * vec3(0.52, 0.52, 0.64) + hair * vec3(0.60, 0.60, 0.74);
    // Painted eyes and lips stay clear when her face turns from the light.
    shade = mix(shade, vec3(0.97, 0.93, 0.94), skin * drawn * 0.8);
    // Shaded cloth is lighter where it faces the viewer and darker round the sides, so that it never goes flat.
    shade *= mix(1.0, mix(0.90, 1.12, smoothstep(0.45, 0.90, dot(n, v))), cloth);
    shade *= 0.92 + 0.12 * n.y;
    vec3 c = paint * mix(shade, uKeyTint, lit) * mix(vec3(1.0), mix(vec3(1.14, 1.17, 1.19), vec3(1.24, 1.22, 1.24), step(0.76, open)), skin * (1.0 - 0.7 * drawn));
    // Shade between things that touch: warm and faint on skin.
    c *= mix(vec3(1.0), cloth * vec3(0.66, 0.64, 0.74) + skin * vec3(0.90, 0.80, 0.77) + gear * vec3(0.66, 0.66, 0.72) + hair * vec3(0.80, 0.80, 0.86), deep);
    float facing = max(0.0, dot(n, v)), edge = smoothstep(0.60, 0.80, 1.0 - facing);
    // A thin rim of light keeps black things clear of a dark room.
    c += (paint * (0.10 + 0.30 * lit) + vec3(0.020, 0.024, 0.036) * dark) * edge * (1.0 - 0.80 * skin);
    // Hard things catch a crisp band of light.
    float shine = dot(n, normalize(v + uKey));
    c += gear * (paint * 0.9 + 0.035) * smoothstep(0.90, 0.95, shine) * (0.35 + 0.65 * lit);
    c = finish(c, paint, kind, lit, n, v);
    // The room's own light. Her skin takes on less of it and stays warm.
    vec3 air = mix(uDusk, uAir, lit);
    c *= mix(air, mix(vec3(1.0), vec3(1.05, 1.0, 0.95) * dot(air, vec3(0.333)), 0.6), skin);
    // Paint stays below the brightness where things start to glow (a bloom pass from 0.92 up).
    float most = mix(0.87, 0.88, skin);
    c *= most / max(most, dot(c, vec3(0.2126, 0.7152, 0.0722)));
    // Coloured light tints white cloth; it never pushes it past white, where it would start to glow.
    float ceiling_ = max(0.93, max(c.r, max(c.g, c.b)));
    c += paint * vLamp * (0.22 + 0.75 * edge) + uAura * (0.30 + 0.70 * edge) * mix(vec3(1.0), paint, 0.5);
    c *= min(1.0, ceiling_ / max(0.001, max(c.r, max(c.g, c.b))));
    // No light may push her skin over that brightness.
    c *= mix(1.0, 0.89 / max(0.89, dot(c, vec3(0.2126, 0.7152, 0.0722))), skin);
    c *= 1.0 + gBright;
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}var ia=(e,t=``)=>new m({uniforms:{uPixel:hi.uPixel,uTurned:fr,uSide:pr,uAhead:mr,uMiddle:hr,uFace:{value:e}},side:1,vertexColors:!0,vertexShader:`
#include <common>
#include <skinning_pars_vertex>
${ta}
uniform float uPixel;
uniform float uTurned;
uniform float uFace;
varying vec4 vPaint;
varying float vShown;
void main() {
    vPaint = color;
    #include <skinbase_vertex>
    vec3 objectNormal = normal;
    #include <skinnormal_vertex>
    vec3 transformed = position;
    #include <skinning_vertex>
    vec4 at = modelMatrix * vec4(transformed, 1.0);
    ${t}
    vec3 n = normalize((modelMatrix * vec4(objectNormal, 0.0)).xyz);
    float far = distance(cameraPosition, at.xyz);
    vShown = 1.0;
    if (uFace > 0.5) {
        // Nose and lips, known by their place on her face in millimetres, have a line only when she is seen from the side: from the front one that comes and
        // goes there reads as dirt. The tip of her nose gets it first, bridge and lips when she is nearly in profile.
        float nose = smoothstep(1420.0, 1425.0, uv.y) * smoothstep(1487.0, 1480.0, uv.y) * smoothstep(20.0, 15.0, abs(uv.x)), tip = smoothstep(17.0, 7.0, abs(uv.y - 1460.0));
        vShown = mix(1.0, smoothstep(mix(0.80, 0.22, tip), mix(1.0, 0.42, tip), uTurned), nose);
        // The middle of the cheek toward the viewer needs none. It is pressed back, and from afar, where the outline is thick, that would come through as a
        // line under her eye. From well to the side the hollow beside her nose is part of it. The edge of her jaw keeps its line.
        float x = uv.x * sign(uSide), above = smoothstep(1410.0, 1413.0, uv.y - 0.6 * x), aside = abs(uSide);
        float hollow = smoothstep(6.0, 8.0, x) * smoothstep(1478.0, 1475.0, uv.y) * smoothstep(0.88, 0.97, aside), middle = smoothstep(13.0, 16.0, x) * smoothstep(1524.0, 1518.0, uv.y) * smoothstep(0.02, 0.15, aside);
        vShown *= 1.0 - smoothstep(66.0, 60.0, x) * above * max(hollow, middle);
        // Where her ear grows out of her head it has none, in front and behind.
        if (uv.x > 200.0 && uv.y > 1400.0) { float across = uv.x - 300.0; vShown *= across > -22.0 ? smoothstep(9.0, 4.0, across) : smoothstep(-53.0, -48.0, across); }
        // The outline goes back with her cheeks, or it would stand out past them.
        at.xyz -= uAhead * cheek(at.xyz, uv);
        at.xyz = mix(at.xyz, uMiddle, tuck(at.xyz, uv));
    }
    at.xyz += n * clamp(far * uPixel * 1.6, 0.0004, 0.006) * vShown;
    gl_Position = projectionMatrix * viewMatrix * at;
}`,fragmentShader:`
varying vec4 vPaint;
varying float vShown;
void main() {
    // The crease by her ear has none (skin open 0.845 to 0.90).
    if (vShown < 0.30 || (vPaint.a > 0.845 / 4.0 && vPaint.a < 0.90 / 4.0)) { discard; }
    float skin = step(vPaint.a, 0.2499);
    vec3 c = mix(vPaint.rgb * 0.06 + vec3(0.0040, 0.0045, 0.0085), vPaint.rgb * vec3(0.16, 0.07, 0.06) + vec3(0.030, 0.012, 0.012), skin);
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),aa=ia(0),oa=ia(1),sa=ia(0,fi);function ca(e){let t=e.name===`Face`?oa:e.name===`Hair`?sa:aa,n;if(e instanceof de){let r=new de(e.geometry,t),i=e.skeleton;if(i===void 0)throw Error(`a skinned mesh without a skeleton: `+e.name);r.bind(i,e.bindMatrix),n=r}else n=new x(e.geometry,t);return n.name=e.name+` outline`,n.position.copy(e.position),n.quaternion.copy(e.quaternion),n.scale.copy(e.scale),n.castShadow=!1,n.receiveShadow=!1,n.frustumCulled=!1,e.parent?.add(n),n}function la(e,t){e.material=t,e.castShadow=!0,e.receiveShadow=!1,ca(e)}function ua(e){return e.colorSpace=ge,e.anisotropy=8,e}function da(e,t){let n=new rt,r=e=>n.load(t+`textures/`+e),i=e.getObjectByName(`Head`),a=[];if(i==null)throw Error(`she has no head`);let o=new gr(i,e),s=na(o),c=ea(mi,ua(r(`clear.png`))),l=ea(pi,ua(r(`legs.png`))),u=ea(_r,ua(r(`coat.png`))),d=ea(di,ua(r(`clear.png`)),fi);e.traverse(e=>{e instanceof x&&a.push(e)});for(let e of a)e.frustumCulled=!1,e.name===`Face`?la(e,s):la(e,e.name===`Torso`?c:e.name===`Legs`||e.name===`Pistol`?l:e.name===`Coat`?u:d);return{face:o,meshes:a,shine:e=>{s.uniforms.uAura.value.copy(e);for(let t of[c,l,u,d])t.uniforms.uAura.value.copy(e)},gear:l}}var fa=.046,pa=.042,ma=.12,ha=class{knees=[];still=new _;turn=new _;constructor(e){for(let t of[`l`,`r`]){let n=t=>{let n=e.getObjectByName(t);if(n==null)throw Error(`she has no `+t);return n},r=n(`calf_`+t),i=n(`knee_${t}_0`),a=n(`knee_${t}_1`),o=a.position.clone(),s=o.length();this.knees.push({calf:r,middle:i,hollow:a,straight:r.quaternion.clone().invert(),back:o.multiplyScalar(1/s),deep:s})}}update(){for(let e of this.knees){this.turn.copy(e.calf.quaternion).multiply(e.straight),this.turn.w<0&&this.turn.set(-this.turn.x,-this.turn.y,-this.turn.z,-this.turn.w),e.middle.quaternion.copy(this.still).slerp(this.turn,.5);let t=Math.min(pa,fa*2*(1-this.turn.w*this.turn.w));e.hollow.position.copy(e.back).multiplyScalar(e.deep+t),e.hollow.quaternion.copy(this.still);let n=Math.min(1,this.turn.w),r=n-1.1*Math.sqrt(1-n*n);e.hollow.scale.set(1,Math.max(ma,r),1),e.middle.updateMatrixWorld(!0)}}},ga=8,_a=28,eo=Math.cos(.56),to=Math.cos(1.2),no=1.09,ro=1.5,io=.35,ao=.42,oo=.74,so=.5,co=.8,lo=.02,uo=.045,fo=[.035,.095],po=.022,mo=[.5,1],ho=1.15,go=new b,C=new b,w=new b,_o=new _,es=new b,ts=new b,ns=new _,rs=new b(0,-1,0),T=new b,E=new b,D=new b,O=new b,is=new b,as=new b,os=new b,ss=new _,cs=new _,k=new _,ls=new _,us=new _,A=new b,j=new b,ds=new _,fs=new _,M=new b,ps=new b,ms=new b,hs=new pe,gs=[],_s=[],ec=[],tc=class{depth=[];constructor(e,t){let n=e.geometry.getAttribute(`position`);if(n===void 0)throw Error(`no places in `+e.name);for(let e=0;e<ac*oc;e++)this.depth.push(sc);let r=new b;for(let i=0;i<n.count;i++){r.set(n.getX(i),n.getY(i),n.getZ(i)).applyMatrix4(e.matrixWorld).sub(t);let a=Math.round((r.x+rc)/nc),o=Math.round((r.y-ic)/nc);a>=0&&a<ac&&o>=0&&o<oc&&(this.depth[o*ac+a]=Math.max(this.depth[o*ac+a],r.z))}for(let e=0;e<3;e++){let e=this.depth.slice();for(let t=1;t+1<oc;t++)for(let n=1;n+1<ac;n++){let r=0;for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++)r+=e[(t+i)*ac+n+a]*(2-Math.abs(a))*(2-Math.abs(i));this.depth[t*ac+n]=r/16}}}at(e,t){let n=Math.max(0,Math.min(ac-1.001,(e+rc)/nc)),r=Math.max(0,Math.min(oc-1.001,(t-ic)/nc)),i=Math.floor(n),a=Math.floor(r),o=a*ac+i,s=n-i,c=r-a;return(this.depth[o]*(1-s)+this.depth[o+1]*s)*(1-c)+(this.depth[o+ac]*(1-s)+this.depth[o+ac+1]*s)*c}},nc=.008,rc=.16,ic=-.1,ac=41,oc=48,sc=-.06;function cc(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}var lc=class{strands=[];edges=[];ends=new Map;travel=new b;ready=!1;chestRest=new _;chest;reliefs=new Map;constructor(e,t,n){e.updateMatrixWorld(!0),this.chest=n,n.getWorldPosition(go),n.getWorldQuaternion(this.chestRest).invert();for(let n of t){for(let e of[...n.inside??[],...n.outside??[]])this.ends.set(e,[0,0,0,0,0,0]);n.lies!==void 0&&!this.reliefs.has(n.lies.on)&&this.reliefs.set(n.lies.on,new tc(n.lies.on,go));let t=new b;for(let r of n.chains)t.addScaledVector(e.getObjectByName(r+`_0`).getWorldPosition(A),1/n.chains.length);let r=[];for(let i of n.chains){let a=[];for(let t=0;;t++){let n=e.getObjectByName(`${i}_${t}`);if(n==null)break;a.push(n)}if(a.length<2)throw Error(`no chain called `+i);let o=a[0].parent;if(o==null)throw Error(i+` hangs on nothing`);let s=a.length-1,c=o.getWorldScale(new b).x,l={parent:o,bones:a,swing:n,rest:[],reach:[],length:[],at:[],speed:[],upright:o.getWorldQuaternion(new _).invert(),hub:o.worldToLocal(t.clone()),out:a[s].getWorldPosition(new b).sub(a[0].getWorldPosition(A)).setY(0).normalize(),made:[],lift:[],beside:[],under:[],apart:[],row:r.length,across:[],stood:[],place:[],before:[]};for(let e=0;e<s;e++)l.rest.push(a[e].quaternion.clone()),l.reach.push(a[e+1].position.clone().multiplyScalar(c)),l.length.push(a[e+1].position.length()*c),l.at.push(new b),l.speed.push(new b),l.lift.push(0),a[e+1].getWorldPosition(O),l.across.push(O.x-go.x),O.sub(a[e].getWorldPosition(A)),l.made.push(Math.atan2(O.dot(l.out),-O.y));if(n.lies!==void 0){let e=this.reliefs.get(n.lies.on),t=l.place;for(let e of a)t.push(e.getWorldPosition(new b).sub(go)),l.stood.push(e.getWorldQuaternion(new _));for(let n=0;n<s;n++)l.before.push(mo.map(r=>{let i=A.lerpVectors(t[n],t[n+1],r);return Math.min(po,i.z-e.at(i.x,i.y))}))}this.strands.push(l),r.push(l)}if(n.inside!==void 0&&r.forEach((e,t)=>{e.beside.push(r[(t+1)%r.length].lift,r[(t+r.length-1)%r.length].lift)}),n.open===!0){let e=(r.length-1)/2;for(let[t,n]of r.entries()){if(Math.abs(t-e)<1)continue;let i=r[t<e?t+1:t-1];for(let e=1;e<n.bones.length;e++)n.apart.push(n.bones[e].getWorldPosition(new b).sub(i.bones[e].getWorldPosition(A)));this.edges.push([n,i])}this.edges.sort((t,n)=>Math.abs(r.indexOf(t[0])-e)-Math.abs(r.indexOf(n[0])-e))}for(let e of n.over??[]){let t=this.strands.find(t=>t.bones[0].name===e+`_0`);if(t===void 0)throw Error(`no chain called `+e);for(let e of r)e.under.push(t.lift)}}}update(e,t,n,r,i){if(i<=0)return;let a=Math.min(i,.05),o=Math.max(1,Math.ceil(a/.0085)),s=a/o;this.ends.forEach((t,n)=>{n.a.getWorldPosition(A),n.b.getWorldPosition(j),t[0]=A.x-e.x,t[1]=A.y-e.y,t[2]=A.z-e.z,t[3]=j.x-e.x,t[4]=j.y-e.y,t[5]=j.z-e.z}),this.chest.getWorldPosition(go).sub(e),this.chest.getWorldQuaternion(_o).multiply(this.chestRest),C.set(0,0,1).applyQuaternion(_o),w.set(1,0,0).applyQuaternion(_o),is.copy(t).sub(this.travel),is.y*=.35,this.travel.copy(t);for(let a of this.strands){let c=a.swing,l=a.at.length,u=c.lies,d=u===void 0?void 0:this.reliefs.get(u.on);a.parent.getWorldQuaternion(cs),c.guide!==void 0&&ls.copy(cs),os.copy(rs).applyQuaternion(k.copy(cs).multiply(a.upright)).sub(rs).multiplyScalar(-c.weight),a.bones[0].getWorldPosition(T).sub(e);let f=c.inside!==void 0||c.over!==void 0;f&&this.feel(a,c.inside??[],e);for(let e=0;e<l;e++){let p=a.at[e],m=a.speed[e],h=l===1?1:e/(l-1),g=c.stiff+(c.loose-c.stiff)*h,ee=.35+.65*h,te=a.length[e];k.copy(cs).multiply(a.rest[e]),c.guide!==void 0&&k.slerp(ls.multiply(a.rest[e]),.1),D.copy(a.reach[e]).applyQuaternion(k);let _=0;if(u!==void 0){O.copy(a.place[e+1]).applyQuaternion(_o).add(go).sub(T);let t=D.dot(C)-O.dot(C),n=D.dot(w)-O.dot(w);_=cc(fo[0],fo[1],Math.hypot(t,n));let r=u.hold[e]*(1-.4*_);k.slerp(ss.copy(_o).multiply(a.stood[e]),r),D.copy(a.reach[e]).applyQuaternion(k).lerp(O,r).setLength(te)}D.add(T),this.ready||(p.copy(D),m.set(0,0,0)),m.addScaledVector(is,-c.inertia*ee);let v=r*1.15+D.x*3.1+D.z*2.3-D.y*1.7;if(as.set(Math.sin(v)*.46+Math.sin(v*2.3+1)*.2+.16,Math.sin(v*1.4)*.08,Math.cos(v*.8)*.28),as.x-=t.x,as.y-=t.y*.3,as.z-=t.z,n>.01){let e=Math.max(.05,Math.hypot(D.x,D.z));as.x+=D.x/e*n*5,as.z+=D.z/e*n*5,as.y+=n*1.6}for(let t=0;t<o;t++){O.copy(D).sub(p).multiplyScalar(g*g).addScaledVector(m,-2*c.damping*g).addScaledVector(as,c.air*ee).addScaledVector(os,ee),m.addScaledVector(O,s),E.copy(p).addScaledVector(m,s),E.sub(T).normalize(),O.copy(D).sub(T).multiplyScalar(1/te);let t=Math.acos(Math.max(-1,Math.min(1,O.dot(E))));t>c.limit&&E.lerp(O,1-c.limit/t).normalize(),c.guide!==void 0&&this.comb(a,e,c.guide.depth[e]),u!==void 0&&d!==void 0&&this.rest(a,e,d,u.loose[e],u.aside[e]+.012*_),E.multiplyScalar(te).add(T),m.copy(E).sub(p).multiplyScalar(1/s),p.copy(E)}O.copy(a.reach[e]).applyQuaternion(k).normalize(),E.copy(p).sub(T).normalize(),T.copy(p),us.setFromUnitVectors(O,E),ss.copy(us).multiply(k),f?(fs.setFromAxisAngle(ms,this.lay(a,e,i)).multiply(ss),a.bones[e].quaternion.copy(ds.invert()).multiply(fs),ds.copy(fs)):a.bones[e].quaternion.copy(cs.invert()).multiply(ss),cs.copy(ss)}}for(let[e,t]of this.edges)this.part(e,t);this.ready=!0}comb(e,t,n){let r=e.length[t],i=e.across[t];es.copy(T).sub(go);let a=es.dot(w)+r*E.dot(w)-i,o=(e.row===0||e.row===e.swing.chains.length-1)&&a*i>0?.016+t*.02:.032+t*.045;Math.abs(a)>o&&E.addScaledVector(w,(Math.sign(a)*o-a)/r).normalize(),t<2&&(n-=cc(.18,.54,-C.y)*.022);let s=(n-es.dot(C))/r;E.dot(C)>s&&this.level(s)}rest(e,t,n,r,i){let a=e.length[t],o=e.place[t+1];es.copy(T).sub(go),M.crossVectors(C,w);let s=es.dot(w),c=es.dot(M),l=es.dot(C),u=s+a*E.dot(w)-o.x;E.addScaledVector(w,(Math.tanh(u/i)*i-u)/a).normalize();let d=a*E.dot(w),f=a*E.dot(M),p=o.z-(t<2?lo:lo*.35);for(let[r,i]of mo.entries())t<2&&i<1||(p=Math.max(p,(n.at(s+d*i,c+f*i)+e.before[t][r]-l*(1-i))/i));let m=r/2,h=Math.min(o.z+uo,p)+m-l;this.level((h+m*Math.tanh((a*E.dot(C)-h)/m))/a)}level(e){let t=Math.max(-.94,Math.min(.94,e));E.addScaledVector(C,-E.dot(C)).setLength(Math.sqrt(1-t*t)).addScaledVector(C,t)}part(e,t){e.parent.getWorldQuaternion(ds),us.copy(ds).multiply(e.upright),e.bones[0].getWorldPosition(A);for(let n=0;n<e.at.length;n++){E.copy(e.reach[n]).applyQuaternion(fs.copy(ds).multiply(e.bones[n].quaternion)),j.copy(A).add(E),O.copy(e.apart[n]).applyQuaternion(us);let r=O.length(),i=r*oo-j.dot(O.multiplyScalar(1/r))+t.bones[n+1].getWorldPosition(D).dot(O);i>0&&(D.copy(j).addScaledVector(O,i).sub(A).normalize(),fs.premultiply(ss.setFromUnitVectors(E.normalize(),D)),e.bones[n].quaternion.copy(ds.invert()).multiply(fs),j.copy(A).addScaledVector(D,e.length[n]));let a=e.swing.chains.length-1-e.row,o=e.swing.glove;if(n===0&&a<3&&o!==void 0){o.getWorldPosition(ts).sub(A);let t=cc(.045,-.045,ts.dot(M.copy(rs).negate().applyQuaternion(us)));es.set(-1,0,0).applyQuaternion(us);let n=E.copy(j).sub(A).dot(es),r=t*Math.max(0,n-(a===0?.022:.029));r>0&&(ns.copy(fs).multiply(e.bones[1].quaternion),D.copy(E).addScaledVector(es,-r).normalize(),fs.premultiply(ss.setFromUnitVectors(E.normalize(),D)),e.bones[0].quaternion.copy(ds.invert()).multiply(fs),e.bones[1].quaternion.copy(k.copy(fs).invert()).multiply(ns),j.copy(A).addScaledVector(D,e.length[0]))}ds.copy(fs),A.copy(j)}}feel(e,t,n){if(ds.copy(cs),k.copy(cs).multiply(e.upright),M.copy(rs).applyQuaternion(k).negate(),ps.copy(e.out).applyQuaternion(k),ms.crossVectors(ps,M),e.parent.localToWorld(A.copy(e.hub)).sub(n),hs.x=j.copy(T).sub(A).dot(ps),hs.y=j.dot(M),e.row===0){_s.length=0;for(let e of t){let t=this.ends.get(e),n=e.tip??e.r;for(let r=0;r<ga;r++){let i=r/7;j.set(t[0]+(t[3]-t[0])*i,t[1]+(t[4]-t[1])*i,t[2]+(t[5]-t[2])*i).sub(A);let a=j.dot(M),o=j.addScaledVector(M,-a).length();_s.push(j.x,j.y,j.z,a,o,e.r+(n-e.r)*i,+(r===0))}}}gs.length=0;for(let e=0;e<_s.length;e+=7){let t=_s[e]*ps.x+_s[e+1]*ps.y+_s[e+2]*ps.z,n=_s[e+4];t<=to*n||gs.push(Math.min(n,t*no),_s[e+3],_s[e+5],cc(to,eo,t/n),_s[e+6])}ec.length=0;for(let t of e.swing.outside??[]){let n=this.ends.get(t);for(let r=0;r<_a;r++){let i=r/27;j.set(n[0]+(n[3]-n[0])*i,n[1]+(n[4]-n[1])*i,n[2]+(n[5]-n[2])*i).sub(A);let a=j.dot(M),o=j.addScaledVector(M,-a).length(),s=cc(to,eo,j.dot(ps)/Math.max(1e-6,o));s>0&&ec.push(o,a,t.r+(e.swing.spare??0),s)}}}lay(e,t,n){let r=t===e.at.length-1,i=e.length[t]*(r?ho:1),a=(e.swing.clear??0)*(t===0?co:1),o=E.dot(ps),s=-E.dot(M),c=Math.atan2(o,s),l=t===0?0:e.lift[t-1]*io;for(let n of e.beside)l=Math.max(l,n[t]*ao);for(let n=0;n<gs.length;n+=5){let r=gs[n]-hs.x,o=hs.y-gs[n+1],s=gs[n+2]+a,u=Math.hypot(r,o);if(u>=i+s)continue;let d=Math.sqrt(Math.max(0,u*u-s*s)),f=d<=i?Math.asin(Math.min(1,s/Math.max(1e-6,u))):Math.acos(Math.min(1,(u*u+i*i-s*s)/(2*u*i))),p=Math.atan2(r,o)+f;gs[n+4]===1&&(p=Math.min(p,e.made[t])),l=Math.max(l,(p-c)*gs[n+3]*cc(0,.35*i,d)*Math.min(1,(i+s-u)/s))}l=Math.max(0,Math.min(ro-c,l));for(let n of e.under)l=Math.max(l,t<n.length?n[t]:n[n.length-1]*so);e.lift[t]=l+Math.max(0,e.lift[t]-l)*Math.exp(-13*n);let u=0;for(let n=0;n<ec.length;n+=4){let r=ec[n]-hs.x,a=hs.y-ec[n+1],o=ec[n+2],s=Math.hypot(r,a);if(s>=i+o||s<=o)continue;let l=Math.sqrt(s*s-o*o),d=l<=i?Math.asin(o/s):Math.acos(Math.min(1,(s*s+i*i-o*o)/(2*s*i)));u=Math.max(u,(c+e.lift[t]-Math.atan2(r,a)+d)*ec[n+3]*cc(0,.35*i,l)*Math.min(1,(i+o-s)/o))}e.lift[t]-=u;let d=c+e.lift[t],f=Math.hypot(o,s)*e.length[t];return hs.x+=Math.sin(d)*f,hs.y-=Math.cos(d)*f,e.lift[t]}},uc={hair:`original`,coat:`original`,eyes:`original`},dc={hair:[{id:`original`,label:`오리지널`,color:`#3e4e89`},{id:`rose`,label:`로즈`,color:`#ae486f`},{id:`silver`,label:`실버`,color:`#9ba9bf`},{id:`teal`,label:`틸`,color:`#329b9c`}],coat:[{id:`original`,label:`오리지널`,color:`#eceaf2`},{id:`navy`,label:`네이비`,color:`#405b91`},{id:`crimson`,label:`크림슨`,color:`#b93550`},{id:`teal`,label:`틸`,color:`#2f8990`}],eyes:[{id:`original`,label:`오리지널`,color:`#628fe2`},{id:`amber`,label:`앰버`,color:`#da9a36`},{id:`emerald`,label:`에메랄드`,color:`#37b995`},{id:`violet`,label:`바이올렛`,color:`#a371df`}]},fc=`
uniform float uPilotCustomEnabled;
uniform vec3 uPilotCustomTint;
float pilotLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 pilotDye(vec3 c, float middle) {
    float luminance = pilotLuma(c);
    float range = luminance / middle;
    // Preserve the deep ink lines and gently desaturate the very brightest flecks.
    vec3 dyed = uPilotCustomTint * range;
    float bright = smoothstep(2.0, 5.5, range);
    dyed = mix(dyed, vec3(min(1.0, range * 0.38)), bright * 0.28);
    return clamp(dyed, 0.0, 1.0);
}
`;function pc(e,t,n){if(!e.fragmentShader.includes(t))throw Error(`Missing anime-pilot customization shader anchor: `+t);let r={value:0},i={value:new fe(0xffffff)};return e.uniforms.uPilotCustomEnabled=r,e.uniforms.uPilotCustomTint=i,e.fragmentShader=fc+e.fragmentShader.replace(t,n),e.needsUpdate=!0,{enabled:r,tint:i}}function mc(e){let t=t=>{let n=e.find(e=>e.name===t);if(!n||!(n.material instanceof m))throw Error(`Missing anime-pilot shader material: `+t);return n.material},n={hair:pc(t(`Hair`),`return mix(col, line, max(ink, edge));`,`vec3 strands = mix(col, line, max(ink, edge));
       return uPilotCustomEnabled < 0.5 ? strands :
           mix(strands, pilotDye(strands, 0.10), 0.96);`),coat:pc(t(`Coat`),`vec3 paint = decorate(vPaint.rgb, kind, drawn)`,`vec3 shell = vPaint.rgb;
       if (uPilotCustomEnabled > 0.5) {
           // The coat mesh includes distinct dark bands, metal fasteners and lining.
           // Only pale near-neutral cloth on the shell receives dye; the overlay
           // still paints the original seams/folds/insignia and uses the original UV.
           float lining = max(step(vArt.y, -2.0),
               step(0.507, vArt.x) * step(0.187, vArt.y) * step(vArt.y, 0.3047));
           float chroma = max(shell.r, max(shell.g, shell.b)) - min(shell.r, min(shell.g, shell.b));
           float whiteCloth = cloth * smoothstep(0.60, 0.73, pilotLuma(shell)) *
               (1.0 - smoothstep(0.14, 0.22, chroma)) * (1.0 - lining);
           shell = mix(shell, clamp(uPilotCustomTint * pilotLuma(shell) / 0.83, 0.0, 1.0), whiteCloth);
       }
       vec3 paint = decorate(shell, kind, drawn)`),eyes:pc(t(`Face`),`return mix(c, deep, smoothstep(soft, -soft, hole) * mix(1.0, 0.80, far));`,`if (uPilotCustomEnabled > 0.5) c = pilotDye(c, 0.28);
       return mix(c, deep, smoothstep(soft, -soft, hole) * mix(1.0, 0.80, far));`)};return e=>{for(let t of Object.keys(n)){let r=dc[t].find(n=>n.id===e[t]);n[t].enabled.value=r&&r.id!==`original`?1:0,n[t].tint.value.set(r?.color??`#ffffff`)}}}var hc=`anime-pilot-music-v1`,gc=`anime-pilot-effects-v1`,N=60/136/4,_c=128,el=[{root:38,fifth:45,pad:[50,53,57,64],arp:[62,69,76,65]},{root:34,fifth:41,pad:[46,53,57,62],arp:[65,69,74,70]},{root:31,fifth:38,pad:[55,58,62,69],arp:[67,70,77,74]},{root:33,fifth:40,pad:[45,50,55,64],arp:[69,74,79,76]},{root:36,fifth:43,pad:[48,55,62,64],arp:[67,72,76,74]},{root:41,fifth:48,pad:[53,57,60,67],arp:[69,72,77,79]},{root:39,fifth:46,pad:[51,55,58,65],arp:[70,75,79,77]},{root:38,fifth:45,pad:[50,53,57,62],arp:[69,65,64,62]}],tl=[[[3,81,2],[10,76,2.5],[14,77,1.3]],[[2,74,3],[8,77,1.4],[11,72,3]],[[3,77,2.3],[9,79,1.4],[13,74,2]],[[1,76,2.5],[7,79,1.4],[12,81,3]],[[2,79,2],[7,84,1.2],[10,76,3]],[[3,81,1.4],[6,77,2],[12,79,2.5]],[[2,82,2.6],[9,79,2],[14,77,1.2]],[[2,76,1.5],[6,74,2.3],[11,69,2],[15,74,1]]],P=e=>440*2**((e-69)/12);function nl(e){try{return localStorage.getItem(e)!==`off`}catch{return!0}}function rl(e,t){try{localStorage.setItem(e,t?`on`:`off`)}catch{}}var F=e=>document.getElementById(e),I=F(`ap-canvas`),il=F(`ap-start`),al=F(`ap-pause`),ol=F(`ap-overlay`),sl=s.clamp,L=[1.65,0,-1.65],R=function(){let e=null,t,n,r,i=!1,a=nl(hc),o=nl(gc),s=!1,c=!1,l,u=0,d=0,f=0,p=null,m=null,h=new Set,g=new Set,ee=()=>!!e&&e.state===`running`&&s&&a&&i&&!c;function te(e,t,n){let r=n?h:g;r.add(e),e.onended=()=>{r.delete(e);for(let n of[e,...t])try{n.disconnect()}catch{}}}function _(e,t,n,r,i,a){let o=e.gain;o.setValueAtTime(1e-4,t),o.exponentialRampToValueAtTime(Math.max(2e-4,n),t+r),o.setValueAtTime(Math.max(2e-4,n),t+r+i),o.exponentialRampToValueAtTime(1e-4,t+r+i+a)}function v(t,n,r,i,a,o,s,c,l,u,d=!0){if(!e)return;let f=e.createOscillator(),p=e.createGain();if(f.type=a,f.frequency.setValueAtTime(Math.max(20,r),n),f.frequency.exponentialRampToValueAtTime(Math.max(20,i),n+Math.max(.012,s+c+l*.55)),u){let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=u,t.Q.value=.85,f.connect(t).connect(p),te(f,[p,t],d)}else f.connect(p),te(f,[p],d);_(p,n,o,s,c,l),p.connect(t),f.start(n),f.stop(n+s+c+l+.02)}function y(t,n,i,a,o,s,c,l=`bandpass`,u=!0){if(!e)return;let d=e.createBufferSource(),f=e.createBiquadFilter(),p=e.createGain();d.buffer=r,f.type=l,f.frequency.value=i,f.Q.value=a,d.connect(f).connect(p).connect(t),_(p,n,o,s,0,c),te(d,[f,p],u),d.start(n,Math.floor(n*913)%400/1e3),d.stop(n+s+c+.025)}function ne(e,n){y(t,e,1800,.8,.092*n,.003,.105),y(t,e+.004,7800,.6,.042*n,.002,.096,`highpass`),v(t,e,194,122,`triangle`,.046*n,.003,.005,.08)}function re(e,n){let r=Math.floor(n/16),i=n%16,a=el[r];[0,7,10,13].includes(i)&&function(e,n){v(t,e,134,44,`sine`,.28*n,.003,.014,.135),v(t,e,740,92,`triangle`,.04*n,.002,.006,.046)}(e,i===0?1:.72),(i===4||i===12)&&ne(e,1),i===15&&r%2&&ne(e,.38),(i%2==0||i===11||i===15)&&y(t,e+(i%2?.011:0),i===6||i===14?8800:10700,.6,i%4==2?.047:.026,.002,i===6||i===14?.1:.035,`highpass`);let o=[0,3,6,8,11,14].indexOf(i);if(o>=0){let n=[a.root,a.root,a.fifth,a.root+12,a.root,a.fifth][o];v(t,e,P(n),P(n),`triangle`,.081,.006,N*.36,N*.9),v(t,e,P(n+12),P(n+12),`sawtooth`,.037,.007,N*.2,N*.72,720)}if(i===0)for(let n of a.pad)v(t,e,P(n),P(n),`triangle`,.022,.2,N*12.6,.19,1450),v(t,e+.015,P(n+12)*.998,P(n+12)*1.002,`sine`,.008,.27,N*11.9,.3);if([1,3,5,6,9,11,13,14].includes(i)){let n=a.arp[(i*3+r)%4],o=e+(i%2?.013:0);v(t,o,P(n),P(n),`triangle`,i%2?.04:.025,.006,.025,.16),v(t,o+.012,P(n+12),P(n+12),`sine`,.014,.004,.012,.11),v(t,o+N*2.75,P(n),P(n),`sine`,.008,.006,.025,.15)}for(let[n,a,o]of tl[r])i===n&&(v(t,e,P(a),P(a),`triangle`,.056,.013,N*o*.4,N*o*.57,2400),v(t,e,P(a+12)*.997,P(a+12),`sine`,.012,.014,N*o*.2,.18))}function ie(){if(!ee()||!e)return;let t=e.currentTime;u<t-.05&&(u=t+.055);for(let e=0;e<4&&u<t+.14;e++)re(u,d),d=(d+1)%_c,u+=N}function ae(){if(l!==void 0&&(window.clearInterval(l),l=void 0),!e||!t)return;let n=e.currentTime;t.gain.cancelScheduledValues(n),t.gain.setTargetAtTime(1e-4,n,.008);for(let e of h)try{e.stop(n+.035)}catch{}h.clear()}function oe(){if(!ee()){(l!==void 0||h.size)&&ae();return}if(l!==void 0||!e)return;let n=e.currentTime;t.gain.cancelScheduledValues(n),t.gain.setTargetAtTime(.56,n+.04,.025),u=n+.065,l=window.setInterval(ie,32),ie()}function se(){if(!e)return;let t=e.currentTime;for(let e of g)try{e.stop(t+.025)}catch{}g.clear(),p=null}function b(t){if(!e||e.state!==`running`||!s||!o||c)return;g.size>40&&se();let r=e.currentTime+.01;if(f++,t===`jump`)v(n,r,190,570,`triangle`,.14,.014,.025,.18,1700,!1),y(n,r,1900,1.2,.048,.022,.16,`bandpass`,!1);else if(t===`collect`)for(let[e,t]of[81,86,90].entries())v(n,r+e*.046,P(t),P(t)*1.003,`sine`,.125-e*.016,.004,.025,.19,void 0,!1),v(n,r+e*.046,P(t-12),P(t-12),`triangle`,.034,.004,.028,.14,2300,!1);else if(t===`hit`)v(n,r,128,35,`sine`,.29,.004,.04,.32,void 0,!1),v(n,r,90,48,`sawtooth`,.12,.006,.025,.23,950,!1),y(n,r,710,.8,.2,.004,.25,`lowpass`,!1),y(n,r+.009,2800,.9,.09,.002,.16,`bandpass`,!1);else if(t===`start`){for(let[e,t]of[55,62,67,74].entries())v(n,r+e*.052,P(t),P(t),`triangle`,.086,.009,.04,.17,2100,!1);y(n,r,2200,.9,.041,.02,.22,`bandpass`,!1)}else if(t===`pause`)v(n,r,440,220,`sine`,.082,.009,.02,.13,void 0,!1);else if(t===`move`)y(n,r,1400,1.1,.055,.03,.14,`bandpass`,!1),v(n,r,320,760,`sine`,.028,.02,.02,.12,1600,!1);else if(t===`land`)v(n,r,96,42,`sine`,.13,.003,.02,.13,void 0,!1),y(n,r,520,.7,.05,.002,.09,`lowpass`,!1);else if(t===`near`)y(n,r,2600,1.4,.075,.015,.16,`bandpass`,!1),v(n,r+.02,1180,1760,`sine`,.035,.008,.02,.12,void 0,!1);else if(t===`milestone`)for(let[e,t]of[74,81].entries())v(n,r+e*.09,P(t),P(t),`triangle`,.07,.006,.03,.22,2400,!1);else if(t===`over`)for(let[e,t]of[62,57,50].entries())v(n,r+.16+e*.17,P(t),P(t)*.985,`triangle`,.085,.012,.09,.3,1600,!1);else v(n,r,690,560,`triangle`,.062,.003,.008,.07,1800,!1)}function ce(){let i=window.AudioContext??window.webkitAudioContext;if(!i)return!1;e=new i,t=e.createGain(),n=e.createGain(),t.gain.value=1e-4,n.gain.value=o?.72:0;let a=e.createGain(),s=e.createDynamicsCompressor();a.gain.value=.8,s.threshold.value=-13,s.knee.value=11,s.ratio.value=8,s.attack.value=.006,s.release.value=.16,t.connect(a),n.connect(a),a.connect(s).connect(e.destination),r=e.createBuffer(1,Math.ceil(e.sampleRate*1.1),e.sampleRate);let l=r.getChannelData(0),u=0x75bcd15;for(let e=0;e<l.length;e++)u=Math.imul(u,1664525)+0x3c6ef35f>>>0,l[e]=u/0x80000000-1;return e.addEventListener(`statechange`,()=>{c||oe()}),!0}return{get musicEnabled(){return a},get effectsEnabled(){return o},state(){return{unlocked:s&&e?.state===`running`,playing:i,musicActive:ee()&&l!==void 0,effectCount:f}},unlock(){if(c)return Promise.resolve(!1);if(m)return m;try{if(!e&&!ce())return Promise.resolve(!1);let t=e;return m=(t.state===`running`?Promise.resolve():t.resume()).then(()=>!c&&(s=t.state===`running`,oe(),p&&performance.now()-p.time<350&&s&&b(p.name),p=null,s)).catch(()=>!1).finally(()=>{m=null})}catch{return Promise.resolve(!1)}},setPlaying(e){c||i===e||(i=e,oe())},setMusicEnabled(e){c||(a=e,rl(hc,e),oe())},setEffectsEnabled(t){c||(o=t,rl(gc,t),t||se(),e&&n&&n.gain.setTargetAtTime(t?.72:0,e.currentTime,.012))},play(e){!c&&o&&(m&&!s?p={name:e,time:performance.now()}:b(e))},dispose(){c||(c=!0,i=!1,p=null,ae(),se(),e&&e.state!==`closed`&&e.close().catch(()=>{}))}}}(),cl=`anime-pilot-neon-appearance-v1`,ll=[`hair`,`coat`,`eyes`],ul={hair:`머리카락 / HAIR`,coat:`코트 / COAT`,eyes:`눈동자 / EYES`},dl={...uc};try{let e=JSON.parse(localStorage.getItem(cl)||`null`);for(let t of ll){let n=e?.[t];typeof n==`string`&&dc[t].some(e=>e.id===n)&&(dl[t]=n)}}catch{}var fl=0,pl=!1,ml=F(`ap-customize`),hl=F(`ap-custom-panel`),gl=F(`ap-music`),_l=F(`ap-effects`);function z(){let e=R.state(),t={audioUnlocked:String(e.unlocked),musicActive:String(e.musicActive),effectCount:String(e.effectCount)};for(let[e,n]of Object.entries(t))I.dataset[e]!==n&&(I.dataset[e]=n);for(let[e,t]of[[gl,R.musicEnabled],[_l,R.effectsEnabled]]){e.getAttribute(`aria-pressed`)!==String(t)&&e.setAttribute(`aria-pressed`,String(t));let n=t?`ON`:`OFF`;e.querySelector(`strong`).textContent!==n&&(e.querySelector(`strong`).textContent=n)}let n=!R.musicEnabled&&!R.effectsEnabled?`음소거`:e.musicActive?`BGM 재생 중`:V===`paused`?`일시정지`:V===`running`&&!e.unlocked?`사운드 버튼을 눌러 재생`:V===`running`?`효과음 활성`:`출격 시 재생`;F(`ap-audio-status`).textContent!==n&&(F(`ap-audio-status`).textContent=n)}function eu(){(R.musicEnabled||R.effectsEnabled)&&R.unlock().then(z)}function tu(){eu(),R.play(`ui`),z()}gl.addEventListener(`click`,()=>{R.setMusicEnabled(!R.musicEnabled),eu(),R.play(`ui`),z(),V===`running`&&I.focus({preventScroll:!0})}),_l.addEventListener(`click`,()=>{R.setEffectsEnabled(!R.effectsEnabled),eu(),R.play(`ui`),z(),V===`running`&&I.focus({preventScroll:!0})}),window.addEventListener(`pagehide`,e=>{e.persisted?R.setPlaying(!1):R.dispose()});function nu(e=!0){pf?.setAppearance(dl);for(let e of ll){I.dataset[e]=dl[e];for(let t of document.querySelectorAll(`[data-palette="`+e+`"]`))t.setAttribute(`aria-pressed`,String(t.dataset.id===dl[e]))}if(e)try{localStorage.setItem(cl,JSON.stringify(dl))}catch{}}function ru(){if(!window.matchMedia(`(max-width: 620px), (any-pointer: coarse)`).matches)return;let e=I.closest(`.ap-stage`),t=document.querySelector(`.topbar`),n=Math.max(0,t?.getBoundingClientRect().bottom??0)+6,r=e.getBoundingClientRect().top+window.scrollY-n;window.scrollTo({top:Math.max(0,r),behavior:`instant`})}function iu(){V===`customize`&&(fl=0,Z.rotation.y=0,ph(`ready`),fh(),tu(),ml.focus({preventScroll:!0}),ru())}ml.addEventListener(`click`,function(){!fu||V!==`ready`&&V!==`over`||(mh(),Z.rotation.z=0,fl=0,pl=!1,F(`ap-preview-zoom`).textContent=`얼굴 확대`,F(`ap-preview-zoom`).setAttribute(`aria-pressed`,`false`),I.dataset.previewZoom=`false`,ph(`customize`),tu(),I.focus({preventScroll:!0}),ru())}),F(`ap-custom-close`).addEventListener(`click`,iu),F(`ap-custom-done`).addEventListener(`click`,iu),F(`ap-preview-angle`).addEventListener(`click`,()=>{fl+=Math.PI*.5,tu()}),F(`ap-preview-zoom`).addEventListener(`click`,()=>{(pl=!pl)&&(fl=0),F(`ap-preview-zoom`).textContent=pl?`전신 보기`:`얼굴 확대`,F(`ap-preview-zoom`).setAttribute(`aria-pressed`,String(pl)),I.dataset.previewZoom=String(pl),tu()}),F(`ap-custom-reset`).addEventListener(`click`,()=>{Object.assign(dl,uc),nu(),tu()}),function(){let e=F(`ap-palette`);for(let t of ll){let n=document.createElement(`fieldset`),r=document.createElement(`legend`);r.textContent=ul[t],n.append(r);let i=document.createElement(`div`);i.className=`ap-swatches`;for(let e of dc[t]){let n=document.createElement(`button`);n.type=`button`,n.className=`ap-swatch`,n.dataset.palette=t,n.dataset.id=e.id,n.setAttribute(`aria-label`,ul[t]+`: `+e.label);let r=document.createElement(`span`);r.className=`ap-swatch-color`,r.style.setProperty(`--swatch`,e.color);let a=document.createElement(`span`);a.textContent=e.label,n.append(r,a),n.addEventListener(`click`,()=>{dl[t]=e.id,nu(),tu()}),i.append(n)}n.append(i),e.append(n)}}();var B=e=>(Math.sin(e*127.1+311.7)*43758.5453%1+1)%1,V=`loading`,au=1,H=0,ou=7,su=0,U=0,cu=0,W=0,lu=0,uu=0,du=0,fu=!1,pu=0,mu=0,hu=0,gu=0,_u=0,ed=0,td=!1;try{uu=Number(localStorage.getItem(`anime-pilot-neon-best`))||0}catch{}uu=Math.max(0,Math.floor(uu));var G=new ne;G.background=new fe(1317934),G.fog=new i(2305602,.0125);var K;try{K=new y({canvas:I,antialias:!0,powerPreference:`high-performance`})}catch(e){throw il.textContent=`WebGL 필요`,F(`ap-title`).textContent=`3D 사용 불가`,F(`ap-description`).textContent=`WebGL을 지원하는 브라우저에서 실행해 주세요.`,e}K.setPixelRatio(Math.min(devicePixelRatio,2)),K.shadowMap.enabled=!0,K.shadowMap.type=2,K.outputColorSpace=ge,K.toneMapping=4,K.toneMappingExposure=1.14;var q=new a(43,1,.05,180);G.add(new ie(9417944,2760984,.95));var J=new it(0xffb37c,2.9);J.position.set(-13,9,15),J.castShadow=!0,J.shadow.mapSize.set(2048,2048),J.shadow.radius=4,J.shadow.camera.left=-9,J.shadow.camera.right=9,J.shadow.camera.top=14,J.shadow.camera.bottom=-6,J.shadow.camera.near=2,J.shadow.camera.far=40,J.shadow.bias=-4e-4,G.add(J,J.target);var nd=new it(8370392,1.7);nd.position.set(6,3,-6),G.add(nd);var rd=new it(0xff8fb0,.45);rd.position.set(-8,4,-3),G.add(rd),st(async()=>{let{RoomEnvironment:e}=await import(`./RoomEnvironment.iq8XhyO0.js`);return{RoomEnvironment:e}},__vite__mapDeps([0,1])).then(({RoomEnvironment:e})=>{G.environment=new he(K).fromScene(new e,.04).texture,G.environmentIntensity=.38}).catch(()=>{});var id=(e,t=0,n=.75)=>new u({color:e,metalness:t,roughness:n}),ad=e=>new n({color:e,toneMapped:!1});function Y(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new nt(r);return i.colorSpace=ge,i.anisotropy=4,i}function od(e,t,n,r,i,a,o){for(let s=0;s<r;s++){e.fillStyle=i[Math.floor(B(s*1.7+o)*i.length)];let r=.6+B(s*2.3+o)*a;e.fillRect(B(s*3.1+o)*t,B(s*4.7+o)*n,r,r)}}function sd(e,t,n){return e.wrapS=e.wrapT=le,e.repeat.set(t,n),e.anisotropy=8,e}var cd=sd(Y(512,512,e=>{e.fillStyle=`#23272f`,e.fillRect(0,0,512,512);for(let t=0;t<26;t++)e.fillStyle=`rgba(${14+B(t)*22},${17+B(t+9)*22},${24+B(t+4)*26},0.5)`,e.beginPath(),e.ellipse(B(t*3)*512,B(t*7)*512,40+B(t)*130,26+B(t+2)*80,B(t)*3,0,7),e.fill();od(e,512,512,9e3,[`#31363f`,`#1a1e26`,`#3d434e`,`#14171e`,`#4a505c`],2.2,11),e.strokeStyle=`rgba(8,10,14,0.75)`;for(let t=0;t<14;t++){e.lineWidth=.8+B(t)*1.4,e.beginPath();let n=B(t*13)*512,r=B(t*17)*512;e.moveTo(n,r);for(let i=0;i<6;i++)n+=(B(t*19+i)-.5)*90,r+=(B(t*23+i)-.3)*90,e.lineTo(n,r);e.stroke()}}),1,2),ld=sd(Y(256,256,e=>{e.fillStyle=`#9a9a9a`,e.fillRect(0,0,256,256);for(let t=0;t<34;t++){let n=e.createRadialGradient(B(t*3)*256,B(t*7)*256,2,B(t*3)*256,B(t*7)*256,26+B(t)*66);n.addColorStop(0,`rgba(18,18,18,0.92)`),n.addColorStop(1,`rgba(18,18,18,0)`),e.fillStyle=n,e.fillRect(0,0,256,256)}od(e,256,256,2600,[`#b5b5b5`,`#7d7d7d`,`#c8c8c8`],2,31)}),1,2);ld.colorSpace=``;var ud=sd(Y(256,256,e=>{e.fillStyle=`#565d66`,e.fillRect(0,0,256,256),od(e,256,256,5200,[`#646b74`,`#474e57`,`#70767f`,`#3c434c`],2,47);for(let t=0;t<18;t++)e.fillStyle=`rgba(30,34,40,${.1+B(t)*.22})`,e.fillRect(B(t*5)*256,0,2+B(t)*9,256);e.fillStyle=`rgba(20,24,30,0.55)`,e.fillRect(0,126,256,2),e.fillRect(126,0,2,256)}),1,1);function dd(e,t){let n=[],r=Y(512,1024,r=>{r.fillStyle=e,r.fillRect(0,0,512,1024),od(r,512,1024,7e3,[`rgba(255,255,255,0.05)`,`rgba(0,0,0,0.16)`,`rgba(160,190,220,0.06)`],2.4,t*7+3);for(let e=0;e<=512;e+=64)r.fillStyle=`rgba(0,0,0,0.35)`,r.fillRect(e,0,2,1024);for(let e=18;e<1e3;e+=44)for(let i=16;i<490;i+=52){let a=B(i*3.1+e*7.7+t*91);if(r.fillStyle=`rgba(6,10,18,0.92)`,r.fillRect(i-2,e-2,38,28),a<.46){let t=r.createLinearGradient(i,e,i+34,e+24);t.addColorStop(0,`#2c3e52`),t.addColorStop(.5,`#141f30`),t.addColorStop(1,`#0a1220`),r.fillStyle=t,r.fillRect(i,e,34,24)}else{let t=a>.88?`#ffd9a0`:a>.76?`#cfe9ff`:a>.64?`#ffe9c4`:`#a8c8de`;r.fillStyle=t,r.fillRect(i,e,34,24),a>.58&&(r.fillStyle=`rgba(70,50,30,0.45)`,r.fillRect(i,e+12,34,12)),n.push([i,e,t,a])}r.fillStyle=`rgba(190,215,235,0.28)`,r.fillRect(i+16,e,2,24)}for(let e=0;e<22;e++)r.fillStyle=`rgba(8,12,20,${.12+B(e+t)*.2})`,r.fillRect(B(e*11+t)*512,B(e*7)*500,3+B(e)*8,300+B(e*3)*500)}),i=Y(512,1024,e=>{e.fillStyle=`#000`,e.fillRect(0,0,512,1024);for(let[t,r,i]of n)e.fillStyle=i,e.fillRect(t,r,34,24)}),a=Y(256,512,e=>{e.fillStyle=`#8a8a8a`,e.fillRect(0,0,256,512);for(let t=9;t<500;t+=22)for(let n=8;n<245;n+=26)e.fillStyle=`#3a3a3a`,e.fillRect(n,t,17,12),e.fillStyle=`#c8c8c8`,e.fillRect(n-1,t-1,19,2)});return a.colorSpace=``,{map:r,emissiveMap:i,bumpMap:a}}var fd=new u({map:cd,roughnessMap:ld,bumpMap:cd,bumpScale:.15,color:0x9fb2c8,metalness:.05,roughness:1,envMapIntensity:.9}),pd=new u({map:ud,bumpMap:ud,bumpScale:.1,color:9279910,metalness:.02,roughness:.88}),md=id(0x9aa7b4,.9,.34),hd=ad(5354202),gd=ad(3664383),_d=ad(0xff9b48);id(1714235,.22,.7);var ef=id(5924981,.85,.42),tf=[`#232a36`,`#1d2733`,`#2a2530`,`#1a2430`].map((e,t)=>{let{map:n,emissiveMap:r,bumpMap:i}=dd(e,t);return new u({map:n,emissive:0xffffff,emissiveMap:r,emissiveIntensity:.85,bumpMap:i,bumpScale:.35,metalness:.08,roughness:.82,envMapIntensity:.5})}),nf=ad(0xb080ff),rf=new u({map:cd,roughnessMap:ld,bumpMap:cd,bumpScale:.12,color:0xb9c9da,metalness:.05,roughness:1,envMapIntensity:1}),af=id(1316895,.1,.92),of=new _e(1,1,1);function X(e,t,n,r,i,a,o,s){let c=new x(of,s);return c.position.set(t,n,r),c.scale.set(i,a,o),e.add(c),c}function sf(e,t,n,r,i,a){let o=new x(new ee(i,28),a);return o.rotation.x=-Math.PI/2,o.position.set(t,n,r),e.add(o),o}var cf=document.createElement(`canvas`);cf.width=cf.height=128;var lf=cf.getContext(`2d`),uf=lf.createRadialGradient(64,64,3,64,64,64);uf.addColorStop(0,`rgba(3,8,18,.62)`),uf.addColorStop(.5,`rgba(3,8,18,.36)`),uf.addColorStop(1,`rgba(3,8,18,0)`),lf.fillStyle=uf,lf.fillRect(0,0,128,128);var df=new nt(cf),ff=sf(G,0,.014,0,.62,new n({map:df,transparent:!0,depthWrite:!1}));ff.scale.set(1,1.38,1);var Z=new r;G.add(Z);var pf=null,mf=[[`NEON`,`#37e9ff`],[`信号`,`#ff5fd2`],[`RUN`,`#7ffbd0`],[`BAR 24H`,`#ffb35c`],[`HOTEL`,`#b080ff`],[`電脳`,`#37e9ff`]].map(([e,t])=>Y(512,168,n=>{n.clearRect(0,0,512,168),n.fillStyle=`rgba(5,10,24,0.72)`,n.beginPath(),n.roundRect(6,6,500,156,26),n.fill(),n.strokeStyle=t,n.lineWidth=5,n.shadowColor=t,n.shadowBlur=22,n.stroke(),n.font=`900 84px system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#ffffff`,n.fillText(e,256,88)})),hf=new u({color:1715266,metalness:.92,roughness:.06,envMapIntensity:1.6,transparent:!0,opacity:.92}),gf=new u({color:2366526,metalness:.92,roughness:.08,envMapIntensity:1.5,transparent:!0,opacity:.92}),_f=Y(256,256,e=>{let t=e.createRadialGradient(128,128,8,128,128,128);t.addColorStop(0,`rgba(190,225,255,0.85)`),t.addColorStop(.35,`rgba(120,190,255,0.28)`),t.addColorStop(1,`rgba(120,190,255,0)`),e.fillStyle=t,e.fillRect(0,0,256,256)}),ep=new oe({map:_f,color:0xffc98a,transparent:!0,opacity:.75,depthWrite:!1,blending:2}),tp=new n({color:0xffd9a0,toneMapped:!1}),np=new n({color:0xffbe78,transparent:!0,opacity:.045,depthWrite:!1,blending:2,side:2}),rp=[],ip=12;for(let e=0;e<16;e++){let t=new r;G.add(t),rp.push(t),X(t,0,-.24,0,6.4,.48,11.965,fd);for(let e of L)for(let n=-4.5;n<6;n+=3)X(t,e,.007,n,1.57,.012,2.94,rf),X(t,e,.016,n+1.47,1.52,.008,.025,af);for(let e of[-3.12,3.12]){X(t,e,.06,0,.26,.14,11.96,md),X(t,e,.148,0,.065,.028,11.78,gd),X(t,e*1.11,-.32,0,.38,.36,11.95,pd);for(let n of[-4,0,4])X(t,e,.38,n,.2,.65,.18,ef),X(t,e,.72,n,.25,.09,.22,hd);X(t,e,.66,0,.075,.07,11.95,ef),X(t,e,.695,0,.035,.018,11.84,gd)}for(let e of[-.825,.825])for(let n=-4.5;n<6;n+=3)X(t,e,.009,n,.034,.018,1.45,hd);for(let e of[-5.9,5.9])X(t,0,.008,e,5.95,.012,.09,md);for(let e of L)X(t,e,.02,-5.45,.45,.018,.07,gd);if(e%3==1){for(let e of[-3.4,3.4])X(t,e,1.55,0,.38,3.25,.44,pd),X(t,e,2.47,.27,.19,1.15,.055,gd),X(t,e,2.47,-.27,.19,1.15,.055,nf);X(t,0,3.33,0,7.1,.28,.5,pd),X(t,0,3.16,.03,6.3,.08,.16,gd);for(let n=-3;n<3.1;n+=.75)X(t,n,3.32,.265,.38,.09,.03,e%2?gd:nf)}if(e%2==0){let r=new x(new d(2.6,.85),new n({map:mf[e%mf.length],transparent:!0,toneMapped:!1,side:2})),i=e%4==0?-1:1;r.position.set(i*5.1,2.6+e%3*.5,-2+e%5),r.rotation.y=i>0?-.5:.5,t.add(r);let a=X(t,r.position.x,r.position.y,r.position.z,2.72,.97,.09,ef);a.rotation.y=r.rotation.y,a.position.x+=Math.sin(r.rotation.y)*-.06,a.position.z+=Math.cos(r.rotation.y)*-.06;let o=new g(new oe({map:_f,color:e%2?0xff5fd2:3664383,transparent:!0,opacity:.32,depthWrite:!1,blending:2}));o.scale.set(4.4,1.7,1),o.position.copy(r.position),t.add(o)}if(e%2==1)for(let e of[-1,1]){let n=new x(new v(.045,.065,4.6,10),ef);n.position.set(e*3.75,2.3,0),n.castShadow=!0,t.add(n),X(t,e*3.75,.16,0,.34,.32,.34,pd);let r=X(t,e*3.38,4.62,0,.82,.07,.07,ef);r.rotation.z=e*.1,X(t,e*3.02,4.56,0,.42,.09,.2,ef),X(t,e*3.02,4.5,0,.34,.035,.15,tp);let i=new g(ep);i.scale.setScalar(1.9),i.position.set(e*3.02,4.48,0),t.add(i);let a=new x(new se(1.55,4.4,20,1,!0),np);a.position.set(e*3.02,2.3,0),t.add(a)}for(let n=0;n<3;n++)sf(t,(B(e*17+n*5)-.5)*4.6,.021,B(e*23+n*7)*10-5,.5+B(e+n)*.8,n%2?gf:hf).scale.set(1,1.9,1);for(let n of[-1,1])for(let r=0;r<3;r++){let i=e*31+n*7+r*4,a=n*(8+r*7+B(i)*3),o=3+B(i+1)*10,s=B(i+2)*8-4,c=3+B(i+3)*2,l=3+B(i+4)*4;if(X(t,a,o/2-2,s,c,o,l,tf[(e+r)%4]),X(t,a,o-1.92,s,c+.12,.15,l+.12,pd),B(i+21)>.35&&X(t,a+(B(i+22)-.5)*c*.4,o-1.62,s+(B(i+23)-.5)*l*.4,.9,.45,.7,ef),B(i+24)>.55&&X(t,a-(B(i+25)-.5)*c*.5,o-1.7,s-(B(i+26)-.5)*l*.5,.55,.3,1.1,ef),r===1&&B(i+27)>.5){let e=new x(new v(.42,.42,.85,14),pd);e.position.set(a,o-1.42,s),t.add(e);let n=new x(new se(.5,.34,14),ef);n.position.set(a,o-.82,s),t.add(n)}r===0&&e%4==1&&(X(t,a,o-1.3,s,.07,1.3,.07,ef),X(t,a,o-.6,s,.12,.12,.12,_d))}}var ap=new o;for(let e of rp){let n=new Map;for(let t of[...e.children]){if(!(t instanceof x)||t.geometry!==of)continue;let e=t.material,r=n.get(e)??[];r.push(t),n.set(e,r)}for(let[r,i]of n){let n=new t(of,r,i.length);for(let[t,r]of i.entries())ap.position.copy(r.position),ap.quaternion.copy(r.quaternion),ap.scale.copy(r.scale),ap.updateMatrix(),n.setMatrixAt(t,ap.matrix),e.remove(r);n.instanceMatrix.needsUpdate=!0,n.receiveShadow=!0,n.computeBoundingSphere(),e.add(n)}}var op=sd(Y(512,512,e=>{e.fillStyle=`#11161f`,e.fillRect(0,0,512,512),od(e,512,512,5e3,[`#171e2a`,`#0d1119`,`#1d2634`],2.4,71),e.strokeStyle=`rgba(70,90,115,0.5)`,e.lineWidth=7;for(let t=0;t<=512;t+=128)e.beginPath(),e.moveTo(t,0),e.lineTo(t,512),e.moveTo(0,t),e.lineTo(512,t),e.stroke();for(let t=0;t<260;t++)e.fillStyle=B(t*3)>.6?`rgba(255,205,150,0.8)`:`rgba(170,215,255,0.7)`,e.fillRect(B(t*7)*512,B(t*11)*512,2,2)}),10,12),sp=new x(new d(360,420),new u({map:op,color:7833498,roughness:.94,metalness:.02}));sp.rotation.x=-Math.PI/2,sp.position.set(0,-2.25,50),G.add(sp);var cp=new x(new et(160,24,16),new m({side:1,depthWrite:!1,fog:!1,uniforms:{},vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec3 vP;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float noise(vec2 p){
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
                   mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
      }
      void main(){
        vec3 dir = normalize(vP);
        float h = dir.y;
        // Photographic dusk: indigo zenith, steel-blue band, amber afterglow
        // concentrated toward the sun azimuth, city light pollution at horizon.
        vec3 zenith = vec3(0.020,0.035,0.10);
        vec3 mid = vec3(0.10,0.16,0.32);
        vec3 horizon = vec3(0.38,0.30,0.34);
        vec3 col = mix(horizon, mid, smoothstep(-0.01, 0.22, h));
        col = mix(col, zenith, smoothstep(0.18, 0.72, h));
        vec3 sunDir = normalize(vec3(-0.55, 0.10, 0.82));
        float sunAmt = pow(max(dot(dir, sunDir), 0.0), 6.0);
        col += vec3(0.95,0.42,0.16) * sunAmt * 0.55 * smoothstep(0.45, 0.0, h);
        col += vec3(1.0,0.62,0.30) * pow(max(dot(dir, sunDir), 0.0), 90.0) * 0.9;
        col += vec3(0.30,0.24,0.20) * pow(max(0.0, 1.0 - abs(h - 0.015) * 7.0), 3.0) * 0.5;
        // Thin dusk cloud bands lit from below.
        float cloud = noise(vec2(atan(dir.x, dir.z) * 6.0, h * 42.0));
        cloud = smoothstep(0.55, 0.85, cloud) * smoothstep(0.42, 0.12, h) * smoothstep(-0.01, 0.05, h);
        col = mix(col, vec3(0.16,0.15,0.24) + vec3(0.35,0.16,0.08) * sunAmt, cloud * 0.55);
        gl_FragColor = vec4(col, 1.0);
      }`}));cp.position.z=40,G.add(cp);var lp=Y(512,256,e=>{e.fillStyle=`#c9d2dc`,e.fillRect(0,0,512,256),od(e,512,256,6e3,[`#b7c1cc`,`#d8e0e8`,`#a9b4c0`],2,91);for(let t=0;t<46;t++){let n=B(t*13)*512,r=30+B(t*17)*196,i=4+B(t*19)*26,a=e.createRadialGradient(n,r,1,n,r,i);a.addColorStop(0,`rgba(105,118,132,0.55)`),a.addColorStop(.8,`rgba(130,143,158,0.35)`),a.addColorStop(1,`rgba(130,143,158,0)`),e.fillStyle=a,e.beginPath(),e.arc(n,r,i,0,7),e.fill()}for(let t=0;t<90;t++){let n=B(t*23)*512,r=B(t*29)*256,i=1.5+B(t*31)*5;e.strokeStyle=`rgba(240,246,252,0.5)`,e.beginPath(),e.arc(n,r,i,0,7),e.stroke(),e.fillStyle=`rgba(110,122,136,0.4)`,e.beginPath(),e.arc(n,r,i*.75,0,7),e.fill()}}),up=new x(new et(7,40,28),new u({map:lp,bumpMap:lp,bumpScale:.2,roughness:.95,metalness:0,emissive:9413818,emissiveMap:lp,emissiveIntensity:.34,fog:!1}));up.position.set(-42,29,86),G.add(up);var dp=new g(new oe({map:_f,transparent:!0,depthWrite:!1,fog:!1}));dp.scale.setScalar(42),dp.position.copy(up.position),G.add(dp);var fp=Y(512,128,e=>{let t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,`rgba(90,255,205,0)`),t.addColorStop(.45,`rgba(90,255,205,0.5)`),t.addColorStop(.75,`rgba(150,110,255,0.35)`),t.addColorStop(1,`rgba(150,110,255,0)`),e.fillStyle=t;for(let t=0;t<512;t+=4){let n=Math.sin(t*.03)*16+Math.sin(t*.011)*22;e.fillRect(t,30+n,4,78)}});for(let e=0;e<2;e++){let t=new x(new d(190,26),new n({map:fp,transparent:!0,opacity:.16-e*.06,depthWrite:!1,side:2,fog:!1,blending:2}));t.position.set(e*26-12,44+e*9,105+e*18),t.rotation.z=.1-e*.07,G.add(t)}var pp=new Float32Array(1260);for(let e=0;e<420;e++)pp[e*3]=(B(e*9)-.5)*160,pp[e*3+1]=12+B(e*9+1)*50,pp[e*3+2]=15+B(e*9+2)*110;var mp=new ae;mp.setAttribute(`position`,new h(pp,3)),G.add(new l(mp,new e({color:0xdcecf8,size:.15,transparent:!0,opacity:.55,fog:!1})));var hp=new Float32Array(780);for(let e=0;e<260;e++)hp[e*3]=(B(e*3)-.5)*16,hp[e*3+1]=B(e*3+1)*6,hp[e*3+2]=B(e*3+2)*70-8;var gp=new ae;gp.setAttribute(`position`,new h(hp,3));var _p=new l(gp,new e({color:0xa8c8de,size:.045,transparent:!0,opacity:.4,depthWrite:!1,blending:2}));G.add(_p);var em=1100,tm=10,nm=46,rm=new Float32Array(em*6),im=new Float32Array(em),am=e=>7+Math.max(0,e)*1.05;for(let e=0;e<em;e++){let t=-6+nm*B(e*3+2)**1.55,n=(B(e*3)-.5)*am(t),r=B(e*3+1)*tm;im[e]=.3+B(e*7+1)*.2,rm.set([n,r,t,n+im[e]*.22,r+im[e],t],e*6)}var om=new ae;om.setAttribute(`position`,new h(rm,3));var sm=new c(om,new re({color:0xb9d9f2,transparent:!0,opacity:.42,depthWrite:!1}));sm.frustumCulled=!1,G.add(sm);var cm=new f(5560575,8,9,1.8);G.add(cm);var lm=sf(G,0,.018,0,.95,new n({map:_f,color:3127784,transparent:!0,opacity:.5,depthWrite:!1,blending:2})),um=[],dm=Y(512,256,e=>{e.fillStyle=`#6a7076`,e.fillRect(0,0,512,256),od(e,512,256,9e3,[`#7a8087`,`#585e64`,`#878d93`,`#4b5157`],2.4,113);for(let t=0;t<26;t++)e.fillStyle=`rgba(28,30,34,${.1+B(t)*.25})`,e.fillRect(B(t*7)*512,B(t*11)*120,3+B(t)*14,90+B(t*3)*160);e.save(),e.beginPath(),e.rect(0,84,512,74),e.clip(),e.fillStyle=`#c8cdd2`,e.fillRect(0,84,512,74),e.translate(256,121),e.rotate(-.62);for(let t=-420;t<420;t+=84)e.fillStyle=`#d96a1e`,e.fillRect(t,-160,42,320);e.restore(),od(e,512,256,2600,[`rgba(40,42,46,0.5)`,`rgba(210,214,218,0.35)`],2.6,127),e.fillStyle=`rgba(20,22,26,0.65)`,e.fillRect(0,226,512,30),e.font=`900 34px system-ui, sans-serif`,e.textAlign=`center`,e.fillStyle=`rgba(245,248,250,0.92)`,e.fillText(`⚠ DANGER`,256,56)}),fm=new u({map:dm,bumpMap:dm,bumpScale:.12,emissive:0xffffff,emissiveMap:dm,emissiveIntensity:.1,metalness:.02,roughness:.86}),pm=id(0xb85c22,.35,.55),mm=new n({color:0xffb35c,toneMapped:!1}),hm=new me(.25,0),gm=new u({color:0x9cffff,metalness:.37,roughness:.28,emissive:4056319,emissiveIntensity:1.1}),_m=new n({color:0xffa05a,transparent:!0,opacity:.54,depthWrite:!1}),eh=new te(.33,.021,6,32);function th(e){let t=new r;if(e===`barrier`){X(t,0,.36,0,1.33,.65,.58,fm),X(t,0,.71,0,1.42,.14,.66,pm),X(t,0,.7,.35,1.27,.045,.05,_d),X(t,0,.7,-.35,1.27,.045,.05,_d);for(let e of[-.55,.55])X(t,e,.3,0,.1,.57,.73,md),X(t,e,.09,0,.28,.16,.86,pm);for(let e of[-1,1])for(let n=-.46;n<=.46;n+=.31){let r=X(t,n,.34,e*.302,.12,.085,.016,_d);r.rotation.z=.52}X(t,0,.013,0,1.55,.025,1.08,_m);for(let e of[-.62,.62]){let n=new x(new et(.075,10,8),mm);n.position.set(e,.86,0),t.add(n)}t.traverse(e=>{e instanceof x&&(e.castShadow=!0)})}else{let e=new x(hm,gm);e.position.y=.9,t.add(e);let n=new x(eh,gd);n.position.y=.9,n.rotation.x=Math.PI/2,t.add(n);let r=new g(new oe({map:_f,color:5564671,transparent:!0,opacity:.85,depthWrite:!1,blending:2}));r.scale.setScalar(1.5),r.position.y=.9,t.add(r),X(t,0,.016,0,.44,.018,.44,gd)}return G.add(t),t}for(let e=0;e<40;e++){let t=e<20?`barrier`:`cell`,n=th(t);n.visible=!1,um.push({kind:t,lane:0,z:0,object:n,active:!1})}function nh(e,t,n){let r=um.find(t=>t.kind===e&&!t.active);r&&(r.active=!0,r.grazed=!1,r.lane=t,r.z=n,r.object.position.set(L[t],0,n),r.object.visible=!0)}var Q=0,rh=12;function ih(){for(;rh-H<95;){let e=Q===0?2:Q===1?1:Math.floor(B(Q*3+22)*3);if(Q===0)nh(`cell`,1,rh),nh(`barrier`,2,rh+2);else{nh(`barrier`,e,rh);let t=(e+(B(Q*8+2)>.5?1:2))%3;Q>5&&Q%4==2&&nh(`barrier`,(e+1)%3,rh),nh(`cell`,Q>5&&Q%4==2?(e+2)%3:t,rh-1.3),Q%3==1&&nh(`cell`,t,rh+1.9)}Q++,rh+=Math.max(8.5,12-Q*.025)}}var ah=[],oh=new et(.05,6,5);for(let e=0;e<90;e++){let e=new x(oh,gd);G.add(e),e.visible=!1,ah.push({o:e,v:new b,life:0})}function sh(e,t,n=22,r=1){for(let i=0;i<n;i++){let n=ah.find(e=>e.life<=0);if(!n)break;n.life=.35+B(i+W)*.35,n.o.visible=!0,n.o.position.set(e,.9,t),n.v.set((B(i+7+W)-.5)*4.4*r,B(i+2)*3*r,(B(i+9)-.5)*4.4*r)}}function ch(e,t=1.7){F(`ap-banner`).textContent=e,lu=t}function lh(e,t=`energy`){let n=document.getElementById(`ap-score-live`);if(n&&(n.textContent=e),window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){ch(e,.9);return}let r=I.getBoundingClientRect(),i=new b(Z.position.x,1.45+U,0).project(q),a=sl(r.left+(i.x*.5+.5)*r.width,96,window.innerWidth-96),o=r.top+(-i.y*.5+.5)*r.height,s=F(`ap-energy`).closest(`div`)??F(`ap-energy`),c=s.getBoundingClientRect(),l=c.left+c.width/2,u=c.top+c.height/2,d=l-a,f=u-o,p=()=>{s.classList.remove(`ap-metric-pop`),s.offsetWidth,s.classList.add(`ap-metric-pop`),window.setTimeout(()=>s.classList.remove(`ap-metric-pop`),520)},m=document.createElement(`div`);m.className=`ap-score-fly`+(t===`near`?` ap-score-near`:``),m.textContent=e,m.setAttribute(`aria-hidden`,`true`),m.style.left=a+`px`,m.style.top=o+`px`,document.body.append(m);let h=m.animate([{transform:`translate(-50%,-50%) scale(0.65) rotate(-5deg)`,opacity:0},{transform:`translate(calc(-50% + ${d*.06}px),calc(-50% - 58px)) scale(1.3) rotate(2deg)`,opacity:1,offset:.18},{transform:`translate(calc(-50% + ${d*.45}px),calc(-50% + ${f*.45-74}px)) scale(1.05) rotate(-1deg)`,opacity:1,offset:.5},{transform:`translate(calc(-50% + ${d*.85}px),calc(-50% + ${f*.85-26}px)) scale(0.85)`,opacity:1,offset:.82},{transform:`translate(calc(-50% + ${d}px),calc(-50% + ${f}px)) scale(0.4)`,opacity:0}],{duration:980,easing:`cubic-bezier(.22,.8,.3,1)`});h.onfinish=()=>{m.remove(),p()},h.oncancel=()=>m.remove();for(let e=0;e<10;e++){let n=document.createElement(`span`);n.className=`ap-score-spark`+(t===`near`?` ap-score-near`:``),n.setAttribute(`aria-hidden`,`true`);let r=(B(W*31+e*7)-.5)*56,i=(B(W*17+e*11)-.5)*30;n.style.left=a+r+`px`,n.style.top=o+i+`px`,document.body.append(n);let s=n.animate([{transform:`translate(-50%,-50%) scale(1)`,opacity:0},{transform:`translate(-50%,-90%) scale(1.25)`,opacity:1,offset:.2},{transform:`translate(calc(-50% + ${d-r}px),calc(-50% + ${f-i}px)) scale(0.25)`,opacity:0}],{duration:820+e*28,delay:e*34,easing:`cubic-bezier(.3,.7,.3,1)`,fill:`backwards`});s.onfinish=()=>n.remove(),s.oncancel=()=>n.remove()}}function uh(e){let t=document.getElementById(`ap-flash`);t&&(t.className=`ap-flash ap-flash-`+e,t.style.opacity=`1`,requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.opacity=`0`})))}function dh(){return Math.floor(H+su*10+pu)}function fh(){F(`ap-distance`).textContent=String(Math.floor(H)).padStart(4,`0`),F(`ap-energy`).textContent=String(su).padStart(2,`0`),F(`ap-best`).textContent=String(Math.max(uu,dh())).padStart(4,`0`),F(`ap-speed`).textContent=String(Math.floor((V===`ready`||V===`loading`?0:ou)*3.6)).padStart(2,`0`)+` KM/H`,I.dataset.phase=V,I.dataset.distance=String(Math.floor(H)),I.dataset.energy=String(su),I.dataset.lane=String(au),I.dataset.jumping=String(U>.05),I.dataset.score=String(dh()),z()}function ph(e){V=e,R.setPlaying(e===`running`&&!document.hidden),z(),I.dataset.phase=e,I.closest(`.ap-stage`).dataset.phase=e,al.disabled=e!==`running`&&e!==`paused`,F(`ap-view`).disabled=e!==`running`&&e!==`paused`,al.textContent=e===`paused`?`▶`:`Ⅱ`,ol.hidden=e===`running`||e===`customize`;let t=document.getElementById(`ap-rank-form`);if(t&&(t.hidden=e!==`over`,e===`over`)){_h=!1;let e=document.getElementById(`ap-rank-status`);e&&(e.textContent=``);let t=document.getElementById(`ap-rank-name`);if(t&&!t.value)try{t.value=localStorage.getItem(`anime-pilot-rank-name`)||``}catch{}}if(ml.hidden=e!==`ready`&&e!==`over`,hl.hidden=e!==`customize`,e!==`customize`&&(Z.rotation.y=0),F(`ap-phase`).textContent=e===`ready`?`STANDBY`:e===`customize`?`WORKSHOP`:e.toUpperCase(),e===`running`||e===`customize`)return;let n={ready:[`TRANSMISSION · 001`,`NEON RUN`,`도시의 마지막 신호를 따라 달리세요. 에너지 셀을 모으고 차단벽을 넘으세요.`,`출격 / START`,`방향키 / 스와이프 이동 · 탭·위 스와이프 점프`],paused:[`SIGNAL ON HOLD`,`PAUSED`,`일시정지 중입니다. 현재 기록은 유지됩니다.`,`계속 / RESUME`,`Esc 또는 P 키로 재개`],over:[`MISSION COMPLETE`,`RUN ENDED`,`거리 `+Math.floor(H)+`m · 에너지 `+su+` · 점수 `+dh(),`다시 출격 / RETRY`,`BEST = 이동 거리 + 에너지 × 10`],error:[`SIGNAL LOST`,`3D LOAD ERROR`,`3D 캐릭터를 불러오지 못했습니다. 네트워크를 확인 후 새로고침해 주세요.`,`새로고침`,`WebGL을 지원하는 브라우저를 사용해 주세요.`]}[e];if(n){if(F(`ap-kicker`).textContent=n[0],e===`ready`){let e=document.createElement(`span`);e.textContent=` RUN`,F(`ap-title`).replaceChildren(`NEON`,e)}else F(`ap-title`).textContent=n[1];F(`ap-description`).textContent=n[2],il.textContent=n[3],F(`ap-tip`).textContent=n[4],il.disabled=!1}}function mh(){su=H=0,ou=7,au=1,U=cu=0,Z.position.set(0,0,0),Q=0,rh=12,ed=_u=gu=hu=mu=pu=0,um.forEach(e=>{e.active=!1,e.object.visible=!1}),ah.forEach(e=>{e.life=0,e.o.visible=!1}),lu=0,F(`ap-banner`).textContent=``,document.querySelectorAll(`.ap-score-fly,.ap-score-spark`).forEach(e=>e.remove())}var hh={playerRank:[],recordRank:[]},gh=`player`,_h=!1;function eg(){let e=gh===`player`?hh.playerRank:hh.recordRank,t=F(`ap-rank-body`);if(t.replaceChildren(),F(`ap-rank-title`).textContent=gh===`player`?`Top 100 Players`:`Top 100 Records`,!e.length){let e=document.createElement(`tr`),n=document.createElement(`td`);e.className=`rank-empty`,n.colSpan=4,n.textContent=`아직 등록된 기록이 없습니다. 첫 기록의 주인공이 되어 보세요!`,e.append(n),t.append(e)}else e.slice(0,100).forEach((e,n)=>{let r=document.createElement(`tr`),i=document.createElement(`td`),a=document.createElement(`span`);a.className=`rank-num`,a.textContent=String(n+1),i.append(a),r.append(i);let o=[[`rank-name`,String(e.name||``)],[`rank-record`,Number(e.record||0).toLocaleString(`ko-KR`)],[`rank-date`,e.datetime?new Date(e.datetime).toLocaleDateString(`ko-KR`):``]];for(let[e,t]of o){let n=document.createElement(`td`);n.className=e,n.textContent=t,e===`rank-name`&&(n.title=t),r.append(n)}t.append(r)})}document.querySelectorAll(`[data-ap-rank]`).forEach(e=>e.addEventListener(`click`,()=>{gh=e.dataset.apRank||`player`,document.querySelectorAll(`[data-ap-rank]`).forEach(t=>t.setAttribute(`aria-pressed`,String(e===t))),eg()})),eg(),ot(at,`animepilot`).then(e=>{hh=e,eg()}).catch(()=>{}),F(`ap-rank-name`).addEventListener(`keydown`,e=>{e.key===`Enter`&&F(`ap-rank-submit`).click()}),F(`ap-rank-submit`).addEventListener(`click`,async()=>{let e=F(`ap-rank-name`),t=F(`ap-rank-status`),n=e.value.trim();if(!n){t.textContent=`이름을 입력해 주세요.`,e.focus();return}if(_h)return;if(location.origin!==`https://hiperz.github.io`){t.textContent=`Preview: 실제 랭킹에 저장하지 않습니다.`;return}let r=F(`ap-rank-submit`);r.disabled=!0;try{hh=await ot(at,`animepilot`,{isRead:!1,name:n,record:String(Math.max(1,dh()))}),_h=!0;try{localStorage.setItem(`anime-pilot-rank-name`,n)}catch{}eg(),t.textContent=`순위에 등록했습니다! 아래 순위표에서 확인하세요.`}catch{t.textContent=`등록 실패. 다시 시도해 주세요.`}finally{r.disabled=!1}});function tg(){uu=Math.max(uu,dh());try{localStorage.setItem(`anime-pilot-neon-best`,String(uu))}catch{}_u=1,uh(`hit`),sh(Z.position.x,0,34,1.5),ph(`over`),R.play(`hit`),R.play(`over`),z(),fh(),ch(`SIGNAL LOST`,2.4)}function ng(e){if(V!==`running`)return;let t=sl(au+e,0,2);t!==au&&R.play(`move`),au=t,fh()}function rg(){V===`running`&&U<.001&&(cu=5.7,U=.002,I.dataset.jumping=`true`,R.play(`jump`),z())}function ig(){eu(),V===`running`?(ph(`paused`),R.play(`pause`),z()):V===`paused`&&(ph(`running`),R.play(`ui`),z(),I.focus({preventScroll:!0}),ru())}il.addEventListener(`click`,()=>{V===`error`?location.reload():V===`paused`?ig():fu&&(eu(),mh(),ih(),ph(`running`),R.play(`start`),z(),ch(`ENERGY CELLS · COLLECT`),I.focus({preventScroll:!0}),ru(),fh())}),al.addEventListener(`click`,ig);function ag(e,t){let n=F(e),r=0;n.addEventListener(`pointerdown`,e=>{e.preventDefault(),r=performance.now(),t(),I.focus({preventScroll:!0})}),n.addEventListener(`click`,()=>{performance.now()-r<500||(t(),I.focus({preventScroll:!0}))})}ag(`ap-left`,()=>ng(-1)),ag(`ap-right`,()=>ng(1)),ag(`ap-jump`,()=>{eu(),rg()}),F(`ap-view`).addEventListener(`click`,()=>{du=(du+1)%2,F(`ap-view`).textContent=du?`WIDE`:`CHASE`,I.dataset.view=du?`wide`:`chase`,tu(),I.focus({preventScroll:!0})}),I.addEventListener(`keydown`,e=>{[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,` `,`a`,`d`,`A`,`D`,`Escape`,`p`,`P`].includes(e.key)&&e.preventDefault(),e.repeat||(V===`customize`?(e.key===`ArrowLeft`&&(fl-=.3),e.key===`ArrowRight`&&(fl+=.3),e.key===`Escape`&&iu()):(V===`running`&&eu(),(e.key===`ArrowLeft`||e.key.toLowerCase()===`a`)&&ng(-1),(e.key===`ArrowRight`||e.key.toLowerCase()===`d`)&&ng(1),(e.key===`ArrowUp`||e.key===` `)&&rg(),e.key===`ArrowDown`&&U>.05&&(cu=Math.min(cu,-9)),(e.key===`Escape`||e.key.toLowerCase()===`p`)&&ig()))}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&V===`customize`&&e.target!==I?iu():[`Escape`,`p`,`P`].includes(e.key)&&e.target!==I&&(V===`paused`||V===`running`)&&ig()});var $=null;I.addEventListener(`pointerdown`,e=>{if(V===`running`||V===`customize`){$={x:e.clientX,y:e.clientY,id:e.pointerId,yaw:fl,swiped:!1};try{I.setPointerCapture(e.pointerId)}catch{}}}),I.addEventListener(`pointermove`,e=>{if(!$||e.pointerId!==$.id)return;if(V===`customize`){fl=$.yaw+(e.clientX-$.x)*.013;return}if(V!==`running`)return;let t=e.clientX-$.x,n=e.clientY-$.y;Math.abs(t)>52&&Math.abs(t)>Math.abs(n)*1.15?(ng(t>0?1:-1),$.x=e.clientX,$.y=e.clientY,$.swiped=!0):n<-30&&Math.abs(n)>Math.abs(t)?(eu(),rg(),$.x=e.clientX,$.y=e.clientY,$.swiped=!0):n>34&&Math.abs(n)>Math.abs(t)&&(U>.05&&(cu=Math.min(cu,-9)),$.x=e.clientX,$.y=e.clientY,$.swiped=!0)}),I.addEventListener(`pointerup`,e=>{if(!$||e.pointerId!==$.id)return;let t=e.clientX-$.x,n=e.clientY-$.y,r=$.swiped;$=null,V!==`running`||r||(eu(),Math.abs(t)>24&&Math.abs(t)>Math.abs(n)?ng(t>0?1:-1):(n<-20||Math.abs(t)<18&&Math.abs(n)<18)&&rg())}),I.addEventListener(`pointercancel`,()=>{$=null}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&V===`running`&&ph(`paused`)});function og(){let e=I.getBoundingClientRect();K.setSize(Math.max(1,e.width),Math.max(1,e.height),!1),q.aspect=e.width/Math.max(1,e.height),q.updateProjectionMatrix()}new ResizeObserver(og).observe(I),og();var sg=new b,cg=new b,lg=new b(0,1,0);function ug(e){if(W+=e,V===`running`){H+=ou*e,ou=Math.min(15,7+H*.017),ih(),Z.position.x+=(L[au]-Z.position.x)*Math.min(1,e*10),(U>0||cu>0)&&(cu-=15.5*e,(U=Math.max(0,U+cu*e))||(cu=0,td&&(ed=1,R.play(`land`),sh(Z.position.x,.2,12,.55)))),td=U>.05,hu>0&&(hu-=e)<=0&&(mu=0),H>=(gu+1)*250&&(gu++,R.play(`milestone`),ch(gu*250+`M · SIGNAL STRONG`,1.6)),Z.position.y=U;for(let t of um){if(!t.active)continue;let n=t.z-H;if(t.object.position.z=n,t.kind===`cell`){t.object.children[0].rotation.y+=e*2.4,t.object.children[0].position.y=.88+.11*Math.sin(W*3+t.z);let r=t.object.children[2];if(r&&(r.position.y=t.object.children[0].position.y,r.scale.setScalar(1.45+.3*Math.sin(W*4+t.z))),Math.abs(n)<.52&&Math.abs(Z.position.x-L[t.lane])<.62&&Math.abs(U-.08)<.85){t.active=!1,t.object.visible=!1,su++,mu=hu>0?mu+1:1,hu=4;let e=10+(mu-1)*5;pu+=e-10,R.play(`collect`),sh(L[t.lane],n,26,1.1),uh(`collect`),lh(mu>1?`COMBO ×`+mu+`  +`+e:`+`+e);continue}}else if(Math.abs(n)<.44&&Math.abs(Z.position.x-L[t.lane])<.85&&U<.76){tg();break}else n<-.5&&n>-.9&&Math.abs(Z.position.x-L[t.lane])>=.85&&Math.abs(Z.position.x-L[t.lane])<1.85&&U<.76&&!t.grazed&&(t.grazed=!0,pu+=15,R.play(`near`),lh(`NEAR MISS +15`,`near`));n<-12&&(t.active=!1,t.object.visible=!1)}for(let t of ah)t.life<=0||(t.life-=e,t.o.position.addScaledVector(t.v,e),t.v.y-=3*e,t.o.visible=t.life>0,t.o.scale.setScalar(Math.max(.1,t.life*2)));lu>0&&(lu-=e)<=0&&(F(`ap-banner`).textContent=``),fh()}let t=q.aspect>1.25;V===`customize`?(pl?(cg.set(.12,1.61,.96),sg.set(0,1.55,0)):(cg.set(.65,1.3,3.55),sg.set(0,.97,0)),Z.rotation.y+=(fl-Z.rotation.y)*Math.min(1,e*9),I.dataset.previewYaw=String(Math.round(Z.rotation.y*100)/100)):V===`ready`||V===`loading`||V===`error`?(cg.set(t?1.65:1.7,1.35,t?2.65:4.15),sg.set(t?-.78:-.05,t?.94:.13,0)):du?(cg.set(Z.position.x*.37,4.05,-6.1),sg.set(Z.position.x*.32,.35,5.4)):(cg.set(Z.position.x*.46+.62,2.75,-4.45),sg.set(Z.position.x*.34,.12,4)),q.position.lerp(cg,Math.min(1,e*6)),lg.lerp(sg,Math.min(1,e*6)),q.lookAt(lg);for(let e=0;e<rp.length;e++)rp[e].position.z=((e*ip-H+24)%192+192)%192-24;if(ff.position.x=Z.position.x,ff.scale.setScalar(1+U*.45),pf){let t=V===`running`?sl((L[au]-Z.position.x)*.27,-.34,.34):0;Z.rotation.z+=(t-Z.rotation.z)*Math.min(1,e*9),pf.update(V===`paused`||V===`over`?0:e,V===`running`?U>.05?`jump`:ou>10?`sprint`:`run`:`idle`,t,q)}mm.color.setScalar(0).offsetHSL(.08,1,.45+.3*Math.sin(W*7)),_p.position.y=Math.sin(W*.6)*.25;{let t=e*(V===`running`?10.5:8),n=e*(V===`running`?ou*.85:.6);for(let e=0;e<em;e++){let r=e*6,i=rm[r+1]-t;i<0&&(i+=tm);let a=rm[r+2]-n;a<-6&&(a+=nm,rm[r]=(B(e*13+W)-.5)*am(a)),rm[r+1]=i,rm[r+2]=a,rm[r+3]=rm[r]+im[e]*.22,rm[r+4]=i+im[e],rm[r+5]=a}om.attributes.position.needsUpdate=!0}cm.position.set(Z.position.x,1.5+U,-.6),lm.position.x=Z.position.x,lm.material.opacity=.42-Math.min(.3,U*.22);let n=V===`running`?43+Math.max(0,ou-7)*1.15:43;Math.abs(q.fov-n)>.05&&(q.fov+=(n-q.fov)*Math.min(1,e*4),q.updateProjectionMatrix()),ed=Math.max(0,ed-e*5),_u=Math.max(0,_u-e*2.2),(ed>0||_u>0)&&(q.position.y-=ed*.09,q.position.x+=(B(W*91)-.5)*_u*.22,q.position.y+=(B(W*57)-.5)*_u*.18),q.rotation.z+=sl((L[au]-Z.position.x)*.035,-.05,.05);let r=document.getElementById(`ap-speedlines`);r&&(r.style.opacity=V===`running`&&ou>10.5?String(Math.min(.75,(ou-10.5)*.16)):`0`),K.render(G,q)}q.position.set(2.8,1.65,4.6),q.lookAt(0,1,0);var dg=performance.now();K.setAnimationLoop(e=>{let t=sl((e-dg)/1e3,.001,.05);dg=e,ug(t)}),z(),async function(e){let t=await fetch(e+`pilot.glb.gz`);if(!t.ok)throw Error(`Could not download the pilot model: `+t.status);let n=new Uint8Array(await t.arrayBuffer()),r=n[0]===103&&n[1]===108?n:typeof DecompressionStream<`u`?new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()):tt(n),i=await new ce().parseAsync(r.slice().buffer,e),a=i.scene;a.updateMatrixWorld(!0);let o=e=>{let t=a.getObjectByName(e);if(!t)throw Error(`Missing anime-pilot rig joint: `+e);return t},c=(e,t,n,r)=>({a:o(e),b:o(t),r:n,tip:r}),l=e=>{let t=[];return a.traverse(n=>{n instanceof ue&&n.name.startsWith(e)&&n.name.endsWith(`_0`)&&t.push(n.name.slice(0,-2))}),t},{face:u,meshes:d}=da(a,e),f=mc(d),m=new ha(a),h=[`hair7`,`hair8`],g=new lc(a,[{chains:l(`coat`),stiff:15,loose:9,damping:.5,air:1.15,inertia:.29,weight:5,limit:.19,clear:.026,open:!0,inside:[c(`thigh_l`,`calf_l`,.08,.062),c(`thigh_r`,`calf_r`,.08,.062),c(`calf_l`,`foot_l`,.066,.059),c(`calf_r`,`foot_r`,.066,.059)]},{chains:l(`hair`).filter(e=>!h.includes(e)),stiff:17,loose:9,damping:.6,air:1.35,inertia:.32,weight:18,limit:.26,guide:{depth:[-.142,-.196,-.176,-.148]}},{chains:h,stiff:25,loose:15,damping:.68,air:.78,inertia:.15,weight:6,limit:.19,lies:{on:o(`Torso`),hold:[.15,.7,1,1],loose:[.014,.008,.006,.006],aside:[.03,.022,.018,.018]}}],o(`spine_03`)),ee=new p(a),te=Object.fromEntries(Object.entries({idle:`Idle_Loop`,run:`Run_Loop`,sprint:`Sprint_Loop`,jump:`Jump_Loop`}).map(([e,t])=>{let n=i.animations.find(e=>e.name===t);if(!n)throw Error(`Missing upstream animation: `+t);return[e,ee.clipAction(n)]})),_=`idle`,v=0,y=new b,ne=new b;te.idle.play();let re=o(`pelvis`);return{model:a,setAppearance:f,update(e,t,n,r){e=s.clamp(e,0,.05),v+=e,t!==_&&(te[_].fadeOut(.17),te[t].reset().fadeIn(.17).play(),_=t),ee.update(e),a.updateMatrixWorld(!0),m.update();let i=t===`idle`?0:t===`sprint`?5.8:4.1;ne.z=s.damp(ne.z,i,6,e),ne.x=s.damp(ne.x,n*1.5,6,e),g.update(re.getWorldPosition(y),ne,0,v,e),a.updateMatrixWorld(!0),u.update(r,e),function(e){hi.uPixel.value=2*Math.tan(e.fov*Math.PI/360)/1080}(r)}}}(new URL(`/games/anime-pilot/`,location.origin).href).then(e=>{pf=e,e.model.traverse(e=>{e instanceof x&&(e.castShadow=!0)}),Z.add(e.model),nu(!1),fu=!0,ph(`ready`),fh()}).catch(e=>{console.error(`Anime Pilot model loading failed`,e),ph(`error`)});