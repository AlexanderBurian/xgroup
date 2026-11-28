# xgroup

Frontend doplňky pro Shoptet.

## Kratas.cz – doporučené produkty

Do pole **Vzhled a obsah → Editor → HTML kód → Zápatí** vložte obsah souboru
`shoptet-footer-loader.html`.

Loader používá konkrétní commitovou URL, aby prohlížeč nemohl držet starší
verzi skriptu z dlouhodobé cache CDN.

Jediný loader zajišťuje také nastavení homepage carouselu, homepage recenze,
návratový titulek neaktivní karty a doplnění IČO v zápatí.

Produktový widget se vykreslí jen na detailu produktu. Načte první tři koupitelné položky
z aktuální kategorie detailu, vynechá právě otevřený produkt a zaškrtnuté
položky přidá do košíku společně s hlavním produktem přes nativní Shoptet
JavaScript API.

## Kratas.cz – Black Friday lišta (dočasná akce)

Samostatný loader `shoptet-blackfriday-loader.html`. Vloží se taktéž do
**Vzhled a obsah → Editor → HTML kód → Zápatí** (klidně pod loader doporučených
produktů).

Zobrazí černou oznamovací lištu úplně nahoře nad webem: „BLACK FRIDAY – sleva
20 % na vše s kódem **BLACKFRIDAY**" + odpočet do konce akce. Text je zarovnaný
doleva, lišta je responzivní (PC i mobil) a kód jde kliknutím zkopírovat.

Akce končí v neděli **29. 11. 2026 ve 24:00** (času Praha). Po tomto čase se
lišta sama přestane vykreslovat – snippet je ale lepší po akci ze Zápatí smazat.
