# Ladeabläufe als lokale UX-Probe

Die Ladebeispiele verwenden Button, Spinner und Skeleton aus der eingecheckten shadcn-Referenz. Das Paket ist eigenständig und lässt sich statisch ausliefern.

Die Steuerung liegt ausserhalb der simulierten Oberfläche. „Inhalt zeigen“ und „Fehler zeigen“ sind Testbefehle, keine produktiven Aktionen. Ein globaler Backdrop sperrt die vollständige **Beispielansicht**, nicht das umgebende Handbuch. Er ist keine Dialogimplementierung. Die Zahlen und die Landschaftsillustration sind fiktiv. Der Fortschrittsvergleich zählt lokale Schritte und misst keine Netzwerkanfrage.

`npm ci && npm run build` baut das Paket. Der Docker-Build übernimmt `ARVE_EXAMPLE_BASE` für eine statische Veröffentlichung und liefert den Webroot ohne Node-Laufzeit aus. Arve liest die Bindungen aus `extension-packages/dev.arve.loading-patterns/1.0.0/manifest.json`.

Die shadcn-Referenz liefert den Eintrag unter `http://127.0.0.1:3022/loading/1.0.0/index.html?entry=shadcn` aus. Port 3024 bleibt dem allgemeinen statischen Beispielhost vorbehalten. In Produktion kann `ARVE_EXAMPLE_PUBLIC_BASE` alle Pakete auf eine separate statische Origin abbilden.
