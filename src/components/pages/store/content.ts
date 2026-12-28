export const storeText = {
  en: {
    title: 'Inside the store',
    intro: 'Choose an action to see which screen starts it, which function runs on the server and which records it changes.',
    shop: 'Storefront', admin: 'Admin panel', writes: 'Tables written', code: 'View code',
    signIn: ['Sign in', 'Keeping a guest cart', 'A cookie identifies the cart before login. When a guest signs in with a cart, the NextAuth callback assigns it to their account. The current cart replaces any earlier one on the account.'],
    checkout: ['Checkout', 'Saving the whole order', 'The server creates an order, copies each cart item with its price and quantity, then empties the cart. Prisma runs all three steps in one transaction. If an item fails to save, the shopper keeps the original cart.'],
    payment: ['Payment', 'Recording cash on delivery', 'An admin marks the order as paid. The server checks stock for every item and updates inventory and payment status together. If an item is unavailable, the transaction reverses any earlier deductions.'],
    review: ['Review', 'Keeping ratings in sync', 'When a shopper posts or edits a review, the same transaction recalculates the average rating and review count on the product. Product listings can read those two numbers directly.'],
  },
  fr: {
    title: 'Dans les coulisses de la boutique',
    intro: 'Choisissez une action pour suivre son parcours de l’écran aux tables modifiées, en passant par la fonction exécutée sur le serveur.',
    shop: 'Boutique', admin: 'Administration', writes: 'Tables modifiées', code: 'Voir le code',
    signIn: ['Connexion', 'Conserver le panier du visiteur', 'Avant la connexion, un cookie identifie le panier. Si le visiteur se connecte avec un panier, la fonction de rappel de NextAuth le rattache à son compte. Ce panier remplace celui qui y était éventuellement enregistré.'],
    checkout: ['Commande', 'Enregistrer toute la commande', 'Le serveur crée une commande, copie chaque article avec son prix et sa quantité, puis vide le panier. Prisma regroupe ces étapes dans une transaction. Si un article ne peut pas être enregistré, le client retrouve son panier intact.'],
    payment: ['Paiement', 'Enregistrer un paiement à la livraison', 'Un administrateur marque la commande comme payée. Le serveur vérifie les quantités et met à jour le stock et le statut du paiement ensemble. Si un produit manque, la transaction annule les déductions déjà effectuées.'],
    review: ['Avis', 'Garder les notes à jour', 'Quand un client publie ou modifie un avis, la même transaction recalcule la note moyenne et le nombre d’avis du produit. Le catalogue peut lire ces deux valeurs directement.'],
  },
  de: {
    title: 'So funktioniert der Shop',
    intro: 'Wählen Sie eine Aktion. Das Diagramm zeigt, wo sie beginnt, welche Funktion auf dem Server läuft und welche Tabellen sich ändern.',
    shop: 'Shop', admin: 'Verwaltung', writes: 'Geänderte Tabellen', code: 'Zum Code',
    signIn: ['Anmeldung', 'Den Warenkorb übernehmen', 'Vor der Anmeldung identifiziert ein Cookie den Warenkorb. Meldet sich ein Gast mit einem Warenkorb an, ordnet der NextAuth-Callback ihn dem Konto zu. Er ersetzt einen eventuell bereits gespeicherten Warenkorb.'],
    checkout: ['Bestellung', 'Die gesamte Bestellung speichern', 'Der Server legt eine Bestellung an, kopiert jeden Artikel mit Preis und Menge und leert den Warenkorb. Prisma fasst diese Schritte in einer Transaktion zusammen. Scheitert das Speichern eines Artikels, bleibt der Warenkorb erhalten.'],
    payment: ['Zahlung', 'Eine Nachnahmezahlung verbuchen', 'Die Verwaltung markiert die Bestellung als bezahlt. Der Server prüft den Bestand jedes Artikels und aktualisiert Lagerbestand und Zahlungsstatus gemeinsam. Fehlt ein Artikel, macht die Transaktion alle bisherigen Abzüge rückgängig.'],
    review: ['Bewertung', 'Bewertungen aktuell halten', 'Wenn jemand eine Bewertung schreibt oder ändert, berechnet dieselbe Transaktion die Durchschnittsnote und die Anzahl der Bewertungen neu. Der Katalog kann beide Werte direkt aus dem Produktdatensatz lesen.'],
  },
}
