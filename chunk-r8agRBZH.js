import{Tr as st}from"./chunk-EPxeqXlN.js";var i={sm:640,md:768,lg:1024};var c=new Map;function m(e){let t=c.get(e);if(t)return t;let n=typeof matchMedia==`function`?matchMedia(`(max-width: ${i[e]-1}px)`):null,o=st(!!n?.matches);n?.addEventListener(`change`,d=>o.set(d.matches));let s=o.asReadonly();return c.set(e,s),s}export{m as n,i as t};
//# debugId=858b4d17-c1c5-5074-bd98-50988eda8767
