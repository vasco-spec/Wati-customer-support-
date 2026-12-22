# FAQ 1: Codes and access to platforms

Customer questions in Portuguese, answers as the team gives them. Style rules: answer-style.md.

### "Recebi um código da Prio / Bolt / Uber" (customer forwards a code)
The team triggered a login to the customer's platform account. Codes expire within minutes.
**Answer:** "Obrigado! Já estamos a tratar." ➡️ Pass the code to the team immediately (Raffa/Vasco). Don't keep it or reuse it.

### "Vai receber um código" / "Pode pedir o código?"
**When the team (e.g. Raffa in #cs) asks us to request an SMS/email code from a customer**, use the approved template **`pedir_codigo_sms_plataforma`** (params: `name`, `plataform` = the platform, e.g. "Prio"). It asks the customer to tell us when we can request the code (confirmed by Vasco, 7 Dec 2026). Requests from Raffa in #cs to send these messages: just send them.
When Raffa asks for **"Credenciais Erradas"** for a platform, send the approved template **`credenciais_erradas_1`** (params: `name` = contact's first name, `platform` = e.g. "Prio"); for **"Pedir SMS"**, `pedir_codigo_sms_plataforma`. Find the contact by company with the contacts list (company_name), then reply in Raffa's thread with what was sent. Never ask Vasco for permission for these (confirmed by Vasco, 14 Dec 2026).
**Answer:** "Vamos pedir agora o acesso. Vai receber um código por SMS ou email da [plataforma]. Assim que receber, envie-nos por aqui, por favor (o código expira em poucos minutos)."

### "Alterei a password da Uber/Bolt/Prio" / "a Uber deixou de atualizar"
When the customer changes a platform password, our sync stops. **We don't have their passwords, so the customer updates the new password in GalgoSheets themselves** (Plataformas → change credentials). Send the video. If the platform then sends a verification code (Uber SMS can be slow, but it arrives), they forward it to us.
**Answer:** "A nova senha tem de ser atualizada por si na GalgoSheets, porque nós não temos acesso às senhas. Este vídeo mostra como fazer: https://www.loom.com/share/691652278b694adbb88f64401d9a9709" (confirmed by Vasco, 26 Nov 2026). Never say "vamos voltar a ligar a sua conta" — the team can't without the password.

### Password resets and account-access requests ("quero que mais ninguém aceda à conta", "tirar o acesso a ex-sócios", "esqueci-me da senha")
**Don't ask Vasco.** Always tell the customer how to reset/change the password, with the reset video (confirmed by Vasco, 20 Dec 2026). **Answer:** "Para que mais ninguém aceda à sua conta GalgoSheets, altere a sua senha. Este vídeo mostra como fazer: https://www.loom.com/share/cc4433e5285e4efc82728803ad245883"
**Only if the customer insists on something else** (e.g. still wants a user removed, or can't reset) → ask Vasco in #cs via the Slack Threads session. Never put passwords or codes in Slack.

### "Qual é a minha senha?" / "esqueci-me da password"
**We don't handle passwords.** Send the customer the video on how to reset the password (confirmed by Vasco, 23 Nov 2026). **Answer:** "Por segurança não temos acesso às senhas. Pode redefinir a sua senha facilmente: este vídeo mostra como https://www.loom.com/share/cc4433e5285e4efc82728803ad245883"

### "Não consigo entrar na plataforma" / "a senha não dá"
➡️ Check whether they're using the new back office and still have the initial password. **Don't send passwords in the chat.** Escalate so the team can reset it.
**Answer:** "Vamos verificar o seu acesso e já lhe dizemos alguma coisa."
**"Qual é o email de login?"** (also "qual o email para entrar na plataforma nova?": it is the same email as in the old app, confirmed by Vasco, 22 Dec 2026) Look it up in the **"TVDE Users"** Google Sheet — this is the sheet Vasco calls the **"lista de clientes"** (https://docs.google.com/spreadsheets/d/1O_dw0gZTHHaSSip5OGMk2cU36oJrsZ7LrQiKVc29udY/edit) (spreadsheet `1O_dw0gZTHHaSSip5OGMk2cU36oJrsZ7LrQiKVc29udY`, column B = Conta, column C = Email). **First check in HubSpot that the person's number is a contact associated with that company's deal**; if not, follow the "Unknown number asking for sensitive account information" rule in escalation.md. Send only the email, never a password (confirmed by Vasco, 3 Dec 2026).

### "Não recebi o código de verificação da Segurança Social / Finanças" (accounting customers)
When we log in to Segurança Social or Finanças for the customer, the site sends an SMS to the customer's phone. Without that code we can't get in.
**Answer:** "Para entrarmos na Segurança Social, depois das credenciais o site envia um código por SMS para o seu telemóvel. Avise-nos quando estiver disponível para recebermos o código e fazemos tudo na hora."
