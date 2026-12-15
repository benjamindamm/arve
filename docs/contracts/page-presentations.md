# Seitendarstellungen

Der [Seitentyp](canonical-page-structure.md) legt die fachliche Struktur fest. Ein System kann zum Beispiel eine Kapitelübersicht und darin mehrere Karten definieren. Inhalt, Beispielzuordnung und Herkunft bleiben in den [Handbuchdateien](../../storybook/studio/format.md).

Die [Grundlagenübersicht](../../storybook/systems/shadcn/content/grundlagen/index.md) bewahrt unter `presentation` die Kennung und Version der früheren Darstellung. Die [zugehörigen Beispieldaten](../../storybook/systems/shadcn/content/grundlagen/index.yaml) enthalten die Karten. Die gemeinsamen Renderer zeigen die Inhalte anhand der unterstützten Blocktypen. Eine neue Kennung allein installiert keinen Renderer.

Prüfe die Reihenfolge, die Zielseiten und die schmale Ansicht im [Portal und in plain Storybook](../../storybook/README.md#tests). Bei Änderungen am gemeinsamen Renderer mindestens zwei unabhängige Systeme verwenden. Eine Änderung der geprüften Darstellung kann eine neue Freigabe in Studio erfordern.

Die [frühere Datenbankmigration](https://github.com/benjamindamm/arve/blob/e16fbec55cd8d8931f87214262089435cf2b4cf0/docs/contracts/page-presentations.md) gehört zum Archiv.
