OUT="/home/user/nexastrategic/academy/courses/masterclasses/handover-handout"
css=open("/home/user/nexastrategic/academy/courses/operations-fundamentals/module-3/module-3-worksheet.html").read().split("<style>")[1].split("</style>")[0]
css+="""
.info{background:#fcf4f0;border:1px solid #eadbd5;border-radius:6pt;padding:9pt 11pt;margin-top:6pt}
.info b{font-family:'Gloock',Georgia,serif;font-weight:400;font-size:12.5pt;color:#6d0101;display:block;margin-bottom:2pt}
.info p{margin:2pt 0}
.ex{display:grid;grid-template-columns:24mm 1fr;gap:4pt 8pt;margin-top:4pt}
.ex .l{font-family:'Gloock',Georgia,serif;color:#6d0101;font-size:12pt}
.qa{display:grid;grid-template-columns:1fr 1fr;gap:3pt 10pt}
.qa .h{font-weight:700;color:#6d0101;font-size:8.5pt;text-transform:uppercase;letter-spacing:.04em}
.part{font-family:'Gloock',Georgia,serif;color:#6d0101;font-size:16pt;margin:5pt 0 1pt}
.info .qa b{display:inline;font-family:'Hanken Grotesk',sans-serif;font-weight:700;font-size:inherit;color:#2b1212;margin:0}
.part i{font-family:'Brygada 1918',Georgia,serif;font-size:11pt;color:#7a5450;margin-left:6pt}
"""
def box(t,i="",n=1): return f'<div class="box"><b>{t}</b>'+(f'<i>{i}</i>' if i else '')+'<div class="ln"></div>'*n+'</div>'
foot=lambda n:f'<div class="foot"><span>Masterclass · A handover that holds · NexaStrategic</span><span>{n}</span></div>'
page=f'''<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>A handover that holds · Handout</title>
<link href="https://fonts.googleapis.com/css2?family=Gloock&family=Brygada+1918:ital,wght@1,400;1,500&family=Hanken+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>{css}</style></head><body>
<div class="page"><p class="k">Masterclass · Handout</p><h1>A handover that holds<span class="d">.</span></h1>
<p class="lede">Hand over an outcome, not a task list, and attach three things to it. Fill it in after the session, using the example on the back.</p>
<div class="two">{box("The task that keeps coming back to you","",1)}{box("The person it belongs to","",1)}</div>
<p class="part">1 · Outcome<i>what has to be true, in a number</i></p>
<div class="trio">{box("By (date)","",1)}{box("This is true","",1)}{box("Measured by (number)","",1)}</div>
<div class="box"><b>The stranger test</b><i>Could someone who has never met you tell, on Friday, whether it was done? If not, sharpen the number.</i><div class="ln"></div></div>
<p class="part">2 · Limit<i>what they decide without you</i></p>
<div class="trio">{box("They decide alone","Inside the outcome, their call.",2)}{box("They decide, then tell me","Their call, but I hear about it.",2)}{box("They ask me first","My call, before it happens.",2)}</div>
<div class="two">{box("Money limit","How much they can spend or commit without asking.",1)}{box("What “urgent” means here","So they don’t have to guess.",1)}</div>
<p class="part">3 · Rhythm<i>a fixed beat, with a red-flag rule</i></p>
<div class="trio">{box("Monday plan, by","Day and time.",1)}{box("Friday summary, by","Day and time.",1)}{box("Our meeting","Day, time, 20 to 30 minutes.",1)}</div>
<div class="box"><b>Red means</b><i>Red in week one: they fix it. Still red in week two: a written plan comes to me.</i><div class="ln"></div></div>
<div class="close"><b>Send it this week. First Monday plan booked for:</b><div class="ln"></div></div>
{foot(1)}</div>
<div class="page"><p class="k">For reference</p><h2>What a finished one looks like</h2>
<div class="info"><b>One task, handed over: weekly client reports</b>
<div class="ex"><span class="l">Outcome</span><p>By 31 January, every client has their report by 10am Monday, with no corrections from me.</p>
<span class="l">Limit</span><p>Alone: layout, commentary, charts. Tell me: a late report, with the new time. Ask first: anything that changes what we promised the client.</p>
<span class="l">Rhythm</span><p>Monday: reports out by 10am. Friday: what was late and why. Two late in a row: a written plan.</p></div></div>
<h2 style="margin-top:12pt">A check-in that tells you something</h2>
<div class="info"><div class="qa"><span class="h">Ask this</span><span class="h">Because</span>
<p><b>Monday:</b> your top three outcomes this week, and the number each moves.</p><p>A plan you can check, not a feeling.</p>
<p><b>Daily:</b> for each, done, on track or at risk, with one line why.</p><p>You see drift by day four, not month end.</p>
<p><b>Daily:</b> one thing you did that wasn’t in Monday’s plan.</p><p>Shows where the time went, without a timesheet.</p>
<p><b>Daily:</b> anything you need decided, and by when.</p><p>A decision with a deadline, not an open invitation.</p>
<p><b>Friday:</b> done, rolling over, red, and your plan.</p><p>Feeds Monday and the red-flag rule.</p>
<p><b>Cut:</b> “Out of 10, how is it going?”</p><p>One person’s 5 is another’s fire.</p></div></div>
<p class="small" style="margin-top:4pt">Several areas to cover? Ask two or three specific questions per area, not one general one.</p>
<h2 style="margin-top:12pt">Three rules that keep it handed over</h2>
<div class="info"><p><b>Don’t take it back.</b> When they bring you a problem, your first words are: what do you recommend? Judge whether their answer is good enough, not whether it’s what you’d have done.</p>
<p><b>Answer a red flag with thanks.</b> “Thanks, what do you need?” comes before anything else. If raising a problem is costly, people hide it.</p>
<p><b>Widen the limit as they prove it.</b> After a few clean weeks, move one item from “ask me first” to “tell me”.</p></div>
<div class="box" style="margin-top:8pt"><b>My first item to widen, and when I’ll review it</b><div class="ln"></div></div>
{foot(2)}</div></body></html>'''
open(f"{OUT}/handover-handout.html","w").write(page);print("ok")
