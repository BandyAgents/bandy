[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · **Français** · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)

# À l’ère des agents IA, Bandy suffit.

**Bandy fonctionne en local, sans compte et gratuitement, sans limite de durée. Gardez votre abonnement à l’IA. Bandy ne prélève aucune commission.**

**[▶ Voir la démo (1 min 46 s, sous-titres en français)](https://www.bandyagents.com/demo/fr.html)**<br>
[Site web](https://www.bandyagents.com/?lang=fr-FR) · [Télécharger la bêta](#téléchargement) · [Discussions](https://github.com/BandyAgents/bandy/discussions) · [Signaler un problème](https://github.com/BandyAgents/bandy/issues/new/choose)

Réunissez plus de 20 agents de programmation, dont Codex, Claude Code et Antigravity, dans la discussion d’un projet. Collez une capture d’écran et demandez à un agent qui sait lire les images de repérer le problème.

[Compatible avec plus de 20 agents de programmation](https://www.bandyagents.com/?lang=fr-FR#agents)

<br>

## Fonctionnalités

### 01 Importer les projets

<img align="right" src="./assets/chapter-import.png" width="120" alt="Un clic pour créer une discussion par projet local." />

**Un clic pour créer une discussion par projet local.**

Bandy retrouve les projets dans l’historique local des outils compatibles et présélectionne tous ceux qui peuvent être importés. Vérifiez la sélection et lancez l’importation. Chaque projet a sa propre discussion.

Choisissez les agents de chaque groupe et ouvrez un nouveau fil pour chaque tâche. Vous pouvez aussi ouvrir directement un projet depuis un dossier local.

### 02 Revoir et corriger

<img align="right" src="./assets/chapter-review.png" width="120" alt="Les correctifs repartent automatiquement en revue." />

**Les correctifs repartent automatiquement en revue.**

Pourquoi un coupon a-t-il transformé une commande de ¥100 en facture de ¥110 ? Donnez un accès en lecture seule à Antigravity pour relire le code et confiez les correctifs à Codex. Ils travaillent dans **un même Worktree Git isolé**.

Antigravity repère une borne inférieure manquante sur le taux de remise. Codex fixe le minimum à zéro et ajoute un test de régression. Les huit tests passent. Bandy renvoie le correctif à Antigravity pour relecture. Vous vérifiez le Diff et fusionnez le correctif. La commande reste à ¥100.

### 03 Comparer en parallèle

<img align="right" src="./assets/chapter-parallel.png" width="120" alt="Un prompt. Deux solutions." />

**Un prompt. Deux solutions.**

Mentionnez `@Codex` et `@Antigravity` dans un même message. Chaque agent dispose de **son propre Worktree Git**, afin que les deux puissent modifier le même fichier en parallèle.

Dans l'exemple du coupon, les deux versions passent leurs propres tests. Essayez une remise de −10 % sur la même commande de 100 ¥. Une version facture 100 ¥ et l’autre 110 ¥. Cliquez sur **Voir le Diff** sur chaque proposition pour comprendre pourquoi, puis sur **Adopter la solution** pour fusionner votre choix.

### 04 Annoter une ligne

<img align="right" src="./assets/chapter-inline.png" width="120" alt="Épinglez un commentaire. Obtenez un correctif." />

**Épinglez un commentaire. Obtenez un correctif.**

Laissez une note sur la ligne à modifier. Bandy envoie le nom du fichier, le numéro de ligne et le Diff environnant à l'agent qui a écrit le code.

Demandez à Codex de réduire le délai par défaut de 30 secondes à 10 et de tester le moment exact où un coupon expire. Après avoir accepté le correctif, nettoyez les Worktrees temporaires. Un aperçu de restauration indique quels fichiers peuvent être restaurés et quelles modifications locales sont protégées.

### 05 Valider et déléguer

<img align="right" src="./assets/chapter-handoff.png" width="120" alt="Vous validez les plans et les relais." />

**Vous validez les plans et les relais.**

Demandez un plan à Codex pour améliorer la page de statut puis revenez au projet de paiement. Appuyez sur `⌘I` sur macOS ou `Ctrl+I` sur Windows pour accéder directement à une décision en attente parmi tous vos projets.

La boîte de réception rassemble aussi les suggestions de relais. Confirmez un relais en lecture seule vers Antigravity afin qu'il vérifie les remises négatives et l'expiration des coupons dans le code révisé.

<br>

## Téléchargement

**[v0.3.0-beta.1](https://github.com/BandyAgents/bandy/releases/tag/v0.3.0-beta.1) · Wave 5 · Version de test**

Envoyez une capture d’écran ou une maquette à un agent qui accepte les images. Joignez jusqu’à cinq images par message, prévisualisez-les avant l’envoi et agrandissez-les ensuite. Les réponses longues sont plus lisibles et le cycle de revue et de correction a été amélioré.

Les deux versions Mac sont signées avec un Developer ID et notariées par Apple. Le fichier EXE Windows n’est pas signé et peut déclencher une alerte SmartScreen. Les tests sur Mac Intel et PC Windows restent à faire. Si le système bloque l’installation, arrêtez-la.

| Plateforme | Fichier à télécharger | Vérifications effectuées |
| --- | --- | --- |
| macOS 13+ · Puce Apple | [Bandy-0.3.0-beta.1-mac-arm64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-arm64.dmg) | Sur un Mac avec puce Apple, nous avons vérifié le démarrage, la version, les fonctions de Wave 5 et les messages locaux avec images. |
| macOS 13+ · Intel | [Bandy-0.3.0-beta.1-mac-x64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-x64.dmg) | Architecture, contenu du paquet, ticket de notarisation et Gatekeeper vérifiés. Aucun essai sur Mac Intel pour l’instant. |
| Windows · x64 | [Bandy-Setup-0.3.0-beta.1-x64.exe](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-Setup-0.3.0-beta.1-x64.exe) | Fichier non signé. L’exécutable x64 et le module natif ont été vérifiés après extraction. Installation et lancement sous Windows non testés. |

Avant l’installation, comparez la somme SHA-256 du fichier téléchargé avec la ligne du même nom dans [SHA256SUMS.txt](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/SHA256SUMS.txt). Si les valeurs diffèrent ou si la provenance est incertaine, arrêtez l’installation. [Vérifier le SHA-256](https://www.bandyagents.com/?lang=fr-FR#checksums) · [Notes de version (中文 / English)](./release-notes/v0.3.0-beta.1.md)

Connectez-vous à vos outils de programmation et choisissez **Nouveau groupe de projet** dans Bandy. Dans **Paramètres → Langue**, sélectionnez l’une des dix langues ou utilisez celle du système.

<br>

## Découvrir Bandy en sept questions

Bandy tourne en local. Les modèles cloud nécessitent toujours une connexion Internet et la tarification de votre fournisseur IA s'applique.

### 1. Qu'est-ce que Bandy ?

Bandy est une application de bureau pour collaborer avec plusieurs agents de code dans un seul chat de projet. Elle prend en charge plus de 20 outils, dont Codex, Claude Code et Antigravity. Vous pouvez demander à un agent d'écrire le code et à un autre de le relire.

### 2. Dois-je reconfigurer tous mes projets ?

En général, non. Connectez-vous d'abord à vos outils de code. Ouvrez ensuite Bandy, sélectionnez vos projets dans l'historique local des sessions et créez un groupe pour chacun en un clic. S'il manque un projet, choisissez directement son dossier.

### 3. Comment Bandy réduit-il les allers-retours entre terminaux ?

Bandy transmet directement vos commentaires de revue à l'agent auteur du code. Dans une boucle revue-correction, Antigravity relit un correctif, Codex le corrige et Bandy le renvoie à Antigravity pour une nouvelle vérification. Vous pouvez aussi confier la même tâche en parallèle aux deux agents et fusionner la version retenue.

### 4. Puis-je annuler les changements si un agent casse mon code ?

Pour les tâches disposant d'un point de contrôle Git, ouvrez l'aperçu de restauration. Il affiche quels fichiers peuvent être restaurés et quelles modifications locales sont protégées. Vérifiez la liste avant de confirmer.

Vous pouvez d’abord demander une revue en lecture seule ou un plan. Les outils à validation interactive utilisent par défaut le mode **Autonome**. Vous pouvez aussi choisir Revue stricte, Équilibré ou Tout automatique. Les autres outils appliquent leurs propres règles en mode Équilibré.

### 5. Où trouver les approbations en attente dans tous mes projets ?

Ouvrez la boîte de réception pour voir les demandes d'approbation et les suggestions de relais de tous vos projets. Appuyez sur `⌘I` sur macOS ou `Ctrl+I` sur Windows pour sauter directement sur une demande en attente.

### 6. Ai-je besoin d'un compte Bandy ou d'un abonnement supplémentaire ?

Non. Bandy est gratuit à vie, ne demande aucune connexion et ne prend aucune commission. Continuez à utiliser vos abonnements IA ou clés API existants. Certains outils demandent leur propre connexion. Les tarifs et limites de votre fournisseur restent applicables.

### 7. Mon code ou mes clés API peuvent-ils quitter mon ordinateur ?

Avec un modèle en ligne, votre outil peut transmettre au fournisseur vos instructions, les images jointes et le code pertinent. Si vous utilisez une clé d’API, elle sert à authentifier l’outil auprès du service configuré.

Bandy gère les projets et les tâches en local. Il enregistre les conversations et les résultats dans une base SQLite locale et conserve les fichiers propres au projet dans `.agent-hub/`.

<br>

## Feuille de route

| Étape | Fonctionnalité | Utilisation |
| --- | --- | --- |
| W4 *(Publiée · v0.2)* | **Table ronde et quotas** | Comparez les idées de plusieurs agents, vérifiez les quotas restants et passez le relais en cas de limite de requêtes. |
| W5 *(Publiée · v0.3)* | **Images et revue de code** | Collez, déposez ou sélectionnez jusqu’à cinq images par message. Les agents compatibles peuvent les consulter à nouveau pendant les revues et les corrections. Les longues réponses sont plus faciles à lire. |
| W6 | **Mémoire partagée et suivi en arrière-plan** | Conservez les décisions du projet et informez l’agent suivant des derniers changements. Vous pourrez aussi consulter les brouillons préparés en arrière-plan. |
| W7 | **Aperçu et approbations** | Sélectionnez un élément de page pour demander des modifications. Recevez des alertes et approuvez des tâches dans Feishu, DingTalk, Slack ou Telegram. |
| W8 | **CLI et MCP** | Recherchez dans la mémoire du projet, relisez les Diffs et passez le relais depuis un terminal ou un client MCP. |
| W9 | **Accès mobile** | Appairez votre téléphone par QR code pour suivre la sortie en direct, approuver des actions et assigner des tâches. |
| W10 | **SSH et Linux** | Exécutez des tâches sur une machine distante via SSH et relisez les changements en local. Installez Bandy sur Linux. |

Le programme peut évoluer. Les fonctionnalités et les dates confirmées figurent dans les publications GitHub. [GitHub Releases](https://github.com/BandyAgents/bandy/releases)

<br>

**BandyAgents** assure la maintenance de Bandy. [BandyAgents/bandy](https://github.com/BandyAgents/bandy) · [@BandyAgents](https://x.com/BandyAgents)

Vous pouvez utiliser l'application de bureau Bandy gratuitement sur votre ordinateur, y compris à des fins commerciales. Les services d'IA tiers fixent leurs propres tarifs et limites d'utilisation.

[Aide et assistance](https://www.bandyagents.com/support/?lang=fr-FR) · [Sécurité et confidentialité](https://www.bandyagents.com/privacy/?lang=fr-FR) · [Signaler un problème](https://github.com/BandyAgents/bandy/issues/new/choose) · [Signaler un problème de sécurité en privé](./SECURITY.md) · [Crédits d'icônes et licences](./assets/agent-icon-notices.txt)

---

[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · **Français** · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)
