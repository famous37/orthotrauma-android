const {chromium}=require('playwright-core');
const path=require('node:path'), {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const url=pathToFileURL(path.resolve('browser/OrthoTrauma-1.3.0-offline.html')).href;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',headless:true});
 try{
 for (const locale of ['uk-UA','en-US']){
  const page=await browser.newPage({locale,offline:true,hasTouch:true,isMobile:true});
  page.setDefaultTimeout(4000);
  await page.goto(url);
  await page.waitForSelector('main input[type=search]');
  for(const [width,height] of [[320,650],[412,870],[844,390],[768,1024],[1280,810]]){
   await page.setViewportSize({width,height});
   await page.evaluate(()=>{location.hash='settings'});
   await page.waitForSelector('input[type=range]');
   await page.locator('input[type=range]').press('End');
   const theme=width===412?'amoled':width===844?'dark':'light';
   await page.check('.theme-choices input[value="'+theme+'"]');
   assert.equal(await page.locator('input[type=range]').inputValue(),'130');
   for (const route of ['home','atlas','atlas/garden','atlas/gartland','duty','exam','calculators','library','saved','settings']){
    await page.evaluate(route=>new Promise(resolve=>{addEventListener('hashchange',()=>requestAnimationFrame(()=>resolve()),{once:true});location.hash=route}),route);
    const data=await page.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.documentElement.style.fontSize,document.querySelector('main h1').textContent]);
    assert.ok(data[0]<=1,JSON.stringify([locale,width,route,data]));
    if(['home','atlas','atlas/garden'].includes(route) && [320,412,1280].includes(width))await page.screenshot({path:'screens/scaled-'+locale+'-'+width+'-'+route.replaceAll('/','-')+'.png'});
   }
   console.log('PASS',locale,width,height,'10 routes font',await page.locator('input[type=range]').inputValue());
  }
  await page.close();
 }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
