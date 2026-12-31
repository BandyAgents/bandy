[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · **Deutsch** · [Español](./README.es.md) · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)

# Viele KI-Agenten. Ein Bandy genügt.

**Läuft lokal, ohne Anmeldung und dauerhaft kostenlos. Nutze dein vorhandenes KI-Abo. Bandy nimmt keine Provision.**

**[▶ Demo ansehen (1:46 Min., deutsche Untertitel)](https://www.bandyagents.com/demo/de.html)**<br>
[Website](https://www.bandyagents.com/?lang=de-DE) · [Beta herunterladen](#download) · [Diskussionen](https://github.com/BandyAgents/bandy/discussions) · [Problem melden](https://github.com/BandyAgents/bandy/issues/new/choose)

Hol über 20 Coding-Agenten wie Codex, Claude Code und Antigravity in einen Projektchat. Füge einen Screenshot ein und lass einen Agenten mit Bilderkennung den Fehler suchen.

[Funktioniert mit 20+ Coding-Agenten](https://www.bandyagents.com/?lang=de-DE#agents)

<br>

## Funktionen

### 01 Projektimport

<img align="right" src="./assets/chapter-import.png" width="120" alt="Ein Klick erstellt für jedes lokale Projekt einen eigenen Chat." />

**Ein Klick erstellt für jedes lokale Projekt einen eigenen Chat.**

Bandy durchsucht die lokalen Sitzungsverläufe unterstützter Tools und wählt alle Projekte aus, die sich importieren lassen. Prüfe die Auswahl und importiere sie mit einem Klick.

Wähle die Agenten für jede Gruppe und starte für jede Aufgabe einen neuen Thread. Du kannst ein Projekt auch direkt über einen lokalen Ordner öffnen.

### 02 Review und Korrektur

<img align="right" src="./assets/chapter-review.png" width="120" alt="Korrekturen gehen automatisch zurück ins Review." />

**Korrekturen gehen automatisch zurück ins Review.**

Warum machte ein Gutschein aus einer ¥100-Bestellung eine ¥110-Rechnung? Gib Antigravity schreibgeschützten Zugriff für das Code-Review und weise Codex die Korrektur zu. Beide arbeiten in **einem gemeinsamen, isolierten Git-Worktree**.

Antigravity entdeckt eine fehlende Untergrenze beim Rabattsatz. Codex setzt das Minimum auf null und ergänzt einen Regressionstest. Alle acht Tests bestehen. Bandy schickt den Fix zurück an Antigravity zur Prüfung. Du prüfst den Diff und mergst den Patch. Die Bestellung bleibt bei ¥100.

### 03 Parallelvergleich

<img align="right" src="./assets/chapter-parallel.png" width="120" alt="Ein Prompt. Zwei Lösungen." />

**Ein Prompt. Zwei Lösungen.**

Erwähne `@Codex` und `@Antigravity` in einer Nachricht. Jeder Agent erhält **seinen eigenen Git-Worktree**, sodass beide parallel dieselbe Datei bearbeiten können.

Im Gutschein-Beispiel bestehen beide Versionen ihre eigenen Tests. Teste einen Rabatt von −10 % auf dieselbe ¥100-Bestellung. Eine Version berechnet ¥100, die andere ¥110. Wähle bei jedem Vorschlag **Diff anzeigen**, um den Unterschied zu verstehen, und dann **Lösung übernehmen**, um deine Wahl zu mergen.

### 04 Zeilenkommentare

<img align="right" src="./assets/chapter-inline.png" width="120" alt="Kommentiere eine Zeile und lass sie korrigieren." />

**Kommentiere eine Zeile und lass sie korrigieren.**

Hinterlasse eine Notiz genau an der Zeile, die geändert werden soll. Bandy sendet den Dateinamen, die Zeilennummer und den zugehörigen Diff an den Agenten, der den Code geschrieben hat.

Bitte Codex, das Standard-Timeout von 30 auf 10 Sekunden zu verkürzen und den exakten Ablaufzeitpunkt eines Gutscheins zu testen. Nachdem du den Patch akzeptiert hast, kannst du die temporären Worktrees bereinigen. Eine Rollback-Vorschau zeigt, welche Dateien wiederhergestellt werden können und welche lokalen Änderungen geschützt sind.

### 05 Freigaben und Übergaben

<img align="right" src="./assets/chapter-handoff.png" width="120" alt="Du genehmigst Pläne und Übergaben." />

**Du genehmigst Pläne und Übergaben.**

Bitte Codex um einen Plan zur Verbesserung der Statusseite und kehre zum Checkout-Projekt zurück. Drücke `⌘I` unter macOS oder `Ctrl+I` unter Windows, um projektübergreifend zu einer offenen Entscheidung zu springen.

Der Posteingang sammelt auch Übergabevorschläge. Bestätige eine schreibgeschützte Übergabe an Antigravity, damit negative Rabatte und der Gutscheinablauf im überarbeiteten Checkout-Code geprüft werden.

<br>

## Download

**[v0.3.0-beta.1](https://github.com/BandyAgents/bandy/releases/tag/v0.3.0-beta.1) · Wave 5 · Nur zum Testen**

Schicke einen Screenshot oder einen Entwurf an einen Agenten mit Bilderkennung. Du kannst bis zu fünf Bilder pro Nachricht vor dem Senden prüfen und danach vergrößern. Auch lange Antworten und die Abstimmung zwischen Review und Korrektur wurden verbessert.

Beide Mac-Versionen sind mit einer Developer ID signiert und von Apple notarisiert. Die Windows-EXE ist unsigniert und kann eine SmartScreen-Warnung auslösen. Tests auf Intel-Macs und Windows-PCs stehen noch aus. Wenn das System die Installation blockiert, brich sie ab.

| Plattform | Installationsdatei | Was wir geprüft haben |
| --- | --- | --- |
| macOS 13+ · Apple-Chip | [Bandy-0.3.0-beta.1-mac-arm64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-arm64.dmg) | Auf einem Mac mit Apple-Chip haben wir den Start, die Versionsnummer, Wave 5 und lokale Bildnachrichten getestet. |
| macOS 13+ · Intel | [Bandy-0.3.0-beta.1-mac-x64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-x64.dmg) | Architektur, Paketinhalt, Notarisierungsticket und Gatekeeper geprüft. Noch kein Test auf einem Intel-Mac. |
| Windows · x64 | [Bandy-Setup-0.3.0-beta.1-x64.exe](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-Setup-0.3.0-beta.1-x64.exe) | Unsigniert. Wir haben die x64-Anwendung und das native Modul im entpackten Paket geprüft. Installation und Start unter Windows stehen noch aus. |

Vergleiche vor der Installation den SHA-256-Wert deines Downloads mit dem Eintrag für denselben Dateinamen in [SHA256SUMS.txt](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/SHA256SUMS.txt). Wenn die Werte abweichen oder die Quelle unklar ist, brich die Installation ab. [SHA-256 prüfen](https://www.bandyagents.com/?lang=de-DE#checksums) · [Versionshinweise (中文 / English)](./release-notes/v0.3.0-beta.1.md)

Melde dich zuerst bei deinen Coding-Tools an und wähle in Bandy **Neue Projektgruppe**. Unter **Einstellungen → Sprache** kannst du eine von zehn Sprachen wählen oder die Systemsprache übernehmen.

<br>

## Lerne Bandy in sieben Fragen kennen

Bandy läuft lokal. Cloud-Modelle benötigen weiterhin eine Internetverbindung, und es gelten die Preise deines KI-Anbieters.

### 1. Was ist Bandy?

Bandy ist eine Desktop-App für die Zusammenarbeit mit mehreren Coding-Agenten in einem Projekt-Chat. Sie unterstützt mehr als 20 Tools, darunter Codex, Claude Code und Antigravity. Du kannst einen Agenten Code schreiben und einen anderen ihn prüfen lassen.

### 2. Muss ich meine Projekte neu einrichten?

Normalerweise nicht. Melde dich zuerst in deinen Coding-Tools an. Öffne dann Bandy, wähle Projekte aus deinem lokalen Sitzungsverlauf aus und erstelle mit einem Klick jeweils eine Gruppe. Fehlt ein Projekt, wähle seinen Ordner direkt aus.

### 3. Wie reduziert Bandy das Wechseln zwischen Terminals?

Bandy leitet Review-Kommentare direkt an den Agenten weiter, der den Code geschrieben hat. In einer Review-Fix-Schleife prüft Antigravity einen Patch, Codex korrigiert ihn und Bandy sendet ihn zur erneuten Prüfung zurück an Antigravity. Du kannst auch beide Agenten dieselbe Aufgabe unabhängig bearbeiten lassen und die beste Version zum Mergen auswählen.

### 4. Kann ich Änderungen rückgängig machen, falls ein Agent meinen Code beschädigt?

Öffne bei Aufgaben mit Git-Checkpoint die Rollback-Vorschau. Sie zeigt, welche Dateien wiederhergestellt werden können und welche lokalen Änderungen geschützt sind. Prüfe die Liste, bevor du bestätigst.

Du kannst zuerst ein Review mit Lesezugriff oder einen Plan anfordern. Bei Tools mit interaktiven Freigaben ist **Autonom** voreingestellt. Weitere Optionen sind Strenge Prüfung, Ausgewogen und Vollautomatisch. Andere Tools nutzen im Modus Ausgewogen ihre eigenen Freigaberegeln.

### 5. Wo finde ich ausstehende Genehmigungen über alle Projekte hinweg?

Öffne den Posteingang, um Genehmigungsanfragen und Übergabevorschläge aus allen Projekten zu sehen. Drücke `⌘I` unter macOS oder `Ctrl+I` unter Windows, um direkt zu einer offenen Anfrage zu springen.

### 6. Brauche ich ein Bandy-Konto oder ein zusätzliches Abonnement?

Nein. Bandy ist dauerhaft kostenlos, erfordert keinen Login und verlangt keinen Aufschlag. Nutze deine bestehenden KI-Abos oder API-Schlüssel weiter. Einzelne Tools erfordern möglicherweise eine eigene Anmeldung. Es gelten weiterhin die Preise und Nutzungslimits deines Anbieters.

### 7. Können mein Code oder meine API-Schlüssel meinen Computer verlassen?

Bei einem Cloud-Modell kann dein Tool Prompts, angehängte Bilder und relevanten Code an den Anbieter senden. Deinen API-Schlüssel verwendet das Tool zur Anmeldung beim konfigurierten Dienst.

Bandy verwaltet Projekte und Aufgaben lokal. Es speichert Chats und Aufgabenergebnisse in einer lokalen SQLite-Datenbank und projektspezifische Dateien in `.agent-hub/`.

<br>

## Auf der Roadmap

| Phase | Funktion | Anwendung |
| --- | --- | --- |
| W4 *(Veröffentlicht · v0.2)* | **Beratung und Kontingente** | Vergleiche die Vorschläge mehrerer Agenten, prüfe die Restkontingente und wechsle bei einem Anfragelimit den Agenten. |
| W5 *(Veröffentlicht · v0.3)* | **Bilder in Chat und Review** | Füge bis zu fünf Bilder je Nachricht über die Zwischenablage, per Drag-and-drop oder über die Dateiauswahl hinzu. Kompatible Agenten können beim Prüfen und Korrigieren auf die Originale zurückgreifen. Lange Antworten sind übersichtlicher. |
| W6 | **Projektwissen und Hintergrundaufgaben** | Halte Entscheidungen fest und bring den nächsten Agenten auf den neuesten Stand. Auf Wunsch kannst du Entwürfe aus der Hintergrundüberwachung prüfen. |
| W7 | **Vorschau und Genehmigungen** | Wähle ein Seitenelement aus, um Änderungen anzufordern. Erhalte Hinweise und genehmige Aufgaben über Feishu, DingTalk, Slack oder Telegram. |
| W8 | **CLI und MCP** | Durchsuche den Projektspeicher, prüfe Diffs und übergib Aufgaben direkt aus einem Terminal oder MCP-Client. |
| W9 | **Mobiler Zugriff** | Kopple dein Telefon per QR-Code, um Live-Ausgaben zu verfolgen, Aktionen zu genehmigen und Aufgaben zuzuweisen. |
| W10 | **SSH und Linux** | Führe Aufgaben per SSH auf einem Remote-Rechner aus und prüfe Änderungen lokal. Installiere Bandy unter Linux. |

Die weiteren Schritte können sich ändern. Verbindliche Angaben zu Funktionen und Terminen findest du in den GitHub-Releases. [GitHub Releases](https://github.com/BandyAgents/bandy/releases)

<br>

**BandyAgents** betreut Bandy. [BandyAgents/bandy](https://github.com/BandyAgents/bandy) · [@BandyAgents](https://x.com/BandyAgents)

Du kannst die Bandy-Desktop-App kostenlos auf deinem Computer nutzen, auch für kommerzielle Arbeit. Drittanbieter-KI-Dienste legen ihre eigenen Preise und Nutzungslimits fest.

[Hilfe und Support](https://www.bandyagents.com/support/?lang=de-DE) · [Sicherheit und Datenschutz](https://www.bandyagents.com/privacy/?lang=de-DE) · [Problem melden](https://github.com/BandyAgents/bandy/issues/new/choose) · [Sicherheitsproblem vertraulich melden](./SECURITY.md) · [Icon-Nachweise und Lizenzen](./assets/agent-icon-notices.txt)

---

[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · **Deutsch** · [Español](./README.es.md) · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)
