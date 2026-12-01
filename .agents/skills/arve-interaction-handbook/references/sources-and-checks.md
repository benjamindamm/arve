# Quellen und Prüfgrenzen

Quellen nach Aussage auswählen. Bestehende Systementscheidungen, beobachtete Implementierung und neue Vorschläge getrennt führen. Eine Referenzbibliothek oder ein Button-Variantenname beweist keine universelle Interaktionsregel. Zahlen für Farben, Kontrast, Fokusbreite, aktive Fläche oder Blinkdauer benötigen den passenden System-/Plattformbezug; bei behaupteter Normerfüllung das konkrete aktuelle Kriterium prüfen.

## Gezielte Web-Quellen

- [W3C: Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html): jederzeit erkennbare Tastaturposition; konkrete Erscheinung und Kontrast separat prüfen.
- [W3C: Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html): zusätzliche visuelle Unterscheidung über Farbe hinaus.
- [W3C: Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html): nicht wesentliche Fokusbewegung abschaltbar gestalten. Das Kriterium liegt auf AAA; nicht als allgemeine AA-Vorgabe ausgeben.

- [WAI-ARIA APG: Link](https://www.w3.org/WAI/ARIA/apg/patterns/link/): Navigationsziel, native Links und erwartetes Verhalten.
- [WAI-ARIA APG: Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/): Aktionen, Aktivierung und Togglebuttons.
- [WAI-ARIA APG: Keyboard Interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/): Fokus, Auswahl, Tabsequenz und zusammengesetzte Bedienelemente.
- [WAI-ARIA APG: Modal Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/): Fokusführung, Escape und Rückkehr für dieses Muster. Menü/Combobox benötigen ihre eigenen Musterregeln.
- [MDN: caret-color](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/caret-color): Einfügemarke gegenüber Mauszeiger und nativer Textbearbeitung. Keine allgemeine Vorgabe für Blinkfrequenz oder Nutzerpräferenzen daraus ableiten.

APG ist eine Orientierung für Web-Interaktionsmuster, keine eigenständige WCAG-Abnahme. Native Plattformen anhand ihrer eigenen offiziellen Dokumentation behandeln. Nur die für den Auftrag nötigen Quellen lesen; Artikel nicht in das Handbuch kopieren.

## Was ein Nachweis aussagt

- Ein Beispielbild zeigt Gestaltung, keine Tastaturbedienung, Fokusfolge oder Blinkdauer.
- Ein Elementname oder ein role-Attribut belegt keine vollständige Implementierung des erwarteten Verhaltens. Im Web native Elemente bevorzugen und konkrete Umsetzung prüfen.
- Ein funktionierender Klick belegt weder Tastaturaktivierung noch sinnvolle Fokusführung. Bei beauftragter Implementierung relevante native Aktionen tatsächlich ausführen und Fokusziel beobachten.
- Dokumentierte Escape-Regel, real geschlossenes Overlay und erhaltener fachlicher Wert sind unterschiedliche Aussagen. Eingaben und Rückkehrziel im konkreten Kontext prüfen.
- Visuelle Fokusprobe, berechnete Kontrastpaarung und tatsächliche Lesbarkeit in der Zielumgebung sind unterschiedliche Prüfungen. Eine Farbe oder ein Screenshot belegt keine allgemeine Zugänglichkeit.
- Bestehende Werte dokumentieren, lokale Vorschläge kennzeichnen und fehlende Prüfungen benennen. Keine Geräte-/Screenreader-/Browserfreigabe aus einem einzelnen Lauf ableiten.

Bei einer reinen Autorenarbeit kann die Gegenprobe redaktionell sein: Aufgabe wählen, Regel und Beispiel finden, Verhalten erklären und verbleibendes Zusatzwissen nennen. Das ist kein Nutzertest. Tatsächliche Browser-/Geräteprüfungen mit Umgebung, Handlung und Ergebnis berichten.
