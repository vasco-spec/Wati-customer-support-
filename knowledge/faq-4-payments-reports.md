# FAQ 4: Payments, reports and calculations

Customer questions in Portuguese, answers as the team gives them. Style rules: answer-style.md.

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

**After we change or fix a customer's reports** (values corrected, a missing line restored, a file regenerated): always end by asking whether they want us to send the new reports to the drivers, e.g. "Quer que enviemos de novo os relatórios desta semana aos motoristas?" (confirmed by Vasco, 15 Dec 2026).

### "Não vejo o desconto de X" / "o relatório não mostra a cobrança" (charge made in an earlier week)
Check in which week it was charged (Mapa de Cauções / Dívidas shows the week). Then tell the customer to **open that past week in the week selector** (top right of Calcular Pagamentos → Cálculo, "Modo consulta") and look at the column/report there. Always point customers to the past-week selector for this kind of question (confirmed by Vasco, 23 Nov 2026).
**Answer (example):** "No Cálculo, no seletor de semanas (canto superior direito), escolha a semana de 26/10/2026 e pesquise o motorista. Vai ver na coluna Caução (€) os 20,00 € cobrados nessa semana. O relatório dessa semana também está disponível aí."

### "Como tiro do relatório as linhas de gorjetas, portagens, campanhas (ou IVA)?" / choose what the driver report shows
**Relatórios > 3 pontinhos > Editar relatório**: choose which lines the report shows (confirmed by Vasco, 21 Dec 2026).
**Answer:** "Para escolher as linhas que aparecem no relatório (por exemplo gorjetas, portagens ou campanhas): vá a Relatórios > 3 pontinhos > Editar relatório."

### "Antes aparecia o valor bruto Uber/Bolt no relatório e deixou de aparecer" / a line disappeared from the report
The fleet most likely changed which lines the report shows. Point to **Relatórios > 3 pontinhos > Editar relatório** and send the report-editing video (confirmed by Vasco, 29 Dec 2026).
**Answer:** "As linhas que aparecem no relatório, incluindo o valor bruto da Uber e da Bolt, são escolhidas em Relatórios > 3 pontinhos > Editar relatório. É provável que essas linhas tenham sido desmarcadas. Este vídeo mostra como editar os relatórios: https://www.loom.com/share/c8eb9feebf644eddab235c474b4a29cc"

### "Como insiro o logo da empresa nos relatórios?"
**Configurações > Relatórios** has a logo upload. Also send the report-editing video (confirmed by Vasco, 21 Dec 2026).
**Answer:** "Pode inserir o logo em Configurações > Relatórios, onde tem a opção para carregar o logo. Este vídeo mostra como editar os relatórios: https://www.loom.com/share/c8eb9feebf644eddab235c474b4a29cc"

### "Como vejo relatórios / pagamentos de semanas passadas?"
**Answer:** "Basta ir a Cálculo de Pagamentos e selecionar a semana que quer analisar. Este vídeo explica bem: https://www.loom.com/share/f6921e3c20b44f65a680d1c89993509b"

### "Não consigo enviar os relatórios de uma semana antiga" (week in "Modo consulta", send button disabled)
Reports of past weeks **can't be sent**. Reports must be sent **by the Sunday** of that week at the latest (confirmed by Vasco, 15 Dec 2026).
**Answer:** "Não é possível enviar relatórios de semanas passadas. Para chegarem aos motoristas, os relatórios têm de ser enviados até ao domingo dessa semana."

### "Podem enviar a um motorista todos os relatórios dele?" (e.g. lost his phone)
There is **no way** today to send or download all of one driver's reports at once; it's registered as an improvement suggestion, SCRUM-255 (confirmed by Vasco, 15 Dec 2026).
**Answer:** "De momento não temos forma de enviar de uma só vez todos os relatórios de um motorista. Registámos isso como sugestão de melhoria."

### "Preciso do histórico de um motorista de meses antes da migração" / "consigo ver no sistema novo?"
Data from **before the customer migrated** to the new system is **not in the new system**. They can see it in the **old system**: https://app-galgosheets.netlify.app/platform (login with the same email), then the history page https://app-galgosheets.netlify.app/history. (Confirmed by Vasco, 19 Nov 2026; link corrected by Vasco, 10 Dec 2026: `app-galgosheets.com` does not open.) If the customer can't log in, don't handle the password: bring it to Vasco.
**Answer:** "Esse histórico não está no sistema novo. Para o consultar, basta entrar no sistema antigo em https://app-galgosheets.netlify.app/platform com o mesmo email e depois ir ao histórico: https://app-galgosheets.netlify.app/history"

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

### "Tiro a Taxa à mão mas volta a ser cobrada na semana seguinte" / "Quero deixar de cobrar a Taxa a um motorista"
**Rule:** columns **calculated by a formula** (e.g. Taxa: 0,60 € when the driver has money to receive) are **recalculated every week for ALL drivers**. A manual edit only lasts for that week. There's no way to exempt one driver permanently: the manual change has to be repeated every week (confirmed by Vasco and Raffa, 14 Dec 2026). Unlike manual columns (above), formula columns don't keep the edited value.
**Answer:** "A Taxa volta a ser calculada todas as semanas em todos os motoristas. Para não a cobrar a um motorista, é preciso alterá-la manualmente em cada semana."

### "Os valores das dívidas não estão corretos / não coincidem com o ficheiro antigo"
Debts are updated on **Wednesday**. If the customer makes changes in the old file (old sheet), the values will never match (confirmed by Vasco, 7 Dec 2026).
**Answer:** "Nós atualizamos as dívidas à quarta-feira. Se fizer alterações no ficheiro antigo, os valores nunca vão bater certo."

### "Não aparece a dívida da semana passada" (driver already paid it)
In the **Mapa de Dívidas**, the default filter is **"Em aberto"**. Paid debts are under **"Concluídos"** (toggle at the top, next to "Em aberto") (confirmed by Vasco, 7 Dec 2026).
**Answer:** "No Mapa de Dívidas, no topo, clique em \"Concluídos\" (ao lado de \"Em aberto\"). As dívidas já pagas aparecem aí."

### "Como corrijo/limpo dívidas ou valores negativos?" / "de onde vem esta dívida?"
**Answer:** "Pode gerir as dívidas manualmente no Mapa de Dívidas — este vídeo explica bem: https://www.loom.com/share/4b80573326ea4fc89eb6e134a4862d6f. Para perceber de onde vem um valor, comece pelo Histórico de Pagamentos do motorista." **A debt or payment can only be registered in the Mapa de Dívidas on the previous week**, not on older weeks (confirmed by Vasco, 24 Nov 2026).
Extra: when a driver ends a week negative, the debt carries over to the next week automatically.

### "Dá para deixar a dívida de um motorista cativa / não cobrar por agora?"
Not possible. For now the only way is to clear the value in the "Dívida" column in Cálculo (confirmed by Vasco, 21 Dec 2026).
**Answer:** "Neste momento não é possível deixar a dívida cativa. Para já, a única forma é apagar o valor na coluna "Dívida" no Cálculo."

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

### "Não veio o valor da caução para o motorista receber"
First check the driver in Cálculo / MCP (`ver_caucao_motorista`): **Caução Sem. Passada** and **Caução Acumulada**. If they are 0, check whether the customer abated or deleted the caução in the Mapa de Cauções; if so, it was taken out of the Mapa, not returned to the driver (confirmed by Vasco, 14 Dec 2026). The two ways to return a caução:
- **Pay it through the payslip:** the caução must be in the Mapa de Cauções; then put the amount with a minus sign in the "Caução" column of the Cálculo (e.g. -290 €).
- **Pay it outside GalgoSheets:** go to the Mapa de Cauções and click **Abater**. The driver is paid outside and it doesn't appear on the payslip.
If the customer deleted the caução from the Mapa by mistake, escalate to Vasco (he can add it back).

### "A caução paga pelo motorista pode ser passada ao proprietário da viatura?"
No. The caução cannot be passed on to the vehicle owner (confirmed by Vasco, 14 Dec 2026).
**Answer:** "Sobre a caução: não é possível passar o valor da caução para o proprietário da viatura."

### "Posso creditar um valor ao proprietário da viatura e pôr uma nota?"
We can add a column for that value to the **owner's report** plus an **"Observações"** column for the note. Offer it; if the customer says yes, tag Vasco to add them (confirmed by Vasco, 14 Dec 2026).
**Answer:** "Podemos adicionar ao relatório do proprietário uma coluna para esse valor e uma coluna de Observações, onde escreve a nota que quiser. Quer que as adicionemos?"

### "Devolvi a caução mas o motorista continua comigo: como fica a 0?"
In the **Mapa de Cauções**, click the driver's caução and then **"Abater caução"**. Send the manual caução video (confirmed by Vasco, 2 Dec 2026).
**Answer:** "Para registar a devolução da caução e ela ficar a 0: vá ao Mapa de Cauções, clique na caução desse motorista e depois em \"Abater caução\". Este vídeo mostra como gerir as cauções manualmente: https://www.loom.com/share/6b64dd7dfdea4e3da3a0a203c9e2e6d3"

### "Porque é que a caução acumulada deste motorista está com este valor?"
Open the **Mapa de Cauções** and click on the driver: it shows each movement, including values **added manually** (e.g. a manual 270,60€ that pushed the total above the maximum). Answer: "Para ver o que se passa com as cauções basta entrar no Mapa de Cauções e carregar em cima do motorista." (confirmed by Vasco, 16 Nov 2026)

### "A caução acumulada está abaixo do total, o motorista já pagou o resto" / "registei no Mapa de Cauções mas o relatório não muda"
**First ask in which week the driver paid the extra amount** ("O motorista entregou-lhe esse valor esta semana ou na semana passada?"). Register it in the Mapa de Cauções in **the week it was actually paid**. Example: driver paid 150 € last week → register in the previous week's column (e.g. 07/12, not 14/12); registered in the wrong week, the report doesn't show it. Then Relatórios > 3 pontinhos > Atualizar relatórios (confirmed by Vasco, 21 Dec 2026). If he hasn't paid yet: set the Caução Semanal in Veículos e Cartões.

### "Novo Registo de Caução: o botão Adicionar não funciona"
The "Até atingir um total de (€)" field is at 0. It must hold the driver's total caução; it can't be 0 when the driver already left a value at delivery (at least that value) (confirmed by Vasco, 21 Dec 2026).
**Answer:** "O botão Adicionar fica bloqueado porque o campo \"Até atingir um total de (€)\" está a 0. Coloque nesse campo o valor total da caução do motorista. Como o motorista já entregou X €, o total tem de ser pelo menos X €."

### "A caução foi cobrada numa semana em que não devia"
Answer directly, don't escalate: remove the value from this week's **Caução** column in Cálculo and regenerate the report (confirmed by Vasco, 22 Dec 2026).
**Answer:** "No Cálculo, apague o valor da coluna Caução desta semana para esse motorista e depois gere novamente o relatório."

### "O que são as colunas de caução no Cálculo?"
Three columns (confirmed by Vasco, 22 Dec 2026): **Caução** = charged this week; **Caução Semana passada** = what the driver had accumulated last week; **Caução Acumulada** = accumulated total carried to next week.

### "Pus a Caução Semanal a 0 em Veículos e Cartões, mas no Cálculo aparece 50 €"
Check **when** they changed it: if it was changed **after this week's payment was started**, the Cálculo for the current week already has the old value. Changes in Veículos e Cartões only apply from the **next** week; for the current week, change the value directly in the Cálculo (confirmed by Vasco, 7 Dec 2026). Same logic for other Veículos e Cartões settings.
**Answer:** "A Caução Semanal foi mudada para 0 € depois de já ter começado o pagamento desta semana, por isso o Cálculo desta semana ainda tinha os 50 €. As alterações em Veículos e Cartões só contam a partir da semana seguinte. Para a semana em curso, altera-se diretamente no Cálculo."

### "Tiro a caução no Cálculo todas as semanas e todas as semanas volta"
The driver has a value in **Caução Semanal** (Calcular Pagamentos > Veículos e Cartões), so it is charged again every week (confirmed by Vasco, 28 Dec 2026). Answer directly; don't escalate.
**Answer:** "A caução aparece todas as semanas porque esse motorista tem um valor na coluna Caução Semanal, em Calcular Pagamentos > Veículos e Cartões. Se não quiser que seja descontada todas as semanas, basta retirar esse valor." To cancel the caução completely, see the next entry.

### "Quero cancelar/retirar a caução de um motorista" (e.g. set to 500€, at 250€, deleting doesn't stick)
Two places: (1) **Mapa de Cauções**: delete the caução value registered in the **previous week**; (2) **Veículos e Cartões**: clear the driver's **Caução Semanal** and **Caução Total** columns (confirmed by Vasco, 23 Nov 2026).
**Answer:** "Para cancelar a caução desse motorista: 1. No Mapa de Cauções, apague o valor da caução registado na semana anterior. 2. Em Veículos e Cartões, apague os valores das colunas Caução Semanal e Caução Total desse motorista."

### "Posso alterar o valor de uma parcela?" (e.g. driver has no balance: 240 € instalment → 120 € this week, 120 € next week)
Yes, the customer can change an installment manually. Send the video (confirmed by Vasco, 21 Dec 2026). Answer directly; don't escalate.
**Answer:** "Pode alterar o valor dessa parcela manualmente. Este vídeo mostra como fazer: https://www.loom.com/share/08d3bd480b18479aaff6d926928f0d7d"

### "Quero que a primeira parcela da caução só seja cobrada na próxima semana" (so it doesn't show as debt this week)
In **Cálculo**, for this week, set the driver's **"Caução"** field to **0 €** (confirmed by Vasco, 15 Dec 2026).
**Answer:** "No Cálculo desta semana, no campo \"Caução\" desse motorista, coloque 0 €. Assim a primeira parcela só é cobrada na próxima semana."

### "Como devolvo parte da caução a um motorista só na próxima semana?" (e.g. return 30 €)
In the **Mapa de Cauções**. A future week can only be used once it exists: wait until **Monday** to register it in the new week. Before that, the most they can do is register a **caução deduction (abate de caução)** in the latest existing week (confirmed by Vasco, 3 Dec 2026).
**Answer:** "Isso faz-se no Mapa de Cauções. Para ficar na próxima semana, tem de esperar por segunda-feira para o registar. Por agora, o máximo que pode fazer é registar um abate de caução na semana de <última semana>."

### "Vou devolver a caução a um motorista (ex: deixou de trabalhar): como fica no relatório de pagamento?"
To return a caução **and have it show on the driver's payment report**, register the amount to return in the **"Caução" column with a minus sign** (e.g. -125 €). If they only register it in the Mapa de Cauções, it does **not** show on the payment report (confirmed by Vasco, 13 Dec 2026).
**Answer:** "Para o abate aparecer no relatório de pagamento do motorista, registe o valor a devolver na coluna \"Caução\" com sinal menos (ex: -125 €). Se registar só no Mapa de Cauções, não aparece no relatório de pagamentos."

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

### "No Mapa de Dívidas não consigo escolher a próxima semana" / "a função de registar dívidas na próxima semana não está atualizada nesta empresa"
Not a bug and not per-company config. The latest week a debt can be registered in the Mapa de Dívidas is **the week currently being paid** (e.g. on 18 Dec that's the week of 07/12), and that is where the customer registers it. Answer directly, no ping (confirmed by Vasco, 18 Dec 2026).
**Answer:** "De momento a semana mais recente em que se pode registar uma dívida no Mapa de Dívidas é a semana que está a ser paga, a de <data>. É nessa semana que deve registar a dívida."

### "Quero parcelar uma dívida que está no Mapa de Dívidas" (e.g. over 5 weeks)
Add the installments **manually in the Mapa de Parcelamentos**, then **delete the current debt from the Mapa de Dívidas** (otherwise it's deducted twice). After that the amount leaves "Dívida Acumulada", the installment appears instead, and the driver's report shows e.g. "Parcela 1/10". Send the two installment videos below. (Vasco, 16 Nov 2026)

### "Dá para parcelar a devolução de IVA no Mapa de Parcelamentos?" (or any amount to ADD to the driver)
Yes: create an instalment of type **"Bónus"** in the Mapa de Parcelamentos. **Bónus is the only instalment type that adds to the driver** by default (all others subtract). Write in the notes what it is, e.g. "devolução de IVA" (confirmed by Vasco, 7 Dec 2026).
**Answer:** "Dá para fazer no Mapa de Parcelamentos: crie um parcelamento do tipo "Bónus" (é o único tipo que soma ao motorista em vez de descontar) e escreva nas notas que é devolução de IVA."
**Does a Bónus count towards the driver's recibos verdes?** Yes, and today there is no way to avoid it (e.g. for a devolução de IVA). Not something we can change right now (confirmed by Vasco, 7 Dec 2026).

### "Pus o parcelamento (ex.: seguro) mas não aparece no relatório desta semana"
The installment's week in the Mapa de Parcelamentos must be the **week being paid** (the week shown on the report, e.g. "Semana 21/12" is the one paid on Monday 28/12). An installment set on the column of the next Monday (e.g. 28/12) is only charged in **next week's** report. Fix: move the installment to the week being paid (confirmed by Vasco, 28 Dec 2026).
**Answer:** "O parcelamento ficou na semana seguinte, por isso só seria cobrado no próximo relatório. Estamos a pagar a semana de 21/12: a prestação tem de estar nessa semana no Mapa de Parcelamentos."

### "Como faço parcelamentos?"
**Answer:** "Para perceber como funciona o Mapa de Parcelamentos: https://www.loom.com/share/54f4510e203940308d50368ef019b3c8 — e para editar manualmente: https://www.loom.com/share/08d3bd480b18479aaff6d926928f0d7d"

### "Associei 2 matrículas por período e só fica uma" (Associar matrículas por período, Via Verde)
Usually not a bug: the periods were saved but the table hasn't refreshed. Tell the customer to **refresh the page (F5)**; the Matrículas column then shows **"Múltiplos períodos"** (confirmed by Vasco, 7 Dec 2026).
**Answer:** "Já ficou associado. Atualize a página (F5) e vai ver \"Múltiplos períodos\" na coluna das matrículas."

### "As matrículas ficam configuradas automaticamente com datas antigas (ex.: 09/11 a 06/12). Está certo?"
Yes. In "Associar matrículas por período (Via Verde)", if no period was saved, the dialog **pre-fills the whole allowed period**. It starts at the **earliest toll in this week's Via Verde extract** (Via Verde bills late) and ends at the end of the week. A plate associated to a driver counts for that whole period. Only change the dates if the vehicle was with another driver during it. Toll differences vs the week usually come from these older tolls (confirmed in the frontend code, 7 Dec 2026).
**Answer:** "Sim, as datas estão certas. É o período permitido: a Via Verde cobra com atraso, por isso o extrato desta semana traz portagens de semanas anteriores. Com a matrícula associada ao motorista, as portagens desse período todo contam para ele. Só precisa de mudar as datas se a viatura tiver estado com outro motorista nesse período."

### "Devo deixar ligada a opção "Via Verde com atraso"?" (Plataformas › Configurações da Plataforma)
No. Charging with a one-week delay brings the fleet no advantage. That option is a leftover from when fleet owners had to charge the fleets manually (confirmed by Vasco, 19 Dec 2026).
**Answer:** "Pode desligar essa opção. Cobrar com uma semana de atraso não tem vantagem nenhuma para si. Isso era usado no passado, quando os frotistas tinham de cobrar as frotas manualmente."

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

### "Carreguei em Sincronizar com Autos e não aconteceu nada"

After "Sincronizar com Autos" the customer must click **"Aplicar"**. If no message appears after that, refresh the page (confirmed by Raffa, 16 Dec 2026).

> Depois de carregar em "Sincronizar com Autos", carregue em "Aplicar". Se não aparecer nenhuma mensagem, atualize a página.

### "Posso carregar os ficheiros da Bolt nas Autos?"

Not yet: in Autos, only the Uber upload is available for now (confirmed by Raffa, 16 Dec 2026). Give no date and don't ask PM for a ticket (it's already planned).

> Para já, nas Autos só está disponível o carregamento dos ficheiros da Uber.

### "Posso exportar as despesas de várias semanas (ex.: desde outubro) para Excel?"

Yes. In **Gestão Financeira**, choose the start week and the end week. Then, in the **"Breakdown do Negócio"** card, click **"Exportar"**. It downloads a CSV (`;`-separated, opens in Excel) with one row per week and a column per expense/revenue platform (frontend `GestaoFinanceira.tsx`, checked 7 Dec 2026).

> Na Gestão Financeira escolha a semana de início e a semana de fim. Depois, no quadro "Breakdown do Negócio", clique em "Exportar". Descarrega um ficheiro CSV (abre no Excel) com uma linha por semana e as despesas de cada plataforma.

### "No período da Via Verde dá para pôr horários?"
Yes: "Associar matrículas por período (Via Verde)" accepts times too. If the customer only sees dates, tell them to refresh the page (F5) (confirmed by Raffa, 7 Dec 2026).
**Answer:** "Já é possível. Basta atualizar a página (F5) e já consegue pôr as horas no período."

### "Este cartão (Prio/combustível) não aparece" / "não o encontro para associar"
**If a card isn't present, it's because it has no consumption** registered yet. Once it has consumption, it appears and can be assigned to the driver in Veículos e Cartões (confirmed by Vasco, 23 Nov 2026). **If the card does have consumption, it is in GalgoSheets**: it's probably already assigned to a driver, so the customer can't find it in the unassigned list. Ask Vasco to look it up in the account and tell the customer which driver it's on (e.g. "o cartão já está associado ao motorista X").
**Answer:** "Se o cartão não aparece para associar, é porque ainda não tem consumos registados no sistema. Assim que tiver consumos, o cartão aparece e pode associá-lo ao motorista."

### "O motorista novo ficou com o combustível sem desconto. Tenho de vos pedir sempre que registo um condutor novo?"
No. When a new driver starts, the fleet adds the new driver's fuel card and sets the discount it wants for that card themselves (confirmed by Vasco, 29 Dec 2026).
**Answer:** "Não precisa de nos pedir. Quando entra um motorista novo, basta adicionar o novo cartão do motorista e dar o desconto pretendido nesse cartão."

### "Queremos ficar com o desconto da Prio/Repsol e não o passar ao motorista" / "dá para subir o valor do combustível por litro?"
The fleet can set a **discount per litre**: a value in cents for each litre of fuel. It can be a **negative discount**, which adds a cost per litre to the driver's base value (so the fleet keeps its Prio/Repsol discount). Video: https://www.loom.com/share/53e362626e1d40c693972429519ff360 (confirmed by Vasco, 13 Dec 2026). Not to be confused with a "Desconto Combustível" column some fleets add to the formula for other campaigns.
**Answer:** "Pode aplicar um desconto por litro: atribui um valor em cêntimos por cada litro de combustível. Se puser um valor negativo, em vez de desconto é adicionado um custo por litro ao valor base do motorista. Este vídeo explica como: https://www.loom.com/share/53e362626e1d40c693972429519ff360"

**"Depois de inserir o desconto/aumento, aparece automaticamente? Vocês têm de refazer o cálculo?"** Reports don't update by themselves after any change to the calculations: the customer must generate the reports again (confirmed by Vasco, 14 Dec 2026).
**Answer:** "Sempre que há alterações aos cálculos, o relatório não atualiza automaticamente. Depois de inserir o desconto ou o aumento, tem de voltar a gerar os relatórios."

**"Não quero que os extratos da Repsol/Prio/Prio Electric sejam enviados aos motoristas"** The customer controls this in **Configurações → Tabela de Consumos**; after the change, the reports must be generated again (confirmed by Vasco, 14 Dec 2026).
**Answer:** "Pode alterar isso em Configurações → Tabela de Consumos. Depois da alteração, tem de voltar a gerar os relatórios."

### "O motorista usa 2 carros/cartões" / "carro partilhado"
**Answer:** "Isso configura-se facilmente em Veículos e Cartões — basta atribuir o cartão/matrícula ao motorista certo. Este vídeo explica (a partir do minuto 0:43): https://www.loom.com/share/247137ff644847fb845bc8d68fc08f88"

### "O IVA no relatório não bate com o IVA calculado" (e.g. report shows 37,90 € but the formula deducts 47,38 €)
When the formula takes the commission **after** IVA (`(ganhos − IVA) × (1 − comissão)`), the report's IVA line shows the IVA's **effect on the total**, i.e. IVA × (1 − comissão). Example: IVA 47,38 € with 20% commission → line shows 47,38 × 80% = 37,90 €. The report is correct. **Answer:** "O IVA calculado é X €, mas como a comissão é aplicada depois do IVA, a linha do relatório mostra o efeito do IVA no total: X × (1 − comissão) = Y €. O relatório está certo." Before answering, check the formula with `ver_formulas_total` (confirmed by Raffa, 7 Dec 2026).

### "O IVA de 6% é pago pelo motorista" (commission drivers, e.g. 50/50)
A formula of the form `(ganhos − IVA) × (1 − Comissão)` (IVA taken off first, commission applied after) **is the correct calculation for "6% IVA paid by the driver"**. No formula change is needed, and don't describe it as the IVA being shared between fleet and driver (confirmed by Vasco, 15 Dec 2026). **Answer:** "A fórmula já retira primeiro o IVA de 6% e só depois aplica a comissão, por isso fica certo."
For a new driver on a different commission (e.g. 50% instead of 40%), the customer just sets the % in that driver's **Comissão** column. Check with `ver_formulas_total` whether the formula also deducts charging/Via Verde from all drivers: if the customer wants those paid by the fleet for only one driver, tell them not to assign that driver any card or plate in Veículos e Cartões, so nothing is deducted (confirmed by Vasco, 15 Dec 2026).

### "Esqueci-me de cobrar o slot/valor na semana passada"
**Answer:** "A semana passada já não é possível alterar, mas pode cobrar esse valor esta semana, introduzindo-o manualmente na coluna do motorista."

### "Não consigo fazer pagamentos"
➡️ Usually the **Revolut/bank authorisation expired**. Escalate.
**Answer:** "Vamos ver agora — normalmente é a autorização do banco que expirou."

### "Como gero os pacotes de pagamento?" / "Quero configurar os pagamentos em lote"
Pagamentos em lote works with **any bank in the list** ("Adicionar conta"). It's set up in Calcular Pagamentos (https://app.galgosheets.com/calcular-pagamentos). Send the setup video (confirmed by Vasco, 21 Dec 2026).
**Answer:** "Os pagamentos em lote funcionam com qualquer banco da lista. Pode configurar em https://app.galgosheets.com/calcular-pagamentos (separador Pagamentos em lote). Este vídeo mostra como fazer: https://www.loom.com/share/dafdf7ce8ec04e7f879ae34a44490218"

### "Gerei o ficheiro de pagamentos em lote com valores errados" / "Quero gerar o ficheiro SEPA de novo"
Drivers already in a file show "Já num ficheiro" and can't be selected again. In **Pagamentos em lote**, the ⋮ button next to "Ficheiros desta semana" has **"Repor estado SEPA"**: it removes that week's SEPA files and the drivers go back to "Por registar" (checked in the frontend code, 7 Dec 2026). **Answer:** "Em Pagamentos em lote, clique nos 3 pontinhos ao lado de "Ficheiros desta semana" e escolha "Repor estado SEPA". Isso remove os ficheiros desta semana e os motoristas voltam a "Por registar". Depois corrija os valores no Cálculo, se for preciso, e gere um novo ficheiro para o banco." If the old file was already uploaded to the bank, those payments have to be cancelled at the bank.

### "Não consigo gerar o ficheiro de pagamentos com a Revolut" / chose "Revolut Business" and the button is greyed out
There are two Revolut options in **Adicionar conta** (Pagamentos em lote):
- **"Revolut"**: generates a **file** that the customer then imports into Revolut. This is what most customers want.
- **"Revolut Business"**: the **direct API integration** (no file). The "Enviar pagamentos para a Revolut" button stays disabled until the Revolut account is linked in Configurações ("Ligar a sua conta Revolut").
A customer who picked "Revolut Business" but just wants a file must add a conta with **"Revolut"** instead (confirmed by Vasco, 7 Dec 2026).
**Answer:** "A opção "Revolut Business" é para a integração direta com a Revolut. Se quer apenas gerar um ficheiro para depois importar na Revolut, em "Adicionar conta" escolha o banco "Revolut" (em vez de "Revolut Business"). Assim já consegue selecionar os motoristas e gerar o ficheiro."
**ABanca** is supported in Pagamentos em lote (live, confirmed by Raffa, 16 Dec 2026). It is NOT in the direct bank connection (Contabilidade → Movimentos → Ligar banco); there, import the statement with "Escolher ficheiros" (no date for the direct connection).

### "Gerei o ficheiro de pagamentos em lote. Como o importo no banco?"
Nothing goes to the bank automatically: the customer imports the generated XML file on the bank's site and authorises the transfers there. For **Santander** there is a step-by-step article: https://galgosheets.com/post14/ (sent by Vasco, 28 Dec 2026). Other banks: ask which bank, then escalate in #cs if there's no guide.
**Answer:** "Não vai diretamente. Em Pagamentos em lote seleciona os motoristas e gera o ficheiro de pagamentos. Depois importa esse ficheiro no site do seu banco e autoriza lá as transferências. Este vídeo mostra como fazer: https://www.loom.com/share/dafdf7ce8ec04e7f879ae34a44490218" (Santander: add "Neste artigo vê como fazer no Santander: https://galgosheets.com/post14/")

### "O sistema envia as transferências automaticamente ou somos nós que selecionamos?"
Nothing is sent automatically. With **"Revolut"** (file): select the drivers, generate the file, import it into Revolut. With **"Revolut Business"** (API): select the drivers and click **"Enviar pagamentos para a Revolut"**; only the selected drivers are paid, and drivers already paid that week are skipped (checked in the frontend code, 8 Dec 2026).
**Answer (Revolut Business):** "Sim, é a pedido. Com a Revolut Business, em Pagamentos em lote seleciona os motoristas que quer pagar e clica em "Enviar pagamentos para a Revolut". Só são enviadas as transferências dos motoristas selecionados, e os que já foram pagos nessa semana são ignorados."

### "Os recibos verdes aparecem como Pendente em Pagamentos em lote, mas já os registei"
The "Recibo verde" column shows **"Pendente"** until the driver sends the recibo verde by **WhatsApp, to the same number where they receive the payment slip (talão)** (confirmed by Vasco, 8 Dec 2026). A recibo the driver sends to the **fleet owner's own number** is **not** read automatically; only recibos sent to the GalgoSheets number are (confirmed by Vasco, 21 Dec 2026).
**Answer:** "Aparecem como "Pendente" porque os motoristas ainda não enviaram o recibo verde pelo WhatsApp, no mesmo número onde recebem o talão de pagamento. Assim que cada motorista enviar o recibo para esse número, deixa de estar pendente."
Receipts forwarded **by email** don't count (they can be registered in accounting but stay "Pendente" here).

#### "O recibo tem de ser enviado do telemóvel do motorista, ou posso reencaminhá-lo eu?"
Two ways to get it into accounting (confirmed by Vasco, 8 Dec 2026): (1) the driver sends it from **his own number** to our WhatsApp; or (2) the fleet manager sends it from **their** number, after **activating their number in the Contabilidade tab**.
**But only way (1) clears "Pendente" in Pagamentos em lote:** when the fleet manager sends it, the receipt reaches accounting but the system can't tell which driver it belongs to, so it stays "Pendente". When the driver sends it from his own number, the system links it to him (confirmed by Vasco, 8 Dec 2026).
**Answer:** "Há duas formas: 1. O motorista envia o recibo verde a partir do número dele para o nosso WhatsApp. 2. Envia-o [nome], a partir do seu número. Para isso, primeiro tem de ativar o seu número no separador Contabilidade. Atenção: só quando é o motorista a enviar é que o sistema sabe de quem é o recibo, e só assim deixa de aparecer como "Pendente" em Pagamentos em lote."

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

### The bank rejected some transfers in the batch file (pain.002 with RJCT)
Tell the customer how many were accepted and how many rejected, with the amounts. To resend only the rejected ones: go to **Pagamentos em Lote**, select only the drivers that were missed and generate the file again just for them (confirmed by Vasco, 16 Dec 2026).

### "O que é 'Múltiplos períodos' nos cartões de abastecimento?"
**Answer:** "\"Múltiplos períodos\" aparece quando há cobranças de períodos anteriores." If it's a specific platform (e.g. Prio), add that it has some values from previous weeks. (Confirmed by Vasco, 28 Dec 2026.)

### "Existe uma lista com os nomes dos motoristas e a comissão de cada um (PDF/Excel)?"

Yes. In **Calcular Pagamentos**, on a week that has already been calculated, click the **3 dots** ("Mais opções da semana") and choose **"Exportar para Excel"**. The file has one row per driver, with the commission (confirmed by Vasco, 29 Dec 2026).

> Sim. Em Calcular Pagamentos, numa semana já calculada, clique nos 3 pontinhos ("Mais opções da semana") e escolha "Exportar para Excel". O ficheiro tem uma linha por motorista, com a comissão.
