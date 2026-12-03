import{wr as st}from"./chunk-ZNG1RXLk.js";var i={sm:640,md:768,lg:1024};var c=new Map;function m(e){let t=c.get(e);if(t)return t;let n=typeof matchMedia==`function`?matchMedia(`(max-width: ${i[e]-1}px)`):null,o=st(!!n?.matches);n?.addEventListener(`change`,d=>o.set(d.matches));let s=o.asReadonly();return c.set(e,s),s}export{m as n,i as t};
//# debugId=a8a57fb9-efe1-513f-86c1-1e0f96b20c7f
