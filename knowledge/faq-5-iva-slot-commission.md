# FAQ 5: IVA, slot, commission (fleet configuration)

Customer questions in Portuguese, answers as the team gives them. Style rules: answer-style.md.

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

### "A coluna Slot Cartão Frota pode cobrar só a alguns motoristas?"
**No.** When the Slot Cartão Frota column is on, it applies to all drivers: drivers **with** fuel-card consumption don't pay; drivers **without** consumption pay the 2%. The team switches it on or off on request (confirmed by Vasco, 22 Dec 2026).
**Answer:** "Não é possível aplicar só a alguns motoristas: a coluna Slot Cartão Frota, quando está ligada, aplica-se a todos. Quem tem consumos no cartão frota não paga; quem não tiver consumos paga os 2%. Quando quiser voltar a usá-la, é só avisar e voltamos a ligar."

### "O Slot é cobrado sobre que valor?"
The slot is charged on the value **without IVA**, and without gorjetas and portagens, which go 100% to the driver. Check `ver_formulas_total` and recompute the Total. Known bug: the report line "Slot (%)" shows the % of the full Líquido, not the value actually used in the Total (SCRUM-282) (confirmed by Vasco, 22 Dec 2026).

### "Se o motorista enviar o recibo verde em PDF, o sistema lê e mostra quanto ele deve de recibo verde?"
Yes (new feature, Nov 2026). The fleet just needs to turn on the **Mapa de Recibos Verdes** in **Configurações**. Answer: "Sim. Basta ativar o Mapa de Recibos Verdes nas Configurações." (Confirmed by Vasco, 17 Nov 2026.)
**Where it is after turning it on:** menu **Calcular Pagamentos → Mapa de Recibos verdes**. Send the screenshot `knowledge/images/menu-mapa-recibos-verdes.png` with "Fica no menu Calcular Pagamentos → Mapa de Recibos verdes."

### "O motorista passa recibo com IVA / com retenção na fonte"
**Answer:** "Em Veículos e Cartões → 'IVA recibo verde' acrescenta o IVA ao valor que o motorista tem a receber, e 'IRS' funciona como retenção."

---

### Driver replies to a "❗❗OPORTUNIDADE" broadcast (a client fleet looking for a driver) — "como funciona?"
We pass the driver's contact to the fleet owner, who gets in touch. Answer: "Vamos dar o seu contacto ao dono da frota e ele fala consigo." Then send the driver's contact to the owner (Vasco handles, Nov 2026). **Always engage with replies to this broadcast**: the driver answered us, so even a bare "Oi"/"Olá" gets "Boa tarde <nome>, em que podemos ajudar?" after 3 min (Vasco, 17 Nov 2026). The same goes for a reply that is **only a link** (e.g. a Facebook link): greet them (Vasco, 18 Nov 2026). Only out-of-office auto-replies are ignored.

### Driver who doesn't pay charging (Prio) or tolls (Via Verde)
There is a column **NãoCobraCombustivel** for this. When it is 1 for a driver, charging and Via Verde are not charged to that driver. When it is empty or 0, they are charged as normal. The column does not appear on the driver's report: the report simply no longer has those deductions. Explain this to the customer (confirmed by Vasco, 16 Dec 2026).

### "O Cálculo desconta a comissão outra vez" / Cálculo lower than the report for a commission driver
Not a bug. Check whether the same percentage is set twice: as IVA (in the **IVA Plataforma** column) **and** as commission. The customer has to choose one: either 6% IVA in IVA Plataforma, or 6% commission (confirmed by Vasco, 16 Dec 2026).

### "Qual é o retorno líquido da frota?" (commission fleets: how much the fleet really keeps)
For a fleet working on commission, the net return is **Comissão − Carregamento − Via Verde**: the commission the fleet charges, minus the charging and Via Verde costs the fleet paid for that driver (confirmed by Vasco, 23 Dec 2026).
