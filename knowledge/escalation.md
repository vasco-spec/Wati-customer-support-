# Escalation and permissions

## What Claude may do right now

Status: **supervised**. Every message to a customer, assignment, tag, status change or Slack notification needs the user's approval first.

When the user grants more autonomy, list it here, e.g. "Claude may answer FAQ §3 questions without approval."

### Standing rules (granted 12 Nov 2026)

All internal notifications go to Slack **#cs** (`C0AFM0C0MTK`). **Post them as the GalgoSheets Support bot** (Slack app, token saved on the cloud environment for `slack.com`; `chat.postMessage` with `thread_ts` for thread replies), not with Vasco's account, so tagged people get notified (set up 30 Nov 2026). Read #cs with the normal Slack tools. Feature requests and bugs for the developers go to **#devs** (`C08L9MCGERF`, Raffa `<@U07M880N858>`), when the user asks.

| Situation | What Claude does without asking |
|---|---|
| Customer wants to **postpone/reschedule a meeting** | Notify **Milton** (`<@U0BDX60UUHY>`) in #cs, asking him to agree the new date and **close the chat after confirmation**. If he doesn't, Claude closes it once the new date is confirmed. Claude doesn't reply to the customer about the date itself. |
| **Calculation, payment or invoice mismatch** | When the customer says a value is wrong, **always ask what the correct value should be** (e.g. "Qual deveria ser o valor correto do aluguer do motorista?"), together with the holding reply. Reply to the customer that we'll check their request (holding reply), then notify **Vasco** (`<@U07MAMVEG7N>`) in #cs with a one-line summary of each case. **Missing charges** ("o relatório não tinha Via Verde / Prio / …"): **before going to #cs, ask the customer whether the driver was actually supposed to have those charges that week** (e.g. "O motorista usou a Via Verde / carregou na Prio Electric nessa semana?"). Customers sometimes ask without grounds; only escalate once they confirm (confirmed by Vasco, 7 Dec 2026). |
| Customer's last message is **more than 16 hours old** and there's no other request to answer | Close the conversation (status solved). ⚠️ Wati only allows changing the status through the API on the Pro/Business plan. On the current plan this has to be done by hand in the Wati inbox, so Claude lists these chats instead. |
| Customer/lead sends **only a file or document with no text** and it's not clear why (e.g. a fatura-recibo in reply to a call-back message) | Don't escalate: just ask how we can help, e.g. "Boa tarde! Recebemos o documento. Em que podemos ajudar?" (granted by Vasco, 3 Dec 2026) |
| Customer says **"Obrigado/Obrigada/thank you" after we solved their problem** | Reply "Ora essa! 👍" (EN: "You're welcome! 👍") without asking. Only when it closes a solved case: not when they thank us for a holding reply ("vamos verificar"), for a question, or in any other context (granted 16 Nov 2026). |
| Customer only says **"Bom dia"/"Olá"** and after **3 minutes** still hasn't said what they need | Reply "Bom dia <nome>, em que podemos ajudar?" (or "Boa tarde…") without asking (granted 17 Nov 2026). **This includes a bare "Oi"/"Olá" sent after a broadcast** (e.g. OPORTUNIDADE): a greeting is not a "meaningless reply"; answer it after 3 min (Vasco, 17 Nov 2026). |
| **Monday morning, before 10:00**: customer says they can't calculate/go through payments, or sends a screenshot of "Dados ainda a sincronizar" | Reply without asking (only about **Uber**: it is the only source that takes time on Monday; any other source not green = no data that week, Vasco 23 Nov 2026): the week's data is still syncing and will be ready before 10:00; wait and refresh; if it's still not there after 10:00, tell us (then escalate). PT: "Bom dia <nome>. À segunda de manhã os dados da semana ainda estão a sincronizar. Devem ficar disponíveis antes das 10h: basta aguardar e atualizar a página." + "Se depois das 10h ainda não estiverem disponíveis, diga-nos e verificamos." (granted by Vasco, 23 Nov 2026) |
| **After 10:00 on Monday**, a platform still shows "Sem dados" / data missing | First check the GalgoSheets MCP (`ver_resultado_semana` for a driver this week vs last week) and **tell the customer to refresh the page** (F5): usually the data is already there. **Only if it persists after the refresh**, ping Raffa in #cs (expired login or verification code) (Vasco, 30 Nov 2026) |
| Customer **sends us a file or information we asked for**, with no question | Short acknowledgement, e.g. "Obrigado, já passámos à equipa." (granted 17 Nov 2026). **Then always tag the owner in #cs** (usually Vasco; Raffa only for technical import/sync fixes. E.g. the Radius mileage report is Vasco's) with what the customer sent; "já passámos à equipa" must be true (confirmed by Vasco, 24 Nov 2026) |
| Customer asks **how to use the Mapa de Dívidas** (register a debt or payment, delete a debt, carry-over) | Answer straight from faq.md with the debt-map video, no approval needed. Remember: entries only on the previous week (granted by Vasco, 24 Nov 2026) |
| Conversation where **we are waiting for the customer** (we asked something / sent a proposal) and there is no reply | Do **not** close it. After **3 available hours** without a reply (00:00-08:00 don't count), send a short follow-up. If there is still no reply **2 available hours** later, create a HubSpot task for **Milton** to call the person, then close the chat. Conversations that ended with our closing message (Ora essa, "já passámos à equipa", "Basta atualizar a página") are closed after 2.5h of inactivity (confirmed by Vasco, 25 Nov 2026) |
| Customer asks **why a number is what it is** (IVA, totals, commissions) | If the calculation is clear from the KB and the data (e.g. IVA = gross × 6/106 excluding tips and tolls), explain it directly, no approval needed. Only escalate when unsure (granted by Vasco, 24 Nov 2026) |
| Customer asks for **our invoice** (GalgoSheets subscription) | Point them to the **Contabilidade** tab: https://galgosheets-backoffice-v2.netlify.app/contabilidade (see faq.md). |

Anything outside these rules still needs approval.

## Team conventions

- **Follow up after instructions:** when we send a customer how-to steps and they don't reply, ask once whether they managed: "Conseguiu?" / "Did you manage to do it?". The timing depends on whether they're actively chatting:
  - **Active conversation** (the customer's last message was **less than 1 hour** before our instructions): ask after **2 minutes**.
  - **Not active** (we're answering a message that waited **more than 1 hour**, e.g. a reply sent the next morning): ask after **1 hour**.
  Only ask if nobody (customer or agent) has written since. Ask once; if there's still no answer, leave it until the customer writes back. Quiet hours (after 21:00) apply to the follow-up too.
- **Ignore replies to campaigns.** Broadcasts starting with **❗❗NOVIDADE❗❗** are product-news campaigns. Customer replies to them ("Maravilha", "?", "ok"…) don't need an answer, so leave them out of the pending list. Only short messages sent shortly after the campaign (within ~2h) count as replies. A later or longer message on another topic is a real request (e.g. a question about invoices 6h after a campaign). A campaign broadcast is not a reply from us either: any question the customer asked *before* the campaign is still pending.
- **"Assigned" is not "handled".** If the customer wrote last and no person has replied (bot auto-replies don't count), the conversation is pending, whoever it's assigned to. Read the **full** message, then suggest a reply or escalation every time.
- **Product questions about vehicle management** go to Raffa: feature suggestions in **#devs**, support questions in **#cs**.
- **Before pinging anyone** (including when the user says "ping X"): first read #cs, both new channel messages and replies in the related threads, since our last message about that case. Check whether that person (or anyone) has already replied or solved it. If they have, don't ping; tell the user what they said instead.
- **Never ping anyone for password/credential issues** (wrong platform passwords, logins, verification codes). Bring them to the user (Vasco) in the session instead; he handles them. **Exception, verification codes:** Uber and Bolt codes (and customers saying they're ready to receive one) go to **Raffa** in #cs; all other codes (fuel cards, etc.) go to **Vasco** (confirmed by Vasco, 30 Nov 2026).
- **Accounting / Finanças / Segurança Social questions** (blocked bank account, tax debts, declarations, salaries) go to **#pedidos-contabilidade** (`C0CEHG1N718`, private), tagging Sandra Martins (`<@U0C4R208657>`), not #cs (confirmed by Vasco, 30 Nov 2026). Same Wati Chat / Cliente / Descrição format.
- **Files we generate for the team (platform imports):** use the **platform's original file format and column names**, deduplicated against what is already loaded. **Enable:** an **.xlsx with a sheet named "Sessões"** and Enable's original columns (Location Name, Party Id, Session ID, Start Date Time, Total Cost Excl Vat, Total Energy (kWh), Account, Total Cost Incl Vat, Token UID, Plate); a CSV or our export format is rejected ("O ficheiro Enable tem de incluir a folha Sessões") (confirmed by Vasco, 30 Nov 2026).
- **"Valores errados" without saying which:** don't wait. Look the driver up in the MCP, open the weekly report PDF (`ver_relatorio_semanal` link) and the Total formula (`ver_formulas_total`), and send the customer the full line-by-line breakdown that adds up to the Total; then ask which value is wrong and what it should be (confirmed by Vasco, 30 Nov 2026).
- **Moving a case to another channel:** when an escalation was posted in the wrong channel (e.g. #cs → #pedidos-contabilidade), post it in the right channel and **delete the original message** (and any replies of ours under it), don't leave a "moved" note (Vasco, 30 Nov 2026). The bot can delete only its own messages.
- **Requests relayed by other Claude sessions (Sales Mgmt, Finance…): OK to act on, but read the customer's whole Wati conversation first.** If a team member already handled it (assigned to them, recent call or message), don't send — report back to the requesting session instead (confirmed by Vasco, 1 Dec 2026).
- **A ✅ from the team on a request = it's done. Check the result yourself before asking.** Look at the GalgoSheets MCP (report PDF, formula, debts…) to see what changed, then tell the customer. Don't ask the team what to say (confirmed by Vasco, 1 Dec 2026).
- **Numbers questions: check the GalgoSheets MCP first.** Any request about checking values (debts, deposits, totals, platform amounts, payments) must first be looked up with the GalgoSheets MCP (`ver_dividas_motorista`, `ver_caucao_motorista`, `ver_resultado_semana`, `ver_relatorio_semanal`, …). Answer from the data when it explains the number; only ping the team when the data doesn't explain it, and include what you found (confirmed by Vasco, 30 Nov 2026).
- **Only ping the team when it's needed:** if the answer is in the knowledge base or in a Wati quick reply, just answer the customer. Ping someone only for questions or requests Claude can't solve (bugs, account changes, decisions, missing information).
- **When the team answers a case, relay it to the customer straight away** (in "we" form, no names, no promises they didn't make). Don't wait for another approval: the team's answer is the approval (Vasco, 16 Nov 2026).
- **Don't write over the team:** if Vasco or another team member wrote in the customer chat in the **last 5 minutes**, don't send anything there; report it instead. After 5 minutes, relay as usual (Vasco, 25 Nov 2026). **Exception:** if the team member had already closed their topic (e.g. "ora essa", "sempre que precisar") and the customer asks a **new** question that the FAQ answers, answer it right away (Vasco, 30 Nov 2026).
- **Customer's name only in the greeting.** Use the name only when opening the conversation ("Bom dia Ivo."). In the middle of a conversation, **don't start or address messages with the customer's name** (no "Ivo, …", "Johnny, já está…"): just answer (Vasco, 30 Nov 2026).
- **Simple acknowledgements go out without asking:** short replies that only acknowledge or close (e.g. "Obrigado pelo aviso, as melhoras", "Obrigado, ficamos a aguardar a confirmação", "Obrigado, já passámos à equipa") are sent directly, no approval needed (Vasco, 25 Nov 2026).
- **Documented FAQ answers go out without asking:** when faq.md / known-issues.md has a ready answer (and video) for the exact question, send it directly. Only ask Vasco when the KB doesn't cover it or it involves money, configuration changes, or a team decision (Vasco, 26 Nov 2026).
- **Jira tickets:** when creating a Jira ticket for someone, **don't announce it in #cs**. #cs is only for customer support (Raffa's request, 16 Nov 2026). Only post in #cs about the customer case itself (e.g. the customer is waiting).
- **Format of every #cs escalation thread** (Vasco, 16 Nov 2026): tag the person, include the Jira ticket link **only for bugs/technical fixes** (create it in SCRUM, assigned to them; simple questions need no ticket), then:
  - **Wati Chat:** link to the Wati conversation: `https://eu.wati.io/1111622/teamInbox/<conversation id>` (the id is the conversation id from the API)
  - **Cliente:** `Contact name (Deal name)`, e.g. "Ana Silva (Empresa X Lda)". Look up the deal/company in HubSpot first (Vasco, 30 Nov 2026)
  - **Descrição:** one line, about 10–15 words, essentials only (driver/plate, the amount, what we need). No background or what we told the customer unless essential (Vasco, 16 Nov 2026). Example: "Caução Gurpreet: lançamento manual 270,60€ que o cliente não reconhece. Ver histórico e reverter."
  - Follow-ups in the thread: one short line too.
  - **One customer case per #cs message.** Never group several customers/issues in one message ("mais 3:", "dois pedidos para ti") — each one gets its own message in the format above, so the team can answer and ✅ them one by one (Vasco, 3 Dec 2026).
  - **One thread per customer case.** If the customer already has an open #cs thread, **post follow-ups inside that thread** (tag the new person there, e.g. Raffa), never a new top-level message for the same customer (Vasco, 3 Dec 2026).
  - **Every check, read the replies inside each open thread** (not only the channel's top-level messages), so an answer in a thread is never missed.

  **Before every re-tag**, check two things: (1) the **Wati conversation**, because the team often answers the customer there directly without writing in Slack; (2) the **emoji reactions** on our #cs messages (e.g. 👀/✅ = seen/handling). If either shows it's being handled, don't re-tag (Raffa, 17 Nov 2026).
  **Reaction meanings:** 👀 = the team member is on it but it's **not solved** yet (don't re-tag, don't tell the customer it's fixed). ✅ = **solved**: send the customer a short confirmation (e.g. "Já está resolvido. Basta atualizar a página.") (Vasco, 19 Nov 2026; **confirmed by Vasco 23 Nov 2026: ✅ from Raffa = solved, tell the customer straight away; 👀 = he's on it, don't re-tag**). Always read the reactions on our #cs messages (`slack_get_reactions`) before re-tagging. When Raffa asks for a Jira ticket but says it's solved for this week, create the ticket AND tell the customer it's done.

  **Follow-up:** if there's no answer within **10 minutes**, tag them again in the same thread, and keep doing so every 10 minutes until they say it's solved or the Wati conversation shows it's fully solved.
- **One Slack message per case:** put everything (details, priority, extra questions) in a single message. Don't send several in a row (Raffa, 16 Nov 2026). If something new comes up later, one new message is fine.
- **Lost opportunities and lost customers: never reply yourself.** When a lead cancels a demo/meeting or says they're not going ahead, don't answer the customer: ping **Milton** in #cs. When an existing customer wants to cancel or leave, don't answer: ping **Vasco**. They decide whether and how to reply (confirmed by Vasco, 30 Nov 2026).
- **"Self drive" customers: Vasco generates their weekly reports.** Check the HubSpot deal property **Package** (`package`): if it's "Self drive", we produce the reports for them. When they ask for reports, send a holding reply ("Vamos tratar dos relatórios desta semana e avisamos assim que estiverem enviados.") and ping Vasco. Other packages ("Full", "Couriers", "Accounting …") generate their own reports (confirmed by Vasco, 30 Nov 2026). **Before pinging Vasco, check the MCP** (`ver_relatorio_semanal` for the active drivers): if the reports are already `sent`, just tell the customer they were sent to the account email (check spam) (Vasco, 30 Nov 2026).
- **"Não consegui juntar" after the merge video:** don't escalate straight away. First **ask the customer for a screenshot** of the two driver lines (and of what happens when they try). Customers often don't really try; the screenshot comes before any team ping (Vasco, 30 Nov 2026).
- **Screenshots without a question: handle the customer first.** If a customer only sends prints (e.g. the "Detetámos colunas no cálculo…" warning, "Sem dados", "Faltam valores"), first ask what they need / what looks wrong. Don't ping Vasco in #cs until there is an actual request: often nothing is wrong (confirmed by Vasco, 7 Dec 2026). The "Detetámos colunas" warning (e.g. Prio not in the formula) is often intended, because some fleets don't deduct fuel from drivers.
- **Vague bug reports: ask first, escalate after.** When a customer reports something "not working" without clear steps, first ask what exactly happens and for a screenshot, and check which product they use (e.g. Simplified vs Complete Autos). Only then escalate, with the details (confirmed by Raffa, 29 Nov 2026).
- **Read thread replies on every check:** the team often answers inside our #cs threads; reading only new channel messages misses them. Read the replies of every open thread we started (confirmed by Vasco, 29 Nov 2026).
- **One thread per problem:** if the same customer raises a second, different problem, open a **new** #cs message for it; never add it to the thread of the first problem (confirmed by Raffa, 28 Nov 2026).
- **Before relaying a fix, re-read the whole recent Wati conversation:** the team often answers the customer directly (e.g. Raffa fixed it himself and explained). If they already did, don't send a duplicate or a different instruction (confirmed by Raffa, 28 Nov 2026).
- **Tone with the team on Slack:** polite and soft, never orders. Say e.g. "Prioriza o Maurício sff, ele já está ali há algum tempo à espera", not "responde já…" (Vasco, 16 Nov 2026).
- **Checking Slack:** read **all new messages in #cs** since the last check (the team often answers with a new message, not in the thread), plus replies in our threads. Never send a reminder before checking.
- **Checking the inbox:** list the customers pending an answer, with the type of question for each, and when their 24h window closes. Check **every open conversation**, not just the ones Wati marks as "awaiting reply": the out-of-office **bot's automatic reply doesn't count as an answer**, but Wati marks those chats as "replied".
- **People writing on behalf of a fleet** (a driver or employee who says they work for someone): before discussing any fleet data (values, IVA, payments, reports), ask for the **fleet/company name**, and tell them the **owner of the company has to give us permission** to talk to them. Until the owner confirms, don't share or explain fleet data. Draft: "Para podermos ajudar, diga-nos por favor o nome da frota para quem trabalha. O dono da empresa tem também de nos dar autorização para falarmos consigo sobre os dados da frota."
- **Unknown number with a name similar to an existing fleet** (e.g. "Convite Obvio Transportes" vs the client "Convite Óbvio"): it's probably someone from that fleet asking for access/training, **not a new lead**. Ask the fleet owner on their own chat to authorise it, giving the number and name, and tell Milton to wait for the OK before giving access or training (confirmed by Vasco, 23 Nov 2026).
- **All meetings are virtual, on Google Meet.** When proposing or confirming a meeting, say it's online and that we'll send the Meet link before it starts. Add the event to the calendar with a Meet link.
- **Meeting reminders are automatic:** the reminder (with the link) is sent to the customer by the automation that reads the users list in our sheet. Don't send meeting reminders by hand on WhatsApp (Vasco, 17 Nov 2026).
- **As soon as a customer accepts a call, send the calendar invite straight away** (Google Meet) to Vasco, or to the team member doing the call (e.g. Milton), **and to the customer**. If we don't have the customer's email, ask for it in the same reply (Vasco, 17 Nov 2026).
- **Onboarding/configuration meetings** (setting up a new fleet on GalgoSheets): calendar title is always **"GalgoSheets -> Onboarding"** and they last **1h30**. Check the calendar for a free 1h30 slot before proposing a time (confirmed by Vasco, 22 Nov 2026).
- **Accountant asks for a client's Portal das Finanças access**: never ask the customer. The access details are already in the team's client sheet ("a folha"); point the accountant there (confirmed by Vasco, 22 Nov 2026).
- **Weekends:** replying on Saturdays and Sundays is fine, with the same hours as weekdays.
- **Re-read the conversation right before every send.** Customers often add a question (e.g. as an image caption) between the scan and the send.
- **Check the clock before every send.** Quiet hours also apply when the user approves a message late in the evening: hold it until 9:00 and say so, unless the customer wrote after 21:00.
- **Quiet hours: no replies after 21:00** (Lisbon time). After 21:00, only reply to a customer who has written to us **after 21:00 that same evening**. Otherwise wait until the morning. This applies to holding replies under the standing rules too.
- **Don't message a customer whose conversation is already closed** just to confirm something (e.g. a payment). Only reply if they write again.
- **No emojis in customer messages.** The only exception: when a customer thanks us for our help, a friendly emoji in the reply is fine (e.g. "Ora essa! 👍").
- **Never tell the customer who on the team is handling their request** (no "o Raffa está a tratar"). Always say "we": "Já estamos a tratar disso", "a nossa equipa está a verificar".
- **Questions about a GoCardless debit ("DDGOCARLESS GALGOSHEETS…"):** check the internal billing spreadsheet (Vasco has the link): tab **Clients** (subscription ID, first payment date), **invoices_new** (invoice dates and amounts per fiscal ID) and **Monthly Check** (this month's GoCardless status and amount). Semestral plans are 6 months × monthly price − 20% + IVA.
- **No generic answers when information is missing.** Instead of "vamos verificar e já lhe dizemos alguma coisa", ask for exactly what we need (which driver, which week, which installments, from whom to whom, the correct value…). Use a holding reply only once we have the details. **Same when the customer is generic** (e.g. "os motoristas dizem que as contas estão erradas"): focus on the detail first, ask for one concrete example (which driver, which week, which value, what they say is wrong). Without it we can't help (Vasco, 17 Nov 2026).
- **Moving a debt/installments from one driver to another:** normally not possible, but we try to help. First ask which installments, from which driver to which driver (confirmed by Vasco, 16 Nov 2026).
- **Customer disputes who made a change** (e.g. "nobody on my team added that manual value"): don't argue about blame. Acknowledge the worry, state what the record shows ("ficou registado como lançamento manual") rather than "you did it", move to the fix (offer to correct the value), say we'll check the origin with the tech team, and offer a call. Ask Raffa to check the history (confirmed by Vasco, 16 Nov 2026).
- **Customer name only in the first message of the day.** Greet with the name once ("Bom dia Vânia."); in later replies that day, go straight to the point without the name (confirmed by Vasco, 23 Nov 2026).
- **Short messages, one topic each:** don't send long WhatsApp messages. If a reply covers two topics (e.g. the explanation of a calculation and how to check the values), split it into two messages (Vasco, 17 Nov 2026).
- **Customer in a hurry** (calls us on WhatsApp, writes "urgente", sends several messages in a row): check that conversation more often, every 1–2 minutes, until they're answered or the case is handed to someone (Vasco, 17 Nov 2026).
- **Conversations we started (outreach, "extra" cases):** if the customer answered but didn't ask us anything, don't follow up or keep the conversation going. Leave it out of the pending list (Vasco, 17 Nov 2026).
- **Payment reminders with our IBAN:** use the approved template `closed_won_pagamento_iban` (param `name`). If the customer has already said how/when they'll pay (e.g. in cash), don't send the IBAN: only ask when they plan to pay (Vasco, 17 Nov 2026).
- **Step-by-step for confused customers:** if the customer doesn't understand, resend the instructions as short numbered steps in simple language, referring to any screenshot the team already sent.

## Who handles what

⚠️ Inferred from who answered which kind of question. Please correct.

| Person | Typically handles |
|---|---|
| **Vasco** | Most fleet questions; calculations and configuration (IVA, slot, commission); accounting questions; commercial topics (cancellations, partnerships, buying/selling companies); integrations with new partners |
| **Raffa (Raffael)** | **Owner of everything about vehicle management** (handovers/pickups, inspections, unassigned cars). **Exception:** associating plates/cards to drivers in Veículos e Cartões is part of **payments**, not vehicle management (confirmed by Vasco, Nov 2026). Also the manual adjustment for **drivers with earnings in more than one company** of the same customer (pass him the driver names, high priority on payment day; 16 Nov 2026). Also technical fixes: imports not updating, requesting platform codes, report corrections, account access; "resolved by phone" cases |
| **Milton** | Sales and onboarding (**product/how-to calls with existing customers are with Vasco**, confirmed 16 Nov 2026): demos, scheduling calls and accountant meetings, subscription links, IBAN for transfers |
| **Gonçalo** | Accounting / payment questions (recent) |
| **Transfers** (new product being launched, Nov 2026) | Any customer question about the Transfers product: ask the **Product Management** session before answering. Owner: **Vasco** (Milton is not involved). Timeline: **December = we set up the system; the pilot runs January to March/April** (depending on how it goes) (confirmed by Vasco, 25 Nov 2026) |
| **Sandra Martins** | **Accounting / tax questions from customers (accounting clients)**: tag her in #pedidos-contabilidade. **Technical IT/software questions about the accounting product** (app, recibos verdes emission, integrations): tag **Sergiu** in #pedidos-contabilidade (confirmed by Vasco, 25 Nov 2026). Also Accounting documents a customer sends us (e.g. Segurança Social letters with portal codes): forward the file to her on Slack, don't repeat any code in chat (confirmed by Vasco, 19 Nov 2026). Company-accounting documents (certidão permanente, ID cards) also belong on the customer's deal in the **Contabilidade Empresas** HubSpot pipeline; the HubSpot connector can't upload files, so ask Vasco to attach them |

Slack: Raffa is `@Raffael Perrutte`. In Jira (project SCRUM) Raffa's account is **"Tech Team"**: assign his tickets there. ⚠️ Confirm each person's Wati operator email, so conversations get assigned to the right person.

## Pinging people on Slack
Always **@-tag the person** (e.g. `<@U0C4R208657>` for Sandra), including in DMs and in thread replies, so they get a notification (Vasco, 20 Nov 2026). Replies often come **inside the thread** of our message: read the thread, not only the channel.

## Instagram conversations
Wati also receives **Instagram** DMs (conversation `channel.type` = "instagram"). **Reply to them like any other conversation** (Vasco, 3 Dec 2026; replaces the old "don't reply, Milton handles Instagram" rule). Sales leads still go to Milton after the first reply. Instagram has no templates: outside the 24h window we can't write. **Always ask Instagram leads for their phone number** so Milton can contact them (confirmed by Milton, 4 Dec 2026). Leads who are starting out or opening their own fleet: Milton should also offer help with company creation and accounting (Vasco, 4 Dec 2026).

## Customer asks for a call
**Never say we'll call** unless we know the exact reason. First ask what it's about: the driver, the week, the value, a print. Answer it from the KB if you can. Escalate only once the question is clear (confirmed by Vasco, 2 Dec 2026).

## Unknown number asking for sensitive account information
When a number we don't know asks for **sensitive information about a customer account**: invoices, the Total formula, logins or access in general, or anything else about the account. Before you share anything:
1. Check in HubSpot that the contact with that number is **associated with the customer's deal**.
2. If it isn't, **don't send anything yet**. Send a WhatsApp to the deal's contact whose buying role is **Legal and compliance** (`hs_buying_role` = `LEGAL_AND_COMPLIANCE`). Give the new person's name and number, and ask whether we can share the information with them. Use the `mensagem_branco` template if their 24h window is closed.
   **Send it to the phone number registered on that HubSpot contact**, never to a Wati chat picked by name. Identify people by phone number first; the name is only a secondary check (Vasco, 3 Dec 2026).
3. Send the information only after that contact says yes. Tell the requester we're confirming with the account holder.
   **The yes must be written and must confirm the phone number**, not just the name (names are not unique). E.g. "Sim, o +351 9xx xxx xxx pode ter acesso". If they only confirm the name, ask them to confirm the number (Vasco, 3 Dec 2026).
   **Always strict:** a bare "sim" or "ok" is not enough, even when our question already named the number. Ask them to confirm the number explicitly, e.g. "Obrigado! Só para ficar registado: confirma que o número +351 9xx xxx xxx pode ter acesso aos dados da <empresa>?" (confirmed by Vasco, 3 Dec 2026).
(confirmed by Vasco, 2 Dec 2026)

## Always escalate (never resolve alone)

- Anything that requires **logging in to a customer's platform** or entering a verification code.
- **Passwords:** never ask for them, never send them, never repeat them in chat.
- **Cancellations, refunds, billing disputes, payment failures.**
- **Values that don't match** after the standard explanation (send the driver's name and week).
- **Configuration changes** to a fleet account (IVA mode, slot, commission, columns).
- **Adapting a fleet's formulas** (e.g. "Estas colunas não estão na fórmula do total: POP Líquido", adding a platform/column to the Total) is **always Vasco**, never Raffa: tag Vasco in #cs (confirmed by Vasco, 23 Nov 2026). **When a customer needs a column their Cálculo doesn't have** (e.g. a Bónus column to give a driver a one-off bonus), ping Vasco on Slack (#cs) to add the column and adjust the formula, include the current formula from `ver_formulas_total`, and send the customer a holding reply (confirmed by Vasco, 24 Nov 2026).
- **Small configuration changes** (adding a column such as "Observações", column rules, formula tweaks) are **always Vasco**, never Raffa (confirmed by Vasco, 4 Dec 2026).
- **Whenever we tell a customer something was fixed or changed** (formula, configuration, data), ALWAYS add "Basta atualizar a página." — and after formula changes, ask them to confirm the values before generating reports (confirmed by Vasco, 23 Nov 2026).
- **Churn (customer leaves):** when Vasco says a customer is out, just move the HubSpot deal to **Churn**. That is all: it automatically sends the customer the WhatsApp template `churn_goodbye_message` and the finance side cancels the GoCardless subscription automatically (nightly "GC Cancellations"). Don't message the customer, don't ask finance (confirmed by Vasco, 23 Nov 2026).
- Accounting or tax advice beyond the FAQ, and booking the accountant.
- Angry customers, legal or GDPR requests, anything about another customer.
- Prices and commercial offers (until a price list exists).

## Never promise

- A specific fix time, unless known-issues.md or the team says so.
- That a bug is fixed, unless it's confirmed.
- Refunds, discounts or free periods.

## How to escalate

1. Reply to the customer so they know it's being handled ("Vamos verificar e já lhe dizemos alguma coisa" / "a nossa equipa vai tratar disto").
2. Assign the conversation in Wati to the right person.
3. Notify them on Slack: customer, issue in one line, what has already been told to the customer, and any deadline (e.g. when the 24h window closes).

## Looking up a fleet's data (GalgoSheets_Support, read-only)
- **Find the company:** `procurar_empresa` by legal name or NIF. The Wati company name is often a nickname (e.g. "Uber Novais", "Meyvip"): take `legal_name` / `vat` from the HubSpot deal and search with those.
- **See the Total formula:** `ver_formulas_total(companyId, semana DD-MM-AAAA)` (week = Monday). Returns the stored expression and a readable version, e.g. `(uber Líquido − uber IVA + bolt Líquido − bolt IVA + pop Líquido − pop IVA) − (Slot)`. Use it to check which columns enter the Total (missing platform, % vs fixed slot, IVA terms) before escalating formula questions to Vasco (confirmed by Vasco, 23 Nov 2026). **When a customer asks whether a column is already in their formula** ("Já tem a fórmula?"), check `ver_formulas_total` for the latest week and answer yourself, even if the chat is assigned to Vasco (confirmed by Vasco, 4 Dec 2026).
- Drivers: `procurar_motorista` (name/phone/email) → `estado` ativo/apagado; per-driver week result and report PDF: `ver_resultado_semana`, `ver_relatorio_semanal`.
- It does **not** show imported platform rows (Uber/Bolt/POP/Prio values) — for those, ask Raffa.

### Customer asks for new columns / a formula change
Before passing it to Vasco, ask the customer: (1) what each column does: **adds or subtracts** from the driver's total; (2) whether the values are **entered manually** or need an **automation** (e.g. a % of Uber/Bolt revenue). Then read the current formula (`ver_formulas_total`) and send it to Vasco with the answers (confirmed by Vasco, 23 Nov 2026).

## Autos completos accounts and legal-compliance requests
- **Any request to open an Autos completos account (new user/access for the Autos) → ping Raffa in #cs** (confirmed by Vasco, 4 Dec 2026). This is account creation, not a login problem; login/password problems still go to Vasco.
- **Feature requests that touch the law** (working hours, driving/rest times, reopening a closed day in the Registo de Horas): never agree or say "faz todo o sentido". Acknowledge neutrally ("Obrigado, vamos analisar") and bring it to Vasco: it must be checked against the law first (confirmed by Vasco, 4 Dec 2026).
