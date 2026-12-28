# FAQ 2: Data not updated / values don't match

Customer questions in Portuguese, answers as the team gives them. Style rules: answer-style.md.

### Platform status boxes (top of Calcular Pagamentos)
Each source (Bolt, Uber, Prio, Prio Electric, Via Verde…) has a box. **Green "Ver dados"** = that week's data is imported. **Yellow/orange ("Sem dados")**: **Uber and Bolt** can take time to synchronise on Monday morning (ready by 10:00, see known-issues.md): wait and atualizar a página. Before 10:00 on Monday tell the customer: "À segunda de manhã, até às 10h, é normal ainda não estarem todos os dados. Se depois das 10h a <plataforma> continuar sem dados, diga-nos." (Bolt added, confirmed by Vasco, 21 Dec 2026). **Every other source (POP, Via Verde, Prio…) syncs when the customer logs in**: if it isn't green, that source **has no data** for the week (e.g. no trips/charges), not "still syncing" (confirmed by Vasco, 23 Nov 2026).

### "Paguei a mais na fatura da Prio / Prio Electric" (invoice doesn't match the report)
**First debug question: what is the date of the Prio invoice?** Prio invoices cover a different period from our Monday–Sunday weeks, so most differences are charges that fall in another week (confirmed by Vasco, 7 Dec 2026). Then compare the invoice's charges with the report for the weeks it covers.

### "Os dados da EDP não aparecem" / EDP box shows "No data"
**EDP has no automatic sync and no file upload.** The customer types the EDP values by hand in the EDP column of the Cálculo tab (confirmed by Vasco, 7 Dec 2026). Don't say it "syncs on login", and don't send the Plataformas upload answer below: that is for other platforms, not EDP.

### "Como adiciono os dados manualmente?" (platform/fuel supplier without integration, e.g. Alves Bandeira)
In **Plataformas**, these platforms show "Upload manual" with an upload button and "Atualizado até <date>".
**Answer (team's standard text):** "Caso a plataforma em causa não tenha integração automática, pode adicionar o ficheiro Excel/CSV que extrair do portal dessa mesma plataforma. No separador Plataformas, no cartão da plataforma, clique no botão de upload. Este vídeo explica bem: https://www.loom.com/share/385bcbc064be4d2c8f319fed7ab17c62" (confirmed by Vasco, 16 Nov 2026)

### "Como descarrego o ficheiro da Tesla se a semana tem dias de dois meses?"
**Answer:** "Descarregue da Tesla o ficheiro de cada mês em separado (ex.: novembro e dezembro) e adicione os dois na plataforma." (confirmed by Vasco, 7 Dec 2026)

### "Conseguimos incorporar os carregamentos da app Tesla?"
No: Tesla does not allow syncing through its app. There's a Wati quick reply with a video for this; use it (Vasco answered with it, 30 Nov 2026). **Answer:** "A Tesla não permite sincronização através da app." + the quick-reply video.
**But:** if the fleet enrols in **Tesla for Business**, we can sync the charging. Sign-up link (PT): https://accounts.tesla.com/pt_PT/business/get-started. Tell them to let us know once it's done so we help connect it (confirmed by Vasco, 30 Nov 2026).
**Tesla for Business is available to clients now** (confirmed by Vasco, 16 Dec 2026): the customer adds it in Plataformas like any other platform (see the rule below).

### "Têm parceria com a Repsol? Consigo ligar o cartão Repsol frota?"
Yes, Repsol frota is supported (confirmed by Vasco, 23 Dec 2026). The customer adds it like the other fuel cards.
**Answer:** "Sim, o cartão Repsol frota é suportado. Para o ligar, vá a Plataformas > Adicionar Plataformas > Repsol e coloque as credenciais da sua conta Repsol frota."
Note: `ver_plataformas` in the MCP only lists platforms a company has already connected, so it can't confirm which platforms are supported.

### "Quando vamos ter integração da Atlante?" / "Vou usar um cartão Atlante, conseguem integrar?"
Not yet: we're waiting on Atlante to finish the integration on their side. They're slow, so **don't give an estimate** (confirmed by Vasco, 7 Dec 2026).
**Answer:** "Ainda não. A integração com a Atlante depende deles e estamos à espera que a terminem do lado deles. Como está a ser lenta, não conseguimos dar uma previsão de data."

### Customer asks to sync / open / add a platform (any platform)
Rule (confirmed by Vasco, 16 Dec 2026): **ask the Product Management session whether the platform is available on GalgoSheets.** If it is, give only the basic answer: "Pode adicioná-la em https://galgosheets-backoffice-v2.netlify.app/platforms: no canto superior direito, carregue em \"Adicionar Plataformas\" e escolha a <plataforma>." **Never go into details** (no scrapers, manual uploads, tickets or who does what). If it isn't available, follow the platform's entry here (e.g. VLOZ) or escalate.

### "Não encontro a POP na lista de plataformas" / "Quando vamos ter integração da POP?"
POP is supported. In Plataformas (https://galgosheets-backoffice-v2.netlify.app/platforms), top right, "Adicionar Plataformas". If POP isn't in the list, ask them to **refresh the page** (about 20 customers have already added it). (Confirmed by Vasco, 17 Nov 2026.)

### "Podem remover a plataforma X?" / "Já não usamos a Miio"
The customer removes it themselves (confirmed by Vasco, 10 Dec 2026). **Answer:** "Para remover a <plataforma> basta entrar em https://app.galgosheets.com/platforms, clicar na <plataforma>, depois nos 3 pontinhos e em Eliminar."

### "Qual o portal da EDP / EDP Charge para os consumos?"
EDP has no sync: if the customer only sees the charges in the EDP Charge app, they type the values by hand in the EDP column of the Cálculo (confirmed by Vasco, 10 Dec 2026). We don't know or advise on EDP's own portals.

### "O valor da EDP que lancei à mão aparece com IVA no relatório" / "tenho de lançar sem IVA?"
Yes: a manual EDP value must be typed **already without the 23% VAT**. Manual values don't work the same way as the automatic (synced) ones, so the system doesn't take the VAT off (confirmed by Vasco, 14 Dec 2026).
**Answer:** "O valor da EDP lançado à mão tem de ser lançado já sem os 23% de IVA. O valor manual não funciona da mesma maneira que o automático."

### "Podem incluir a VLOZ?"
VLOZ is **not supported yet** (confirmed by Vasco, 30 Nov 2026). **Answer:** "De momento ainda não temos integração com a VLOZ."

### "Adicionei a POP. Vai sincronizar automaticamente?"
POP now syncs with the POP credentials the customer enters in Plataformas; after adding it, it syncs that same week. If the credentials are wrong it can't sync: ask the customer to correct them in Plataformas (never ask for or repeat the credentials) (confirmed by Raffa, 22 Dec 2026). The "Upload manual" answer below may be outdated: check with the team if a customer sees it.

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

### "Porque é que a dívida não foi descontada no Auto dessa semana?" (the week's Total was positive)
If `ver_dividas_motorista` shows "abateu-se 0.00 €" in a week whose Total was positive, the **Dívida** value was most likely **changed manually to 0 €** in that week. The **"M"** marker on the cell shows it was a manual change. **Answer:** "Nessa semana alteraram manualmente a Dívida para 0 €. O \"M\" na célula indica que foi uma alteração manual." (confirmed by Vasco, 15 Dec 2026)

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
When Uber doesn't match the app, it's because of **Uber adjustments** or **trips close to the week's cut-off** (they fall in another period, so they don't show up here). **We can't know exactly which trips cause it**: that has to be checked by a person, trip by trip. Don't try to reconcile the Uber difference or promise an exact breakdown (confirmed by Vasco, 15 Dec 2026).
**Answer:** "Quando o valor da Uber não bate certo com a aplicação, deve-se a ajustes da Uber ou a viagens feitas perto do fecho da semana, que entram noutro período e por isso não aparecem aqui. Não conseguimos saber exatamente quais são; isso tem de ser verificado viagem a viagem."
If the difference is in a week just closed, the Uber payments file can be **generated again**: late trips/adjustments may then appear. If the missing amount shows up, tell the customer it has now come in, and offer to register it as a debt of the fleet to the driver so it appears automatically in next week's report: "Neste caso, o valor já veio agora: fizemos o relatório de novo e já apareceu. Quer que registe como uma dívida sua para ele, e na próxima semana aparece automaticamente?" (confirmed by Vasco, 15 Dec 2026). Regenerating the Uber file is done by the team (Vasco).

### "A Via Verde não bate certo" / "o valor debitado é diferente"
**Answer:** "A Via Verde nunca bate certo a 100% com a semana, porque o período de cobrança da Via Verde está sempre atrasado e há valores já cobrados anteriormente. Não fica a perder — os valores são cobrados ao motorista quando entram no extrato."

### "O que está a ser cobrado?" / "Que valores de <plataforma> estão a ser cobrados?" (any question about charges)
**Standing rule:** whenever anyone asks about charges (Via Verde, Prio, Bolt, Uber, fuel, any platform), always tell them they can see exactly what is being charged in the **green boxes at the top of Calcular Pagamentos** (one per platform, each with a "Ver dados" link) (confirmed by Vasco, 28 Dec 2026). Answer directly; don't escalate.
**Answer:** "Pode ver exatamente o que está a ser cobrado nas caixas verdes no topo de Calcular Pagamentos. Cada plataforma tem a sua caixa: basta clicar em \"Ver dados\"."

### "Que datas da Via Verde estão a ser cobradas esta semana?"
The customer opens the **Via Verde box at the top of the Cálculo** (Calcular Pagamentos) to see the dates of the charges included (confirmed by Vasco, 28 Dec 2026). Answer directly; don't escalate.
**Answer:** "Para ver as datas dos valores da Via Verde que estão a ser cobrados, basta abrir a caixa da Via Verde no topo do Cálculo, em Calcular Pagamentos."

### "Como adiciono uma nova plataforma?" (Via Verde, Prio, Bolt…)
**Answer** (the team's quick reply, Nov 2026): "Para adicionar uma nova plataforma basta ir a Plataformas (https://galgosheets-backoffice-v2.netlify.app/platforms) e, no canto superior direito, clicar em 'Adicionar Plataformas'. Lá pode ver as plataformas que suportamos. Caso haja alguma que precise que nós suportemos é só dizer."
For a platform without integration, see video-library.md (upload Excel/CSV).

### "Adicionei a plataforma (ex.: Tesla for Business) mas não aparece nada / nenhum cartão"
A newly added platform is only synced on Mondays (confirmed by Vasco, 19 Dec 2026). Answer: "As plataformas que são adicionadas só são sincronizadas à segunda-feira."

### Tesla for Business added but no charges / cards appear
The cars must be registered in the Tesla for Business account. If they are still in the normal Tesla account, no charges will appear after the Monday sync (confirmed by Vasco, 20 Dec 2026). Answer: "Já tem os carros registados no Tesla for Business? Na segunda-feira vamos sincronizar os dados do Tesla for Business, mas se os carros ainda estiverem na sua conta normal, os carregamentos não vão aparecer."
Setup steps (confirmed by Vasco, 20 Dec 2026): create the Tesla for Business account, wait until it is accepted (about 5 days), move the cars to that account; the charges then appear in the weekly syncs. Answer: "Crie a conta Tesla for Business, espere que seja aceite (leva cerca de 5 dias) e passe os carros para essa conta. Depois, nas sincronizações semanais, os carregamentos aparecem na GalgoSheets."
In Adicionar Plataformas the option is just called "Tesla": it is the same one for Tesla for Business; the customer enters his own Tesla for Business credentials there (confirmed by Vasco, 20 Dec 2026). Answer: "É essa mesma: escolha a Tesla e coloque lá as credenciais da sua conta Tesla for Business." Never ask for or handle the credentials ourselves.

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

### "Falta a Via Verde / os carregamentos do motorista X no relatório"
**Never ping for this. Check it yourself first** with `ver_matricula_cartao_motorista` (companyId + driverId) for the current week. If the driver has the plate (Via Verde) or the card (Prio, Prio Electric…) associated for that week, the data is missing because there are no charges this week or they haven't come in yet. Tell the customer which plates or cards are associated (confirmed by Vasco, 14 Dec 2026). If a card the driver used before is now associated with another driver, say so: the charge appears in that other driver's report.
**Answer:** "Verificámos: o <motorista> tem a matrícula <X> associada. Se a Via Verde não aparece, é porque esta semana não há cobranças nessa matrícula ou ainda não apareceram."

### "Coloquei mais localizadores Cartrack nos carros. Têm de fazer alguma coisa?" (GPS km)
The customer only has to **assign the plates to the drivers in Veículos e Cartões**. Plates with Cartrack associated then show their km in the **Kms** column of Cálculo (confirmed by Vasco, 14 Dec 2026).
**Answer:** "Basta atribuir as matrículas aos motoristas em Veículos e Cartões. As matrículas que tiverem Cartrack associado vão mostrar os km na coluna Kms, no Cálculo."

### "Os motoristas receberam um prémio/premiação da Bolt (ou Uber)?"
GalgoSheets never pays drivers. A Bolt prize **comes included in Bolt Líquido**. If the customer has Uber/Bolt payments broken down, campaigns appear in the **Uber/Bolt Campanhas** column (confirmed by Vasco, 14 Dec 2026).
**Answer:** "Os prémios da Bolt vêm incluídos no valor Bolt Líquido. Se tiver os pagamentos Uber/Bolt discriminados, aparecem na coluna Bolt Campanhas, onde ficam as campanhas."

