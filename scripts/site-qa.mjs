import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

const base = process.env.BASE_URL || 'http://127.0.0.1:4321';
const routes = ['/', '/experience/', '/projects/', '/skills/', '/resume/', '/contact/', '/manufacturing-engineering/', '/manufacturing-automation/', '/semiconductor-equipment/', '/medical-device-engineering/'];
const widths = [320, 360, 390, 768, 1024, 1440];
const output = process.env.QA_OUTPUT || 'qa-results';
await mkdir(output, {recursive:true});
const browser = await chromium.launch({headless:true});
const errors = [];
const tested = [];
try {
  for (const width of widths) {
    const context = await browser.newContext({viewport:{width,height:width < 600 ? 844 : 900}, deviceScaleFactor:1, isMobile:width < 600, hasTouch:width < 600});
    const page = await context.newPage();
    let runtime = [];
    page.on('pageerror', e => runtime.push(e.message));
    for (const route of routes) {
      runtime = [];
      const key = (route.replaceAll('/','-').replace(/^-|-$/g,'') || 'home') + '-' + width;
      try {
        const response = await page.goto(new URL(route,base).href,{waitUntil:'networkidle',timeout:30000});
        assert.ok(response?.ok(), 'HTTP ' + response?.status());
        assert.equal(await page.locator('h1').count(),1,'Expected one H1');
        assert.ok((await page.locator('h1').innerText()).trim(),'Empty H1');
        assert.ok((await page.title()).includes('Teja K G'),'Missing page title');
        assert.equal(await page.locator('main').count(),1,'Missing main landmark');
        assert.ok(await page.locator('meta[name=description]').getAttribute('content'),'Missing description');
        assert.ok((await page.locator('link[rel=canonical]').getAttribute('href')).startsWith('https://teja.gowlla.in/'),'Incorrect canonical');
        const metrics = await page.evaluate(() => ({
          viewport:document.documentElement.clientWidth,
          scroll:document.documentElement.scrollWidth,
          body:document.body.scrollWidth,
          broken:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src),
          h1:document.querySelector('h1').getBoundingClientRect().width
        }));
        assert.ok(metrics.scroll <= metrics.viewport+1 && metrics.body <= metrics.viewport+1, 'Horizontal overflow: '+JSON.stringify(metrics));
        assert.equal(metrics.broken.length,0,'Broken images: '+metrics.broken.join(', '));
        assert.ok(metrics.h1 <= metrics.viewport,'Heading overflow');
        assert.equal(runtime.length,0,'Runtime error: '+runtime.join('; '));
        if(width < 850){
          const menu=page.locator('.mobile-nav');
          assert.ok(await menu.locator('summary').isVisible(),'Mobile menu missing');
          await menu.locator('summary').click();
          assert.ok(await menu.getByRole('link',{name:'Experience',exact:true}).isVisible(),'Mobile menu link inaccessible');
          assert.equal(await menu.locator('nav a').count(),6);
          await page.keyboard.press('Escape');
          assert.equal(await menu.getAttribute('open'),null,'Escape did not close mobile menu');
        }else{
          assert.ok(await page.locator('.desktop-nav').isVisible(),'Desktop navigation missing');
        }
        if(width===390||width===1440){
          await page.screenshot({path:output+'/'+key+'.png',fullPage:true,animations:'disabled'});
          const accessibility=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
          const violations=accessibility.violations.map(v=>v.id+': '+v.nodes.map(n=>n.target.join(' ')).join(', '));
          assert.equal(violations.length,0,'Accessibility: '+violations.join('; '));
        }
        if(width===390 && ['/','/experience/','/resume/','/projects/'].includes(route)){
          const copy = await page.locator('main').innerText();
          assert.match(copy,/mammography/i);
          assert.doesNotMatch(copy,/commissioning|deferred assembly|shipment/i);
          if(route==='/experience/' || route==='/resume/'){
            assert.match(copy,/mobile X-ray subsystem/i);
            assert.match(copy,/software tests/i);
          }
        }
        if(width===390 && route==='/projects/'){
          const tilt = page.locator('#upper-angle');
          await tilt.fill('3');
          assert.match(await page.locator('output[for="upper-angle"]').innerText(),/Parallel in this view/);
          await tilt.fill('-6');
          assert.equal(await page.locator('output[for="upper-angle"]').innerText(),'9° difference');
          const negotiation = await page.locator('#supplier-negotiation').innerText();
          assert.match(negotiation, /purchase order for prototypes/i);
          assert.match(negotiation, /production contract is still pending/i);
          assert.match(await page.locator('#npi-tracker').innerText(), /rollout is still under discussion/i);
          assert.match(await page.locator('#mobile-xray-transition').innerText(), /supplier.*India|Indian supplier/i);
          assert.match(await page.locator('#mammography-verification').innerText(), /continued implementation after I moved/i);
        }
        if(width===390){
          const copy = await page.locator('main').innerText();
          if(route==='/experience/'){
            assert.equal(await page.locator('#recognition article').count(),4);
            assert.match(copy,/Spot Award/);
          }
          if(route==='/skills/' || route==='/resume/'){
            assert.match(copy,/Google Project Management Professional Certificate/);
            assert.match(copy,/Lean Six Sigma Yellow Belt/);
          }
          assert.doesNotMatch(copy,/DELMIA|50%|30%|test cycles|assembly simulation|sub-micron/i);
          if(route==='/experience/' || route==='/resume/'){
            assert.match(copy,/Dec 2024 – Mar 2025/);
            assert.match(copy,/Apr 2025 – Aug 2026/);
            assert.doesNotMatch(copy,/Oct 2024 – Mar 2025/);
            for (const [id, title, dates] of [
              ['senior-manufacturing','Senior Manufacturing Engineer','Apr 2024 – Oct 2024'],
              ['manufacturing-ii','Manufacturing Engineer II','Apr 2023 – Mar 2024'],
              ['manufacturing-1','Manufacturing Engineer','Aug 2021 – Mar 2023'],
              ['internship','Engineering Intern','Mar 2021 – Aug 2021']
            ]){
              assert.equal(await page.locator('#'+id+' dt').innerText(),title);
              assert.equal(await page.locator('#'+id+' dd').innerText(),dates);
            }
          }
          if(route==='/projects/'){
            const fixture = await page.locator('#imu-fixture').innerText();
            assert.match(fixture,/alignment time by about 90%/i);
            assert.match(fixture,/parallel/i);
          }
        }
        if(width===390 && route==='/experience/'){
          assert.ok((await page.locator('main').innerText()).includes('1 September 2026'),'Exact start date missing');
          assert.ok((await page.locator('main').innerText()).includes('Aug 2026'),'Previous role end date missing');
        }
        if(width===390 && (route==='/' || route==='/resume/' || route==='/experience/')){
          const copy = await page.locator('main').innerText();
          assert.ok(copy.includes('India and China'), 'Portfolio scope missing');
          assert.ok(copy.includes('US, Europe, India and China'), 'Supplier regions missing');
          assert.match(copy,/contract execution/i);
          if(route==='/'){
            assert.match(copy,/should-cost/i);
            assert.equal(await page.locator('main a[href="/projects/#supplier-negotiation"]').count(),1);
          }else{
            assert.match(copy,/business cases/i);
            assert.match(copy,/Smartsheet/i);
          }
        }
        if(width===390 && (route==='/' || route==='/resume/' || route==='/contact/')){
          const [download] = await Promise.all([
            page.waitForEvent('download', {timeout:15000}),
            page.locator('main a[download]').click()
          ]);
          assert.equal(download.suggestedFilename(),'Teja-K-G-Resume.pdf');
          assert.equal(await download.failure(),null, 'Resume download failed');
        }
        if(width===390 && route==='/resume/'){
          await page.evaluate(()=>{window.print=()=>{document.documentElement.dataset.printCalled='yes'}});
          await page.getByRole('button',{name:'Print / save as PDF'}).click();
          assert.equal(await page.locator('html').getAttribute('data-print-called'),'yes','Print action failed');
        }
        tested.push(key);
      }catch(e){errors.push(key+': '+e.message); console.error(errors.at(-1));}
    }
    await context.close();
  }
  const context=await browser.newContext();
  const page=await context.newPage();
  const links=new Set();
  for(const route of routes){
    await page.goto(new URL(route,base).href,{waitUntil:'domcontentloaded'});
    for(const href of await page.locator('a[href]').evaluateAll(as=>as.map(a=>a.getAttribute('href')))){
      if(href.startsWith('/')&&!href.startsWith('//'))links.add(href);
    }
  }
  for(const href of links){
    try{
      const url=new URL(href,base);
      const target=new URL(url); target.hash='';
      if (target.pathname.endsWith('.pdf')) {
        const file = await context.request.get(target.href);
        assert.ok(file.ok(), 'PDF status ' + file.status());
        assert.match(file.headers()['content-type'], /application\/pdf/i);
        assert.equal((await file.body()).subarray(0,5).toString(), '%PDF-', 'Invalid PDF');
        continue;
      }
      await page.goto('about:blank');
      const response=await page.goto(target.href,{waitUntil:'domcontentloaded'});
      assert.ok(response?.ok(),'HTTP '+response?.status());
      if(url.hash)assert.ok(await page.evaluate(id=>!!document.getElementById(id),decodeURIComponent(url.hash.slice(1))),'Missing fragment');
    }catch(e){errors.push('Link '+href+': '+e.message);}
  }
  console.log('Checked '+tested.length+'/'+(widths.length*routes.length)+' page/viewport combinations and '+links.size+' internal links.');
}finally{await browser.close();}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
