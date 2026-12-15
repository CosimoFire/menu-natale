# Menu di Natale per 6 persone

Dataviz Radar – QN: quanto costa un pranzo di Natale per 6 persone, con i prezzi medi italiani (ottobre 2021, 2025 e 2026), con il prezzo dei singoli prodotti.

- Dataviz: https://cosimofire.github.io/menu-natale/pranzo/ (grafici e tabella dei prezzi)
- Lista della spesa interattiva: https://cosimofire.github.io/menu-natale/lista/
- Dati: `data/menu-natale.csv` (separatore `;`, virgola decimale)

## Metodo

Per ogni prodotto si parte dall'ultima rilevazione disponibile (Osservaprezzi MIMIT, media semplice dei prezzi medi provinciali (58-64 province), ottobre 2026 o dicembre 2025; gas: Eurostat, I semestre 2026; brodo: petto di pollo MIMIT al posto del cappone; panettone: prezzo 2026 da Maiora Solutions (artigianale, pasticcerie di Milano) e da supermercati (industriale), con 2021 e 2025 ricavati dall indice ISTAT pane e prodotti da forno) e si va a ritroso con gli indici dei prezzi della categoria (IPCA ISTAT, ECOICOP v2, base 2025=100, via Eurostat `prc_hicp_minr`). Quantità del menu e consumi di gas sono ipotesi della redazione. Le cifre sono stime.

## Snippet per il CMS

Sono nei file `snippet-cms.html` (pranzo) e `snippet-cms-lista.html` (lista della spesa).
