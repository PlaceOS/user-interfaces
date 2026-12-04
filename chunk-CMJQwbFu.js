import{n as m$1,t as l}from"./chunk-DzscigDP.js";import{$ as Ie,Ai as wt,Bi as y,Ir as m$2,Kn as aM,Mi as x,Mr as ku,_ as Ba,_i as uM,_t as Le,xn as XE}from"./chunk-BJc6Mrxa.js";function O(n){n||(n=y(Ie));let e=new x(t=>{if(n.destroyed){t.next();return}return n.onDestroy(t.next.bind(t))});return t=>t.pipe(XE(e))}var m=class{source;destroyed=!1;destroyRef=y(Ie);constructor(e){this.source=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}subscribe(e){if(this.destroyed)throw new m$2(953,!1);let t=this.source.pipe(O(this.destroyRef)).subscribe({next:s=>e(s)});return{unsubscribe:()=>t.unsubscribe()}}};function P(n,e){return new m(n)}function V(n){let e=aM(n);return new x(t=>{let s=e?.onDestroy(()=>t.complete()),i=n.subscribe(r=>t.next(r));return()=>{i.unsubscribe(),s?.()}})}function W(n,e){let s=!e?.manualCleanup?e?.injector?.get(Ie)??y(Ie):null,i=S(e?.equal),r;e?.requireSync?r=wt({kind:0},{equal:i}):r=wt({kind:1,value:e?.initialValue},{equal:i});let a,u=n.subscribe({next:o=>r.set({kind:1,value:o}),error:o=>{r.set({kind:2,error:o}),a?.()},complete:()=>{a?.()}});if(e?.requireSync&&r().kind===0)throw new m$2(601,!1);return a=s?.onDestroy(u.unsubscribe.bind(u)),Le(()=>{let o=r();switch(o.kind){case 1:return o.value;case 2:throw o.error;case 0:throw new m$2(601,!1)}},{equal:e?.equal})}function S(n=Object.is){return(e,t)=>e.kind===1&&t.kind===1&&n(e.value,t.value)}function z(n){return uM(m$1(l({},n),{loader:void 0,stream:e=>{let t,s=!1,i=wt({value:void 0}),{resolve:r,promise:a}=ku(),u=!1;function o(){u||(u=!0,r(i))}let b=()=>{s=!0,t?.unsubscribe(),e.abortSignal.removeEventListener(`abort`,b),o()};e.abortSignal.addEventListener(`abort`,b);function g(d){i.set(d),o()}let y=n.stream;if(y===void 0)throw new m$2(990,!1);return t=y(e).subscribe({next:d=>g({value:d}),error:d=>{g({error:Ba(d)}),e.abortSignal.removeEventListener(`abort`,b)},complete:()=>{u||g({error:new m$2(-991,!1)}),e.abortSignal.removeEventListener(`abort`,b)}}),s&&t.unsubscribe(),u?i:a}}))}
/*! Bundled license information:

@angular/core/fesm2022/rxjs-interop.mjs:
(**
* @license Angular v22.1.5
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*)
*/
export{z as i,V as n,W as r,P as t};
;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="868e0c3e-f105-511f-9a8a-fb0813df1bad")}catch(e){}}();
//# debugId=868e0c3e-f105-511f-9a8a-fb0813df1bad
//# sourceMappingURL=chunk-CMJQwbFu.js.map