# DNS: SPF + DMARC (Outrun email — SEO skoruna girmez)

**Tarih:** 2026-12-04  
**Neden:** Outrun Severe; domain üzerinden sahte mail. AI/sıralama etkisi yok.  
**Kim yapar:** Domain DNS paneli (Vercel Domains / registrar) — kod deploy yetmez.

## Mevcut durum

- İletişim e-postası: `vedatgunenn@gmail.com` (Gmail kişisel — alan adı MX’si olmayabilir)
- Outrun: kök domain’de SPF / `_dmarc` yok

## Adımlar (sırayla)

1. **MX var mı?** Domain’den mail gönderecek misiniz?
   - Hayır (yalnızca Gmail): yine de SPF+DMARC “spoof’u zorlaştırır”; soft fail ile başlayın.
   - Evet (Google Workspace / başka): o sağlayıcının `include:` değerini kullanın.

2. **SPF** (TXT @ / kök):
   ```
   v=spf1 include:_spf.google.com ~all
   ```
   Workspace dışı SMTP kullanıyorsanız o sağlayıcının SPF include’unu ekleyin. Birden fazla SPF kaydı **yapmayın** — tek TXT’te birleştirin.

3. **DMARC** (TXT `_dmarc`):
   ```
   v=DMARC1; p=none; rua=mailto:vedatgunenn@gmail.com; fo=1
   ```
   1–2 hafta rapor izleyin → `p=quarantine` → gerekirse `p=reject`.

4. **MTA-STS:** SPF/DMARC oturmadan **ertele** (Outrun Low).

5. Doğrulama: https://mxtoolbox.com/spf.aspx · https://mxtoolbox.com/dmarc.aspx

## Yapma

- Brief’teki `dmarc@example.com` / `mail.example.com` örneklerini olduğu gibi yapıştırma  
- Yanlış `include` → meşru mail spam’e düşer  
- MTA-STS `enforce` erken açma
