# NiceOneFlow — web niceoneflow.com

Jednostránkový web vývojářského studia NiceOneFlow (aplikace na míru). Tmavá stránka z tisíců teček ve WebGL,
které skládají nápis, tvary a ukázky aplikací Monty a FacilityFlow. Čeština a angličtina.

Předchozí web (React + TanStack Start) je v historii gitu do commitu `968b3b5`.

## Struktura

```
site/                 # vše, co se posílá do prohlížeče (žádný build)
  index.html          # kostra, favicony, lišta CZ/EN
  core.js             # načtení stránky, jazyky, nakreslené obrazovky aplikací
  content.js          # texty CZ/EN (základ)
  content-novy.js     # nové texty, přepisují content.js
  v/castice-tvary.js  # samotná stránka s tečkami (WebGL, záložní 2D plátno)
  img/                # snímky Monty a FacilityFlow: plné 1920 px + varianty -800 a -1200 (srcset);
                      # cache 1 rok → při změně obrázku změnit jméno souboru
  fonts/              # Sora, Inter, Montserrat jako vlastní woff2, oříznuté na znaky webu (CZ/EN);
                      # Montserrat jen na „monty“. Nový znak v textech mimo běžnou češtinu/angličtinu
                      # → písmo znovu vygenerovat (fontTools: instancer + subset) a zvýšit číslo v názvu
  favicon.svg, favicon-32.png, apple-touch-icon.png, icon-512.png
server.mjs            # statický server bez závislostí (gzip, ETag, www → bez www)
```

Návrh vznikl jako artefakt v Claude „NiceOneFlow – aplikace na míru“; tam jsou navíc přepínač verzí textů
a výběr favikon, které na ostrý web nepatří.

## Vývoj

```bash
npm run dev    # http://localhost:8080
```

## Nasazení

- **Hosting:** Railway, projekt `niceoneflow.com web`, služba `niceoneflow.com`, start `node server.mjs` (port 8080)
- **CI/CD:** push na `main` (GitHub `niceoneflow/niceoneflow.com`) se nasadí sám
- **Domény:** niceoneflow.com a www.niceoneflow.com (www přesměruje server na adresu bez www); DNS u Active24
  (správa admin.active24.cz, jmenné servery Websupport). Kořen domény nesmí mít CNAME, proto ANAME:

  | Záznam | Název | Hodnota |
  | --- | --- | --- |
  | ANAME | `niceoneflow.com` | `mpn3az8i.up.railway.app` |
  | CNAME | `www` | `xtz21l9c.up.railway.app` |
  | TXT | `_railway-verify`, `_railway-verify.www` | ověření domény v Railway (hodnoty ukáže Railway u domény) |

  Při přesunu služby jinam Railway pustí doménu až po odebrání ze staré služby: odebrat, přidat v nové,
  přepsat cíle a TXT výš. Mezitím web neběží.
