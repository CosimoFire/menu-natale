# Menu di Natale per 6 persone

Dataviz Radar – QN: quanto costa un pranzo di Natale per 6 persone a Bologna (ottobre 2021, 2025 e 2026), con il prezzo dei singoli prodotti.

- Dataviz: https://cosimofire.github.io/menu-natale/pranzo/ (grafici e tabella dei prezzi)
- Lista della spesa interattiva: https://cosimofire.github.io/menu-natale/lista/
- Dati: `data/menu-natale.csv` (separatore `;`, virgola decimale)

## Metodo

Per ogni prodotto si parte dall'ultima rilevazione disponibile (Osservaprezzi MIMIT, provincia di Bologna, ottobre 2026 o dicembre 2025; gas: Eurostat, I semestre 2026; cappone: volantino Conad; panettone: Altroconsumo, novembre 2026, valore centrale della fascia 7-15 €/kg per i panettoni classici di marca) e si va a ritroso con gli indici dei prezzi della categoria (IPCA ISTAT, ECOICOP v2, base 2025=100, via Eurostat `prc_hicp_minr`). Quantità del menu e consumi di gas sono ipotesi della redazione. Le cifre sono stime.

## Snippet per il CMS

Sono nei file `snippet-cms.html` (pranzo) e `snippet-cms-lista.html` (lista della spesa).
