// npm install --no-save @babel/standalone@7.23.2
// node build-storefront.cjs
const fs=require('node:fs'),crypto=require('node:crypto'),babel=require('@babel/standalone');
const jsx=fs.readFileSync('storefront.jsx','utf8');
const code=babel.transform(jsx,{presets:['react'],comments:false,compact:true}).code;
const hash=crypto.createHash('sha256').update(code).digest('hex').slice(0,16);
const html=fs.readFileSync('index.html','utf8');
if(!html.includes('/storefront.js?v='))throw Error('Missing storefront script tag');
fs.writeFileSync('storefront.js',code);
fs.writeFileSync('index.html',html.replace(/storefront\.js\?v=[a-f0-9]+/g,'storefront.js?v='+hash));
