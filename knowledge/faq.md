# FAQ: recurring questions and how we answer

Customer questions are shown in Portuguese, as customers write them. **Answers** are in Portuguese, written the way the team answers: short, friendly, "você" form, and no emojis (see escalation.md › Team conventions). **"Refresh" in customer messages is always "atualizar a página"** (PT-PT and PT-BR), never "fazer refresh" (confirmed by Vasco, 23 Nov 2026). ➡️ marks what to do internally.

> **Rule: customer's name** (confirmed by Vasco, 30 Nov 2026, repeated 3 Dec 2026): use the customer's name **only in the opening greeting** of a new conversation ("Bom dia <nome>!"). **Never** put the name in any other message ("<nome>, ...", "Obrigado, <nome>"). Mid-conversation messages go straight to the point.

> Rule: if the answer needs someone to look at the customer's account, change data, or log in to a platform, **don't invent a fix**. Tell the customer the team will look at it, and escalate (see escalation.md).

---

## 1. Codes and access to platforms

### "Recebi um código da Prio / Bolt / Uber" (customer forwards a code)
The team triggered a login to the customer's platform account. Codes expire within minutes.
**Answer:** "Obrigado! Já estamos a tratar." ➡️ Pass the code to the team immediately (Raffa/Vasco). Don't keep it or reuse it.

### "Vai receber um código" / "Pode pedir o código?"
**When the team (e.g. Raffa in #cs) asks us to request an SMS/email code from a customer**, use the approved template **`pedir_codigo_sms_plataforma`** (params: `name`, `plataform` = the platform, e.g. "Prio"). It asks the customer to tell us when we can request the code (confirmed by Vasco, 7 Dec 2026). Requests from Raffa in #cs to send these messages: just send them.
**Answer:** "Vamos pedir agora o acesso. Vai receber um código por SMS ou email da [plataforma]. Assim que receber, envie-nos por aqui, por favor (o código expira em poucos minutos)."

### "Alterei a password da Uber/Bolt/Prio" / "a Uber deixou de atualizar"
When the customer changes a platform password, our sync stops. **We don't have their passwords, so the customer updates the new password in GalgoSheets themselves** (Plataformas → change credentials). Send the video. If the platform then sends a verification code (Uber SMS can be slow, but it arrives), they forward it to us.
**Answer:** "A nova senha tem de ser atualizada por si na GalgoSheets, porque nós não temos acesso às senhas. Este vídeo mostra como fazer: https://www.loom.com/share/691652278b694adbb88f64401d9a9709" (confirmed by Vasco, 26 Nov 2026). Never say "vamos voltar a ligar a sua conta" — the team can't without the password.

### "Qual é a minha senha?" / "esqueci-me da password"
**We don't handle passwords.** Send the customer the video on how to reset the password (confirmed by Vasco, 23 Nov 2026). **Answer:** "Por segurança não temos acesso às senhas. Pode redefinir a sua senha facilmente: este vídeo mostra como https://www.loom.com/share/cc4433e5285e4efc82728803ad245883"

### "Não consigo entrar na plataforma" / "a senha não dá"
➡️ Check whether they're using the new back office and still have the initial password. **Don't send passwords in the chat.** Escalate so the team can reset it.
**Answer:** "Vamos verificar o seu acesso e já lhe dizemos alguma coisa."
**"Qual é o email de login?"** Look it up in the **"TVDE Users"** Google Sheet (spreadsheet `1O_dw0gZTHHaSSip5OGMk2cU36oJrsZ7LrQiKVc29udY`, column B = Conta, column C = Email). **First check in HubSpot that the person's number is a contact associated with that company's deal**; if not, follow the "Unknown number asking for sensitive account information" rule in escalation.md. Send only the email, never a password (confirmed by Vasco, 3 Dec 2026).

### "Não recebi o código de verificação da Segurança Social / Finanças" (accounting customers)
When we log in to Segurança Social or Finanças for the customer, the site sends an SMS to the customer's phone. Without that code we can't get in.
**Answer:** "Para entrarmos na Segurança Social, depois das credenciais o site envia um código por SMS para o seu telemóvel. Avise-nos quando estiver disponível para recebermos o código e fazemos tudo na hora."

---

## 2. Data not updated / values don't match

### Platform status boxes (top of Calcular Pagamentos)
Each source (Bolt, Uber, Prio, Prio Electric, Via Verde…) has a box. **Green "Ver dados"** = that week's data is imported. **Yellow/orange ("Sem dados")**: only **Uber** takes time to synchronise on Monday morning (ready before 10:00, see known-issues.md): wait and atualizar a página. **Every other source (Bolt, POP, Via Verde, Prio…) syncs when the customer logs in**: if it isn't green, that source **has no data** for the week (e.g. no trips/charges), not "still syncing" (confirmed by Vasco, 23 Nov 2026).

### "Paguei a mais na fatura da Prio / Prio Electric" (invoice doesn't match the report)
**First debug question: what is the date of the Prio invoice?** Prio invoices cover a different period from our Monday–Sunday weeks, so most differences are charges that fall in another week (confirmed by Vasco, 7 Dec 2026). Then compare the invoice's charges with the report for the weeks it covers.

### "Os dados da EDP não aparecem" / EDP box shows "No data"
**EDP has no automatic sync.** The customer has to add the EDP charges manually (confirmed by Vasco, 7 Dec 2026). Don't say it "syncs on login".

### "Como adiciono os dados manualmente?" (platform/fuel supplier without integration, e.g. Alves Bandeira)
In **Plataformas**, these platforms show "Upload manual" with an upload button and "Atualizado até <date>".
**Answer (team's standard text):** "Caso a plataforma em causa não tenha integração automática, pode adicionar o ficheiro Excel/CSV que extrair do portal dessa mesma plataforma. No separador Plataformas, no cartão da plataforma, clique no botão de upload. Este vídeo explica bem: https://www.loom.com/share/385bcbc064be4d2c8f319fed7ab17c62" (confirmed by Vasco, 16 Nov 2026)

### "Como descarrego o ficheiro da Tesla se a semana tem dias de dois meses?"
**Answer:** "Descarregue da Tesla o ficheiro de cada mês em separado (ex.: novembro e dezembro) e adicione os dois na plataforma." (confirmed by Vasco, 7 Dec 2026)

### "Conseguimos incorporar os carregamentos da app Tesla?"
No: Tesla does not allow syncing through its app. There's a Wati quick reply with a video for this; use it (Vasco answered with it, 30 Nov 2026). **Answer:** "A Tesla não permite sincronização através da app." + the quick-reply video.
**But:** if the fleet enrols in **Tesla for Business**, we can sync the charging. Sign-up link (PT): https://accounts.tesla.com/pt_PT/business/get-started. Tell them to let us know once it's done so we help connect it (confirmed by Vasco, 30 Nov 2026).

### "Quando vamos ter integração da Atlante?" / "Vou usar um cartão Atlante, conseguem integrar?"
Not yet: we're waiting on Atlante to finish the integration on their side. They're slow, so **don't give an estimate** (confirmed by Vasco, 7 Dec 2026).
**Answer:** "Ainda não. A integração com a Atlante depende deles e estamos à espera que a terminem do lado deles. Como está a ser lenta, não conseguimos dar uma previsão de data."

### "Não encontro a POP na lista de plataformas" / "Quando vamos ter integração da POP?"
POP is supported. In Plataformas (https://galgosheets-backoffice-v2.netlify.app/platforms), top right, "Adicionar Plataformas". If POP isn't in the list, ask them to **refresh the page** (about 20 customers have already added it). (Confirmed by Vasco, 17 Nov 2026.)

### "Podem incluir a VLOZ?"
VLOZ is **not supported yet** (confirmed by Vasco, 30 Nov 2026). **Answer:** "De momento ainda não temos integração com a VLOZ."

### "Adicionei a POP mas diz 'Upload manual'. O que quer dizer?"
POP has no automatic integration: it works by file upload, but **we do the upload for the customer**. **Answer:** "Quer dizer que a POP funciona por carregamento de ficheiro, mas somos nós que tratamos disso. Não precisa de fazer nada." (confirmed by Vasco, 17 Nov 2026)

### "O valor da POP não bate certo" / POP Bruto lower than expected
POP amounts can include **cancellation fees** for trips that didn't happen. Example: one trip plus a 3,50 € cancellation fee for another gives 4,25 €. Check the trips before escalating (confirmed by Vasco, 23 Nov 2026).

### "A POP (ou outra plataforma) indica que ainda não está sincronizada"
If the fleet had **no trips** on that platform that week, it's normal for it to show as not synchronised. **Answer:** "Teve viagens na POP esta semana? Se não teve, é normal aparecer como não sincronizada." (Vasco, 16 Nov 2026)

### "Posso ter 2 ou 3 escalões de comissão para um motorista?" (tiers, conditional rules)
➡️ **Yes.** We allow rules for **every column**: tiers (escalões), conditions, anything. The customer just asks and **we configure it** (confirmed by Vasco, 3 Dec 2026). Ask for the details (thresholds, percentages, which drivers), then pass them to the team.
**Answer:** "Sim, é possível. Podemos configurar regras para qualquer coluna: escalões, condições, o que precisar. Basta dizer-nos como quer os escalões (por exemplo, a partir de que valores muda a percentagem) e nós configuramos."
**Commission by €/km (tiers by euros per km):** possible, but the fleet **must first sync a GPS platform** (the km come from GPS). Ask which GPS they use (confirmed by Vasco, 7 Dec 2026). **Answer:** "Conseguimos configurar, mas para termos os km de cada motorista é preciso primeiro sincronizar uma plataforma de GPS das viaturas. Que GPS usa nas viaturas?"

### "Um motorista fez parte da semana a slot e parte a comissão (carros diferentes)"
Ask whether it will happen often. If not: do it **manually this week**, and from next week keep that driver on **only one** model (commission or slot). Draft: "Isto é algo que vai acontecer com frequência? Se não, esta semana pode fazer manualmente e, a partir da próxima semana, mantenha para esse motorista só comissão ou só slot." (confirmed by Vasco, 16 Nov 2026)

### "Podem enviar esta mensagem a todos os meus motoristas?" (fleet notices, e.g. new prices, bonuses)
Yes, we can send it, but we charge the cost of the extra WhatsApp messages: only what WhatsApp (Meta) charges us. Current Meta rate for Portuguese numbers: **marketing message €0.049 per delivered message**. Give an example of the total and ask the customer to confirm before sending. (Vasco, 16 Nov 2026)

### "Removo um motorista e ele volta a aparecer"
If a driver keeps coming back after being removed, it's because **he still has earnings that week**. Even if he didn't work, **any adjustment** that week (Uber/Bolt) stops the system from deleting him. Once he has no more transactions, he can be removed. (Vasco, 16 Nov 2026)

### "Há algum relatório com o valor bruto da Uber por motorista?"
Yes. The **Uber "Ganhos dos motoristas" report** (downloaded in Uber itself) has the gross and every other value itemised. The week can also be downloaded from our back office in Cálculo, but Uber's report is the best one for the full breakdown (confirmed by Raffa, 2 Dec 2026).
**Answer:** "Sim: na própria Uber, o relatório de Ganhos dos motoristas tem o valor bruto e os restantes valores discriminados. Também pode descarregar a semana no nosso backoffice, no Cálculo dos pagamentos, mas para ver todos os valores discriminados o melhor é descarregar o relatório diretamente na Uber."

### "O IVA da Uber não bate com 6% do bruto" (fleet uses "IVA indicado pelas plataformas")
With **"IVA indicado pelas plataformas"**, the VAT is the **real VAT the fleet has to pay**, so it's correct; it's roughly the gross minus tips and tolls. It won't match a simple 6%. Most fleets **don't** choose this option: drivers don't understand VAT, the fleet can't explain it, and drivers think they're being cheated. So most fleets calculate it **on the net (Ganhos Líquidos)** or **on gross minus tips and tolls**. Send the explanation (2 short messages) plus the screenshot `knowledge/images/iva-6-plataformas-opcoes.png` (confirmed by Vasco, 17 Nov 2026).

### "Os carregamentos/combustível dos motoristas são calculados com ou sem IVA?"
It's a **configuration of each customer's account**: charging/fuel can be calculated with or without IVA, as set up for them. **Fuel/charging (Prio, etc.)** uses the toggle **"Calcular combustível com IVA (23%)"** in Configurações → tab "Cálculo de Pagamentos" (on = cost includes 23% IVA, off = without IVA). Don't confuse it with the platform earnings VAT ("Como cobrar o 6% de IVA das plataformas"): ask which one the customer means. Answer: "Isso é uma configuração da sua conta: os carregamentos podem ser calculados com ou sem IVA, conforme estiver definido. Se quiser confirmar ou alterar, diga-nos." Changing it is a configuration change → Vasco. (confirmed by Vasco, 16 Nov 2026)
The account setting is **"Como cobrar o 6% de IVA das plataformas"**, with these options: *Não cobrar*; *IVA indicado pelas plataformas* (the real amounts the platforms show); or a common operator method: *Ganhos Brutos* (1060 − 1060/1.06), *Ganhos Brutos excl. gorjetas e portagens*, *Ganhos Líquidos* (× 6%), *Ganhos Líquidos excl. gorjetas e portagens*. Check which one the customer has before answering.
**Where to change it (the customer can do it):** https://galgosheets-backoffice-v2.netlify.app/calcular-pagamentos/configuracoes → tab **"Cálculo de Pagamentos"** → choose the VAT option and save. The IVA value in Cálculo updates straight away (no refresh needed; this is internal info, don't mention refresh to the customer); the **reports must be generated again**. Best done on a **Monday, before the payments**. Some fleet owners have asked that nobody changes base settings without their consent: if the person asking isn't the owner, tell them to confirm with the owner first (confirmed by Vasco, 17 Nov 2026). Then, per driver: tab **"Associar Veículos e Cartões"**, column **"IVA Plataformas"**: 6 (%) for drivers to charge, 0 for the others.

### "Ao começar a nova semana, os novos motoristas não entram automaticamente?"
Two different cases, so first ask which one the customer means:
- **Opening the system on Monday** (normal weekly import): it should fetch **all new drivers from Uber and Bolt**. If one is missing, check whether they worked last week / Uber is synced, then escalate.
- **"Preparar nova semana"**: the system only fetches **new drivers from Bolt**, not from Uber. New Uber drivers have to be added manually (video: https://www.loom.com/share/17e078ab4704434eb72a6616adb43f91). (Vasco, 16 Nov 2026)

### "Adicionei um motorista novo e não aparece" / "new driver not showing"
**Answer:** if the driver isn't there, either they **didn't work last week**, or the **Uber/Bolt data isn't synchronised yet**. If the Uber or Bolt box is yellow, wait and refresh. EN draft: "If the new driver is not showing, it means he didn't work last week, or the Uber/Bolt data is not synchronised yet. You can check it at the top of the page: if the Uber or Bolt box is green ("Ver dados"), the data is already there. If it's yellow, please wait a bit and refresh the page." (confirmed by Vasco, 16 Nov 2026)

### "Esta dívida acumulada não está certa" / "o motorista não devia ter esta dívida"
Check the driver with `ver_dividas_motorista`: Dívida Acumulada = debt carried from past weeks + this week's negative total. Explain the breakdown. If the customer says a carried debt from a past week shouldn't be there, **they delete it manually in the Mapa de Dívidas, in the week where it was registered**; it then disappears from the accumulated debt. Send the debt video https://www.loom.com/share/4b80573326ea4fc89eb6e134a4862d6f (confirmed by Vasco, 30 Nov 2026).

### "O motorista quer que lhe devolva o IVA que lhe foi retido"
No. The IVA is owed by the **company** to the State (Finanças); that's why it is always deducted from the drivers. The fleet doesn't have to give it back to the driver (confirmed by Sandra/accounting, 30 Nov 2026).
**Answer:** "O IVA é a empresa que tem de o pagar ao Estado, e é por isso que esse valor é sempre retirado aos motoristas. O IVA retido não é um valor que tenha de devolver ao motorista."

### "Este motorista não paga IVA" / Total lower than expected by exactly the Uber/Bolt IVA
The IVA deducted from Uber and Bolt is controlled per driver by the customer, not by us: **Veículos e Cartões → column "IVA Plataformas"**. If the driver doesn't pay VAT, the customer sets it to **0%** and recalculates. If a customer's own sum differs from the Total by exactly the "Uber IVA"/"Bolt IVA" values, this is the reason (confirmed by Vasco, 30 Nov 2026).
**Answer:** "Nesse caso, basta ir a Veículos e Cartões e, na linha desse motorista, pôr 0% na coluna IVA Plataformas. Assim deixa de ser descontado o IVA da Uber e da Bolt. Depois volte a calcular os pagamentos."

### "O Total do motorista aparece 0 €" / "porque é que o total está a zero?"
Most likely the driver's **debt** absorbs the week's value. Tell the customer to check the **Dívida** and **Dívida Sem. Passada** columns for that driver, and give the breakdown from `ver_dividas_motorista`.

**How it works:** when a driver ends a week negative, the system records that amount as debt ("total negativo"). The next week it brings the debt forward ("Dívida Sem. Passada") and takes as much as it can from the week's earnings in the **Dívida** column. If the earnings only cover part of the debt, the Total becomes 0 € and the rest carries to the following week.

**Answer (with the breakdown):** "Quando o Total de um motorista aparece a 0 €, normalmente é por causa da dívida. Veja as colunas Dívida e Dívida Sem. Passada desse motorista. Neste caso, o [motorista] ficou negativo nas semanas de [datas], por isso tinha [X] € de dívida da semana passada. Esta semana abateram-se [Y] € na coluna Dívida, por isso o total fica a 0 €, e passam [X−Y] € de dívida para a próxima semana." (confirmed by Vasco, 30 Nov 2026)

### "O motorista aparece com dois nomes diferentes" (e.g. in an old Auto vs the drivers list)
The driver was added **manually** with one name, and the platform (Uber/Bolt) has him under another, so two records appear. **Answer:** "Isto acontece porque o motorista foi adicionado manualmente com um nome diferente do que tem na plataforma. Recomendamos colocar sempre o nome do motorista igual ao da plataforma (Uber/Bolt)." (confirmed by Raffa, 28 Nov 2026)

### "A Bolt pede para mudar a chave da API para V2 (a V1 caduca)"
Bolt is retiring fleet API keys V1 (expiry 31 Jan 2027). The team is already handling the switch to V2; the customer doesn't need to do anything. **Answer:** "Obrigado pelo aviso. Não precisa de se preocupar, já estamos a tratar da mudança para a API V2 da Bolt." (confirmed by Vasco, 18 Nov 2026)

### "Vou trocar de viatura com um motorista. Como faço?"
Send the Loom showing how to change the vehicle in **Veículos e Cartões**: https://www.loom.com/share/fd77078c522543f694d4611fb301c0f8 (confirmed by Vasco, 18 Nov 2026)

### "A Uber/Bolt/Prio ainda não atualizou" / "valores a zero"
First check the platform status boxes (above): on Monday morning a yellow box usually just means wait and refresh. Otherwise the integration needs a new login (code) or the data is delayed.
**Answer:** "Vamos ver a sua conta agora." ➡️ Escalate. Once fixed: "Já está, pode atualizar a página e calcular os pagamentos."

### "O valor da Uber não bate certo com o que vejo na Uber"
**Answer:** "Os valores que importamos vêm dos relatórios da Uber. Quando há diferenças face à página de Rendimentos, normalmente são ajustes de semanas anteriores ou devoluções. Confirme por favor que selecionou exatamente o mesmo período (no calendário escolha 'Personalizado' com as datas da semana)."
➡️ If they still disagree, escalate with the driver's name and week.

### "A Via Verde não bate certo" / "o valor debitado é diferente"
**Answer:** "A Via Verde nunca bate certo a 100% com a semana, porque o período de cobrança da Via Verde está sempre atrasado e há valores já cobrados anteriormente. Não fica a perder — os valores são cobrados ao motorista quando entram no extrato."

### "Como adiciono uma nova plataforma?" (Via Verde, Prio, Bolt…)
**Answer** (the team's quick reply, Nov 2026): "Para adicionar uma nova plataforma basta ir a Plataformas (https://galgosheets-backoffice-v2.netlify.app/platforms) e, no canto superior direito, clicar em 'Adicionar Plataformas'. Lá pode ver as plataformas que suportamos. Caso haja alguma que precise que nós suportemos é só dizer."
For a platform without integration, see video-library.md (upload Excel/CSV).

### "A Via Verde é ativada automaticamente para cada novo veículo?"
Yes. Vehicles are **added automatically** when they appear in Via Verde **and there are charges on that plate**. No setup is needed. (Confirmed by Vasco, Nov 2026.)
**Answer:** "Não precisa de fazer nada. Os veículos são adicionados automaticamente assim que aparecem na Via Verde e há cobranças na respetiva matrícula."

### "Alguns carros não aparecem, mas os motoristas sim" / "some cars are not showing"
The car has had **no Via Verde charges** yet, so it wasn't added automatically. The customer can add it manually: in the **Matrículas** column, open the driver's plate dropdown and click **"+ Criar matrícula"**. (Confirmed by Vasco, 19 Nov 2026.)
**Answer (EN):** "The cars that are not showing are the ones with no Via Verde charges yet. Cars are added automatically when there are Via Verde charges on that plate." + "You can also add them manually: in the plates (Matrículas) column, open the dropdown for the driver and click \"+ Criar matrícula\"."

### "Posso continuar a usar a planilha antiga da GalgoSheets?"
➡️ **Yes, no problem.** But always ask what they use it for: it shows what's missing in the new system, and it's a great opportunity to ask for feedback (confirmed by Vasco, 3 Dec 2026). **General rule: whenever a customer works around the system, ask what they need.**
**Answer:** "Sim, pode continuar a usá-la, não há problema nenhum. Que informações costuma registar lá? Assim percebemos o que lhe faz falta no sistema novo e podemos melhorá-lo."
If they keep vehicle/driver info there, suggest the **Autos simplificados** (everything centralized, much easier; it's a matter of getting used to it) and send the loom https://www.loom.com/share/212a7d23c1314239920b895efe623132 (confirmed by Vasco, 3 Dec 2026).

### "Troquei a matrícula mas a Via Verde continua a mostrar a matrícula antiga"
Via Verde data is synchronised from Via Verde: **as long as a plate is present in the customer's Via Verde account, we keep importing it**. Ask what they mean by "changing" the plate and for an example (old plate, new plate, driver) (confirmed by Vasco, 23 Nov 2026). **Once a plate is added it stays in the list for good; that doesn't mean there are charges on it.** Answer: "Depois de uma matrícula ser adicionada, ela fica sempre na lista. Isso não quer dizer que haja cobranças nessas matrículas."
**Answer:** "Os dados da Via Verde são sincronizados diretamente da Via Verde: enquanto uma matrícula estiver presente na sua conta Via Verde, nós continuamos a importá-la. O que quer dizer exatamente com trocar a matrícula? Pode dar-nos um exemplo (a matrícula antiga, a nova e o motorista)?"

### "A matrícula é associada ao motorista automaticamente?"
**No.** Associating plates to drivers is part of **payments** (not vehicle management) and is done **manually in Veículos e Cartões, under the Calcular Pagamentos tab**. (Confirmed by Vasco, Nov 2026.)
**Answer:** "Não, a matrícula não é associada automaticamente ao motorista. Isso é feito manualmente em Veículos e Cartões, no separador Calcular Pagamentos."

### "A Prio gasóleo só aparece até dia X"
**Answer:** "O sistema mostra a data do último abastecimento — se não houve abastecimentos depois disso, é normal."

### "Aparece um aviso de dados não disponíveis"
➡️ Often there were simply no charges that week on that card or platform (e.g. only Prio Electric, no Prio diesel). Check, or escalate.

---

## 3. Drivers in the system

### "Preciso do total mensal de cada motorista" (e.g. to issue receipts)
Answer it directly, no escalation: tell them to turn on the **Mapa de Recibos Verdes** feature (Configurações); it shows the total per driver for the receipts. (The Histórico only shows week by week.) (Confirmed by Vasco, 7 Dec 2026.)
**Answer:** "Ative o Mapa de Recibos Verdes nas Configurações; depois fica no menu Calcular Pagamentos → Mapa de Recibos Verdes, onde consegue acompanhar o total de cada motorista para os recibos: https://app.galgosheets.com/mapa-recibos-verdes"

### "Tenho 2 motoristas diferentes com o mesmo nome" / "como renomeio um motorista?"
Two **different people** with the same name (the opposite of a duplicate, so **don't send the merge video**): the customer renames one of them in the **Motoristas** page. If the customer just says "tenho 2 X", ask whether they are the same person or two different people before answering (confirmed by Vasco, 7 Dec 2026).
**Answer:** "Para os distinguir, vá à página Motoristas, abra um dos motoristas e altere o nome dele aí (por exemplo, acrescentando o outro apelido)."

### "Tenho o mesmo motorista em 2 linhas / nomes duplicados" / "podem associar o motorista X da Uber e Y da Bolt?"
**Two IDs from the same platform** (e.g. 2 Bolt IDs for one driver): the customer can't merge those; **Raffa** merges them (ping him in #cs).
Uber + Bolt duplicates: the **customer merges them himself**. Don't escalate to the team; send this answer (confirmed by Vasco, 16 Nov 2026).
**Answer:** "Quando um motorista aparece em 2 linhas, é porque o sistema não conseguiu juntar o ID da Uber e da Bolt (o motorista tem nomes diferentes nas 2 plataformas). Este vídeo explica como juntar os dois: https://www.loom.com/share/9f072c9f6b514d5f846a67abf782529c"

### "Posso inativar um motorista em vez de o excluir?"
**No.** Drivers can't be deactivated, only deleted. Deleting is safe: if the driver has earnings again, the system adds them back automatically (confirmed by Vasco, 2 Dec 2026).
**Answer:** "Não existe a opção de inativar: só de excluir. Pode excluir o motorista à vontade: se ele voltar a ter ganhos, o sistema volta a adicioná-lo automaticamente."
**Debts, cauções, parcelamentos aren't lost:** when the driver comes back with earnings, all their debts, cauções and installments come back too (confirmed by Raffa, 2 Dec 2026). Answer: "Quando o motorista volta a aparecer com faturação, todos os dados de dívidas, cauções e parcelamentos voltam. Por isso pode excluí-lo sem perder essa informação."
**Want to keep tracking a deleted driver's debt?** No need to wait for them to come back: after deleting, the debts etc. are still visible, e.g. the Mapa de Dívidas has a filter for inactive drivers (confirmed by Raffa, 3 Dec 2026). Answer: "Mesmo depois de excluir o motorista, continua a conseguir acompanhar as dívidas dele. No Mapa de Dívidas, por exemplo, há um filtro para motoristas inativos. Assim ele deixa de aparecer nos ativos e não atrapalha o fecho."

### "Como excluo/apago um motorista que já não trabalha comigo?"
**Answer:** "Basta excluir da lista de motoristas. Este vídeo explica bem: https://www.loom.com/share/2e77d84c328f4edd914f1965217a3188" (new video, Vasco 18 Nov 2026; the old one e3b1a53e… shows a 3-dots menu that no longer exists)

### "Tem viaturas para alugar?" / "Quero alugar as minhas viaturas a motoristas" / "conseguiram alguma coisa sobre o aluguer de viaturas?"
Tell them about the new **Anúncios de Viaturas** feature (confirmed by Vasco, 7 Dec 2026): Backoffice GalgoSheets > Viaturas > Anúncios > Publicar anúncio; drivers request the car there.
**Answer:** "Temos uma novidade, os Anúncios de Viaturas. Pode anunciar as suas viaturas em Backoffice GalgoSheets > Viaturas > Anúncios > Publicar anúncio, e os motoristas interessados fazem o pedido por lá. Neste vídeo mostramos o processo completo, do anúncio ao pedido do motorista: https://drive.google.com/file/d/1N8FBK0nqmRvifBCdH-zxyp0MxtwFg03N/view"

### "A frota pode emitir os recibos verdes pelos motoristas (pela App)?"
Not yet: today **only the driver can issue it, through the App**. The team is working on letting the fleet do it (there's a Jira ticket); don't give a date (confirmed by Raffa, 7 Dec 2026). Before escalating questions like this, check Jira and the frontend code first.
Vasco's version (7 Dec 2026): if they want, the fleet can log in to each driver's App and issue it there, but it takes a lot of time; once recibos verdes are embedded in the fleet back office they can do it there.
**Answer:** "Se quiser, pode entrar na App de cada motorista e emitir por lá, mas vai demorar-lhe muito tempo. Quando tivermos os recibos verdes integrados no backoffice da frota, já vai poder emitir diretamente por lá." (no date)

### "Como funciona a parceria entre a APTAD e a GalgoSheets?" / "o link pede quota de 72 € + 7 € de jóia"
APTAD = Associação Portuguesa de Transportadores em Automóveis Descaracterizados, the association of TVDE operators (100+ companies, ~15% of the market, member of CCP). GalgoSheets is a partner; the Nov 2026 email "A sua frota tem voz? Conheça a APTAD" introduced it, with the sign-up link https://inscricao.aptad.pt/. Membership and the fee are paid **directly to APTAD**, are optional and don't change the GalgoSheets account. Associates get "condições exclusivas junto de parceiros como a GalgoSheets": **don't promise any specific discount**; if asked what they are, ask Vasco.
**Answer:** "A APTAD é a associação que representa os operadores TVDE em Portugal (acompanha a nova lei TVDE, reúne com AMT, IMT e ACT e defende os operadores junto das plataformas). A GalgoSheets é parceira da APTAD, e o email foi para a dar a conhecer. A inscrição e a quota são feitas diretamente com a APTAD, não com a GalgoSheets. A adesão é opcional e não muda nada na sua conta GalgoSheets."

### "O motorista tem uma viatura da própria empresa dele (proprietária) e o aluguer não entra no relatório"
If the driver's own company (set as the vehicle owner) pays the fleet a slot, fill in the **Slot** value to charge that company, instead of Aluguer (confirmed by Vasco, 7 Dec 2026).
**Answer:** "Se é a empresa [nome] que lhe paga uma slot, tem de preencher o valor de slot que quer cobrar à empresa (na coluna Slot do Cálculo), em vez do aluguer."

### "Qual a diferença entre Aluguer e Aluguer proprietário?"
**Aluguer** = what's charged to the driver for using the vehicle (subtracted). **Aluguer proprietário** = a feature to **pay the vehicle's owner directly** the amount charged to the driver in Aluguer. Only applies when the **vehicle owner is not the fleet**. The owner of each vehicle is set on the **Viaturas** page (confirmed by Vasco, 23 Nov 2026). **If the owner is an investor (not a driver yet), first create him manually in the Motoristas tab** (add-driver video https://www.loom.com/share/17e078ab4704434eb72a6616adb43f91), then set him as owner in Viaturas (confirmed by Vasco, 23 Nov 2026).
**Answer:** "O Aluguer é o valor que é descontado ao motorista pelo uso da viatura. O Aluguer proprietário serve para pagar diretamente ao dono da viatura o valor cobrado ao motorista no Aluguer. Só se aplica quando o dono da viatura não é a frota. Pode indicar quem é o proprietário de cada viatura na página Viaturas."
**"Onde aparece que o dono da viatura passa a receber o aluguer?"** → "Na página Viaturas há uma coluna onde define quem é o proprietário de cada viatura. A partir desse momento, o valor de aluguer cobrado ao motorista que tiver essa viatura vai automaticamente para o proprietário." (confirmed by Vasco, 3 Dec 2026)

### "Um motorista alugou o carro dele a outro motorista nosso. Como passo o valor para o dono?"
Use **Aluguer proprietário**: set the driver who owns the car as its owner in **Viaturas**, assign the car to the driver who uses it in **Veículos e Cartões**, and put the rent in that driver's **Aluguer** column in Cálculo. The rent then goes automatically to the owner, so no manual pass-through or credit is needed. If the amount was already charged in Cobranças Variadas, remove it there so it isn't charged twice (confirmed by Vasco, 7 Dec 2026).
**Answer:** "Pode usar o Aluguer proprietário: na página Viaturas indique o motorista dono como proprietário do carro; em Veículos e Cartões ponha o carro com o motorista que o usa; e no Cálculo, coluna Aluguer, ponha o valor nesse motorista (retirando-o das Cobranças Variadas, se já lá estiver). O aluguer vai automaticamente para o proprietário."

### "Um motorista deixou o carro alugado com outro motorista" / "como passo o aluguer para outro motorista?"
**Any change to a rent charge is always made on the Cálculo page, column Aluguer** (confirmed by Vasco, 23 Nov 2026). Change the value there for the drivers involved in those weeks. If the customer actually needs to spread an amount over several weeks, that's a **parcelamento**: send the two Mapa de Parcelamentos videos.
**Answer:** "Para isso, basta alterar o valor do aluguer na página Cálculo, na coluna Aluguer, para os motoristas em causa nestas semanas."

### "O saldo/dívida da semana passada é calculado automaticamente?"
If they mean the **Dívida Acumulada**: yes, it's automatic. They can check it in the Mapa de Dívidas and should get the video https://www.loom.com/share/4b80573326ea4fc89eb6e134a4862d6f (confirmed by Vasco, 23 Nov 2026).

### "Carros sem motorista (oficina/parque): como ficam os movimentos?" / "Posso atribuir vários carros ao mesmo motorista?"
**Not possible for now.** A driver can only have one vehicle assigned, and there's no "oficina/parque" status for unassigned cars. Movements (Via Verde, etc.) of unassigned cars have to be entered manually. A customer suggestion to support this was passed to the devs on 13 Nov 2026. (Confirmed by Vasco.)
**Answer:** "De momento isso ainda não é possível: cada motorista só pode ter uma viatura atribuída, por isso os movimentos das viaturas paradas (oficina/parque) têm de ser lançados manualmente, como já está a fazer. Obrigado pela sugestão, já a passámos à nossa equipa de desenvolvimento."

### "Como adiciono um motorista?"
**Answer:** "Tem aqui o vídeo: https://www.loom.com/share/17e078ab4704434eb72a6616adb43f91" (new video confirmed by Vasco, 19 Nov 2026; the old 642d7dac… link is dead)

### "O motorista não recebe o relatório no WhatsApp"
The reports are sent from a **different number** than this support chat: **+351 965916524**. Never say "este número".
**Answer (team's usual message):** "Há várias razões para o motorista não receber o WhatsApp. Para resolver, o motorista tem de enviar uma mensagem para o +351 965916524 para poder começar a receber as mensagens." If it still fails: "Peça-lhe para desinstalar e voltar a instalar o WhatsApp." ➡️ If it still fails, escalate with the driver's number. (Corrected by Vasco, 17 Nov 2026.)

### "Como automatizo a criação de contratos?" / "não consigo pôr os dados dos motoristas e carros nos contratos"
**Answer** (the team's quick reply, Nov 2026): "Se quiser saber como automatizar a criação de contratos, tem aqui este vídeo que explica bem: https://www.loom.com/share/24745886536947268e386828879eb140"
**Vehicle data in contracts (e.g. comodato):** the automation only fills in the **driver's** data. Vehicle data isn't filled in automatically yet, but the customer can **upload the vehicle documents in the Viaturas tab**. (Confirmed by Vasco, Nov 2026.)
**Answer:** "De momento a automação preenche apenas os dados do motorista. Os dados do veículo ainda não são preenchidos automaticamente, mas pode carregar os documentos da viatura no separador Viaturas."

### "É possível editar os KMs nos autos?" (vehicle handover/pickup)
Yes. When doing the delivery (entrega) or pickup (recolha), the kilometres can be edited in the **first step** (confirmed by the team, 16 Nov 2026). Other auto problems (wrong driver, damages that can't be deleted) go to Raffa.
**Answer:** "Sim, é possível editar. Quando fizer a entrega ou a recolha, no primeiro passo consegue editar o valor dos KMs."

### "É possível editar o auto de entrega quando houve enganos?"
No. A finished handover (auto de entrega) can't be edited. The customer has to register the vehicle return (recolha) and do the handover again (confirmed by Vasco and Raffa, 19 Nov 2026). Cancelling a handover is already on the team's improvements list, but don't promise a date.
**Answer:** "Não é possível editar o auto de entrega. Para corrigir, tem de registar a devolução da viatura e fazer a entrega de novo."

### "Onde mudo o telefone para onde vão os relatórios?"
**Answer:** "Diretamente no separador Relatórios."

---

## 4. Payments, reports and calculations

### "Podem enviar um comunicado nosso a todos os motoristas?" (e.g. with the Monday reports)
Yes, we can send the fleet's message to all its drivers by WhatsApp, but each message costs **0,045€** (what WhatsApp charges us). Tell the customer the cost and ask if they want to go ahead. (Confirmed by Vasco, 19 Nov 2026.)
**Answer:** "Podemos enviar este comunicado a todos os motoristas por WhatsApp. Cada mensagem tem um custo de 0,045€ (é o valor que o WhatsApp nos cobra). Quer avançar?"
**Billing:** when Raffa posts in #cs how many messages were sent, ask the **Finance GalgoSheets** Claude session to charge the customer: number of messages × 0,045 € (+ VAT) (confirmed by Vasco, 25 Nov 2026).
**If they want it inside the report instead:** only a **short fixed text at the bottom of the report** is possible (one or two sentences), not a long notice. Ask them for a short version. (Vasco, 19 Nov 2026.) Adding the text is **standard procedure for the account manager** (e.g. Milton), not a tech task: don't send it to Raffa (Vasco, 19 Nov 2026).

### "O Cálculo não bate com o relatório" (e.g. a past week)
Cause: **something was changed in Cálculo after the report was sent, and the report wasn't generated again** (confirmed by Vasco, 23 Nov 2026). Past weeks can't be edited; to correct a difference, enter it manually in the **current week** on the driver's column, then generate the report.
**Answer:** "Isso acontece quando é feita uma alteração no Cálculo depois de o relatório ter sido enviado, e o relatório não é gerado novamente. Os relatórios não se atualizam sozinhos." + "A semana de [data] já não pode ser alterada, mas se precisar de corrigir alguma diferença, pode lançá-la manualmente na semana atual, na coluna do motorista, e depois gerar o relatório."

### "Falta o relatório de um motorista" / a report is missing in Relatórios
In **Relatórios**, click the **3 dots** next to the search → **"Atualizar relatórios"** (confirmed by Vasco, 23 Nov 2026). Send the screenshot `knowledge/images/relatorios-atualizar.png`.
**Answer:** "Para isso, vá a Relatórios, clique nos 3 pontinhos ao lado da pesquisa e escolha "Atualizar relatórios"." (EN: "Go to Relatórios, click the 3 dots next to the search and choose "Atualizar relatórios".")

### "Alterei X mas o relatório continua igual"
**Answer:** "Os relatórios não se atualizam sozinhos: depois de qualquer alteração, atualize a página e gere o relatório outra vez."

### "Não vejo o desconto de X" / "o relatório não mostra a cobrança" (charge made in an earlier week)
Check in which week it was charged (Mapa de Cauções / Dívidas shows the week). Then tell the customer to **open that past week in the week selector** (top right of Calcular Pagamentos → Cálculo, "Modo consulta") and look at the column/report there. Always point customers to the past-week selector for this kind of question (confirmed by Vasco, 23 Nov 2026).
**Answer (example):** "No Cálculo, no seletor de semanas (canto superior direito), escolha a semana de 26/10/2026 e pesquise o motorista. Vai ver na coluna Caução (€) os 20,00 € cobrados nessa semana. O relatório dessa semana também está disponível aí."

### "Como vejo relatórios / pagamentos de semanas passadas?"
**Answer:** "Basta ir a Cálculo de Pagamentos e selecionar a semana que quer analisar. Este vídeo explica bem: https://www.loom.com/share/f6921e3c20b44f65a680d1c89993509b"

### "Preciso do histórico de um motorista de meses antes da migração" / "consigo ver no sistema novo?"
Data from **before the customer migrated** to the new system is **not in the new system**. They can see it in the **old system**: log in at **app-galgosheets.com** with their usual login. (Confirmed by Vasco, 19 Nov 2026.)
**Answer:** "Esse histórico não está no sistema novo. Para o consultar, basta entrar no sistema antigo em app-galgosheets.com com o seu login."

### "Qual o total da Prio / Via Verde / Uber da semana?" / "How to check the overall Prio from last week"
In Calcular Pagamentos, every column (consumptions like Prio and Via Verde, earnings like Uber and Bolt) shows **the total for the whole fleet at the top of the column**. For a past week, select that week first. (Confirmed by the team, Nov 2026.)
**Answer (PT):** "Em Calcular Pagamentos, selecione a semana que quer ver. O total de cada coluna — consumos (Prio, Via Verde…) ou ganhos (Uber, Bolt…) — aparece no topo da respetiva coluna."
**Answer (EN):** "In Calcular Pagamentos, select the week you want. The total for each column — consumptions (Prio, Via Verde…) or earnings (Uber, Bolt…) — is shown at the top of that column."
Video for opening past weeks: https://www.loom.com/share/f6921e3c20b44f65a680d1c89993509b

### "Consigo saber quantos motoristas/slots receberam mais de 0€?" / "quantidade de parceiros da semana"
There's no counter for this. In the payments table, click the arrows on the column header to sort from lowest to highest, then count the ones at 0. The total number of drivers is shown at the bottom of the table, so: total − zeros = above 0.
**Answer:** "Se clicar nas setinhas da coluna, ele ordena do mais baixo para o mais alto, e consegue contar rapidamente os que estão a 0. No fundo da tabela vê o total de motoristas — a diferença são os que estão acima de 0€."
⚠️ If customers ask for this often, consider adding a counter (feature request).

### "Os bónus/devoluções/rendas da semana anterior passam para a nova semana" / "Como apago os valores de uma coluna?"
**Rule:** any value in an **editable column on Cálculo** that is **not** Dívida, Caução or Parcelamento (e.g. Aluguer, Slot, bónus, seguros) **keeps the same value week after week until the user changes it**. So "fica automático para todas as semanas?" → yes (confirmed by Vasco, 23 Nov 2026).
Values that **don't come from a platform** (bonuses, refunds, rents, insurance, other manual columns) stay in the column until they're cleared. To reset them, the customer clears the column: **click the 3 dots at the top of the column → "Limpar coluna"**. All values in that column are removed. (Confirmed by Vasco, Nov 2026.)
**Answer:** "Para limpar os valores de bónus, devoluções, rendas, seguros e outros dados que não vêm das plataformas, basta limpar a coluna: no topo da coluna, clique nos 3 pontinhos e escolha a opção 'Limpar coluna'. Todos os valores dessa coluna ficam apagados. Pode fazer isto sempre que iniciar o cálculo de uma nova semana."

### "Os valores das dívidas não estão corretos / não coincidem com o ficheiro antigo"
Debts are updated on **Wednesday**. If the customer makes changes in the old file (old sheet), the values will never match (confirmed by Vasco, 7 Dec 2026).
**Answer:** "Nós atualizamos as dívidas à quarta-feira. Se fizer alterações no ficheiro antigo, os valores nunca vão bater certo."

### "Não aparece a dívida da semana passada" (driver already paid it)
In the **Mapa de Dívidas**, the default filter is **"Em aberto"**. Paid debts are under **"Concluídos"** (toggle at the top, next to "Em aberto") (confirmed by Vasco, 7 Dec 2026).
**Answer:** "No Mapa de Dívidas, no topo, clique em \"Concluídos\" (ao lado de \"Em aberto\"). As dívidas já pagas aparecem aí."

### "Como corrijo/limpo dívidas ou valores negativos?" / "de onde vem esta dívida?"
**Answer:** "Pode gerir as dívidas manualmente no Mapa de Dívidas — este vídeo explica bem: https://www.loom.com/share/4b80573326ea4fc89eb6e134a4862d6f. Para perceber de onde vem um valor, comece pelo Histórico de Pagamentos do motorista." **A debt or payment can only be registered in the Mapa de Dívidas on the previous week**, not on older weeks (confirmed by Vasco, 24 Nov 2026).
Extra: when a driver ends a week negative, the debt carries over to the next week automatically.

### "Porque é que o sistema devolveu/pagou X€ a um motorista?"
Usually a **payment was registered in the Mapa de Dívidas in a week when the driver had no debt**. The driver's popup shows "Dívida registada 0,00 €", "Pagamentos X €", "Crédito da semana −X €", so the system treats it as a credit and pays it back to the driver. (Confirmed by Vasco, Nov 2026.)
➡️ Check the driver's row in the Mapa de Dívidas for that week. If it's not this, escalate.
**Answer:** "Na semana de [data] foi registado no Mapa de Dívidas um pagamento de X€ do [motorista], mas ele não tinha nenhuma dívida nessa semana. Por isso o sistema ficou com um crédito de X€ a favor dele e devolveu-lhe esse valor. Se esse pagamento foi registado por engano, basta apagá-lo no Mapa de Dívidas (ícone do caixote no pagamento) e voltar a gerar o relatório. Caso já tenha feito o pagamento, registe isso como dívida e na próxima semana será descontado."

### "Posso imprimir / descarregar em PDF ou Excel a lista de devedores (Mapa de Dívidas)?"
Also covers "como tiro o histórico de pagamentos de dívidas (inseridos manualmente)?". **The Excel export exists now:** Mapa de Dívidas → the **3 dots** next to the green "Novo Registo" button (top right) → **"Exportar para Excel"** (confirmed by Vasco, 3 Dec 2026).
**Answer:** "É simples: abra o Mapa de Dívidas, clique nos 3 pontinhos ao lado do botão 'Novo Registo' (canto superior direito) e escolha 'Exportar para Excel'."

### "Como altero o valor a pagar a um motorista (ex: pagar um valor em atraso)?"
**Answer:** "Este vídeo explica como fazer: https://www.loom.com/share/6dab054e6e394be887118af25db6eb52"

### "Como funcionam as cauções?" / "abater caução"
**Answer:** "Este vídeo explica bem: https://www.loom.com/share/d7435feb0a994958a320900e37d80f6a (e para abater/alterar: https://www.loom.com/share/6b64dd7dfdea4e3da3a0a203c9e2e6d3)"

### "Devolvi a caução mas o motorista continua comigo: como fica a 0?"
In the **Mapa de Cauções**, click the driver's caução and then **"Abater caução"**. Send the manual caução video (confirmed by Vasco, 2 Dec 2026).
**Answer:** "Para registar a devolução da caução e ela ficar a 0: vá ao Mapa de Cauções, clique na caução desse motorista e depois em \"Abater caução\". Este vídeo mostra como gerir as cauções manualmente: https://www.loom.com/share/6b64dd7dfdea4e3da3a0a203c9e2e6d3"

### "Porque é que a caução acumulada deste motorista está com este valor?"
Open the **Mapa de Cauções** and click on the driver: it shows each movement, including values **added manually** (e.g. a manual 270,60€ that pushed the total above the maximum). Answer: "Para ver o que se passa com as cauções basta entrar no Mapa de Cauções e carregar em cima do motorista." (confirmed by Vasco, 16 Nov 2026)

### "Pus a Caução Semanal a 0 em Veículos e Cartões, mas no Cálculo aparece 50 €"
Check **when** they changed it: if it was changed **after this week's payment was started**, the Cálculo for the current week already has the old value. Changes in Veículos e Cartões only apply from the **next** week; for the current week, change the value directly in the Cálculo (confirmed by Vasco, 7 Dec 2026). Same logic for other Veículos e Cartões settings.
**Answer:** "A Caução Semanal foi mudada para 0 € depois de já ter começado o pagamento desta semana, por isso o Cálculo desta semana ainda tinha os 50 €. As alterações em Veículos e Cartões só contam a partir da semana seguinte. Para a semana em curso, altera-se diretamente no Cálculo."

### "Quero cancelar/retirar a caução de um motorista" (e.g. set to 500€, at 250€, deleting doesn't stick)
Two places: (1) **Mapa de Cauções**: delete the caução value registered in the **previous week**; (2) **Veículos e Cartões**: clear the driver's **Caução Semanal** and **Caução Total** columns (confirmed by Vasco, 23 Nov 2026).
**Answer:** "Para cancelar a caução desse motorista: 1. No Mapa de Cauções, apague o valor da caução registado na semana anterior. 2. Em Veículos e Cartões, apague os valores das colunas Caução Semanal e Caução Total desse motorista."

### "Como devolvo parte da caução a um motorista só na próxima semana?" (e.g. return 30 €)
In the **Mapa de Cauções**. A future week can only be used once it exists: wait until **Monday** to register it in the new week. Before that, the most they can do is register a **caução deduction (abate de caução)** in the latest existing week (confirmed by Vasco, 3 Dec 2026).
**Answer:** "Isso faz-se no Mapa de Cauções. Para ficar na próxima semana, tem de esperar por segunda-feira para o registar. Por agora, o máximo que pode fazer é registar um abate de caução na semana de <última semana>."

### "O motorista vai ver no relatório o abate/devolução da caução ou a dívida que registei à mão?"
No. **Manual changes in the Mapa de Cauções and the Mapa de Dívidas don't show on the driver's report** (confirmed by Vasco, 4 Dec 2026). Tell the customer to let the driver know directly.
They **are reflected in the driver's total** for that week (e.g. a caução abate), just not shown as a line on the report (confirmed by Vasco, 4 Dec 2026).
If the customer wants the driver to see it ("dá para colocar nas notas?"): **we can add an "Observações" column** where they write whatever they want for the driver. Offer it and, if they say yes, tag Vasco to add it (small configuration changes are always Vasco; confirmed by Vasco, 4 Dec 2026).
Once added, the **Observações column is in the Cálculo tab** (confirmed by Vasco, 5 Dec 2026).
**Answer:** "As alterações manuais no Mapa de Cauções (e no Mapa de Dívidas) não aparecem no relatório do motorista, por isso convém avisá-lo diretamente."

### "Como ponho uma caução faseada (ex: 50€/semana) num motorista novo?"
- **Usual way (lead with this):** go to the **Mapa de Cauções** and register the deposit in the column of the **week being paid** (e.g. "09/11" when paying on 16/11). It becomes available from the following week.
- **Second option:** if the driver was added through **"Registar auto"**, the deposit can also be set up there.
- It is **not** done in the Mapa de Parcelamentos: there's no "Caução" type there.
(Confirmed by Vasco, 16 Nov 2026; order confirmed 23 Nov 2026.)

### "Há um campo para inserir os km da viatura à mão e calcular os km extra?" (km limit + price per extra km)
**First ask the customer: what is the km limit (per week, per vehicle) and how much to charge per extra km** (confirmed by Vasco, 24 Nov 2026). Then: Yes, the team sets it up for the customer: answer "sim, vamos configurar isso para si" and pass it to Vasco (confirmed by Vasco, 16 Nov 2026). The "KM" column comes from adding a **GPS platform** to the account, but it only appears in Cálculo when there is GPS data; with no data, a manual "Kms" column needs an **extra option activated by the team** (Raffa). Tell the customer we'll activate it during the week and let them know (confirmed 16 Nov 2026). **Without a GPS tracker connected, the customer must type the km each driver did that week in the Kms column every week**; the system then calculates the extra km (confirmed by Vasco, 24 Nov 2026).

### "Como registo um pagamento adiantado que um motorista me fez?"
Add it manually in the **Mapa de Dívidas**, tab **Dívida** (not "Pagamento"); send the manual-debts video (confirmed by Vasco, 20 Nov 2026).
**Answer:** "Para registar um pagamento adiantado, basta adicioná-lo manualmente no Mapa de Dívidas, no separador Dívida (não em Pagamento). Este vídeo mostra como: https://www.loom.com/share/4b80573326ea4fc89eb6e134a4862d6f"

### "Quero registar uma dívida que começa numa data futura" (e.g. from 23/11)
The Mapa de Dívidas only shows existing weeks. For a debt or charge starting in a **future week**, use the **Mapa de Parcelamentos**. (Confirmed by Vasco, Nov 2026.)
**Answer:** "Para registar uma dívida que começa numa data futura, use o Mapa de Parcelamentos em vez do Mapa de Dívidas. Estes vídeos explicam bem: 1. Como funciona o Mapa de Parcelamentos: https://www.loom.com/share/54f4510e203940308d50368ef019b3c8 2. Como editar os parcelamentos manualmente: https://www.loom.com/share/08d3bd480b18479aaff6d926928f0d7d"

### "Quero parcelar uma dívida que está no Mapa de Dívidas" (e.g. over 5 weeks)
Add the installments **manually in the Mapa de Parcelamentos**, then **delete the current debt from the Mapa de Dívidas** (otherwise it's deducted twice). After that the amount leaves "Dívida Acumulada", the installment appears instead, and the driver's report shows e.g. "Parcela 1/10". Send the two installment videos below. (Vasco, 16 Nov 2026)

### "Dá para parcelar a devolução de IVA no Mapa de Parcelamentos?" (or any amount to ADD to the driver)
Yes: create an instalment of type **"Bónus"** in the Mapa de Parcelamentos. **Bónus is the only instalment type that adds to the driver** by default (all others subtract). Write in the notes what it is, e.g. "devolução de IVA" (confirmed by Vasco, 7 Dec 2026).
**Answer:** "Dá para fazer no Mapa de Parcelamentos: crie um parcelamento do tipo "Bónus" (é o único tipo que soma ao motorista em vez de descontar) e escreva nas notas que é devolução de IVA."
**Does a Bónus count towards the driver's recibos verdes?** Yes, and today there is no way to avoid it (e.g. for a devolução de IVA). Not something we can change right now (confirmed by Vasco, 7 Dec 2026).

### "Como faço parcelamentos?"
**Answer:** "Para perceber como funciona o Mapa de Parcelamentos: https://www.loom.com/share/54f4510e203940308d50368ef019b3c8 — e para editar manualmente: https://www.loom.com/share/08d3bd480b18479aaff6d926928f0d7d"

### "Associei 2 matrículas por período e só fica uma" (Associar matrículas por período, Via Verde)
Usually not a bug: the periods were saved but the table hasn't refreshed. Tell the customer to **refresh the page (F5)**; the Matrículas column then shows **"Múltiplos períodos"** (confirmed by Vasco, 7 Dec 2026).
**Answer:** "Já ficou associado. Atualize a página (F5) e vai ver \"Múltiplos períodos\" na coluna das matrículas."

### "As matrículas ficam configuradas automaticamente com datas antigas (ex.: 09/11 a 06/12). Está certo?"
Yes. In "Associar matrículas por período (Via Verde)", if no period was saved, the dialog **pre-fills the whole allowed period**. It starts at the **earliest toll in this week's Via Verde extract** (Via Verde bills late) and ends at the end of the week. A plate associated to a driver counts for that whole period. Only change the dates if the vehicle was with another driver during it. Toll differences vs the week usually come from these older tolls (confirmed in the frontend code, 7 Dec 2026).
**Answer:** "Sim, as datas estão certas. É o período permitido: a Via Verde cobra com atraso, por isso o extrato desta semana traz portagens de semanas anteriores. Com a matrícula associada ao motorista, as portagens desse período todo contam para ele. Só precisa de mudar as datas se a viatura tiver estado com outro motorista nesse período."

### "Portagens atrasadas da Via Verde de motoristas que já saíram: o que faço?"
When Via Verde sends late charges, the most the fleet can do is check the history to see who had the vehicle that day and settle it with that driver (confirmed by Vasco, 7 Dec 2026).
**Answer:** "Infelizmente quando a Via Verde manda cobranças atrasadas, o máximo que dá para fazer é ver no histórico quem tinha a viatura nesse dia e acertar o valor diretamente com esse motorista."

### "Os motoristas recebem mensagem quando fazemos a transferência?"
No. Drivers get no message when the transfer is made; that feature isn't available yet. (They only get the report message and, if enabled, the "Pedir comprovativo por WhatsApp após o envio" message.) (confirmed by Raffa, 7 Dec 2026)
**Answer:** "Quando a transferência é feita os motoristas não recebem mensagem. Neste momento essa funcionalidade ainda não está disponível."

### "Posso mudar o tipo \"Dívida\" para outro nome (ex.: \"Portagens\") no Mapa de Dívidas?"

No. In the Mapa de Dívidas sheet, the type column must say exactly **"Dívida"**, or the debts aren't read (confirmed by Raffa, 7 Dec 2026).

> Essa alteração atrapalha sim: para as dívidas serem lidas corretamente, o tipo tem de estar mesmo como "Dívida". Pode voltar a pôr "Dívida" nesses motoristas, por favor?

### "Depois de sincronizar com as Autos, as matrículas ficam com um ponto verde. O que quer dizer?"

In Calcular Pagamentos, the green dot before a plate in the Via Verde Matrícula column means that plate was imported by **"Sincronizar com Autos"**. Hovering over the dot shows "Importado das Autos: <matrícula>". It's only an indicator (frontend `ViaVerdePlateColumnCell.tsx`, checked 7 Dec 2026).

> O ponto verde quer dizer que essa matrícula foi importada das Autos pela sincronização (se passar o rato por cima do ponto, aparece "Importado das Autos" com a matrícula). Está tudo certo, é só um indicador.

### "Posso exportar as despesas de várias semanas (ex.: desde outubro) para Excel?"

Yes. In **Gestão Financeira**, choose the start week and the end week. Then, in the **"Breakdown do Negócio"** card, click **"Exportar"**. It downloads a CSV (`;`-separated, opens in Excel) with one row per week and a column per expense/revenue platform (frontend `GestaoFinanceira.tsx`, checked 7 Dec 2026).

> Na Gestão Financeira escolha a semana de início e a semana de fim. Depois, no quadro "Breakdown do Negócio", clique em "Exportar". Descarrega um ficheiro CSV (abre no Excel) com uma linha por semana e as despesas de cada plataforma.

### "No período da Via Verde dá para pôr horários?"
Yes: "Associar matrículas por período (Via Verde)" accepts times too. If the customer only sees dates, tell them to refresh the page (F5) (confirmed by Raffa, 7 Dec 2026).
**Answer:** "Já é possível. Basta atualizar a página (F5) e já consegue pôr as horas no período."

### "Este cartão (Prio/combustível) não aparece" / "não o encontro para associar"
**If a card isn't present, it's because it has no consumption** registered yet. Once it has consumption, it appears and can be assigned to the driver in Veículos e Cartões (confirmed by Vasco, 23 Nov 2026). **If the card does have consumption, it is in GalgoSheets**: it's probably already assigned to a driver, so the customer can't find it in the unassigned list. Ask Vasco to look it up in the account and tell the customer which driver it's on (e.g. "o cartão já está associado ao motorista X").
**Answer:** "Se o cartão não aparece para associar, é porque ainda não tem consumos registados no sistema. Assim que tiver consumos, o cartão aparece e pode associá-lo ao motorista."

### "O motorista usa 2 carros/cartões" / "carro partilhado"
**Answer:** "Isso configura-se facilmente em Veículos e Cartões — basta atribuir o cartão/matrícula ao motorista certo. Este vídeo explica (a partir do minuto 0:43): https://www.loom.com/share/247137ff644847fb845bc8d68fc08f88"

### "O IVA no relatório não bate com o IVA calculado" (e.g. report shows 37,90 € but the formula deducts 47,38 €)
When the formula takes the commission **after** IVA (`(ganhos − IVA) × (1 − comissão)`), the report's IVA line shows the IVA's **effect on the total**, i.e. IVA × (1 − comissão). Example: IVA 47,38 € with 20% commission → line shows 47,38 × 80% = 37,90 €. The report is correct. **Answer:** "O IVA calculado é X €, mas como a comissão é aplicada depois do IVA, a linha do relatório mostra o efeito do IVA no total: X × (1 − comissão) = Y €. O relatório está certo." Before answering, check the formula with `ver_formulas_total` (confirmed by Raffa, 7 Dec 2026).

### "Esqueci-me de cobrar o slot/valor na semana passada"
**Answer:** "A semana passada já não é possível alterar, mas pode cobrar esse valor esta semana, introduzindo-o manualmente na coluna do motorista."

### "Não consigo fazer pagamentos"
➡️ Usually the **Revolut/bank authorisation expired**. Escalate.
**Answer:** "Vamos ver agora — normalmente é a autorização do banco que expirou."

### "Gerei o ficheiro de pagamentos em lote com valores errados" / "Quero gerar o ficheiro SEPA de novo"
Drivers already in a file show "Já num ficheiro" and can't be selected again. In **Pagamentos em lote**, the ⋮ button next to "Ficheiros desta semana" has **"Repor estado SEPA"**: it removes that week's SEPA files and the drivers go back to "Por registar" (checked in the frontend code, 7 Dec 2026). **Answer:** "Em Pagamentos em lote, clique nos 3 pontinhos ao lado de "Ficheiros desta semana" e escolha "Repor estado SEPA". Isso remove os ficheiros desta semana e os motoristas voltam a "Por registar". Depois corrija os valores no Cálculo, se for preciso, e gere um novo ficheiro para o banco." If the old file was already uploaded to the bank, those payments have to be cancelled at the bank.

### "Não consigo gerar o ficheiro de pagamentos com a Revolut" / chose "Revolut Business" and the button is greyed out
There are two Revolut options in **Adicionar conta** (Pagamentos em lote):
- **"Revolut"**: generates a **file** that the customer then imports into Revolut. This is what most customers want.
- **"Revolut Business"**: the **direct API integration** (no file). The "Enviar pagamentos para a Revolut" button stays disabled until the Revolut account is linked in Configurações ("Ligar a sua conta Revolut").
A customer who picked "Revolut Business" but just wants a file must add a conta with **"Revolut"** instead (confirmed by Vasco, 7 Dec 2026).
**Answer:** "A opção "Revolut Business" é para a integração direta com a Revolut. Se quer apenas gerar um ficheiro para depois importar na Revolut, em "Adicionar conta" escolha o banco "Revolut" (em vez de "Revolut Business"). Assim já consegue selecionar os motoristas e gerar o ficheiro."
**ABanca** is not supported in Pagamentos em lote yet (SCRUM-233); don't give a date.

### "Os motoristas não estão selecionáveis para pagamento"
**Answer:** "Isso acontece quando os motoristas já estão num ficheiro de pagamento gerado. Pode ver os ficheiros gerados no botão dos ficheiros." ➡️ If they paid from the wrong company, escalate (call).

---

### Drivers confused by the report ("as contas não batem")
Often it's because the report shows **Gorjetas, Portagens and Campanhas** as separate lines. These are already **included in the Uber/Bolt Líquido**, so drivers add them again. Suggest **hiding these lines** in the report: it becomes much easier to understand (Vasco, 17 Nov 2026).

### "Preciso de um explicativo para os motoristas fazerem as contas baterem"
First ask what exactly the drivers say is wrong (which value, which week). Then send this standard explanation (approved by Vasco, 17 Nov 2026), **split into two messages**: (1) how the total is calculated, (2) "Para as contas baterem" + the closing line:

> Aqui fica o explicativo para os motoristas:
> 
> O valor a receber no relatório é calculado assim:
> 1. Ganhos líquidos da Uber e da Bolt (o que as plataformas pagam, já sem a comissão delas)
> 2. Menos o IVA das plataformas, conforme a configuração da frota
> 3. Menos combustível ou carregamentos (Prio, etc.)
> 4. Menos portagens (Via Verde)
> 5. Menos o aluguer/slot ou a comissão da frota
> 6. Menos dívidas ou parcelas, se existirem (mais bónus ou créditos, se existirem)
> = Total a receber
> 
> Para as contas baterem:
> - Comparar sempre as mesmas datas da semana do relatório com a página de ganhos da Uber e da Bolt.
> - A Uber faz por vezes acertos de semanas anteriores, que fazem variar o valor da semana.
> - A Via Verde pode cobrar com atraso valores de semanas anteriores.
> 
> Se algum motorista continuar com um valor que não bate, envie-nos o nome e a semana e verificamos.

### Typical driver total formula (internal reference, a fleet's custom formula, Nov 2026)
`(uber_net − uber_vat + bolt_net − bolt_vat) − that × commission% − (prio_electric + tesla + via_verde) × (1 − commission/commission) − (slot + aluguer) − dívida`
Meaning: on **commission**, the fleet takes a % of the platform net (after VAT) and the driver does **not** pay charging (Prio Electric, Tesla) or Via Verde. On **slot** or **aluguer** (commission 0; the term `commission/commission` is treated as 0, so it's ×1) the driver pays fuel/charging (Prio Electric, Tesla), Via Verde and the slot/rent. Slot and aluguer are calculated the same way (confirmed by Vasco, 17 Nov 2026). Formulas are configured per fleet, so check the fleet's own one when in doubt.
**Simplified explanation for commission drivers** (sent 17 Nov 2026, approved by Vasco):
> Para os motoristas à comissão, o cálculo é:
> 1. Ganhos líquidos da Uber e da Bolt, menos o IVA das plataformas
> 2. Menos a comissão da frota (% sobre esse valor)
> 3. Menos dívidas, se existirem
> = Total a receber
>
> A quem está à comissão não são descontados carregamentos nem Via Verde.

## 5. IVA, slot, commission (fleet configuration)

**Drivers (or anyone who isn't the fleet owner) asking about their payment, the IVA or any calculation** (confirmed by Vasco, 25 Nov 2026):
1. First ask **which fleet they work for**, and **wait for the fleet owner to acknowledge** that we can talk to them.
2. Once the owner has acknowledged, the **only** thing we explain is the **simplified Total formula** (from `ver_formulas_total`, readable form, e.g. "Uber Líquido − IVA + Bolt Líquido − IVA − combustível − Via Verde − Aluguer − Dívida"), so the driver understands how the Total is reached.
3. Anything else (how a value like the IVA is calculated, why, the fleet's settings or choices): **don't answer**. Tell them to contact the fleet: "Para esse esclarecimento, deve falar diretamente com a frota." **NEVER mention the fleet's settings or preferences.**

### "O IVA é cobrado sobre gorjetas e portagens?"
**Answer (default setup):** "O IVA é cobrado apenas sobre o valor das viagens, não incide sobre gorjetas nem portagens." ➡️ This is configurable per fleet. Check if unsure.
**If the fleet says tips are being included in the 6%** (e.g. a driver complains): it depends on the "Como cobrar o 6% de IVA das plataformas" option. Answer: "Isso depende da opção escolhida na sua conta. Em Configurações → separador "Cálculo de Pagamentos" → "Como cobrar o 6% de IVA das plataformas", se escolher "Ganhos Brutos excl. gorjetas e portagens" (ou "Ganhos Líquidos excl. gorjetas e portagens"), as gorjetas deixam de entrar no cálculo. Depois basta gravar: o IVA no Cálculo atualiza logo, e os relatórios têm de ser gerados de novo." If they already use an "excl. gorjetas" option, treat it as a mismatch (ask for the driver, the week and the correct value) (confirmed by Vasco, 16 Nov 2026).
**Send this screenshot with the answer** (shows the 4 options with a worked example; send with `tools/sendfile.mjs` or the Wati file upload): `knowledge/images/iva-6-plataformas-opcoes.png`

### "Quero cobrar IVA (3%/6%) aos motoristas"
**Answer:** "Primeiro tem de decidir se cobra sobre o valor bruto (o que o motorista faturou em viagens) ou sobre o líquido (o que tem a receber). O correto é sobre o bruto; muitos frotistas escolhem o líquido porque os motoristas percebem melhor. Diga-nos qual prefere e configuramos." ➡️ Escalate to configure it.

### "Um motorista diz que o IVA está mal calculado"
Typical explanation: IVA included in the total is Total / 1.06. Charging 6% on the net amount gives a slightly different figure than extracting IVA from the gross. ➡️ Escalate so the team can explain with numbers.

### "Quero mudar para slot fixo / comissão / percentagens diferentes por motorista"
**Answer:** "É possível, sim — inclusive percentagens diferentes por motorista." ➡️ Escalate. The team configures it or shows how.

### "Se o motorista enviar o recibo verde em PDF, o sistema lê e mostra quanto ele deve de recibo verde?"
Yes (new feature, Nov 2026). The fleet just needs to turn on the **Mapa de Recibos Verdes** in **Configurações**. Answer: "Sim. Basta ativar o Mapa de Recibos Verdes nas Configurações." (Confirmed by Vasco, 17 Nov 2026.)
**Where it is after turning it on:** menu **Calcular Pagamentos → Mapa de Recibos verdes**. Send the screenshot `knowledge/images/menu-mapa-recibos-verdes.png` with "Fica no menu Calcular Pagamentos → Mapa de Recibos verdes."

### "O motorista passa recibo com IVA / com retenção na fonte"
**Answer:** "Em Veículos e Cartões → 'IVA recibo verde' acrescenta o IVA ao valor que o motorista tem a receber, e 'IRS' funciona como retenção."

---

### Driver replies to a "❗❗OPORTUNIDADE" broadcast (a client fleet looking for a driver) — "como funciona?"
We pass the driver's contact to the fleet owner, who gets in touch. Answer: "Vamos dar o seu contacto ao dono da frota e ele fala consigo." Then send the driver's contact to the owner (Vasco handles, Nov 2026). **Always engage with replies to this broadcast**: the driver answered us, so even a bare "Oi"/"Olá" gets "Boa tarde <nome>, em que podemos ajudar?" after 3 min (Vasco, 17 Nov 2026). The same goes for a reply that is **only a link** (e.g. a Facebook link): greet them (Vasco, 18 Nov 2026). Only out-of-office auto-replies are ignored.

## 6. Accounting services (drivers)

### "Como a GalgoSheets ajuda os motoristas com a contabilidade?"
**Answer:** "Ajudamos os motoristas com as finanças e a Segurança Social: 1) emissão de recibos verdes, 2) guias de pagamento de IVA e Segurança Social, 3) abertura de atividade, 4) consultoria sobre a sua situação. Temos uma aplicação onde pode pedir tudo isto automaticamente, e pode agendar uma reunião virtual com a nossa contabilista."

### Replies to the "Evite multas na AT e na Segurança Social!" campaign (20 Nov 2026)
Standing rule (Vasco, 20 Nov 2026): answer without asking first.
- Interested / "não sei como é" / asks how it works → "Bom dia <nome>. Ajudamos os motoristas com as finanças e a Segurança Social: recibos verdes, guias de IVA e Segurança Social, abertura de atividade e consultoria. Quer marcar uma reunião com a nossa contabilista para ver a sua situação?" If they say yes, book the meeting (30€, see prices below).
- Prices → use the price table in this section.
- Not available now (travelling, later) → "Obrigado <nome>. Quando voltar, fale connosco e vemos a sua situação."
- Not interested / auto-replies → no answer.
- Anything else (a specific tax problem, a bill, a deadline) → draft and ask Vasco.

### "O recibo verde só se emite quando recebo algo da frota?" (driver ended weeks owing money)
Yes: a recibo verde is only issued when there is something to receive. No amount received → no recibo verde (confirmed by Vasco, 23 Nov 2026). Don't escalate to the accountant.
**Answer:** "Sim. O recibo verde só se emite quando tem algum valor a receber da [frota]. Se nessas semanas ficou a dever e não recebeu nada, não há recibo verde a emitir."

### "O que conta para o limite de 15.000€ do regime de isenção de IVA?"
Recibos verdes **and** invoices issued in the person's individual name (confirmed by Sandra, accountant, 20 Nov 2026).
**Answer:** "Para o limite de 15.000€ do regime de isenção contam os recibos verdes e também as faturas emitidas em seu nome individual."

### "Faltaram faturas na declaração de IVA. Ainda podem ser contabilizadas? Posso fazer uma declaração de substituição?"
Invoices left out can go into the next quarter's IVA return with no problem. A replacement (substituição) return is possible but filed late, so it triggers a fine (coima); whether it's worth it needs the accountant's analysis (confirmed by Sandra, accountant, 21 Nov 2026).
**Answer:** "As faturas que não foram contabilizadas podem entrar no próximo trimestre, sem qualquer problema. A declaração de substituição do IVA é possível, mas gera coima por ser entregue fora de prazo. A nossa contabilista pode analisar consigo se vale a pena."
If the customer wants the accountant to analyse it, ask only for the **IVA declaration that was filed**. We always already have the client's NIF, so never ask for it (confirmed by Vasco, 21 Nov 2026).

### "Que direitos tenho a recibos verdes?"
**Answer:** "Ao passar recibos verdes tem prova de rendimentos (necessária, por exemplo, para pedir crédito) e, se descontar para a Segurança Social, tem direito a apoios do Estado em caso de doença, invalidez ou reforma. Se quiser saber mais, pode agendar uma reunião com a nossa contabilista."

### "O IVA: é a empresa que me paga ou sai do meu bolso?"
**Answer:** "Se tem de receber 100€, passa o recibo de 100€ + 23% de IVA, e a empresa paga-lhe 123€. Esses 23€ são IVA que depois entrega ao Estado (e a empresa deduz). Um recibo por semana ou por mês depende do que combinar com a sua empresa."
⚠️ Confirm the IVA regime wording with the accountant before using this.

### "Quanto custam os serviços de contabilidade para motoristas?" / "Pack de 30€"
Prices (confirmed by Vasco, Nov 2026):

| Service | Price |
|---|---|
| Abertura de atividade | 30€ |
| Guia de pagamento de IVA ou Segurança Social | 30€ |
| Reunião com a contabilista | 30€ |
| Subscrição recibos verdes | 20€/mês |
| Subscrição tudo incluído | 30€/mês: **recibos verdes + guias de IVA + guias de Segurança Social + abertura de atividade** |

**Where to buy / subscribe:** the GalgoSheets shop, https://galgosheets-tvde.myshopify.com/ (send this link when a driver or fleet wants to subscribe to accounting services).

New drivers usually work **in a slot for a fleet operator**. If they don't have a fleet yet, **we can help them find one**.

- **App:** drivers request recibos verdes and the IVA / Segurança Social slips in the driver app: https://galgosheets-drivers.netlify.app (confirmed by Vasco, Nov 2026). Questions can also come through WhatsApp.
- **What operators charge** (for drivers asking whether a deal is fair): **10% of invoicing, all included** is a common deal. Some operators charge a **flat 25€ + IVA** instead. ⚠️ Confirm the period (per week?).

### Pitching "Recibos verdes automáticos" to fleets (Nov 2026)
**What it is:** drivers request their recibos verdes **automatically in an app** (https://galgosheets-drivers.netlify.app); they don't have to issue them by hand. Fleets with many drivers can offer it to them. (Confirmed by Vasco, 18 Nov 2026.)
**Pitch:** "Temos uma nova funcionalidade que permite aos motoristas pedir os recibos verdes de forma automática, numa app. Como tem muitos motoristas, gostaria de ver como funciona?" If they say yes, book a call (invite to Vasco/Milton and the customer). Only send it to the fleets Vasco names.

### "Devo abrir atividade (trabalhador independente) ou ENI?"
The team's position (Vasco, Nov 2026):
- The difference is mostly **legal setup**: trabalhador independente (TI) registers with a **CIRS** activity code, ENI with a **CAE** code. ⚠️ Vasco wrote "Ciara"; we read it as CIRS.
- **Segurança Social:** both are exempt in the **first year**. After that, **TI pays 21,4%** and **ENI pays 25,2%**.
- **Taxes:** both are exempt below **12.500€** of annual invoicing.
- If the driver has already committed to **ENI** (e.g. an IEFP "criação do próprio emprego" project submitted as ENI), **ENI is fine**.
- **Recommendation for a new driver:** open activity as **TI** and see how invoicing goes. If they like the activity and earn well, then consider **opening their own company** and taking on their own drivers in slots.

**Answer:** "A diferença entre trabalhador independente e ENI é sobretudo legal (o trabalhador independente regista-se com um código CIRS e o ENI com um código CAE). Ambos estão isentos de Segurança Social no primeiro ano; depois a taxa é de 21,4% como trabalhador independente e 25,2% como ENI. Em termos de impostos, ambos estão isentos abaixo dos 12.500€ de faturação anual. O mais indicado é abrir atividade como trabalhador independente e ver como corre a faturação. Se gostar da atividade e estiver a faturar bem, aí vale a pena pensar em abrir a sua própria empresa e ter os seus motoristas em slots."

### A fleet asks us to sort out accounting for one of their drivers (receipts, opening activity)
The **driver has to contact us directly**, and we take care of everything for them. It costs the driver **30€** (opening activity). (Confirmed by Vasco, Nov 2026.)
**Answer:** "Para isso o/a [motorista] precisa de entrar em contacto connosco e nós tratamos de tudo por ele/ela. O serviço tem um custo de 30€."

### Fleet asks: "Tenho de colocar na plataforma os recibos do meu motorista?"
No. A driver's recibos verdes reach the fleet's GalgoSheets account **automatically when the driver requests them in our app** (https://galgosheets-drivers.netlify.app). If the driver issued one outside the app, the team adds it manually. (Confirmed by Vasco, 20 Nov 2026.)
**Answer:** "Não precisa. Os recibos entram automaticamente quando o motorista os pede na nossa app: https://galgosheets-drivers.netlify.app. Se ele não usou a app, adicionamos o recibo manualmente."

### "Tenho de carregar os recibos verdes também?" / uploading invoices for accounting
Yes: accounting clients upload their **expense invoices and green receipts** in the **Contabilidade → Faturas** tab. **Drivers can upload their own green receipts by replying to the WhatsApp message they receive from GalgoSheets.** (Confirmed by Vasco, Nov 2026.)
➡️ **Upload errors** ("Não foi possível carregar", missing invoices after uploading): ping **Raffa in #cs**.
**Answer (EN):** "Yes, please upload the green receipts too. For the future, your drivers can upload their green receipts themselves, just by replying to the WhatsApp message they receive from GalgoSheets."

### "Têm alguma demo de como funcionam os serviços?" (drivers)
Send the **driver app link** and say a **salesperson will get in touch** to arrange a **virtual meeting (Google Meet)**. ➡️ Ping **Milton** in #cs to call the driver. (Confirmed by Vasco, Nov 2026.)
**Answer:** "Pode ver como funciona na nossa aplicação: https://galgosheets-drivers.netlify.app — Também podemos fazer uma reunião virtual, pelo Google Meet, para lhe mostrar os serviços. Um dos nossos comerciais vai entrar em contacto consigo."

### "O meu contabilista não consegue entrar na GalgoSheets" / "como dou acesso ao meu contabilista?"
The customer invites their own accountant from the app: **Contabilidade tab → "Contabilista" box → "Convidar contabilista"**, then enter the accountant's email. **The accountant does NOT receive any email** (an invitation email is requested in SCRUM-204; no date): they just log in with the email the customer invited and the password the customer created (confirmed by Vasco, 4 Dec 2026). Don't escalate.
**Answer:** "Para dar acesso ao seu contabilista, vá ao separador Contabilidade e, no quadro \"Contabilista\", clique em \"Convidar contabilista\" e indique o email dele. Depois, o contabilista entra com esse email e a password que definiu (não recebe nenhum email)."

### "Como importo o extrato bancário?" / "onde ponho o extrato?"
In the back office: **Contabilidade → Movimentos** (https://galgosheets-backoffice-v2.netlify.app/contabilidade-movimentos). The first time, add the bank accounts (CGD, Millennium, Santander…). Then **"Importar extrato"**: drag the file in or click **"Escolher ficheiros"** (confirmed by Vasco, 6 Dec 2026).
- Accepts **Excel, CSV or PDF** from homebanking; a clear screenshot/photo also works. For long periods prefer Excel/CSV (no limit on movements).
- Several files and several accounts at once: each goes to its own account and **repeated movements are ignored**.
- If the system can't tell the account (e.g. Revolut CSV has no IBAN) the import shows **"Escolher conta"**.
- **"Anular"** under "Importações recentes" removes an import's movements.
- Warning **"Os saldos do extrato não batem certo"**: check a few values or re-import in Excel.
- Afterwards the system **suggests the invoice for each payment**; the customer just accepts.
- Where to download it: the dialog's **"Onde encontro o extrato?"** has per-bank steps (CGD: Caixadirecta › Consultar saldos e movimentos › "Gravar em XLS"; Millennium: Saldos e movimentos › Download Excel/CSV; Santander particulares PDF, empresas "Tabulado"; Novo Banco particulares só PDF, empresas Movimentos › Exportar Excel; BPI: Contas › Movimentos › Exportar; ActivoBank: no site, Movimentos › Exportar Excel; Revolut: Conta › Extrato › Excel/CSV).
**Answer:** "Pode importar o extrato no separador Contabilidade → Movimentos: https://galgosheets-backoffice-v2.netlify.app/contabilidade-movimentos . Da primeira vez, adicione a sua conta bancária; depois clique em \"Importar extrato\" e arraste o ficheiro (Excel, CSV ou PDF do homebanking). Os movimentos repetidos são ignorados, por isso pode importar à vontade."

### Booking the accountant
➡️ Offer a virtual meeting, propose a time, and **escalate to schedule it**. Don't confirm a time on the accountant's behalf.

---

## 7. Sales, subscription and billing

### "Qual o preço? Têm período de teste?"
➡️ **Prices (confirmed by Vasco, 24 Nov 2026): all our prices exclude VAT (+23%). Minimum 32 € /month; 2 € per driver per week, plus VAT.** Always add that VAT is deductible, so it is not a cost for the company. For new leads still offer the demo call (Milton). **A customer's current monthly amount: always check the HubSpot deal `amount` (ex-VAT); HubSpot is the ground truth** (confirmed by Vasco, 24 Nov 2026).

### "Quanto custa a app de Registo de Horas (Time Tracker)?"
➡️ **1,5 € por motorista por mês + IVA** (confirmed by Vasco, 4 Dec 2026; replaces the 1 € of 3 Dec). Same VAT rule as above.
**Answer:** "A app de Registo de Horas custa 1,5 € por motorista por mês + IVA. O IVA é dedutível, por isso não é um custo para a empresa."
**Android or iOS?** Android only for now; it runs on the driver's phone, no tablet needed (confirmed by Vasco, 4 Dec 2026). Answer: "De momento só está disponível para Android. Corre no telemóvel do motorista."
**"Fechei o dia e quero voltar a trabalhar mais 1–2 horas"**: closing the day is permanent and can't be reopened. Instead of closing the day, the driver adds a stop/pause (e.g. for dinner) and resumes later (confirmed by Vasco, 4 Dec 2026). Answer: "Em vez de fechar o dia, registe uma pausa (por exemplo, para jantar) e depois retome o turno. Fechar o dia é definitivo: depois de fechado, já não dá para reabrir."
**Can the fleet owner/operator see the users of the app?** Not yet: the fleet owner has no access for now. The integration with the fleet back office is in progress; ask Raffa for the status/estimate before giving a date (confirmed by Vasco, 3 Dec 2026). Raffa (3 Dec): back-office access expected **next week**; the fleet owner will see **all drivers associated with the company** who use the app. Give it as an estimate, not a promise.

### "Quanto custa o apoio à inscrição no IMT (licença de operador TVDE) e nas apps?"
➡️ **220 € + IVA** (confirmed by Vasco, 3 Dec 2026). Same VAT rule as above.
**Answer:** "O serviço de apoio à inscrição no IMT e nas apps custa 220 € + IVA. O IVA é dedutível, por isso não é um custo para a empresa. Se quiser avançar, diga-nos e explicamos os próximos passos."

### "Têm viaturas paradas / precisam de motoristas" (driver placement)
We can advertise the fleet's cars to the drivers in our base (approved template `driver_vehicle_announcement`: make/model, year, zone, rent). **Success fee: 15% of the first weekly rent payment**, charged once and only if we place a driver (e.g. car at 250 €/week → 37,50 €) (was 10%; 15% confirmed by Vasco, 30 Nov 2026). Ask for make and model, year, zone and rent per car (confirmed by Vasco, 24 Nov 2026). How it works: we find drivers interested in the car and **connect them with the fleet owner** (we pass the fleet the interested driver's contact) (confirmed by Vasco, 25 Nov 2026).
**Answer:** "Podemos marcar uma chamada rápida de demonstração para lhe mostrar a plataforma e explicar os preços. Que horário lhe dá jeito?"

**Once the fleet has the driver's contact**, questions about the driver (is he a good driver, experience, which car he wants, availability) → don't check with the team, just tell them to talk to the driver directly (confirmed by Vasco, 30 Nov 2026).
**Answer:** "Sobre a experiência do motorista e a viatura que pretende, o melhor é falar diretamente com ele. Assim fica a conhecê-lo e combinam tudo."

### "Têm app para iOS/Android?" (fleet back office)
**Answer:** "Não temos app, mas a nossa plataforma funciona no browser do telemóvel."

### "Onde está a fatura da mensalidade?" / "Preciso da vossa fatura"
Our invoices (the GalgoSheets subscription) are in the **Contabilidade** tab of the back office. (Rule from the team, Nov 2026.)
**Answer:** "Pode encontrar as nossas faturas no separador Contabilidade da plataforma: https://galgosheets-backoffice-v2.netlify.app/contabilidade"
**If an invoice is missing from the Contabilidade tab**, ask the **Finance GalgoSheets** Claude session for it: it gets the InvoiceXpress PDF link (safe to forward on WhatsApp). A missing month is often an invoice that was cancelled with a credit note and replaced (confirmed 27 Nov 2026).

### "Recebi um aviso de cancelamento da subscrição"
**Answer:** "Não se preocupe, não tem de fazer nada — recebeu um email a informar que mudou a entidade que faz as cobranças."

### "Recebi um email da GoCardless: a subscrição aumentou. Porquê?"
The subscription price is **adjusted automatically to the fleet size** (number of active drivers over the last month or so). It goes up when the fleet grows and **goes down automatically** when drivers leave. Customers with us for more than a year get a 1-driver discount. Holding reply on the first message, then Vasco answers (he asks how many active drivers they have). If the customer threatens to cancel over the increase, it's usually a negotiation: Vasco may ask Milton to offer the 6-month plan: **20% discount on the monthly fee for a 6-month subscription**. (Confirmed by Vasco, 24 Nov 2026)
**Answer:** "Esse valor é ajustado automaticamente em função do tamanho da frota (número de motoristas ativos). Se a frota diminuir, a subscrição também é ajustada automaticamente."

### "Não posso pagar por débito direto"
➡️ Escalate. Finance sends the IBAN and invoice. Don't send banking details yourself.

### Freezing / pausing a customer's subscription (e.g. charged while it should be frozen)
To pause the subscription, move the customer's HubSpot deal to **Churn** (Deals pipeline). This pauses the GoCardless subscription, but only from the **next day**: check the following day that it really paused. Freezes, refunds or free months are decided by Vasco only; never offer them yourself (confirmed by Vasco, 17 Nov 2026).

### "Podem enviar entidade e referência Multibanco?" / "reference number and entity code"
We don't have Multibanco entity/reference payments at the moment. Answer: "De momento não temos entidade e referência disponíveis para pagamento." (EN: "Unfortunately we don't have a payment entity and reference available at the moment.") (Confirmed by Vasco, 17 Nov 2026.)

### "Quero cancelar" / "cobraram-me sem eu querer"
➡️ **Always escalate.** Never confirm a cancellation or refund yourself. The team usually asks for feedback and may call.
**Answer:** "Lamentamos! Vamos passar o seu pedido à equipa, que lhe responde ainda hoje."

### "Vocês fazem integração com [nova plataforma]?" / partnerships
➡️ Escalate to Vasco. Offer a meeting.

### "Disseram-me que tinha meses grátis, mas recebi uma fatura" (AI Referral offer)

Customers whose HubSpot **deal** has original traffic source **AI Referral** (`hs_analytics_source = AI_REFERRALS`; check the deal, the contact may show OFFLINE) get this offer: **the 1st month is charged, the 2nd and 3rd months are free**.

How to check: count the subscription invoices with `ver_fatura_galgosheets_mes` (month by month; `ver_faturas_subscricao` may come back empty). If an invoice was issued for the 2nd or 3rd month, it's our mistake: say so, apologise, and **ask for the customer's IBAN so we can refund it**. Tell Vasco in #cs so the next free month isn't charged too (confirmed by Vasco, 22 Nov 2026). If the customer prefers not to cancel the invoice, we can instead give the next months free: ask the finance session to pause the GoCardless subscription of that HubSpot deal for those months (confirmed by Vasco, 22 Nov 2026).

If the source is not AI Referral, don't confirm any free months: holding reply + ping Vasco.

### "No relatório/cálculo só aparece a percentagem (ex.: Slot 10%), não aparece o valor em €"
It's a display setting. In **Calcular Pagamentos → Cálculo**, the settings button next to the search (Visualização) has the toggle **"% em €"**: it shows the euro equivalent next to each column in %. Turn it on (the customer can do it, or the team does it). Answer: "No separador Cálculo, no botão de definições ao lado da pesquisa, ative a opção "% em €". Assim aparece o valor em euros ao lado da percentagem." (confirmed by Vasco, 23 Nov 2026)

### "Carreguei o ficheiro da Alves Bandeira / Solred e não reconhece nada"
The fuel-card file upload (Alves Bandeira / Solred "Movimentos por Faturar") only accepts **CSV**, not Excel (.xlsx). Answer: "O ficheiro tem de ser carregado em formato CSV (não Excel). Basta atualizar a página e voltar a carregar o ficheiro em CSV." (confirmed by Vasco, 23 Nov 2026)

### "Aparece um ID (ex.: ID504) com o nome da empresa em todas as tabs"
It appears when **Uber paid money directly to the company** that week (not to a driver), so the company shows up as if it were a driver. Answer: "O ID com o nome da empresa aparece porque esta semana a Uber enviou dinheiro diretamente para a empresa. Por isso surge como se fosse um motorista." (confirmed by Vasco, 23 Nov 2026)

### "Não é possível meter o total do conta-quilómetros em vez dos km da semana? É mais simples"
No. With the odometer total, they'd have to enter every week both last week's and this week's reading so the system can work out the km driven: double the work. Answer: "Se fosse o total do conta-quilómetros, teria de meter todas as semanas o valor da semana anterior e o da semana atual para o sistema calcular os km percorridos, ou seja, o dobro do trabalho. Por isso basta meter os km que o motorista fez na semana." (confirmed by Vasco, 25 Nov 2026)

### "Fiz uma cobrança por débito direto (GoCardless). Como retiro o dinheiro?"
The payout is automatic to the bank account they registered; there's no "withdraw" option. It can take **up to 3 days**. In the **Payments** tab: **Confirmed** = the customer was charged; **Paid out** = the money was transferred to their account. **Answer:** "O dinheiro pode demorar até 3 dias a chegar à sua conta, a transferência é automática. Pode ver o estado de cada cobrança no separador Pagamentos: quando aparece "Confirmado" o cliente já foi cobrado, e quando aparece "Pago" (paid out) o valor já foi transferido para a sua conta." (confirmed by Vasco, 26 Nov 2026)

### "Pagamentos em lote falharam: Revolut 'Request rate limit has been reached'" / "Há limite de transferências por lote?"
Revolut allows **60 transfers per minute** (it used to be 180; lowered by Revolut's API Console changes). Batches above 60 fail for the rest with that error. Wait a minute and resend only the failed ones; check in Revolut that no driver got two transfers (confirmed by Raffa, 30 Nov 2026).
**Answer:** "A Revolut permite no máximo 60 transferências por minuto. Se o lote tiver mais de 60 pagamentos, os restantes falham com esse erro. Basta esperar um minuto e reenviar só os que falharam."

### "Com as novas regras do TVDE, como incluo na plataforma um carro que não é da frota / de um amigo?" (comodato)
Not a GalgoSheets question: it's about the TVDE rules. Under the new rules, **comodato is only allowed if the car's owner is the driver**. In practice many fleets haven't stopped, but we don't know whether the police are actually checking (confirmed by Vasco, 3 Dec 2026). Don't give legal advice beyond this.
If they ask "is there any way to do it?": "Não sabemos exatamente o que as outras frotas estão a fazer, mas passa pelo aluguer de longa duração." (confirmed by Vasco, 3 Dec 2026)
**Per platform** (confirmed by Vasco, 6 Dec 2026): **Uber**: the process hasn't changed. **Bolt**: the vehicle document must be changed at the **conservatória** to state explicitly that the driver has the **cedência de utilização**. The car can stay in someone else's name (e.g. the driver's wife), as long as the document shows the cedência to the driver.
**Answer:** "Na Uber, o processo não mudou. Na Bolt, é preciso alterar na conservatória o documento do veículo para incluir a cedência de utilização ao motorista. O carro pode continuar em nome de outra pessoa (por exemplo, a esposa do motorista), mas no documento do veículo tem de constar explicitamente que o motorista tem a cedência de utilização."
**Answer:** "Segundo as novas regras do TVDE, o comodato só é permitido se o dono do carro for o próprio condutor. Na prática, vemos que muitos frotistas não pararam a atividade, mas não sabemos se têm estado a ser fiscalizados pela polícia."
If they then want to add the car to GalgoSheets: add-vehicle loom https://www.loom.com/share/bd24c356c17b4e63860fa57473770257 + assign in Veículos e Cartões https://www.loom.com/share/fd77078c522543f694d4611fb301c0f8
