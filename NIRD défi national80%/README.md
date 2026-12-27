NIRD Résistance – Simulation de transition numérique responsable
1. Présentation générale

NIRD Résistance est une application Web interactive qui met l’utilisateur dans la peau d’un établissement scolaire engagé dans une transition vers un Numérique Inclusif, Responsable et Durable (NIRD).
L’outil prend la forme d’une simulation de gestion simplifiée : l’utilisateur prend des décisions numériques concrètes et en observe les impacts sur plusieurs indicateurs (autonomie, écologie, dépendance aux grandes entreprises du numérique, inclusivité).

L’application a été conçue dans le cadre de la Nuit de l’Info 2025 et s’inscrit dans l’esprit de “village résistant” mis en avant par la démarche NIRD.
2. Objectifs pédagogiques

Le projet vise à :

    Sensibiliser les élèves, enseignants, personnels et familles aux enjeux d’un numérique :

        moins dépendant des grandes plateformes et éditeurs propriétaires ;

        plus sobre en ressources matérielles et énergétiques ;

        plus respectueux des données et des personnes.

    Illustrer, par des exemples concrets, comment un établissement peut :

        prolonger la durée de vie de son matériel ;

        migrer progressivement vers des logiciels libres ;

        reprendre la maîtrise de ses données et de ses choix technologiques.

    Proposer un support d’animation pour des séances pédagogiques (cours, ateliers, réunions de sensibilisation).

L’application peut être utilisée en autonomie par un élève, ou comme support de discussion guidée par un adulte (enseignant, référent numérique, collectivité).
3. Principe de la simulation

L’utilisateur explore une représentation simplifiée d’un établissement scolaire (par exemple : salle informatique, CDI, administration, salle des professeurs, vie scolaire).
Dans chaque zone, il est confronté à des situations inspirées de cas réels et doit choisir entre plusieurs options.
Exemple de situation – Salle informatique

Contexte :

    Le parc informatique est majoritairement sous Windows 10, le support touche à sa fin, et le budget est contraint.

Choix possibles (exemples) :

    Continuer avec des machines neuves et des licences propriétaires récentes.

    Réemployer le matériel existant en installant une distribution Linux﻿

    libre.

    Mettre en place une phase de transition avec une partie du parc sous logiciels libres, accompagnée de formation des équipes.

Chaque décision modifie plusieurs indicateurs :

    niveau global d’alignement avec la démarche NIRD ;

    autonomie numérique de l’établissement ;

    impact environnemental (obsolescence, consommation de ressources, mutualisation) ;

    inclusivité et accessibilité des solutions retenues.

Ces indicateurs sont visualisés sous forme de jauges ou de pictogrammes pour permettre une compréhension immédiate.
4. Progression et paliers NIRD

La simulation est structurée en paliers de maturité NIRD, qui rendent visible le chemin parcouru par l’établissement.

Exemples de paliers (indicatifs) :

    Débutant numérique﻿

: forte dépendance à un petit nombre d’éditeurs, peu ou pas de réemploi.

Apprenti résistant﻿

: premières expérimentations de logiciels libres, premiers dispositifs de réemploi.

Établissement NIRD﻿

: stratégie globale alignée avec les principes NIRD, outils libres majoritaires, attention portée à la souveraineté des données.

Village gaulois légendaire﻿

: établissement exemplaire, capable de partager ses pratiques et d’inspirer d’autres structures.

Le passage d’un palier à l’autre dépend de la combinaison des décisions prises (et non d’un unique “bon choix”), afin de refléter la dimension progressive et systémique de la démarche NIRD.
5. Événements et aléas du numérique

Pour refléter la réalité des politiques numériques, la simulation intègre des événements déclenchés au fil de la partie :

Exemples d’événements :

    Fin anticipée du support d’un système ou d’un logiciel largement utilisé.

    Hausse importante des coûts de licences ou de services cloud.

    Signalement d’un problème de protection des données par un parent ou un personnel.

    Nouvelle exigence réglementaire ou politique publique en matière de sobriété ou de souveraineté numérique.

Chaque événement propose plusieurs réponses possibles, chacune ayant des effets distincts sur les indicateurs NIRD et sur la trajectoire de l’établissement.
L’objectif est de montrer que les décisions numériques sont souvent prises dans un contexte de contraintes, d’urgences et de négociations.
6. Dimension explicative et ressources

Après chaque choix significatif, une explication courte est affichée, afin de :

    situer la décision par rapport aux principes NIRD (inclusivité, responsabilité, durabilité) ;

    mettre en évidence les compromis (ex. coût à court terme vs autonomie à long terme) ;

    proposer, lorsque c’est pertinent, des pistes d’actions ou de ressources complémentaires.

Ces explications peuvent être utilisées comme points de départ pour :

    un débat en classe ;

    un travail de recherche sur les alternatives logicielles ou matérielles ;

    une réflexion plus large sur la stratégie numérique d’un établissement.

7. Mode “Défi” et bilan de partie

L’application propose un mode de jeu court spécialement adapté à une utilisation en atelier ou en démonstration (par exemple pendant la Nuit de l’Info) :

    nombre de décisions limité ;

    objectif chiffré à atteindre (niveau NIRD minimal, réduction de la dépendance, etc.).

En fin de partie, un bilan synthétique est présenté, comprenant notamment :

    le niveau NIRD atteint ;

    les principaux points forts de la démarche simulée (ex. réemploi, migration progressive, choix d’hébergement) ;

    les axes d’amélioration possibles ;

    un titre ou “profil” symbolique correspondant au parcours (par exemple, Gaulois du libre﻿

, Gardien des données﻿

    , etc.), dans un ton volontairement ludique mais non caricatural.

Ce bilan peut servir de support pour comparer différentes stratégies et discuter collectivement des choix effectués.
8. Choix techniques

L’application repose sur un front-end Web statique, afin de faciliter le déploiement, la réutilisation et l’hébergement sur des solutions sobres :

    Technologies : HTML, CSS, JavaScript (sans framework lourd, pour limiter la complexité et la consommation de ressources).

    Architecture :

        une page d’accueil (index.html) qui introduit la démarche et lance la simulation ;

        une feuille de style principale (css/styles.css) définissant l’identité graphique du projet ;

        plusieurs modules JavaScript (js/) :

            gestion de l’état du jeu (scores, décisions, paliers NIRD) ;

            description des scénarios et événements sous forme de données (objets ou fichiers JSON) ;

            affichage de l’interface (zones de l’établissement, indicateurs, écrans de bilan).

    Persistance locale : les éventuelles sauvegardes de partie ou préférences utilisateur peuvent être gérées via le stockage local du navigateur (localStorage), sans serveur ni base de données.

Ce choix technique permet un déploiement simple (hébergement de fichiers statiques) et une maintenance facilitée, tout en restant aligné avec une logique de sobriété et de modularité.
9. Licence et réutilisation

Le projet est distribué sous licence libre (à préciser : par exemple MIT ou GPL, selon les besoins et recommandations), afin de :

    permettre la réutilisation, l’adaptation et la diffusion de l’application dans d’autres établissements scolaires ;

    encourager les contributions (amélioration des scénarios, ajout de nouveaux contextes, localisation, etc.) ;

    s’inscrire dans la philosophie de partage et de communs numériques portée par la démarche NIRD.

L’ensemble des ressources utilisées (polices, icônes, illustrations) sont choisies parmi des contenus libres de droits ou créés par l’équipe projet, afin de respecter les contraintes de la Nuit de l’Info et les principes de responsabilité numérique.