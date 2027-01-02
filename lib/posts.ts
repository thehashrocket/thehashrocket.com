// Posts for /writing. Typed data in the style of lib/case-studies.ts: one post
// doesn't justify a markdown pipeline, and copy in .ts stays under
// test/claims.test.ts. Revisit MDX at three or more posts.
//
// Every string here is published under Jason's name: use approved copy only,
// including the summary. Each post says whether the page adds the talk
// worksheet and the booking button after the body.

import { KYWO_STUDY_PRICE, formatUsd } from "./offers";

/** A run of text inside a paragraph: plain, a link, or bold. */
export type Span = string | { text: string; href: string } | { text: string; strong: true };

/** A paragraph: plain text, or spans when it carries a link or bold text. */
export type Paragraph = string | Span[];

export interface Post {
  slug: string;
  title: string;
  /** Publish date, YYYY-MM-DD. Also the sitemap lastModified. */
  date: string;
  /** One line for the /writing index, meta description and share card. */
  summary: string;
  /** Body paragraphs, in order. */
  body: Paragraph[];
  /** Show the talk worksheet download after the body. */
  worksheet: boolean;
  /** Show the booking CTA after the body. Off when the post makes its own ask. */
  booking: boolean;
}

/** A paragraph's text with links and bold flattened, for tests and search. */
export function paragraphText(paragraph: Paragraph): string {
  return typeof paragraph === "string" ? paragraph : paragraph.map((span) => (typeof span === "string" ? span : span.text)).join("");
}

const KYWO = "https://www.knowyourwayout.com";
const PARADISE = `${KYWO}/compare/paradise`;
const CAMP_FIRE = "https://www.fire.ca.gov/our-impact/remembering-the-camp-fire";

// What the agency's self-hosted automation server cost to run each month. A
// hosting cost from a client story, not something Jason sells, so it lives
// here and not in lib/offers.ts. /start-with-ai quotes it too.
export const AGENCY_SERVER_MONTHLY = formatUsd(40);

const N8N_FORUM_TOPIC =
  "https://community.n8n.io/t/multi-worker-queue-mode-on-n8n-3-6-5-how-are-you-alerting-when-1-of-2-workers-ooms-exit-137-while-healthz-and-canaries-stay-green/339657";
// Pinned to the release the post is about, so the link keeps matching what it says.
const N8N_QUEUE_SOURCE =
  "https://raw.githubusercontent.com/n8n-io/n8n/n8n%403.6.5/packages/cli/src/scaling/scaling.service.ts";

export const posts: Record<string, Post> = {
  "the-error-alert-that-never-fired": {
    slug: "the-error-alert-that-never-fired",
    title: "The error alert that never fired",
    date: "2026-12-24",
    summary: "When part of an n8n setup dies mid-job, you might get an alert 94 seconds later, or none at all. Someone ran the test, and it comes down to what else went down with it.",
    body: [
      "Picture a new lead filling out the form on your website. An automation is supposed to add them to the CRM, text your salesperson and send a confirmation. Halfway through, the program doing that work dies. The lead is in the CRM, nobody got the text, and every status light you have is green.",
      "How long until you find out? For one popular automation tool, the answer turned out to be either a couple of minutes, or whenever the customer calls to ask why you never got back to them. I learned that from a question on a forum.",
      [{ text: "The setup", strong: true }],
      "n8n is a tool for connecting the software a business already uses. Small setups run as a single program. Busier ones split up: one main process hands out the work, and two or more workers do it. If a worker dies the others keep going, which is the whole point of having more than one.",
      [
        "Someone on the n8n community forum, who goes by n8n-OpsAirLock, did something I wish more people did. They broke their own setup on purpose. They killed one of their two workers and watched what the monitoring said, and it said everything was fine. The health check stayed green. All five test requests went through, because the surviving worker answered them. The only sign of trouble was a batch of 20 jobs taking twice as long as usual. So they ",
        { text: "asked how other people catch this", href: N8N_FORUM_TOPIC },
        ".",
      ],
      "The checks were all telling the truth. They asked whether anything could do the work, and something could. Nobody had asked whether everyone was there.",
      [{ text: "What happens to the job it was holding", strong: true }],
      "Running slow for an afternoon is survivable. I was more interested in the job the worker was holding when it died, and the thread had two reasonable theories. One was that the surviving worker picks it up and runs it again from the top, which sounds helpful until a customer gets the same invoice twice. The other was that the job is lost and no alert goes out, because the worker that would have sent the alert is dead.",
      "n8n's code is public, so I had Claude, the AI tool I use, read it. In version 3.6.5, the one they were running, neither theory looked right. A job whose worker dies doesn't get handed to another worker. And the alert doesn't come from the dead worker. It comes from the main process, which is waiting for that job to come back. When it realizes the job isn't coming, it marks it as crashed and starts your error workflow. Going by the timers in the code, that should take up to about two minutes.",
      "There was a catch. All of it depends on the main process staying up. If that went down too, the code pointed to no alert at all.",
      "Reading code tells you what should happen, which isn't always what does. I said in the thread that I hadn't tested any of it.",
      [{ text: "Then somebody tested it", strong: true }],
      "OpsAirLock went back and ran it: n8n 3.6.5 on default settings, two workers, four 25-second jobs, and a kill in the middle of the work.",
      [
        { text: "When only the worker died,", strong: true },
        " its two jobs didn't run again. About 94 seconds after the kill, both were marked as crashed and the error alert fired for both.",
      ],
      [
        { text: "When the main process died with it", strong: true },
        " and came back 26 seconds later, no alert fired. The test ended at 202 seconds with n8n still listing both jobs as running. Nothing was running them.",
      ],
      "The second one is the one to worry about. If your whole setup lives on one server and that server goes down hard, the main process goes with it.",
      [{ text: "Why those jobs stay stuck", strong: true }],
      "For the technically curious: n8n does have a cleanup check for lost jobs. It runs when the main process starts, and it skips any job the queue still counts as active. Claude's best explanation is that 26 seconds after the kill, the dead jobs still looked active, so the check passed right over them. By default the next one is three hours later.",
      [
        "The setting is N8N_EXECUTIONS_QUEUE_RECOVERY_INTERVAL. It's in minutes, and it defaults to 180. From ",
        { text: "the 3.6.5 code", href: N8N_QUEUE_SOURCE },
        ", Claude expected a lower number to get those jobs marked as crashed much sooner, and still no alert, because that cleanup doesn't start your error workflow.",
      ],
      [
        { text: "Update: OpsAirLock has now tested that too.", strong: true },
        " Same version, with the setting at 5, and the worker and the main process killed together again. The main process was back in 26 seconds, and both lost jobs still showed as running. About five minutes later, n8n marked them both as crashed. The error alert never fired in the seven minutes they watched.",
      ],
      "They also killed just the worker again, and the alert fired for both of its jobs, this time after 124 seconds. So a shorter setting cuts the wait to minutes, and you still end up with an accurate record that nobody's looking at. That's one test on one version, so try it on a copy first, and if you're on another version, check that one.",
      [{ text: "What I'd put in place", strong: true }],
      "An alert that lives inside a system can't be relied on to tell you the system is down. So I'd put three checks outside n8n, watching it.",
      [
        { text: "A headcount.", strong: true },
        " Every minute, a small script counts the healthy workers and pings an outside monitoring service only if they're all there. When the pings stop, that service alerts you. It also covers the whole server going dark, since a dead server can't ping anybody.",
      ],
      [
        { text: "A crash watch.", strong: true },
        " Workers are often set to restart themselves, so one can die and be back before the next headcount. If you run n8n in Docker, Docker reports the crash as it happens. Send that wherever you already read alerts.",
      ],
      [
        { text: "A lost-job check.", strong: true },
        " Look in n8n's own database for jobs newly marked as crashed, and for jobs that have been \"running\" far longer than they ever should.",
      ],
      "Then decide what happens to a lost job before you have one. n8n won't rerun it for you, so somebody has to choose, and rerunning is only safe if doing the work twice won't bill or email a customer twice.",
      [{ text: "The question to ask", strong: true }],
      [
        "I've been on the wrong end of a quiet failure myself. My own timesheet automation once ",
        { text: "logged 1.9 hours for an 11.6-hour day", href: "/writing/automate-the-boring-job-first" },
        ", with no error and no alert. Loud failures get fixed, and quiet ones get believed.",
      ],
      "So if someone else looks after your automations, you don't need to remember any of the settings above. Ask them this: if one of these dies halfway through a job tonight, who finds out, and how? Then ask when they last killed it on purpose to check. OpsAirLock knows the answer because they did.",
      [
        "If nobody has a good answer, that can be my job. With my ",
        { text: "care plan", href: "/care-plan" },
        ", the alert comes to me. For an automation I built or fixed, that includes checks we agree on first, like whether every order made it across. If someone else built yours, it starts with a check of what you have, quoted after a call.",
      ],
      "So book a call and tell me what the automation does and what it would cost you to lose a job without knowing.",
    ],
    worksheet: false,
    booking: true,
  },
  "the-six-month-customer-test": {
    slug: "the-six-month-customer-test",
    title: "The six-month customer test",
    date: "2026-12-18",
    summary: "Pick one customer and try to reconstruct the last six months without asking the person who handles them. If it takes a phone call, the business doesn't have that customer. One employee does.",
    body: [
      "Here's a test I'd run on any small business, and you can run it on yours in about ten minutes. Pick a customer and see whether anyone but the account manager can reconstruct the last six months: what was promised, what was quoted, why they went quiet in August.",
      "If it takes a phone call to find out, the business doesn't have that customer. One employee does.",
      "I don't mean that as a knock on the employee. Often that person is the reason the customer is still around. The trouble is where everything they know is kept: in their inbox, their texts and their head. That works right up until they're on vacation, out sick, or gone.",
      [{ text: "How to run it", strong: true }],
      "Pick one customer you've worked with for at least six months, one that somebody else usually handles. Then, without asking that person, try to answer three questions from whatever the business keeps on record: the CRM, the shared inbox, the quoting tool, the job folder, the accounting system.",
      [
        { text: "What did we promise them?", strong: true },
        " Delivery dates, a discount, the \"we'll take care of that next time\" that got said on a call.",
      ],
      [
        { text: "What did we quote them?", strong: true },
        " And which version did they actually say yes to?",
      ],
      [
        { text: "Why did they go quiet?", strong: true },
        " Most customers have a stretch where the orders dropped off. Was it their slow season, a price complaint, a job that went badly, or nothing at all?",
      ],
      "Give it ten minutes. You aren't grading the answers, only whether you could find them. Note where you had to stop.",
      [{ text: "Reading what you found", strong: true }],
      "If you answered all three from the record, you're ahead of most businesses. Run it again next month on a different customer.",
      "If you found the quote but not the promise, that's the usual result. Quotes end up in software because they have to turn into invoices. Promises get made out loud and stay there.",
      "If any answer was \"I'd have to ask,\" you've found the risk. Everything that person knows about the account walks out the door with them, and you won't know what was in it until a customer calls about something nobody remembers agreeing to.",
      [{ text: "Why a new CRM usually doesn't fix it", strong: true }],
      "The usual reaction is to buy a CRM. Sometimes that's right. More often the business already has one and it's half empty, because filling it in is a second job. The real work happens in email, on the phone and in a quote built in a spreadsheet. Then at 6pm, when the customer is handled and everyone wants to go home, somebody is supposed to go back and type up a summary of it all.",
      "Nobody keeps that up for long. They already did the work once, and the CRM is asking them to describe it again, at the end of the day, mostly for somebody else's benefit.",
      "So the fix is usually less about a new CRM and more about making the system the only place the work happens, so recording it isn't a second job at 6pm. If the quote gets built in the system, the quote is on record. If the follow-up goes out from the system, the follow-up is on record. Nobody has to remember to write anything down, because doing the work already did.",
      [{ text: "What that looked like in a print shop", strong: true }],
      [
        "A print shop I built a portal for had the same problem with jobs instead of customers. Every job lived on a paper ticket, and finding out where one stood meant walking the floor and asking. The answer wasn't a place to log status updates. Every job now moves through one system in a fixed order, quote to work order to order to invoice, and each step is created from the one before it. Each department works from its own live queue, so the record keeps itself as the work moves. A status question gets answered from a desk instead of a walk. The ",
        { text: "case study", href: "/work/print-portal" },
        " has the rest.",
      ],
      [{ text: "If your test came back with phone calls", strong: true }],
      "Start with the one question you couldn't answer. If it was the promise, look at where promises get made and whether the system is there when they are. If it was the quote, find out why quotes are being built somewhere other than the thing that sends the invoice. One gap at a time is a small project. All of them at once is how you end up with another half-empty CRM.",
      "I've spent 20+ years building the systems small businesses run on, and most of those projects started with an owner who couldn't answer a question like these. If you ran the test and want a second opinion on what you found, book a call and bring the customer you picked.",
    ],
    worksheet: false,
    booking: true,
  },
  "build-it-for-the-side-with-the-headache": {
    slug: "build-it-for-the-side-with-the-headache",
    title: "Build it for the side with the headache",
    date: "2026-12-17",
    summary: "I built VolunteerReady to help volunteers find nonprofits and ran straight into the chicken-and-egg problem. Then I rebuilt it for the nonprofits.",
    body: [
      "My wife and I love dogs, so we volunteer at a lot of dog rescues. From the volunteer side you get a clear view of how hard it is for the people running them. First they have to find volunteers at all. Then they have to keep track of who's been approved, who's coming Saturday, and who actually showed up. At most small nonprofits that runs on a web form, a spreadsheet and a clipboard at the door.",
      "I'm an engineer, so I set out to fix it. That became VolunteerReady. I built it alone: about three months to a first working version, then another three months of refining.",
      "This isn't a feature tour. It's about the call I got wrong, because that's the part that's useful if you're thinking about building a product of your own.",
      [{ text: "Version one: help volunteers find a place", strong: true }],
      "I started on the volunteer side. Someone who wants to help should be able to find an organization near them that needs it. That makes it a two-sided marketplace, and marketplaces have a well-known problem: they start empty on both sides. Volunteers won't come to a site with no opportunities on it, and nonprofits won't post where there are no volunteers. A nicer search page doesn't fix that, because there's nothing to search.",
      [{ text: "Version two: build it for the people with the headache", strong: true }],
      "The way out was to look again at where the pain actually was. For volunteers, finding a place to help was a mild inconvenience. The rescues had a real headache, and they had it every week whether a marketplace existed or not. Screening answers sat in one inbox, hours in another, and background checks got ordered by hand.",
      "So I rebuilt the focus of the whole app around the nonprofit. It's a tool for managing volunteers first and a marketplace second. A nonprofit gets something out of it on day one with the volunteers it already has, before a single stranger finds it through search. Build it for them, and the volunteers come with them.",
      "That isn't a new coat of paint. Changing who a product is for changes what the first screen is, who signs up, and which features matter.",
      [{ text: "What it does now", strong: true }],
      "A nonprofit posts opportunities and screens applicants with its own questions. Approved volunteers sign up for shifts and check in by scanning a QR code. Staff can order a Checkr or Sterling background check without leaving the app. And the hours a volunteer logs become a record they can take to the next organization, so nobody starts over from nothing when they help somewhere new.",
      [{ text: "The calls that never show on a screen", strong: true }],
      "Some decisions in a product like this never appear in a demo, and they're the ones that matter when something goes wrong.",
      "Every organization's data is walled off from every other's. Each query is scoped to one organization, so one nonprofit can never see another's volunteers, even by accident. Plan limits are enforced on the server, never in the browser, because anything the browser enforces can be switched off by anyone who opens the developer tools. Keys for outside services like the background-check providers are encrypted where they're stored.",
      [
        "None of that is visible, and all of it is what separates a product from a prototype. It's also the first thing I check when someone asks me to ",
        { text: "review an app an AI tool built", href: "/ai-app-review" },
        ".",
      ],
      "The background work is the same story. Scheduled jobs send shift reminders, close out finished shifts, expire credentials when they lapse, and send a weekly email of new opportunities with a one-click unsubscribe. Nobody notices any of it until it doesn't happen.",
      [{ text: "Where it stands", strong: true }],
      [
        "VolunteerReady is launched and live at ",
        { text: "volunteerready.org", href: "https://volunteerready.org/" },
        ". The software isn't the hard part anymore. The hard part is convincing the first nonprofits to take a chance on something new, and that's the work now, starting close to home in the Central Valley.",
      ],
      [{ text: "What I'd do differently", strong: true }],
      "I'd start with the nonprofits. They had the problem, they had it every week, and a tool that solves it for one organization is useful the day that organization signs up. The marketplace can grow out of that. I started with the side that was easier to picture and harder to win.",
      [{ text: "If you're building something of your own", strong: true }],
      "The question that cost me a rebuild is worth asking before anyone writes code: who has the headache, and will they get something out of this on day one, with nobody else on it yet? If the honest answer is people on the far side of a marketplace that doesn't exist yet, start somewhere else.",
      [
        "The full build is written up as a ",
        { text: "case study", href: "/work/volunteerready" },
        ". If you have a product idea or a half-built platform, book a call and tell me where it stands.",
      ],
    ],
    worksheet: false,
    booking: true,
  },
  "automate-the-boring-job-first": {
    slug: "automate-the-boring-job-first",
    title: "Automate the boring job first",
    date: "2026-11-30",
    summary: "The morning my own automation logged 1.9 hours for an 11.6-hour day, and the rules I build by now.",
    body: [
      "Part of my week is billed by the hour, so every morning I used to sit down and reconstruct the day before: which pull requests I merged, which meetings ran long, which support thread ate an hour at eleven at night. It took a while on a normal day and longer after a late one, and I was never sure I'd caught everything.",
      "That was the first thing I automated for myself. Every morning a scheduled job reads my code history, calendar, meeting notes and chat, and writes yesterday's timeline into a log I can check and bill from.",
      "It's a boring job, which is why it was the right one to start with.",
      "When owners think about automation they usually picture something bigger, like a chatbot for customers or a dashboard with everything on it. Those can be worth doing, but they're the projects that stall. They touch everybody, nobody owns them, and nobody can say what finished looks like.",
      "A good first job passes four checks. It runs on a schedule, so the payoff repeats. It follows rules you could write on an index card, and anything that needs judgment stays with a person. One person owns it, so one person can tell you when the automated version gets it wrong. And the data is already in a computer somewhere. My timesheet job passed all four: it ran every day, the rules were clear, I was the only owner, and every source was already digital.",
      "It still went wrong, and how it went wrong is the most useful part of this story.",
      "One morning the log said I'd worked 1.9 hours the day before. I had worked 11.6 and merged 13 pull requests. One of the sources had failed and handed back nothing, and the automation treated nothing as zero. There was no error and no alert. It just looked like a slow day. A few weeks later a blocked login did the same thing: 1.3 hours logged for a day closer to seven.",
      "Neither failure was loud, and that was the problem. A loud failure gets fixed. A quiet one gets believed, and in my case it would have under-billed me.",
      "The fix was boring too. Every source now has to prove it answered before its numbers count. A source that fails is marked as missing, never as zero, and the entry says how confident it is. When something upstream breaks, I find out that morning.",
      "That experience is why every automation I build for a client follows the same rules. For the first two weeks it runs next to the old way, and the person who owns the job compares the results before the manual version goes away. That person can switch it off without calling me. It keeps a log of every run. And when it can't get the data it needs, it says so plainly instead of guessing.",
      "It also helps to start where a mistake is cheap. A weekly report that goes out wrong gets a correction. Payroll that goes out wrong is a much worse week. Do the report first.",
      "That's how the Automation sprint works: one process, a fixed price, two to three weeks. If you have a job in mind and want a second opinion on whether it's a good first candidate, book a 20-minute call and bring the spreadsheet.",
    ],
    worksheet: true,
    booking: true,
  },
  "four-dashboards-one-question": {
    slug: "four-dashboards-one-question",
    title: "Four dashboards, one question",
    date: "2026-12-17",
    summary: `A marketing agency's ad spend, social, web analytics and direct mail lived in four places that couldn't see each other. Putting them in one place cost about ${AGENCY_SERVER_MONTHLY} a month.`,
    body: [
      "A marketing agency I worked with ran campaigns across four channels: paid ads on Facebook, social through Sprout Social, the client's website in Google Analytics, and direct mail through USPS. Each channel had its own dashboard, its own date ranges and its own idea of what counted as a result.",
      "So when a client asked the obvious question, did the mailer move anything, nobody could answer it quickly. Someone pulled a report from each place, lined them up in a spreadsheet and compared them by hand. That takes an afternoon, and it only answers the one question. The next question starts the afternoon over.",
      "The afternoon wasn't the real cost. Four sources that can't see each other can't show cause and effect. You could see that web traffic jumped on a Tuesday and that a mail drop landed that week, but connecting the two took somebody's memory and a lot of squinting.",
      [{ text: "What we built", strong: true }],
      "Every source now gets pulled on a schedule into one warehouse, Google BigQuery. On top of it sits a language model that runs on the agency's own server, so people can ask a question in plain English and get a report that draws on all four channels at once: what the ad spend did, what happened on social, what the site saw, and when the mail landed.",
      "No single report was the win. The win was one place to ask, instead of four dashboards and a spreadsheet.",
      [{ text: `Why it runs on a ${AGENCY_SERVER_MONTHLY} server`, strong: true }],
      `You can build this on a hosted automation service, and for plenty of businesses that's the right call. Those services mostly charge by the run, though, and a setup that pulls four sources on a schedule runs a lot. Self-hosting the same workflows costs about ${AGENCY_SERVER_MONTHLY} a month, which was cheaper by a long shot. It also means the questions people ask, and the client data the model reads to answer them, stay on a server the agency controls.`,
      "The catch is that cheap and self-hosted means somebody has to look after it.",
      [{ text: "What broke", strong: true }],
      "The disk filled up, and what filled it was the automation's own paperwork. Every time a workflow runs, the automation tool keeps a record of the run: what came in, what went out, what happened at each step. Add the logs, and a setup that pulls four sources on a schedule writes a lot of history. None of that matters on day one, when the server is empty and everything works. It matters months later, on a day nobody's looking.",
      "Everything ran in Docker containers, which is what makes a setup like this easy to start and move. It also made the fix a pain to get right. The first instinct with a full disk is to delete the history, but that history is how you find out what a workflow did last Tuesday. So the fix went the other way: give the container more room, so it keeps more history than before, and cap the logs, so they can't grow until they fill it again.",
      "That's the lesson I took into every automation since. How much history to keep, and where the logs go, are part of the build. They aren't something to sort out after the first time the disk fills.",
      [{ text: "What's on the box", strong: true }],
      "For the technically curious: one EC2 server running n8n for the workflows, Postgres for n8n's own state, and Ollama to run the language model locally, all under Docker Compose. The warehouse is BigQuery.",
      [{ text: "If this sounds like your week", strong: true }],
      [
        "If your team answers questions by opening four tabs and a spreadsheet, the data is already digital, which is most of the battle. I wrote about choosing the first job worth automating in ",
        { text: "Automate the boring job first", href: "/writing/automate-the-boring-job-first" },
        ", and the worksheet below walks you through it. When you have a candidate, the ",
        { text: "Automation sprint", href: "/automation-sprint" },
        " is one process, fixed price, two to three weeks.",
      ],
    ],
    worksheet: true,
    booking: true,
  },
  "cars-cant-drive-straight-lines": {
    slug: "cars-cant-drive-straight-lines",
    title: "Cars can't drive straight lines",
    date: "2026-12-14",
    summary: "I routed Paradise, California, out of town on real roads. When the fire comes from the north, 86% of the people ordered out leave on two of them.",
    body: [
      "Most quick evacuation maps start the same way. Take a town, find the towns around it, and draw a line to each one. Now you have corridors: north to here, east to there, southwest to somewhere with a Costco. It's fast, it works for any town in the country, and it looks reassuring, because every town ends up with a way out in every direction.",
      "Cars can't drive straight lines. Neither can fire engines, which matters more.",
      [
        "Paradise, California, is the clearest case I know. Paradise and Magalia sit on a ridge between the Butte Creek canyon and the Feather River canyon, and only a few roads come down off it. On November 8, 2018, the Camp Fire came through. ",
        { text: "CAL FIRE", href: CAMP_FIRE },
        " counts at least 85 people killed and more than 18,000 structures destroyed. A lot of what survivors describe from that morning is traffic.",
      ],
      "I built this because I wanted to help people find the best way out of a disaster area, and to be ready for a fire, an earthquake or a flood before one shows up.",
      "So I modeled it. I took everyone living in the high wildfire hazard area north of the town center, 8,937 people by the 2020 Census, put them in cars two at a time, and sent each car on its fastest route over real roads to any of 16 points on a ring 20 km out. Those are the same 16 directions a straight-line map would hand you. The router was free to use any of them.",
      "It used two.",
      "7,649 people, 86%, go south down Clark Road and Pentz Road toward Oroville. The other 1,288 go southwest down the Skyway to Chico. The remaining fourteen directions exist on the straight-line map and nowhere else. Before they split, most of them share the Skyway through Magalia: one stretch carries 3,786 of the 4,469 cars, on a single lane heading out.",
      "The planning estimate for everyone to drive out is about five and a half hours with normal traffic signals, or about three and a half with officers directing traffic. That assumes every road stays open and nobody detours, which describes no fire day anyone has ever had.",
      [
        "You can see both maps side by side, the lines and the roads, at ",
        { text: "knowyourwayout.com/compare/paradise", href: PARADISE },
        ".",
      ],
      "I want to be careful with this, because these are real people's homes and a real fire. It's a model, and here is what it leaves out. The fire area is a zone I picked for a planning test; the county draws the real ones. Routes don't react to queues, so in real life drivers would spread out some. It doesn't model flames or smoke closing roads, people leaving early or late, or the order officials call zones out. And it says nothing about what happened in 2018. It's today's mapped roads with 2020 Census population.",
      "What it does show is the shape of the problem: which roads everyone ends up sharing. A straight line can't show you that, because a straight line has never seen a road.",
      [{ text: "What's on the site", strong: true }],
      ["That study became ", { text: "Know Your Way Out", href: KYWO }, ", and there are three things on it."],
      "A free hazard card for any US address. Type it in and you get the hazards rated for your area, each with its official source: FEMA's National Risk Index for your census tract (that data is as of March 2023), the flood map, the Forest Service's wildfire hazard map, any active weather alerts, and the first few things worth doing about them. The site doesn't store your address or put it in a link.",
      "Your way out, for the four towns I've studied so far: Paradise and Magalia, Manteca and Lathrop, Bend, and Grand Forks. Street by street, which roads you'd share on the way out and where they back up.",
      `A ${formatUsd(KYWO_STUDY_PRICE)} study for any other town. You pay, I run it, and you get results within 30 days. I take two at a time. If I can't model your town well, say the road data is thin or it's a metro this method doesn't handle, I'll tell you and refund you.`,
      "Every time on the site is labeled a planning estimate, because that's what it is. The hazard ratings belong to the agencies that publish them, and each one links back.",
      [{ text: "The ask", strong: true }],
      [
        { text: "Look up your address", href: KYWO },
        `. It takes under a minute, and the useful outcome is learning one thing about where you live that you didn't know yesterday. If you're in one of the four towns, look at your way out and notice which road you'd be sharing with everyone else. If you're not, request your town. If you want it done this winter instead of someday, that's what the ${formatUsd(KYWO_STUDY_PRICE)} study is for.`,
      ],
      "And if you work in emergency management and something here is wrong, I'd honestly like to hear it. That's the one email I'll answer first.",
    ],
    worksheet: false,
    booking: false,
  },
};

export const postSlugs = Object.keys(posts);

/** The post for a URL slug. Own keys only, so "constructor" or "toString" is not a post. */
export function getPost(slug: string): Post | undefined {
  return Object.hasOwn(posts, slug) ? posts[slug] : undefined;
}

/** Newest first, for the /writing index. */
export function getPostsByDate(): Post[] {
  return Object.values(posts).sort((a, b) => b.date.localeCompare(a.date));
}

/** "November 30, 2026". Formatted in UTC so a YYYY-MM-DD date never shifts a day. */
export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
