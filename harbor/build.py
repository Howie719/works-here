"""Assemble the immersive edition. Game state stays compatible with prior ledgers."""
from pathlib import Path
import base64, re
d=Path(__file__).resolve().parent
root=d.parent
def old(f): return (root/'src'/f).read_text()
def new(f): return (d/'src'/f).read_text()
def inline(m):
    p=root/m[1]
    mime={'.woff':'font/woff','.webp':'image/webp','.ttf':'font/ttf','.svg':'image/svg+xml'}[p.suffix]
    return 'data:'+mime+';base64,'+base64.b64encode(p.read_bytes()).decode()
def edit(text,a,b):
    assert text.count(a)==1,(a,text.count(a))
    return text.replace(a,b)
def cut(code,start,end,new=''):
    i=code.index(start)
    return code[:i]+new+code[code.index(end,i):]
def js(f):
    code=old(f+'.js')
    if f=='ui':
        code=edit(code,"const build='1.0.1'","const build='3.4.0 / One Ferry Late'")
        code=cut(code,'function wrap(){','function ending()',new('shift.js')+'\n')
        code=cut(code,'function scene(','function counterNote(')
        code=cut(code,'function timeRail(','function badge(')
        code=cut(code,'function firstNight(','function brief(')
        code=code[:code.index(" $('#main').innerHTML=")]+" drawPort(v,panel,focus)\n}"
        code=code.replace('firstNight()','firstShift()').replace("return action('edit','Borrow a rule')","return action('learn','Try Mei’s slip')")
        code=edit(code,"const list=['min','leung'].sort","const list=(priority==='leung'?['leung','min']:['min','leung']).sort")
    if f=='circulation':
        code=edit(code," branch=a", " priority=resume&&JSON.parse(safeStorage.get(key))?.firstInLine==='leung'?'leung':'min'\n branch=a")
        code=edit(code,"for(const selector of ['#main'", """page.querySelector('#harbor canvas')?.remove()
 for (const section of ['#whActivity','#salt','#toQuay','#whOff']) page.querySelector(section)?.remove()
 page.querySelector('body').removeAttribute('class')
 for(const k of ['data-focus','data-place','data-filled','data-renderer','class'])page.querySelector('#harbor').removeAttribute(k)
 page.querySelector('.lens').hidden=true
 for(const selector of ['.pins','.lens','#clockRail','#main'""")
    if f=='dialogs':
        code=edit(code, "dialog('ledger','Shift ledger',row(", "dialog('ledger','Shift ledger',row((!passage?doorButton():'')+")
        code=code.replace('Back to desk','Back to the pier')
        code=edit(code,'Salt Pier, its people','Original three-dimensional models and print shaders. Three.js r160 (MIT). Salt Pier, its people')
        code=edit(code,'Salt Pier Cut was drawn for Works Here. Newsreader, Libre Franklin, IBM Plex Mono and Kalam are included under the SIL Open Font License, with notices inside the HTML.', 'Pier Voice and Salt Pier Cut were drawn for Works Here. Wharf Text and Mono adapt Libre Franklin and IBM Plex Mono. Shore Serif and Sans subset Noto CJK HK. SIL Open Font License inside the HTML.')
        code=cut(code,'function handover(){','function startEdit(',new('handover.js')+'\n')
        code=edit(code, 'It’s closing time at Salt Pier. Vendors need somewhere cold until the morning boats arrive. You look after the market’s booking page.', 'Keep the food cold until morning. Tap an object or its name. The clock waits for you.')
        code=edit(code,'Read the requests.</b> You have one market door. The station is eight minutes away and only a linked page can use it.', 'Look around the stall.</b> The book and the printer both have paper. Try things on scrap before taking a real order.')
        code=edit(code,'Borrow, test, publish.</b> Make a working page from rules used up and down the pier. Reading and testing cost no time. Publishing takes a minute.', 'Try it first.</b> Testing is free. Use this part to make the change real. Orange marks show how many minutes the top choice takes.')
        code=edit(code,'Work the counter.</b> A paper number is a promise to check. A confirmed order takes a door. Each door fits one order.', 'Record, check, lock.</b> A paper number gets you a check. Only a lock takes a space. One box per door.')
        code=edit(code,'The cart at the front can be booked on the later boat. Check the sailing marks before loading.', 'Read the two flags. The sun is Ah Min’s boat. The wave is Mr Leung’s. The first cart in line may sail last.')
        code=edit(code,'Each desk prints its own numbers. A repeated message and a second customer can look alike.', 'Tap two matching slips, or drag one onto its twin. Match both the mark and the number. Practising costs no time.')
        code=cut(code,'  const a=Ledger.trial(s,draft)',' }else{\n  if(equal(draft', '  firstTest()\n')
        code=code.replace("""(advance?row(action('read','Edit tonight’s page')):'')""","""(advance?row(action('paperPatch','Keep the paper check')+btn('read','Choose other rules','secondary')):'')""")
        code=code.replace('The city copied the number. The promise on M-017 still needs a person, unless Ah Min agrees to a change.', 'Keep the city’s two lockers and borrow Yan’s check back. M-017 has no code.')
        code=code.replace("priority='leung'","priority='min'")
        code=code.replace("dialog('menu','Game menu','<div class=\"menuList\">'","""dialog('menu','Works Here','<p class="guideIntro">'+titles[passage?.chapter||1]+' · '+(passage?Passage.view(passage).location:'Salt Pier Night Market')+'</p><div class="menuList"><button class="menuBtn" data-where="map">Walking controls'+brush('eye',19)+'</button>'+(document.fullscreenEnabled?'<button class="menuBtn" data-where="full">'+(document.fullscreenElement?'Leave full screen':'Full screen')+brush('full',19)+'</button>':'')+""".rstrip('+'))
        code=code.replace('Market first. No amendments or callbacks.', 'Nearest free door first. No changes or callbacks.')
        code=edit(code,"+(advance?action('read','Edit tonight’s page'):'')","")
        code=edit(code,'Choose a starting page, then borrow individual rules. Your ledger stays put until you publish.', "Pick a page or change just one line. '+(s.night===2?'Who can read M-017? Who can use Station 12?':'Yan leaves at 23:19. Who will check the slip?')+'")
        code=edit(code, 'Nearest free door first. No changes or callbacks.', 'Each person tries the closest free locker. No changes or callbacks.')
        code=edit(code,'<p class="explain">Each person tries the closest free locker. No changes or callbacks.', '<p class="outlook" aria-live="polite"></p><p class="explain">Closest door first. No callbacks or changes.')
        code=edit(code,"function redrawResults(){","function redrawResults(){\n $('.outlook').textContent=previewLine()")
    if f=='chapters':
        code=edit(code," s=first;passage=more"," s=first;passage=more;priority=JSON.parse(raw||'[]')?.firstInLine==='leung'?'leung':'min'")
        code=edit(code,"'<p>'+v.intro+'</p><details", """'<div class="dockMark">'+fieldHint(v)+'</div><details""")
    if f in ('dialogs','chapters'):
        code=edit(code,'<div id="results"', '<button type="button" class="runSteps" data-sim="begin">Try my own moves <span>↗</span></button><div id="results"')
        code=code.replace('After release you can take a different route.','Try your own order before publishing.')
    if f=='circulation':
        code=edit(code," storeKey=key"," storeKey=key;resetHand(!resume)")
        code=edit(code," storeKey=defaultStore"," storeKey=defaultStore;resetHand(false)")
    if f=='app':
        code=edit(code,"function restart(all){","function restart(all){\n resetHand()")
        code=edit(code,"if(muted){h.volume(level)","if(muted&&!level){notify('Volume is at zero. Raise it in the menu.');return} if(muted){h.volume(level)")
        code=edit(code,"read:'edit'","read:'lift'")
        code=edit(code,"JSON.stringify({first:s.commands,after:passage?.commands??null})","JSON.stringify({first:s.commands,after:passage?.commands??null,firstInLine:priority||'min'})")

        code=edit(code," const moving=old.leung", " if(!old.departed&&s.departed&&old.night===s.night&&op!=='handover')play('leave')\n const moving=old.leung")
        code=edit(code," case 'edit':return startEdit()", """ case 'learn':return learn()
 case 'paperPatch':return restorePaper()
 case 'edit':return !passage&&s.night===1?learn():startEdit()""")
        code=cut(code," $('#audio').innerHTML=", " $('#audio').setAttribute('aria-pressed'", """ $('#audio').innerHTML=brush(muted?'mute':'sound')
 $('#audio').title=muted?'Enable sound':'Mute sound'
 $('#audio').setAttribute('aria-label',$('#audio').title)
""")
        code=edit(code," $('#mark').innerHTML=chop()\n render()", """ document.body.classList.add('walking')
 furnish()
 render()
 Promise.all(['52px Pier','16px WharfText','bold 16px WharfText','16px WharfMono','600 16px WharfMono','22px Voice','bold 28px ShoreSerif','bold 28px ShoreSans'].map(f=>document.fonts.load(f,'Market 夜市'))).catch(()=>{}).then(()=>Coast.boot())""")
    return code.replace("works-here:trilogy:1","works-here:coast:34").replace("works-here:chapter-1:desk-v1","works-here:coast:34")
def port(f):
    source=new(f+'.js')
    if f=='walking':
        source=cut(source,'// QA-only reachability check','async function saltWalk')
    return source.replace('px Kalam','px Voice').replace('px Plex','px WharfMono').replace('Pier, Impact, sans-serif','Pier, WharfText')
scripts=[js(name) for name in ('scenario','engine','after','icons')]+[port('soundwalk'),port('listen')]+[js(name) for name in ('ui','dialogs','chapters','circulation')]+[port(f) for f in ('quiet22','paper22','press','pier','bay','stall','sites','locker','people','soft','glyphs','machine','key','dock','tray','workshop','craft','bench','walk','door','practice','lessons','counter','foley')]+[js('app')]
# Interactive scenery is geometry, vector plates and code. Do not embed old painted scenes.
paintings={}
# Bind gameplay deadlines to a pause-aware clock. Keep Web Audio's render
# clock, the pause dialog and the vendor library on their native APIs.
def timed34(s):
    aliases={'performance.now':'now','setTimeout':'after','setInterval':'every',
        'requestAnimationFrame':'frame','cancelAnimationFrame':'clear',
        'clearTimeout':'clear','clearInterval':'clear'}
    return re.sub(r'(?<![\w.])(performance\.now|setTimeout|setInterval|requestAnimationFrame|cancelAnimationFrame|clearTimeout|clearInterval)(?=\()', lambda m: 'clock34.'+aliases[m[1]],s)
arcade={p.stem:base64.b64encode(timed34(p.read_text()).encode()).decode() for p in sorted((d/'arcade').glob('*.html'))}
features=('sky34','type22','liner','east','lantern','voyage3','ferry','upper3','gardens31','tide33','grove33','atlas33','cabin33',*(k for k in ('tide34','grove34','quay34','pause34','pocket34') if (d/'src'/(k+'.js')).exists()),'morning','city','arcade','sleeve32','district32','streets','weather','passing','neighbors','foundry','tides','wire','walking','cord23','hands23','tales','return3','homecoming','coast')
scripts[-1:-1]=['const saltArcade='+repr(arcade)+';', 'const saltImages='+repr(paintings)+';']+[port(f) for f in features]
scripts=[new('clock34.js')]+[s if i in (4,5) else timed34(s) for i,s in enumerate(scripts)]
base=cut(old('frame.html'),'<header','<dialog',new('stage.html'))
base=base.replace('Works Here • The Old Receipt','Works Here 3.4 • One Ferry Late').replace('A three-chapter game of paper promises, working web pages and a harbor that borrows both.', 'Come ashore. Make things from other things. A first-person neighborhood, playable offline.')
base=edit(base,'<title>', '<link rel="icon" href="data:,"><title>').replace('#f3ead4','#0c282d')
vendor=(d/'vendor'/'three.min.js').read_text()
vendor='void '+vendor[vendor.index('/**'):]
base=edit(base,'<script>\n/*CODE*/','<script id="studio33">\n/*CODE*/')
base=edit(base,'/*CODE*/',vendor+'\n</script>\n<script>\n'+'\n'.join(scripts))
css=old('print.css')
css=css[css.index('*{box-sizing'):]
css='\n'.join(line for line in css.splitlines() if '@@art/print-' not in line)
css=new('faces.css')+css+'\n'+new('port.css')+'\n'+new('harbor.css')+'\n'+new('workshop.css')+'\n'+new('carbon.css')+'\n'+new('craft.css')+'\n'+new('bench.css')
css+='\n'+'\n'.join(new(f+'.css') for f in (*(f for f in features if not f.endswith('3') or f.endswith('33')),'quay','quiet22','walking23','chart23','cord23','hands23','voyage3','upper3','return3','homecoming') if (d/'src'/(f+'.css')).exists())
css=css.replace('Kalam,cursive','Voice,WharfText').replace('Kalam','Voice').replace('Plex,"Courier New",monospace','WharfMono,WharfText,monospace').replace('Franklin,Arial,sans-serif','WharfText,sans-serif').replace('News,Georgia,serif','Voice,WharfText,sans-serif').replace('Pier,Impact,sans-serif','Pier,WharfText,sans-serif')
base=edit(base,'/*STYLE*/',css)
licenses='\n'.join(p.read_text() for p in sorted((d/'type').glob('*-LICENSE.txt')))
base=base.replace('</body>','<!-- Licenses\n'+((d/'vendor/three-LICENSE.txt').read_text()+licenses).replace('--','- -')+'-->\n</body>')
base=base.replace('works-here:shore:21','works-here:shore:34')
out=re.sub(r'@@([\w./-]+)@@',inline,base)
target=root/'docs'/'index.html'
target.parent.mkdir(exist_ok=True)
target.write_text(out)
print(target,target.stat().st_size)
