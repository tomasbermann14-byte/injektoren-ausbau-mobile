# DNS-Plan – injektoren-ausbau-mobile.de → GitHub Pages (ENTWURF, nichts live geändert)

Stand: 29.11.2026, 14:45 (Europe/Prague). Erstellt von Grok Bot. **Nichts davon ist umgesetzt.**
Erneut live abgeglichen am 29.11.2026, ca. 15:10 (Europe/Prague): unverändert (SOA-Serial weiterhin 2026112701, A weiterhin 195.181.249.108).
Alle Ist-Werte wurden live über Google DoH (`https://dns.google/resolve`) abgefragt, nicht über den Box-Resolver (der läuft über einen Proxy).

## 1. Ist-Zustand (live verifiziert)

| Name | Typ | Wert | TTL |
|---|---|---|---|
| @ | NS | ns1.webglobe.cz, ns2.webglobe.cz, ns3.webglobe.com | 3600 |
| @ | SOA | ns1.webglobe.cz. root.webglobe.cz. 2026112701 28800 7200 604800 3600 | – |
| @ | A | 195.181.249.108 (Webglobe-Webhosting, liefert derzeit HTTP 403) | 3600 |
| @ | AAAA | – (keiner) | – |
| www | A | 195.181.249.108 | 3600 |
| @ | MX | 10 email.webglobe.cz, 10 email2.webglobe.cz, 10 email3.webglobe.cz, 10 email4.webglobe.cz | ~1800 (cache 1790) |
| @ | TXT | `v=spf1 a mx include:_spf.webglobe.cz -all` | 3600 |
| @ | TXT | `v=spf2.0/mfrom,pra +a +mx include:_spf2.webglobe.cz -all` | 3600 |
| _dmarc | TXT | `v=DMARC1; p=none;` | 3600 |
| mail, smtp, imap, pop3 | A | 62.109.151.33 | 3600 |
| ftp | A | 62.109.151.80 | 3600 |
| webmail | CNAME | roundcube.webglobe.cz | 3600 |
| autodiscover, autoconfig | CNAME | autodiscover.webglobe.cz | 3600 |
| `*` (Wildcard) | A | 62.109.151.80 (jede beliebige Subdomain, z. B. zz-random-check-91, löst darauf auf) | 3600 |

Hinweis: Die MX heißen `email`, `email2`, `email3`, `email4` (nicht `email1`).
Hinweis: Die SPF-Regeln enthalten `a`. Wenn der A-Record auf GitHub zeigt, autorisiert `a` dann GitHub-IPs statt Webglobe (siehe 2.3).

## 2. Empfohlener Plan: NS bei Webglobe lassen, nur Web-Records ändern

Werte geprüft gegen GitHub Docs „Managing a custom domain for your GitHub Pages site“ (abgerufen 29.11.2026).

### 2.1 Vorher auf GitHub (Repo `tomasbermann14-byte/injektoren-ausbau-mobile`)
Die Website ist bereits als Vorschau veröffentlicht: https://tomasbermann14-byte.github.io/injektoren-ausbau-mobile/ (GitHub Pages, Branch `main`, Ordner `/`).
**Bewusst noch OHNE CNAME-Datei und OHNE Custom Domain**, denn solange die Domain noch auf Webglobe zeigt (HTTP 403), würde eine Custom Domain die github.io-Vorschau auf die kaputte Domain umleiten.

Erst **nach Freigabe der DNS-Änderung**, zusammen mit dieser:
1. **Domain verifizieren:** GitHub-Profil → Settings → Pages → Add a domain → `injektoren-ausbau-mobile.de`. GitHub zeigt einen TXT-Record `_github-pages-challenge-tomasbermann14-byte` mit einem Code. Diesen in Webglobe-DNS anlegen und auf „Verify“ klicken. Wegen des Wildcard-Records ist das besonders wichtig (Schutz vor Domain-Takeover).
2. DNS-Records aus 2.2 setzen.
3. Repo → Settings → Pages → Custom domain: `injektoren-ausbau-mobile.de` eintragen. Das legt automatisch die Datei `CNAME` im Branch an (Vorlage liegt auf der Box unter `/workspace/injektoren-ausbau-mobile-v2-tools/assets-later/CNAME`).
4. Nach erfolgreichem DNS-Check „Enforce HTTPS“ aktivieren.

### 2.2 Änderungen in Webglobe-DNS (benötigt Webglobe-Login + Freigabe Tomáš)
| Aktion | Name | Typ | Neuer Wert |
|---|---|---|---|
| löschen | @ | A | 195.181.249.108 |
| anlegen | @ | A | 185.199.108.153 |
| anlegen | @ | A | 185.199.109.153 |
| anlegen | @ | A | 185.199.110.153 |
| anlegen | @ | A | 185.199.111.153 |
| anlegen | @ | AAAA | 2606:50c0:8000::153 |
| anlegen | @ | AAAA | 2606:50c0:8001::153 |
| anlegen | @ | AAAA | 2606:50c0:8002::153 |
| anlegen | @ | AAAA | 2606:50c0:8003::153 |
| löschen | www | A | 195.181.249.108 |
| anlegen | www | CNAME | tomasbermann14-byte.github.io. |
| anlegen | _github-pages-challenge-tomasbermann14-byte | TXT | (Code aus GitHub) |

Empfehlung: TTL der zu ändernden Records 24 h vorher auf 300 s senken (falls Webglobe das erlaubt), um schnell zurückrollen zu können.

**Unverändert lassen:** NS, MX, mail/smtp/imap/pop3/ftp/webmail/autodiscover/autoconfig, _dmarc.

### 2.3 SPF (Mail-Sicherheit)
`v=spf1 a mx include:_spf.webglobe.cz -all`: nach der Änderung würde `a` die GitHub-IPs erlauben und nicht mehr 195.181.249.108. Mail selbst geht über `mx` + `include:_spf.webglobe.cz` und funktioniert weiter. Optional, sauberer: `a` entfernen → `v=spf1 mx include:_spf.webglobe.cz -all` (analog spf2.0). Erst nach Rücksprache mit Webglobe ändern, ob der Webhosting-Server (z. B. PHP-Mail) noch Mails versenden soll.

### 2.4 Wildcard
`*` A 62.109.151.80 bleibt für Pages unkritisch, solange die Domain bei GitHub verifiziert ist. GitHub rät generell von Wildcards ab. Ob er gebraucht wird, mit Webglobe klären. Nicht ohne Freigabe löschen.

### 2.5 Prüfung nach Umstellung
```
curl -s "https://dns.google/resolve?name=injektoren-ausbau-mobile.de&type=A"
curl -s "https://dns.google/resolve?name=www.injektoren-ausbau-mobile.de&type=CNAME"
curl -sI https://injektoren-ausbau-mobile.de   # 200, Server: GitHub.com
curl -sI https://www.injektoren-ausbau-mobile.de  # 301 → Apex
```
Danach in Settings → Pages „Enforce HTTPS“ aktivieren (Zertifikat kann bis 24 h dauern). Testmail senden und empfangen.

### 2.6 Rollback
Die neuen A/AAAA/CNAME löschen, `@ A 195.181.249.108` und `www A 195.181.249.108` wiederherstellen. MX/SPF waren nie betroffen, daher kein Mail-Risiko.

## 3. Alternative: Nameserver von Webglobe wegziehen (NICHT empfohlen)
Etwa zu Cloudflare (kostenlos, Konto nötig) oder zu einem Registrar.
- Alle Records aus Abschnitt 1 müssen beim neuen DNS-Anbieter 1:1 neu angelegt werden: MX ×4, SPF ×2, DMARC, mail/smtp/imap/pop3/ftp/webmail/autodiscover/autoconfig, ggf. Wildcard und DKIM (falls Webglobe DKIM nutzt; nicht öffentlich auffindbar, also Webglobe fragen).
- **Mail-Risiko:** Fehlt ein Record oder ist er falsch, kommen Mails an @injektoren-ausbau-mobile.de nicht an, solange die Propagation läuft (bis 48 h).
- NS-Wechsel für .de erfolgt beim Registrar (derzeit Webglobe). Dafür ist ebenfalls der Webglobe-Login nötig. Der EuroDNS-Transfer ist nicht erfolgt, das Konto ist seit 24.11. gesperrt.
- Rollback: NS zurück auf ns1/ns2.webglobe.cz, ns3.webglobe.com (Propagation bis 48 h).

## 4. Was Freigabe / Zugang von Tomáš braucht
1. Funktionierender Webglobe-Login (beide gespeicherten Logins wurden abgelehnt) → für jede DNS-Änderung.
2. Domain-Verifizierung bei GitHub (Account `tomasbermann14-byte`) + Custom Domain im neuen Repo `tomasbermann14-byte/injektoren-ausbau-mobile` (siehe 2.1). Das alte Repo `vytahovanivstrikurenovo-afk/injektoren-ausbau-mobile` wird nicht mehr verwendet.
3. Freigabe der DNS-Änderungen aus 2.2 (und optional 2.3).
