# Design

Öffentliche Seiten und die Vorschau verwenden dieselben Komponenten für Systemstart, Kapitel und Komponentenseiten. Die Vorschau lädt ausschliesslich die zuletzt gespeicherte Entwurfsfassung einer Seiten-ID. Der Rückweg verwendet den öffentlichen Pfad derselben ID. Die Navigation zeigt veröffentlichte Seiten.

Der öffentliche Seiteninhalt wird weiterhin über die veröffentlichten Anbieter geladen. Ein separater privater Abruf bestimmt, welche Redaktionsaktionen verfügbar sind. Vorschau, Aktionen und Vorschauartefakte prüfen die Sitzung, das System und die Seitenzuordnung serverseitig. Autoren sehen eigene und zugewiesene Entwürfe, Herausgeber die Entwürfe ihres Systems und Administratoren alle Systeme. Agenten benötigen zusätzlich einen Auftrag. Dateilinks der Entwurfsansicht enthalten die Version des verknüpften Contracts. Medien nutzen die bestehenden Zugriffsregeln. Die Vorschau ist nicht indexierbar, wird nicht öffentlich zwischengespeichert und erscheint nicht im statischen Export.

Die Quellen stehen unter dem Redaktionsbereich. Auf schmalen Seiten zeigt ein aufklappbarer Bereich die Links. Eine sichtbare Kennzeichnung «Entwurfsvorschau» bleibt unabhängig vom redaktionellen Status der geladenen Fassung.
