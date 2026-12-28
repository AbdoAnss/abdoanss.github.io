"""Generate the anonymous portfolio chart with python scripts/tenders-snapshot.py path/to/nettoyage.db."""

import json
import sqlite3
import sys
from collections import Counter
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
from statistics import median

BANDS = [(1, 1), (2, 4), (5, 9), (10, None)]


def snapshot(conn, year):
    rows = conn.execute("""
        SELECT entreprise_attributaire, nombre_devis, montant_ttc, infructueux,
               date_publication, acheteur, reference, objet
        FROM bdc_resultats
        WHERE substr(date_publication, -4) = ? AND lower(objet) LIKE '%nettoy%'
    """, (str(year),)).fetchall()
    # A short reference alone can be shared by different buyers.
    if len({row[4:] for row in rows}) != len(rows):
        raise ValueError(f"Check duplicate results for {year} before aggregating")
    awards = []
    for name, quotes, amount, unsuccessful, *_ in rows:
        if unsuccessful:
            continue
        if not (name and name.strip() and quotes and amount):
            raise ValueError(f"Incomplete award for {year}")
        awards.append((" ".join(name.upper().split()), quotes, Decimal(str(amount))))

    wins = Counter(name for name, _, _ in awards)
    groups = []
    for low, high in BANDS:
        names = {name for name, count in wins.items() if count >= low and (high is None or count <= high)}
        group = [(quotes, amount) for name, quotes, amount in awards if name in names]
        groups.append({
            "wins": f"{low}+" if high is None else str(low) if low == high else f"{low}–{high}",
            "names": len(names),
            "orders": len(group),
            "medianQuotes": median(quotes for quotes, _ in group),
            "medianMad": float(median(amount for _, amount in group).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)),
        })
    return {"notices": len(rows), "groups": groups}


if __name__ == '__main__':
    with sqlite3.connect(Path(sys.argv[1]).resolve().as_uri() + '?mode=ro', uri=True) as db:
        data = {year: snapshot(db, year) for year in (2024, 2025)}
    target = Path(__file__).resolve().parents[1] / 'src/data/tenders-snapshot.json'
    target.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
