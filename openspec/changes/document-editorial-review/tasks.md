## 1. Kapitel umsetzen

- [x] 1.1 Bedienbegriffe und Freigabefolge vor Einbau mit den Quellen in design.md abgleichen.
- [x] 1.2 Kapitel registrieren und Seitenentwurf mit beschriftetem Vergleich und kopierbaren Aufträgen umsetzen.
- [x] 1.3 Querverweise aus „Redaktion und Seitenstatus“ und „Rechte und Freigabe“ ergänzen.

## 2. Abnahme

- [x] 2.1 Direkte URL, Übersicht, Kapitelnavigation und Querverweise in Anwendung und statischer Ausgabe prüfen. Ohne Anmeldung dürfen keine Redaktionsdaten angefordert werden.
- [x] 2.2 Vergleich bei 360 und 1280 Pixeln auf eindeutige Zuordnung und Überlauf prüfen. Kopieren per Tastatur testen.
- [x] 2.3 Anhand des Beispiels nachvollziehen, wer korrigiert, wer die Notiz sieht und wer die unveränderte Fassung veröffentlicht. Auch fehlende Veröffentlichung und erneute Prüfung abdecken.

## Prüfnachweis vom 13. Dezember 2026

- Kapitel in ArveGuide eingebunden. Das fiktive Beispiel zeigt die Abweichung durch zwei bedienbare Fragen. Persönliche Notiz, manuelle Rückgabe und Freigabe im CMS anhand der verlinkten Quellen abgeglichen.
- Chromium ohne Anmeldung in Next.js und statischem Export unter /arve bei 360 und 1280 Pixeln geprüft. Direktaufruf, Übersicht, aktive Navigation, beide eingehenden Querverweise, Anordnung ohne horizontalen Überlauf, Tastaturbedienung der Fragen und beide Zwischenablageinhalte erfolgreich. Keine Anfragen an die geschützte Redaktion beobachtet.
- Fünf Tests des Vergleichsmodells bestanden. Kein Schreibtest im CMS.
- Der reguläre statische Build stoppt wegen einer fehlenden index.html in dev.arve.shadcn-handbook@1.0.0. Nach separatem Asset-Export hat Next.js mit Webpack die Typprüfung und 283 statische Seiten erfolgreich abgeschlossen. Geprüft wurde das Kapitel. Die Vollständigkeit der externen Beispielpakete bleibt offen.
