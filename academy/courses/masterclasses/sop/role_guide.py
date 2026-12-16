OUT="/home/user/nexastrategic/academy/courses/masterclasses/sop"
css=open("/home/user/nexastrategic/academy/courses/operations-fundamentals/module-3/module-3-worksheet.html").read().split("<style>")[1].split("</style>")[0]
css+="""
.info{background:#fcf4f0;border:1px solid #eadbd5;border-radius:6pt;padding:9pt 11pt;margin-top:6pt}
.info b.t{font-family:'Gloock',Georgia,serif;font-weight:400;font-size:12.5pt;color:#6d0101;display:block;margin-bottom:2pt}
.info p{margin:3pt 0}.info b{font-weight:700}
.map td{height:15mm}.wk td{height:8mm}
.ref{width:100%;border-collapse:collapse;font-size:9pt;margin-top:4pt}
.ref th{text-align:left;font-size:8pt;text-transform:uppercase;letter-spacing:.04em;color:#6d0101;border-bottom:1px solid #6d0101;padding:4pt}
.ref td{border-bottom:1px solid #eadbd5;padding:5pt 4pt;vertical-align:top}
.ref td:first-child{font-family:'Gloock',Georgia,serif;color:#6d0101;font-size:11pt;width:24mm}
.pr{font-family:ui-monospace,Menlo,monospace;font-size:8.3pt;background:#fff;border:1px solid #eadbd5;border-radius:5pt;padding:8pt;white-space:pre-wrap;margin-top:4pt;line-height:1.4}
"""
def box(t,i="",n=1): return f'<div class="box"><b>{t}</b>'+(f'<i>{i}</i>' if i else '')+'<div class="ln"></div>'*n+'</div>'
foot=lambda n:f'<div class="foot"><span>From role to rhythm · NexaStrategic · a companion to the SOP guide</span><span>{n}</span></div>'
H='<link href="https://fonts.googleapis.com/css2?family=Gloock&family=Brygada+1918:ital,wght@1,400;1,500&family=Hanken+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">'
maprows="".join('<tr><td></td><td></td><td></td><td></td></tr>' for _ in range(6))
wkrows="".join(f'<tr><td class="lab">{d}</td><td class="lab" style="width:auto;font-weight:400;color:#7a5450">{w}</td><td></td></tr>' for d,w in [("Monday","Their plan: top three outcomes, and the number each moves. Anything carried over from last week is answered first."),("Daily","Done, on track or at risk, one line why. Plus anything they need decided, and by when."),("Friday","Done, rolling over (and why), red, and the plan for each red."),("Monthly","Review the playbooks: what repeated, what’s out of date, what they invented.")])
page=f'''<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>From role to rhythm</title>{H}<style>{css}</style></head><body>
<div class="page"><p class="k">NexaStrategic · a guide for founders managing their first hires</p><h1>From role to rhythm<span class="d">.</span></h1>
<p class="lede">How to turn “help me with ops” into a role someone can own, documented so it runs without you, and checked without micromanaging. Four steps, in this order.</p>
<div class="steps" style="grid-template-columns:repeat(4,1fr)"><div><b>1</b>Map what they own: outcomes, not tasks.</div><div><b>2</b>Set what good looks like for each one.</div><div><b>3</b>Document it: SOP, playbook or quick fix.</div><div><b>4</b>Run it on a weekly rhythm, and keep it live.</div></div>
<div class="info"><b class="t">Why this order</b><p>Most founders start at step 3: they write SOPs for everything they can think of, hand them over, and the work still slips. The documents aren’t the problem. Nobody agreed what the person owns, or what good looks like, so every gap comes back to the founder.</p><p>Steps 1 and 2 take an afternoon. They’re what make steps 3 and 4 work.</p></div>
<div class="info"><b class="t">Before you start</b><p><b>Role, not person.</b> Map the gaps in the business first, then match them to the person. Starting from what someone happens to be good at is how roles end up with ten unrelated responsibilities.</p>
<p><b>Three to six areas, at most.</b> Each area is one outcome. More than six and nothing is owned well. If someone is good, the temptation is to keep adding: park the extras until they’ve delivered consistently for a few months.</p>
<p><b>Contractor or employee?</b> For a contractor, outcomes and deliverables are the whole relationship. For a part-time or full-time employee, you also take on their development: a weekly one-to-one and a conversation about where the role grows. Check their written terms match the role you map.</p></div>
<p class="small" style="margin-top:6pt">General guidance, not legal or employment advice. Pair it with the SOP guide for writing each procedure, and the handover kit for moving each area across.</p>
{foot(1)}</div>

<div class="page"><p class="k">Step 1 · map what they own</p><h2>The role map</h2>
<p>One row per area of ownership. Write the outcome as <b>By [date], [thing] is true, measured by [number]</b>. Then the limit: what they decide alone, what they tell you, what they ask first.</p>
<table class="grid map"><tr><th>Area they own</th><th>The outcome, in a number</th><th>Decides alone · tells me · asks first</th><th>Documented as</th></tr>{maprows}</table>
<div class="two">{box("What stays with me, for now","Decisions you’re keeping. Name them, so they don’t have to guess.",2)}{box("Parked: nice to have, not now","Good ideas that aren’t this role yet. Review in three months.",2)}</div>
<div class="info"><b class="t">How to tell it’s right</b><p>Could a stranger read each row and tell, on a Friday, whether it was done? Could the person read the whole page and say, without asking you, what’s theirs and what isn’t? If they’d have to ask, the row is still a task list.</p></div>
{foot(2)}</div>

<div class="page"><p class="k">Steps 2 and 3 · what good looks like, written down</p><h2>SOP, playbook or quick fix</h2>
<p>The words get used interchangeably. The difference that matters is how much judgement the person is meant to use.</p>
<table class="ref"><tr><th>Type</th><th>Use it for</th><th>What’s in it</th><th>Example</th></tr>
<tr><td>SOP</td><td>A recurring task with one right way. Little judgement.</td><td>Trigger, steps, standard, the check before it’s done. Five or six steps, not fifty.</td><td>Sending a client’s weekly report.</td></tr>
<tr><td>Playbook</td><td>An outcome they own, with judgement on how to reach it.</td><td>The goal and number, the known causes of trouble, what has worked and what hasn’t, and where they’re free to try something new.</td><td>Improving lead quality for a client.</td></tr>
<tr><td>Quick fix</td><td>A known problem, often outside your control.</td><td>The symptom and the immediate fix, as a short FAQ. Who to tell if the fix fails.</td><td>A client’s ad account is suspended.</td></tr></table>
<div class="info"><b class="t">Writing them well</b>
<p><b>Have the person write the first draft,</b> then you edit. They know the work; you know the standard. It also tells you how they think.</p>
<p><b>Standard before steps.</b> Start each one with what good looks like and how it’s checked. Steps without a standard just get followed, not owned.</p>
<p><b>Leave room in the playbooks.</b> A playbook that scripts every move stops people improving it. Say which parts are fixed (anything promised to a client, anything with money or risk) and which are theirs to improve.</p>
<p><b>Test it on someone new.</b> Every place they get stuck is a gap. The SOP guide covers this in detail.</p></div>
{box("The first three documents to write","Start with the areas where work slips most, or that only you know.",3)}
{foot(3)}</div>

<div class="page"><p class="k">Step 4 · run it, and keep it live</p><h2>The weekly rhythm</h2>
<p>A fixed beat means you stop chasing. Their report feeds you; you don’t feed them.</p>
<table class="grid wk"><tr><th>When</th><th>What comes to you</th><th>Day and time</th></tr>{wkrows}</table>
<div class="info"><b class="t">Rules that make the rhythm hold</b>
<p><b>Ask why it rolled over.</b> Capacity, ad hoc work, or a blocker: the answer tells you whether the role, the plan or the process needs fixing.</p>
<p><b>Remind before the deadline, and ask for an acknowledgement.</b> Automated reminders (Slack, ClickUp, any task tool) a few days ahead, which they reply to. No more “I didn’t see it”.</p>
<p><b>Escalate, don’t copy.</b> You only get pinged for what’s at risk or outside their limit. If you see everything they see, you’re still doing the job.</p>
<p><b>Red for two weeks reaches you.</b> Week one, they fix it. Week two, a written plan.</p>
<p><b>Widen the limit as they prove it.</b> After a few clean weeks, move one item from “ask first” to “tell me”.</p></div>
<div class="info"><b class="t">Keeping the documents live</b>
<p>Weekly: they suggest changes as comments; you approve before anything changes. A playbook anyone can edit stops being the source of truth.</p>
<p>Monthly: an AI review that recommends, never edits. Point it at the documents and the month’s notes, and use a prompt like this:</p>
<div class="pr">Here are our SOPs and playbooks for [area], and this month’s call notes, reports and messages. List: (1) problems that came up more than twice and aren’t covered; (2) steps people skipped or did differently, and whether the new way is better; (3) anything out of date. For each, suggest the change and quote the evidence. Don’t rewrite the documents. Keep every process as short as it can be.</div>
<p class="small">Check what data your AI tool can reach, and keep client data out of tools that aren’t approved for it.</p></div>
{foot(4)}</div>

<div class="page"><p class="k">Being the manager you wanted</p><h2>The first 90 days</h2>
<div class="info"><p><b>Week 1:</b> walk through the role map together. They say back, in their own words, what they own and what good looks like. Agree the rhythm and book it.</p>
<p><b>Weeks 2 to 4:</b> they draft the documents for their first areas; you edit. Weekly one-to-one: their agenda first, then blockers, decisions, and one thing to get better at.</p>
<p><b>Day 30, 60, 90:</b> review each row of the role map against its number. Widen one limit at each review if it’s earned. Add a parked item only when the current ones are consistent.</p></div>
<div class="info"><b class="t">When they go beyond the brief</b><p>Someone capable will build things you didn’t ask for. Thank them for the initiative, then point back to the role map: “That’s on the parked list. Right now, I need these three done consistently.” Clear scope is the kind thing to do. It’s vague scope that makes a manager feel unfair.</p></div>
<div class="info"><b class="t">Finding the real gaps</b><p>After a few weeks of reports, you have data instead of a feeling. Repeated reds in one area point to a knowledge gap, a process gap or too much in the role. Fix that one thing, rather than everything at once.</p></div>
<div class="two">{box("My next one-to-one, booked for","",1)}{box("The first limit I’ll widen, and when","",1)}</div>
<div class="close"><b>What does this person own, in one line each?</b><div class="ln"></div><div class="ln"></div></div>
{foot(5)}</div></body></html>'''
open(f"{OUT}/role-to-rhythm-guide.html","w").write(page);print("ok")
