# Ladeabläufe als lokale UX-Probe

Die Ladebeispiele verwenden Button, Spinner und Skeleton aus der eingecheckten shadcn-Referenz. Das Paket ist eigenständig und lässt sich statisch ausliefern.

Die Steuerung liegt ausserhalb der simulierten Oberfläche. „Inhalt zeigen“ und „Fehler zeigen“ sind Testbefehle, keine produktiven Aktionen. Ein globaler Backdrop sperrt die vollständige **Beispielansicht**, nicht das umgebende Handbuch. Er ist keine Dialogimplementierung. Die Zahlen und die Landschaftsillustration sind fiktiv. Der Fortschrittsvergleich zählt lokale Schritte und misst keine Netzwerkanfrage.

`npm ci && npm run build` baut das Paket. Für eine Veröffentlichung im Unterordner legt `ARVE_EXAMPLE_BASE` den Basispfad fest. Für die aktuelle Einbindung siehe [statische Beispiele](../../docs/contracts/static-example-artifacts.md).
