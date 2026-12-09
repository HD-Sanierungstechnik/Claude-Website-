# Deployment, Domain und funktionierende Formulare

Typ: Workflow · Quellen: [Q2], [Q3], [eigen]

„Die Seite muss wirklich funktionieren“ ist eines der fünf Premium-Merkmale [Q2].

## Formulare

- Jedes Formular wird an ein echtes Ziel angebunden (E-Mail, CRM oder Newsletter-Tool) [Q2].
- Vor Abgabe eine **echte Testanfrage** abschicken und den Eingang prüfen [eigen].
- Spam-Schutz ohne Tracking (Honeypot, Zeitprüfung), Pflichtfelder minimal, Bestätigungsseite mit
  nächstem Schritt („Wir melden uns innerhalb von 24 h“) [eigen].
- Datenschutzhinweis am Formular, Daten nur so lange wie nötig speichern [eigen].

## Hosting und Domain [Q2][eigen]

- Bild aus [Q2]: Hosting ist das Grundstück, die Domain die Adresse.
- Vor dem Go-live: Dateien komprimieren und ein sauberes Build-Paket erzeugen [Q2].
- Hosting-Anbieter je Projekt wählen. Kriterien [eigen]: Serverstandort EU, Auftragsverarbeitungs-
  vertrag, HTTPS, Backups, Support, Preis. Statische Seiten laufen fast überall.
- Manche Anbieter haben Connectoren für Claude, über die Claude Website und Domain direkt einrichten
  kann [Q2]. Bewertung: **Mit Bedingungen.** Praktisch, aber Veröffentlichung, Domainkauf und
  Zahlungen immer bewusst freigeben; Zugangsdaten nie in Dateien oder Chats.
- Updates [Q3][eigen]: Änderungen erst in einer Vorschau prüfen und freigeben, dann live stellen. Kein automatisches Live-Schalten ungeprüfter Änderungen.
- Nach dem Go-live die Seite nochmals auf echten Mobilgeräten prüfen [Q3].

Verworfen aus [Q2] und [Q3]: Die Hosting-Anbieterempfehlung ist in beiden Videos bezahlte Werbung mit
Rabattcode und wird hier nicht als Empfehlung übernommen.

## Nach dem Go-live [eigen]

- Domain, HTTPS, Weiterleitungen (www/ohne www) prüfen.
- Statistik (datenschutzkonform) und Ziel-Ereignisse prüfen.
- Search Console einrichten, Sitemap einreichen.
