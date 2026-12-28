export const tenderText = {
  en: {
    title: 'Did repeat winners face less competition?',
    intro: 'Select a group to compare the number of quotes and the value of the orders it won. Switch years to see if the pattern holds.',
    pipeline: 'From the portal to Excel',
    web: 'I used Playwright to open the purchase order results. My parser reads the contractor, amount and quote count from each result card. The chart above uses these records.',
    pdf: 'Some tender reports are scans. When the PDF has too little text, I convert the pages to images and use Tesseract to read the bids. I keep these extracts separate from the purchase order results above.',
    year: 'Publication year', names: 'Winning contractors', orders: 'Orders won',
    wins: 'Orders won per contractor', quotes: 'Median quotes per order', amount: 'Median award incl. tax',
    caption: (n: number, total: number, awarded: number, all: number) =>
      `${n} of ${total} contractors won ${awarded} of the ${all} orders.`,
    sample: (n: string, awards: number, year: number) =>
      `Of ${n} cleaning-related notices collected for ${year}, ${awards} reported an award. I grouped winners by name, ignoring case and extra spaces. Spelling variants may count separately.`,
    download: 'Download both years', source: 'Moroccan public procurement portal',
  },
  fr: {
    title: 'Les entreprises souvent retenues avaient-elles moins de concurrence ?',
    intro: 'Sélectionnez un groupe pour comparer le nombre de devis et la valeur des commandes obtenues. Changez d’année pour voir si la tendance se confirme.',
    pipeline: 'Du portail à Excel',
    web: 'Avec Playwright, j’ouvre les résultats des bons de commande. Mon programme lit sur chaque fiche le titulaire, le montant et le nombre de devis. Ces données alimentent le graphique.',
    pdf: 'Certains procès-verbaux sont scannés. Si le PDF contient trop peu de texte, je convertis les pages en images et utilise Tesseract pour lire les offres. Ces données restent séparées des bons de commande du graphique.',
    year: 'Année de publication', names: 'Entreprises retenues', orders: 'Bons attribués',
    wins: 'Bons obtenus par entreprise', quotes: 'Nombre médian de devis par bon', amount: 'Montant médian TTC',
    caption: (n: number, total: number, awarded: number, all: number) =>
      `${n} entreprises sur ${total} ont obtenu ${awarded} des ${all} bons de commande.`,
    sample: (n: string, awards: number, year: number) =>
      `Sur ${n} avis liés au nettoyage collectés pour ${year}, ${awards} indiquaient une attribution. J’ai regroupé les entreprises par nom en ignorant la casse et les espaces superflus. Les variantes orthographiques peuvent compter séparément.`,
    download: 'Télécharger les deux années', source: 'Portail marocain des marchés publics',
  },
  de: {
    title: 'Gab es bei Mehrfachgewinnern weniger Konkurrenz?',
    intro: 'Wählen Sie eine Gruppe, um die Zahl der Angebote und den Wert der Aufträge zu vergleichen. Wechseln Sie das Jahr und prüfen Sie, ob sich das Muster wiederholt.',
    pipeline: 'Vom Portal nach Excel',
    web: 'Mit Playwright rufe ich die Ergebnisse im Portal ab. Mein Programm liest aus jedem Eintrag den Auftragnehmer, die Summe und die Zahl der Angebote aus. Diese Daten liegen der Grafik zugrunde.',
    pdf: 'Einige Vergabeprotokolle liegen als Scans vor. Enthält eine PDF-Datei zu wenig Text, wandle ich die Seiten in Bilder um und lese die Angebote mit Tesseract aus. Diese Daten fließen nicht in die Grafik ein.',
    year: 'Veröffentlichungsjahr', names: 'Auftragnehmer', orders: 'Aufträge',
    wins: 'Aufträge pro Unternehmen', quotes: 'Angebote pro Auftrag (Median)', amount: 'Auftragswert inkl. Steuern (Median)',
    caption: (n: number, total: number, awarded: number, all: number) =>
      `${n} von ${total} Unternehmen erhielten ${awarded} der ${all} Aufträge.`,
    sample: (n: string, awards: number, year: number) =>
      `Von ${n} erfassten Meldungen zum Thema Reinigung aus dem Jahr ${year} enthielten ${awards} einen Zuschlag. Ich habe die Namen ohne Rücksicht auf Großschreibung und zusätzliche Leerzeichen gruppiert. Abweichende Schreibweisen können getrennt zählen.`,
    download: 'Beide Jahre herunterladen', source: 'Marokkanisches Vergabeportal',
  },
}
