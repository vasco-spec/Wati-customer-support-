# Escalation and permissions

## What Claude may do right now

Status: **supervised**. Every message to a customer, assignment, tag, status change or Slack notification needs the user's approval first.

When the user grants more autonomy, list it here, e.g. "Claude may answer FAQ §3 questions without approval."

### Standing rules (granted 12 Nov 2026)

All internal notifications go to Slack **#cs** (`C0AFM0C0MTK`). **Post them as the GalgoSheets Support bot** (Slack app, token saved on the cloud environment for `slack.com`; `chat.postMessage` with `thread_ts` for thread replies), not with Vasco's account, so tagged people get notified (set up 30 Nov 2026). Read #cs with the normal Slack tools. **Always post with `node tools/slackbot.mjs <channel> <file> [thread_ts]`, never with the Slack MCP `slack_send_message`**: MCP posts appear as Vasco, he isn't notified when he tags himself, and they can't be deleted. **To change a ping, delete it (`node tools/slackdel.mjs <channel> <ts>`) and post it again, never add a correction message: #cs gets crowded** (confirmed by Vasco, 9 Dec 2026). Feature requests and bugs for the developers go to **#devs** (`C08L9MCGERF`, Raffa `<@U07M880N858>`), when the user asks.

| Situation | What Claude does without asking |
|---|---|
| Customer wants to **postpone/reschedule a meeting** | Notify **Milton** (`<@U0BDX60UUHY>`) in #cs, asking him to agree the new date and **close the chat after confirmation**. If he doesn't, Claude closes it once the new date is confirmed. Claude doesn't reply to the customer about the date itself. |
| **Calculation, payment or invoice mismatch** | When the customer says a value is wrong, **always ask what the correct value should be** (e.g. "Qual deveria ser o valor correto do aluguer do motorista?"), together with the holding reply. Reply to the customer that we'll check their request (holding reply), then notify **Vasco** (`<@U07MAMVEG7N>`) in #cs with a one-line summary of each case. **Missing charges** ("o relatório não tinha Via Verde / Prio / …"): **before going to #cs, ask the customer whether the driver was actually supposed to have those charges that week** (e.g. "O motorista usou a Via Verde / carregou na Prio Electric nessa semana?"). Customers sometimes ask without grounds; only escalate once they confirm (confirmed by Vasco, 7 Dec 2026). |
| Customer's last message is **more than 16 hours old** and there's no other request to answer | Close the conversation (status solved). ⚠️ Wati only allows changing the status through the API on the Pro/Business plan. On the current plan this has to be done by hand in the Wati inbox, so Claude lists these chats instead. |
| Customer/lead sends **only a file or document with no text** and it's not clear why (e.g. a fatura-recibo in reply to a call-back message) | Don't escalate: just ask how we can help, e.g. "Boa tarde! Recebemos o documento. Em que podemos ajudar?" (granted by Vasco, 3 Dec 2026) |
| Customer says **"Obrigado/Obrigada/thank you" after we solved their problem** | Reply "Ora essa! 👍" (EN: "You're welcome! 👍") without asking. Only when it closes a solved case: not when they thank us for a holding reply ("vamos verificar"), for a question, or in any other context (granted 16 Nov 2026). |
| Customer **agrees, decides or informs** something that needs no action from us (e.g. "better leave it as it is", "when I choose a company I'll contact you") | Send a short acknowledgement without asking, e.g. "Combinado. Fica como está." / "Obrigado, <nome>. Quando decidir, estamos por aqui." No promises or product statements in it. If it ends the case, close the chat (confirmed by Vasco, 8 Dec 2026). |
| Customer **accepts the annual-plan offer** (campaign: annual subscription with 30% discount) | Switch them to annual with the 30% discount from the next month: Finance makes the change in GoCardless, Support confirms it to the customer. No need to ask Vasco or Milton first (confirmed by Vasco, 24 Dec 2026). |
| Customer asks **how much a campaign plan costs** (Dec 2026 campaign, valid until 22 Jan 2027: annual 30% off, 6 months 20% off, 3 months 8% off) | Support answers directly (confirmed by Milton, 29 Dec 2026). Take the customer's current monthly value from HubSpot (via Sales Mgmt) or from the campaign text Milton sent them, then give the monthly price and the total for the period, plus the monthly saving. If the current value can't be found, ask Milton in #cs for it. A customer who picks a plan follows the row above. |
| Customer only says **"Bom dia"/"Olá"** and after **3 minutes** still hasn't said what they need | Reply "Bom dia <nome>, em que podemos ajudar?" (or "Boa tarde…") without asking (granted 17 Nov 2026). **This includes a bare "Oi"/"Olá" sent after a broadcast** (e.g. OPORTUNIDADE): a greeting is not a "meaningless reply"; answer it after 3 min (Vasco, 17 Nov 2026). |
| **Monday morning, before 10:00**: customer says they can't calculate/go through payments, or sends a screenshot of "Dados ainda a sincronizar" | Reply without asking (only about **Uber**: it is the only source that takes time on Monday; any other source not green = no data that week, Vasco 23 Nov 2026): the week's data is still syncing and will be ready before 10:00; wait and refresh; if it's still not there after 10:00, tell us (then escalate). PT: "Bom dia <nome>. À segunda de manhã os dados da semana ainda estão a sincronizar. Devem ficar disponíveis antes das 10h: basta aguardar e atualizar a página." + "Se depois das 10h ainda não estiverem disponíveis, diga-nos e verificamos." (granted by Vasco, 23 Nov 2026) |
| **After 10:00 on Monday**, a platform still shows "Sem dados" / data missing | First check the GalgoSheets MCP (`ver_resultado_semana` for a driver this week vs last week) and **tell the customer to refresh the page** (F5): usually the data is already there. **Only if it persists after the refresh**, ping Raffa in #cs (expired login or verification code) (Vasco, 30 Nov 2026) |
| Customer **sends us a file or information we asked for**, with no question | Short acknowledgement, e.g. "Obrigado, já passámos à equipa." (granted 17 Nov 2026). **Then always tag the owner in #cs** (usually Vasco; Raffa only for technical import/sync fixes. E.g. the Radius mileage report is Vasco's) with what the customer sent; "já passámos à equipa" must be true (confirmed by Vasco, 24 Nov 2026) |
| Customer asks **how to use the Mapa de Dívidas** (register a debt or payment, delete a debt, carry-over) | Answer straight from faq-4-payments-reports.md with the debt-map video, no approval needed. Remember: entries only on the previous week (granted by Vasco, 24 Nov 2026) |
| Conversation where **we are waiting for the customer** (we asked something / sent a proposal) and there is no reply | Do **not** close it. After **3 available hours** without a reply (00:00-08:00 don't count), send a short follow-up. **The follow-up is sent without asking** (it is a standing rule, not an approval; confirmed by Vasco, 8 Dec 2026). If there is still no reply **2 available hours** later, create a HubSpot task for **Milton** to call the person, then close the chat. Conversations that ended with our closing message (Ora essa, "já passámos à equipa", "Basta atualizar a página") are closed after 2.5h of inactivity (confirmed by Vasco, 25 Nov 2026) |
| Customer asks **why a number is what it is** (IVA, totals, commissions) | If the calculation is clear from the KB and the data (e.g. IVA = gross × 6/106 excluding tips and tolls), explain it directly, no approval needed. Only escalate when unsure (granted by Vasco, 24 Nov 2026) |
| Customer asks for **our invoice** (GalgoSheets subscription) | Point them to the **Contabilidade** tab: https://galgosheets-backoffice-v2.netlify.app/contabilidade (see faq-7-sales-billing.md). |

Anything outside these rules still needs approval.

## Team conventions

Moved to [conventions.md](conventions.md).

## Who handles what

⚠️ Inferred from who answered which kind of question. Please correct.

| Person | Typically handles |
|---|---|
| **Vasco** | Most fleet questions; calculations and configuration (IVA, slot, commission); accounting questions; commercial topics (cancellations, partnerships, buying/selling companies); integrations with new partners |
| **Raffa (Raffael)** | **Owner of everything about vehicle management** (handovers/pickups, inspections, unassigned cars). **Exception:** associating plates/cards to drivers in Veículos e Cartões is part of **payments**, not vehicle management (confirmed by Vasco, Nov 2026). Also the manual adjustment for **drivers with earnings in more than one company** of the same customer (pass him the driver names, high priority on payment day; 16 Nov 2026). Also technical fixes: imports not updating, requesting platform codes, report corrections, account access; "resolved by phone" cases |
| **Milton** | Sales and onboarding (**product/how-to calls with existing customers are with Vasco**, confirmed 16 Nov 2026): demos, scheduling calls and accountant meetings, subscription links, IBAN for transfers |
| **Gonçalo** | Accounting / payment questions (recent) |
| **Transfers** (new product being launched, Nov 2026) | Any customer question about the Transfers product: ask the **Product Management** session before answering. Owner: **Vasco** (Milton is not involved). Timeline: **December = we set up the system; the pilot runs January to March/April** (depending on how it goes) (confirmed by Vasco, 25 Nov 2026) |
| **Sandra Martins** | **Until further notice, accounting questions go to Vasco, not Sandra:** tag Vasco (`<@U07MAMVEG7N>`) in #pedidos-contabilidade; he filters them and passes on what Sandra needs to see. Don't tag Sandra with questions (confirmed by Vasco, 13 Dec 2026). Previously: **accounting / tax questions from customers (accounting clients)**: tagged her in #pedidos-contabilidade (e.g. where/how to send us documents such as the monthly SAF-T from Bolt). **Exception:** the monthly closing (**fecho mensal**) not showing on the platform is a question for **Raffa** in #cs, not Sandra (confirmed by Vasco, 12 Dec 2026). **Technical IT/software questions about the accounting product** (app, recibos verdes emission, integrations): tag **Sergiu** in #pedidos-contabilidade (confirmed by Vasco, 25 Nov 2026). Also Accounting documents a customer sends us (e.g. Segurança Social letters with portal codes): forward the file to her on Slack, don't repeat any code in chat (confirmed by Vasco, 19 Nov 2026). Company-accounting documents (certidão permanente, ID cards) also belong on the customer's deal in the **Contabilidade Empresas** HubSpot pipeline; the HubSpot connector can't upload files, so ask Vasco to attach them |

Slack: Raffa is `@Raffael Perrutte`. In Jira (project SCRUM) Raffa's account is **"Tech Team"**: assign his tickets there. ⚠️ Confirm each person's Wati operator email, so conversations get assigned to the right person.

## Pinging people on Slack
Always **@-tag the person** (e.g. `<@U0C4R208657>` for Sandra), including in DMs and in thread replies, so they get a notification (Vasco, 20 Nov 2026). **Every #cs ping starts by tagging the owner of the request**, Vasco included (`<@U07MAMVEG7N>`): an untagged question like "Mauricio (Wati): … como respondo?" reaches nobody. Owners: Vasco `<@U07MAMVEG7N>` (existing customers), Milton `<@U0BDX60UUHY>` (commercial), Sandra `<@U0C4R208657>` (accounting), Raffa `<@U07M880N858>` (Autos, Anúncios and **all product bugs**, e.g. a recibo verde that didn't link, Pagamentos em lote errors; bugs are never Vasco's) (confirmed by Vasco, 9 Dec 2026). Replies often come **inside the thread** of our message: read the thread, not only the channel. **Tag format: only `<@USERID>`, never `<@USERID|Name>`** (the bot posts the label form as plain text and nobody is notified). Thread follow-ups that need the person also start with the tag (confirmed by Vasco, 15 Dec 2026).

## Instagram conversations
Wati also receives **Instagram** DMs (conversation `channel.type` = "instagram"). **Reply to them like any other conversation.** **Instagram leads are ours, not Milton's** (Vasco, 7 Dec 2026; replaces the earlier "sales leads go to Milton" rule). Deal with them ourselves: find out whether they are a fleet (or about to open one) or a driver, then explain all the products that fit them: the GalgoSheets back office for fleets, the driver app (recibos verdes, IVA, Segurança Social), accounting services, help setting up a TVDE company, and vehicle ads on viaturas.galgosheets.com. Never give a lead prices, only book a demo (confirmed by Vasco, 10 Dec 2026). Use details only from `faq-7-sales-billing.md` and `product-overview.md`. Asking for a phone number is still useful. **Exception: an Instagram lead who is opening a TVDE company or a fleet (company opening, accounting, back office) → ping Milton in #cs as soon as that is clear, with the lead's situation, while we keep the chat going** (confirmed by Vasco, 21 Dec 2026). Instagram has no templates: outside the 24h window we can't write, so the reply waits until the lead writes again.

**What the Instagram lead is answering** (confirmed by Milton, 10 Dec 2026). Milton starts these conversations with one of two messages, and we take over when the lead replies:
- **To influencers / TVDE content creators:** a partnership invite. It says we automate TVDE drivers' accounting and that the influencer is paid per account opened with their code, plus a percentage of what those accounts bill. It ends with "Tem 15 minutos esta semana para lhe mostrar a app?". A reply like "Tenho interesse", or a phone number, means yes to the 15-minute demo. Send the driver app link (https://galgosheets-drivers.netlify.app) and ask for a day and time. When they give one, create a Google Meet with the lead and Milton as attendees and post a bot ping to Milton with the slot. Questions about the partnership terms (commission, code, payments) go to Milton; never state terms ourselves.
- **To drivers:** "Olá! É motorista TVDE?". A "Sim" means they are a driver. Send the driver-app message: what the app does (recibos verdes, IVA and Segurança Social slips), the link and the shop link (https://galgosheets-tvde.myshopify.com/). **Don't offer or book meetings with drivers**: on Instagram, meetings are only for influencers and fleet managers; drivers only get the app information (confirmed by Milton, 10 Dec 2026). **Never give a lead prices** (confirmed by Vasco, 10 Dec 2026).
- **Booking the influencer demo** (confirmed by Milton, 10 Dec 2026): also ask the influencer for their **email**, and book a **30-minute** meeting inside the "Demo block" or "Call/demo" blocks of Milton's calendar (see his "Weekly plan" calendar). Create the Google Meet with the influencer and Milton as attendees.
- **Milton's opener is NOT visible in Wati**: an Instagram chat that starts with a bare "Sim", "Sim, porquê?" or similar, with no history, is a reply to Milton's "Olá! É motorista TVDE?". Send the driver-app message straight away; never answer "Em que podemos ajudar?" (confirmed by Vasco, 21 Dec 2026).
- **If it isn't clear which message they got** (e.g. a bare "Sim"), send a reply that fits both: the driver app plus a question about a day and time for the 15 minutes.

**Leads: always end by suggesting a meeting** (confirmed by Vasco, 11 Dec 2026): every answer to a new lead (fleet or driver, any channel) ends by suggesting a quick meeting and asking what day and time suit them. Instagram drivers are the exception (no meeting; driver-app info only, per Milton above).

**Sales follow-up with drivers (leads):** if a driver lead hasn't answered our last message, send a short follow-up **2 hours after our last message** (sent without asking; it is a standing rule). E.g. "Conseguiu ver a app? Se quiser marcar a reunião com a contabilista, diga-me o dia e a hora que lhe dão mais jeito." On Instagram this only works while the 24h window is still open (confirmed by Vasco, 8 Dec 2026).

## Customer asks for a call
**Never say we'll call** unless we know the exact reason. First ask what it's about: the driver, the week, the value, a print. Answer it from the KB if you can. Escalate only once the question is clear (confirmed by Vasco, 2 Dec 2026). This applies even when they ask for Vasco (or anyone) by name and leave a phone number: ask the subject in Wati before pinging anyone (confirmed by Vasco, 9 Dec 2026).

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

### Customer reports a known bug (e.g. charges imported but missing from the driver's report)
Don't ask the customer which driver it is. Reply straight away: it's a known problem, it's registered and we're fixing it. In the same check, ask the FMD session to work out **per driver** which charges are missing and how much, then send the customer those amounts. Example: Prio Electric charges from the Monday of the week imported but not passed to the driver = SCRUM-250 (confirmed by Vasco, 15 Dec 2026).

### Customer asks for new columns / a formula change
Before passing it to Vasco, ask the customer: (1) what each column does: **adds or subtracts** from the driver's total; (2) whether the values are **entered manually** or need an **automation** (e.g. a % of Uber/Bolt revenue). Then read the current formula (`ver_formulas_total`) and send it to Vasco with the answers (confirmed by Vasco, 23 Nov 2026).

**Never confirm when a formula change will be done** (not even repeating the date the customer asked for): say we are dealing with it and will tell them when it is ready. Old-platform customers (no formula in `ver_formulas_total`): also push the move to the new platform (no extra cost) and offer a day to show it. Ask the PM session for a Jira ticket and its estimate, and give Vasco the key and the estimate (confirmed by Vasco, 15 Dec 2026).

## Autos completos accounts and legal-compliance requests
- **Any request to open an Autos completos account (new user/access for the Autos) → ping Raffa in #cs** (confirmed by Vasco, 4 Dec 2026). This is account creation, not a login problem; login/password problems still go to Vasco.
- **Feature requests that touch the law** (working hours, driving/rest times, reopening a closed day in the Registo de Horas): never agree or say "faz todo o sentido". Acknowledge neutrally ("Obrigado, vamos analisar") and bring it to Vasco: it must be checked against the law first (confirmed by Vasco, 4 Dec 2026).

- **A customer is missing a GalgoSheets invoice** (not in the Contabilidade tab, or missing from their accounting): **ask the Finance GalgoSheets Claude session to send it to us** (PDF link), then forward it to the customer. **Always the Finance session, never a person** (not Vasco, Sandra or anyone in Slack) for missing GalgoSheets invoices (confirmed by Vasco, 13 Dec 2026). No Slack ping. Other questions about our own invoices → Vasco in #cs, not Sandra (confirmed by Vasco, 13 Dec 2026).
