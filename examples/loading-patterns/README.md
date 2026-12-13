# Ladeabläufe als lokale UX-Probe

Eigenständiges, statisch exportierbares Beispielpaket mit zwei Einträgen. Bootstrap lädt das gepinnte Bootstrap-CSS; shadcn verwendet Button, Spinner und Skeleton aus der eingecheckten React-Referenz. Beide teilen ausschliesslich die lokale Ablaufsteuerung. Die aktuelle Referenz der Komponenten wurde kopiert, nicht aus einem benachbarten Repository verlinkt. Updates erfolgen bewusst in einer neuen Paketversion.

Die Steuerung liegt ausserhalb der simulierten Oberfläche. „Inhalt zeigen“ und „Fehler zeigen“ sind Testbefehle, keine produktiven Aktionen. Ein globaler Backdrop sperrt die vollständige **Beispielansicht**, nicht das umgebende Handbuch. Er ist keine Dialogimplementierung. Die Zahlen und die Landschaftsillustration sind fiktiv. Der Fortschrittsvergleich zählt lokale Schritte und misst keine Netzwerkanfrage.

`npm ci && npm run build` baut das Paket. Der Docker-Build übernimmt `ARVE_EXAMPLE_BASE` für eine statische Veröffentlichung und liefert den Webroot ohne Node-Laufzeit aus. Arve liest die Bindungen aus `extension-packages/dev.arve.loading-patterns/1.0.0/manifest.json`.

Die shadcn-Referenz liefert den Eintrag unter `http://127.0.0.1:3022/loading/1.0.0/index.html?entry=shadcn` aus. Bootstrap verwendet weiterhin Port 3025. Port 3024 bleibt dem allgemeinen statischen Beispielhost vorbehalten. In Produktion kann `ARVE_EXAMPLE_PUBLIC_BASE` alle Pakete auf eine separate statische Origin abbilden.
