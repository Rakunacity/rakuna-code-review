from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
 p=b.new_page()
 p.set_default_timeout(3000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(Path('.github/skills/rakuna-frontend-code-review/assets/configure.html').resolve().as_uri())
 assert p.locator('main article').count()==28
 assert p.is_checked('#telemetry') and p.is_checked('#dependencies')
 assert not p.is_checked('#nextjs') and p.locator('main strong').count()>0
 p.select_option('#accessibility >> xpath=ancestor::article/select','replace')
 p.fill('input[aria-label="Accessibility skill"]','team-ada')
 p.select_option('#naming >> xpath=ancestor::article/select','extend')
 p.fill('#naming >> xpath=ancestor::article/input','team-naming')
 p.check('[aria-label="Naming requires independent review"]')
 assert p.is_hidden('[aria-label="React requires independent review"]')
 p.click('#add')
 p.check('[aria-label="Reviewer 1 requires independent review"]')
 p.locator('#custom input[type=text]').first.fill('spring')
 p.locator('#custom input[type=text]').last.fill('spring-review/SKILL.md')
 p.locator('#custom input[type=text]').first.fill('react')
 p.click('#prepare')
 assert p.is_hidden('#handoff')
 p.locator('#custom input[type=text]').first.fill('spring')
 p.click('#prepare')
 cmd=p.input_value('#command')
 prefix,data=cmd.split('\n',1)
 assert prefix=='/rakuna-frontend-code-review configure import'
 obj=json.loads(data)
 assert obj['custom'][0]['when']==['**/*.java']
 assert obj['format']=='review-selection-v5' and len(obj['checks'])==28
 assert obj['checks']['telemetry']['mode']=='auto' and obj['checks']['dependencies']['mode']=='auto'
 assert obj['checks']['accessibility']['mode']=='replace' and obj['checks']['naming']['mode']=='extend'
 with p.expect_download() as dl:p.click('#save')
 assert json.loads(dl.value.path().read_text())==obj
 p.reload()
 p.set_input_files('#file',dl.value.path())
 p.wait_for_function("document.querySelector('#custom article')!==null")
 assert p.input_value('input[aria-label="Accessibility skill"]')=='team-ada'
 p.click('#prepare')
 assert p.input_value('#command')==cmd
 p.check('#nextjs')
 assert p.is_hidden('#handoff')
 assert obj['custom'][0]['requireIndependent'] is True
 assert obj['checks']['naming']['requireIndependent'] is True
 assert p.is_checked('[aria-label="Naming requires independent review"]')
 p.uncheck('#nextjs')
 p.locator('summary').first.click()
 def paste(candidate):
  p.fill('#paste',json.dumps(candidate))
  p.click('#apply')
 for target,key,value in [
     ('accessibility','skill',' '),('naming','skill',''),
     ('naming','requireIndependent','true'),('custom','id','naming'),
     ('custom','requireIndependent',1),('consumers','mode','explicit')]:
  broken=json.loads(data)
  broken['checks']['react']['mode']='off'
  row=broken['custom'][0] if target=='custom' else broken['consumers'] if target=='consumers' else broken['checks'][target]
  row[key]=value
  paste(broken)
  assert 'Invalid' in p.inner_text('#message'),(target,key)
  p.click('#prepare')
  assert p.input_value('#command')==cmd
 legacy=json.loads(data)
 legacy['format']='review-selection-v4'
 del legacy['checks']['telemetry'],legacy['checks']['dependencies']
 paste(legacy)
 p.click('#prepare')
 assert p.input_value('#command')==cmd
 partial=json.loads(data)
 del partial['custom'],partial['checks']['naming']['requireIndependent']
 paste(partial)
 p.click('#prepare')
 assert p.input_value('#command')==cmd
 p.uncheck('[aria-label="Naming requires independent review"]')
 p.click('#prepare')
 assert json.loads(p.input_value('#command').split('\n',1)[1])['checks']['naming']['requireIndependent'] is False
 p.set_viewport_size({'width':390,'height':844})
 assert p.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
 assert not errors,errors
 print('Chromium picker, replace, extend, Java, message, roundtrip, stale state, independence, six invalid imports, v4 migration, partial import and mobile width OK')
 b.close()
