// Test-only data. Never imported by the application or production seed.
import { shippedCatalog } from '../validate-admin.mjs';
export const testCatalog = { ...structuredClone(shippedCatalog),
 categories: [{id:'test-category',name:'Test category',blurb:'Test category description',icon:'gift',order:1},{id:'other-category',name:'Other category',blurb:'Other description',icon:'play',order:2}],
 products: [0,1,2].map((i)=>({id:'test-product-'+i,slug:'test-product-'+i,name:'Test product '+i,nameEn:'Test '+i,category:i===1?'other-category':'test-category',shortDesc:'Test summary',description:'Test description',fulfillment:'instant',deliveryEta:'Test delivery',active:i<2,featured:i===0,variants:[{id:'test-variant-'+i,label:'Test option',usd:5+i,stock:'in'}]})),
 rate:{usdToSyp:110,roundTo:10,updatedAt:'2026-11-18',note:'Test rate'},
 faq:[{id:'test-faq-1',q:'Test question?',a:'Test answer.',group:'orders',active:true},{id:'test-faq-2',q:'Other question?',a:'Other answer.',group:'delivery',active:false}]
};
