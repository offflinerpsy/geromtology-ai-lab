<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/badges/hero.fr-dark.svg">
  <img src="docs/media/badges/hero.fr-light.svg" width="1280" alt="ProAge Atlas. Retrouvez les sources qui éclairent votre recherche.">
</picture>

[English](README.md) · [Français](README.fr.md)

[![Apache-2.0](docs/media/badges/license.svg)](LICENSE) ![Built for geroscience](docs/media/badges/built-for.svg) [![React 19 · Next.js 16 · Cloudflare Workers](docs/media/badges/stack.svg)](package.json) [![Validation](docs/media/badges/validation.svg)](https://github.com/offflinerpsy/geromtology-ai-lab/commits/cloudflare/production) [![Release](https://img.shields.io/github/v/release/offflinerpsy/geromtology-ai-lab)](https://github.com/offflinerpsy/geromtology-ai-lab/releases) [![Last commit](https://img.shields.io/github/last-commit/offflinerpsy/geromtology-ai-lab/cloudflare/production)](https://github.com/offflinerpsy/geromtology-ai-lab/commits/cloudflare/production/) [![Roadmap](docs/media/badges/roadmap.svg)](https://github.com/offflinerpsy/geromtology-ai-lab/issues)

# ProAge Atlas

[ProAge Atlas](https://gerontology.app) est un logiciel libre et indépendant destiné aux petites équipes qui étudient le vieillissement et la longévité. Ce dépôt contient le site public et un prototype fonctionnel. Vous pouvez y consulter une méthode de mesure, retrouver la publication qui étaye une affirmation ou estimer l’effectif nécessaire à une étude.

[Présentation du projet](https://gerontology.app/about) · [Investisseurs](https://gerontology.app/investors) · [Feuille de route du produit](https://gerontology.app/roadmap)

## Utilité pour le public

Les outils publics sont gratuits et accessibles sans compte. Les valeurs saisies dans les calculateurs et vos réponses aux questionnaires restent dans votre navigateur.

Chaque référence de la sélection renvoie à la source originale. Les deux calculateurs reposent sur des [méthodes publiées](docs/METHODS.md). Vous pouvez vérifier les unités et les hypothèses, consulter le code source et les tests, puis reproduire le calcul sur votre ordinateur.

## Outils disponibles

| Outil | Fonction | Limites et conditions |
| --- | --- | --- |
| Bibliothèque de références | Rechercher et filtrer les publications par domaine, date et type de document | Recherche limitée à la sélection de la bibliothèque, sans interrogation en direct des bases bibliographiques |
| PhenoAge Explorer | Calculer le PhenoAge clinique à partir de biomarqueurs selon le modèle publié, examiner les termes du calcul et exporter les unités et la version | Le résultat ne mesure ni la méthylation de l’ADN ni la vitesse de vieillissement |
| Study Planner | Estimer l’effectif de deux groupes et la puissance à l’aide de la loi t non centrale, en tenant compte de la répartition et des abandons | Observations indépendantes, distribution normale des résultats et estimation commune de la variance |
| Evidence Copilot | Interroger les résumés indexés dans PubMed via Europe PMC ou une sélection de notes d’Atlas, approfondir une question et exporter une synthèse avec ses références | Résumés ou notes uniquement, sans revue systématique. Accès sans compte, contrôle du sujet et quotas persistants |
| Questionnaires de santé | Répondre à onze questionnaires en anglais, une question à la fois, et exporter un bilan localement | Les scores du GAD-7, du PHQ-9 et du SARC-F suivent les barèmes publiés. Les huit autres questionnaires ne donnent lieu à aucun score. Les réponses restent en mémoire dans le navigateur |
| Formulaire de contact | Adresser une demande concernant la recherche, une étude pilote ou un investissement | Les demandes sont conservées dans une boîte de réception privée sur D1. Cloudflare Email Service en avertit le responsable |

Evidence Copilot vérifie d’abord que la question relève de son domaine. Il peut ensuite synthétiser jusqu’à six résumés indexés dans PubMed et obtenus via Europe PMC, ou s’appuyer sur une sélection de notes d’Atlas. Il vérifie les citations à partir des sources utilisées dans la conversation. Il ne récupère pas le texte intégral des articles.

Les activités scientifiques et pédagogiques de l’Open Institute of Age and Aging sont présentées séparément du développement d’Atlas. Le projet ne revendique ni validation clinique, ni clientèle, ni financement, ni projet pilote commercial achevé. La sauvegarde de dossiers de recherche et le travail collaboratif sont prévus.

## Démarrage rapide

Utilisez Node.js 22.19 ou une version ultérieure et pnpm 11.25.0, version fixée dans [package.json](package.json). Si pnpm est déjà disponible, vous pouvez omettre `corepack enable`.

```sh
git clone --branch cloudflare/production https://github.com/offflinerpsy/geromtology-ai-lab.git
cd geromtology-ai-lab
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Créez votre branche à partir de `cloudflare/production`. À chaque envoi vers cette branche, Cloudflare Workers Builds vérifie, compile et déploie automatiquement l’application. La branche `main` conserve l’ancienne version destinée à Vercel afin de séparer les déploiements. Le développement, la compilation et le déploiement ne nécessitent ni environnement d’exécution ChatGPT ni utilitaire Sites.

## Architecture

L’application utilise React 19 et l’API App Router de Next.js 16 avec vinext et Vite. Un Worker Cloudflare sert l’application et les fichiers statiques. Cloudflare Access protège la boîte de réception privée du responsable sur D1. L’assistant public est accessible sans authentification. Seul le serveur appelle l’API Responses d’Azure.

```mermaid
flowchart TD
  G[GitHub production branch] --> B[Cloudflare Builds]
  B --> W[Worker and static assets]
  W --> D[Private D1 enquiries]
  W --> A[Azure scope check and synthesis]
  W --> E[Europe PMC abstracts]
  C[Cloudflare Access] --> W
```

Consultez le [guide de déploiement](docs/DEPLOYMENT.md) pour la configuration et la [note d’orientation sur l’IA](docs/product/ai-product-decision-20261025.md) pour le périmètre et les limites de l’assistant.

## Validation

```sh
pnpm typecheck
pnpm test
pnpm lint
pnpm build
```

Ce dépôt n’utilise pas GitHub Actions. Pour chaque pull request, Vercel compile la dernière révision et affiche le statut du commit dans la pull request, tandis que Cloudflare Workers Builds valide et déploie chaque envoi sur `cloudflare/production`. La commande `pnpm build` commence par les quatre vérifications ci-dessus et le script `scripts/validate-pr.sh` permet de les exécuter en local et de publier le statut du commit.

Les tests comparent les résultats à des valeurs de référence indépendantes pour PhenoAge et à des calculs de puissance réalisés avec SciPy. Ils couvrent la conversion des unités, les seuils des questionnaires, la classification des sources, la normalisation des résultats de recherche, les citations, le contrôle du sujet, la gestion des erreurs, les limites de saisie, les quotas anonymes et la vérification des jetons signés donnant accès à la boîte de réception.

La compilation ne permet de juger ni de la validité clinique, ni de l’accessibilité, ni de la qualité visuelle, ni de la fréquence d’affichage. Si vous modifiez l’interface, vérifiez les interactions sur ordinateur et sur mobile. Conservez le fond minéral, les textes bleu-noir, la typographie éditoriale et le vert d’origine de l’animation WebGL d’accueil. Les animations sur canevas transparent doivent se répéter en douceur, s’interrompre hors écran et respecter les préférences de réduction des mouvements, sans commandes de lecture visibles.

## Feuille de route

| Ticket | Intitulé | Objectif |
| --- | --- | --- |
| [#8](https://github.com/offflinerpsy/geromtology-ai-lab/issues/8) | Interface française des outils de recherche | Proposer les mêmes calculs et questionnaires en français. |
| [#9](https://github.com/offflinerpsy/geromtology-ai-lab/issues/9) | Publication de la sélection bibliographique sous forme de jeu de données versionné | Fournir des fichiers CSV et JSON avec leur schéma et les liens vers les sources. |
| [#10](https://github.com/offflinerpsy/geromtology-ai-lab/issues/10) | Conteneur de développement reproductible | Installer l’environnement local en une commande. |
| [#11](https://github.com/offflinerpsy/geromtology-ai-lab/issues/11) | Exports structurés pour Study Planner et Evidence Copilot | Joindre les hypothèses aux courbes de puissance et les références aux synthèses. |
| [#12](https://github.com/offflinerpsy/geromtology-ai-lab/issues/12) | Tableau de sensibilité dans Study Planner | Comparer la puissance selon la taille de l’effet, l’effectif et le taux d’abandon. |
| [#13](https://github.com/offflinerpsy/geromtology-ai-lab/issues/13) | Archivage des versions avec un DOI | Déposer les versions sur Zenodo pour permettre de citer celle qui a servi à l’étude. |
| [#21](https://github.com/offflinerpsy/geromtology-ai-lab/issues/21) | Épreuves cognitives pour la recherche | Mesurer le temps de réaction, l’empan de chiffres et l’interférence de Stroop dans le navigateur. |
| [#22](https://github.com/offflinerpsy/geromtology-ai-lab/issues/22) | Nouveaux plans d’étude | Préparer une comparaison de deux proportions, un test de corrélation, une analyse de données appariées ou une étude de non-infériorité. |
| [#23](https://github.com/offflinerpsy/geromtology-ai-lab/issues/23) | Tailles d’effet et comparaisons multiples | Convertir les tailles d’effet d’une mesure à l’autre et ajuster les valeurs de p pour les comparaisons multiples. |
| [#24](https://github.com/offflinerpsy/geromtology-ai-lab/issues/24) | Échelles et critères gériatriques publiés | Évaluer la fragilité selon les critères de Fried et calculer la charge anticholinergique selon un barème publié. |
| [#25](https://github.com/offflinerpsy/geromtology-ai-lab/issues/25) | Calculs de biologie courante | Estimer le débit de filtration glomérulaire à l’aide de l’équation publiée CKD-EPI 2021. |
| [#26](https://github.com/offflinerpsy/geromtology-ai-lab/issues/26) | Module de calcul réutilisable | Publier les calculs de PhenoAge et de Study Planner dans un module versionné que d’autres équipes pourront installer et citer. |
| [#27](https://github.com/offflinerpsy/geromtology-ai-lab/issues/27) | Tests automatisés dans le navigateur | Vérifier les calculateurs, l’export des questionnaires, la navigation au clavier et la réduction des animations sans GitHub Actions. |

## Contributions et communauté

Alex Yarosh, fondateur du projet, en assure seul la maintenance. Pour une première contribution, consultez les tickets portant les étiquettes [good first issue](https://github.com/offflinerpsy/geromtology-ai-lab/labels/good%20first%20issue) et [help wanted](https://github.com/offflinerpsy/geromtology-ai-lab/labels/help%20wanted). Lisez le [guide de contribution](CONTRIBUTING.md), les [règles du projet](AGENTS.md) et le [code de conduite](CODE_OF_CONDUCT.md). Adressez votre demande d’intégration à `cloudflare/production` en précisant ce qui change pour les utilisateurs et les vérifications effectuées.

Pour signaler une vulnérabilité, suivez la [politique de sécurité](SECURITY.md). Le [journal des modifications](CHANGELOG.md) retrace les évolutions du logiciel. Le fichier [CITATION.cff](CITATION.cff) contient les informations nécessaires pour le citer.

## Cadre de la recherche

Ces outils sont destinés à la recherche et à l’enseignement. Interprétez les résultats en tenant compte de la population de référence, des hypothèses et des incertitudes propres à la méthode. Ces outils ne permettent ni de poser un diagnostic, ni de recommander un traitement, ni de prédire combien de temps il reste à vivre à une personne. Les représentations de laboratoires sont des illustrations conceptuelles. Elles ne signifient pas qu’Atlas exploite les installations représentées.

## Licence

Le code est distribué sous [licence Apache 2.0](LICENSE). Alex Yarosh est responsable de l’identité visuelle originale du projet. Les licences des polices et les mentions relatives aux éléments de tiers restent jointes aux ressources concernées. Consultez [RIGHTS.md](RIGHTS.md).
