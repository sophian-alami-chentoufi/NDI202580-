    // js/scenarios.js

    const scenarios = [
        {
            id: "intro",
            title: "Le Parc Informatique Vieillissant",
            description: "Le support de Windows 10 arrive à sa fin. Vos 100 ordinateurs fonctionnent encore bien matériellement, mais ils ne sont pas compatibles avec Windows 11. Que faites-vous ?",
            choices: [
                {
                    label: "Acheter 100 nouveaux PC compatibles Windows 11.",
                    effects: { nird: -20, autonomie: -10, ecologie: -30, inclusivite: 0 },
                    feedback: "Aïe ! C'est un désastre écologique et financier. Du matériel fonctionnel part à la benne."
                },
                {
                    label: "Passer le parc sous Linux (ex: PrimTux ou Linux Mint).",
                    effects: { nird: +30, autonomie: +25, ecologie: +20, inclusivite: +10 },
                    feedback: "Excellent choix ! Le matériel est sauvé, vous gagnez en autonomie et les élèves découvrent un autre système."
                },
                {
                    label: "Ne rien faire et garder Windows 10 sans mises à jour.",
                    effects: { nird: -10, autonomie: 0, ecologie: 0, inclusivite: -10 },
                    feedback: "Risqué ! Vos données ne sont plus sécurisées face aux virus et attaques."
                }
            ]
        },
        {
            id: "office",
            title: "La Suite Bureautique",
            description: "L'abonnement à Microsoft Office coûte cher chaque année. Les profs ont besoin d'outils pour écrire et faire des tableaux.",
            choices: [
                {
                    label: "Renouveler l'abonnement Microsoft 365.",
                    effects: { nird: -5, autonomie: -15, ecologie: 0, inclusivite: 0 },
                    feedback: "C'est confortable, mais vous restez dépendant d'un géant du web et vos données partent aux USA."
                },
                {
                    label: "Installer LibreOffice sur tous les postes.",
                    effects: { nird: +15, autonomie: +15, ecologie: +5, inclusivite: +5 },
                    feedback: "Bravo ! Une solution libre, gratuite et pérenne qui respecte les formats ouverts."
                }
            ]
        },
        {
            id: "cloud",
            title: "Le Stockage des Données",
            description: "Les élèves et profs doivent partager des fichiers. Où les stocker ?",
            choices: [
                {
                    label: "Utiliser Google Drive (gratuit pour l'éducation).",
                    effects: { nird: -15, autonomie: -20, ecologie: -5, inclusivite: 0 },
                    feedback: "Attention : 'Si c'est gratuit, c'est vous le produit'. Vos données alimentent l'IA de Google."
                },
                {
                    label: "Mettre en place un Nextcloud hébergé localement ou chez un hébergeur éthique.",
                    effects: { nird: +20, autonomie: +20, ecologie: +5, inclusivite: +10 },
                    feedback: "Le top du NIRD ! Vous gardez la maîtrise totale de vos données (RGPD friendly)."
                }
            ]

        },
        {
            id: "maintenance",
            title: "04. Maintenance et Obsolescence",
            description: "Un lot de 50 écrans commence à montrer des signes de faiblesse. Faut-il les réparer, ou les remplacer par des écrans neufs plus performants ?",
            choices: [
                {
                    label: "Remplacer par des écrans LED neufs (efficacité énergétique).",
                    effects: { nird: -5, autonomie: -5, ecologie: -15, inclusivite: 0 },
                    feedback: "Gain en énergie, mais la production de nouveaux écrans a un coût écologique important. Matériel non réparable jeté."
                },
                {
                    label: "Mettre en place un atelier de réparation interne pour changer les condensateurs et les dalles défectueuses.",
                    effects: { nird: +25, autonomie: +20, ecologie: +15, inclusivite: +5 },
                    feedback: "Excellente initiative ! Vous allongez la vie du matériel, gagnez en compétence locale (autonomie) et réduisez votre impact carbone."
                }
            ]
        },
        {
            id: "wifi",
            title: "05. Le Réseau Énergivore",
            description: "Votre infrastructure Wi-Fi et vos switchs (qui sont vieux) tournent 24h/24, 7j/7, même la nuit et le week-end, consommant inutilement de l'énergie.",
            choices: [
                {
                    label: "Mettre en place une gestion d'alimentation programmée : coupure totale du réseau entre 20h et 7h.",
                    effects: { nird: +20, autonomie: 0, ecologie: +30, inclusivite: 0 },
                    feedback: "Victoire Écologique ! Une simple gestion logicielle permet de réduire significativement la consommation d'électricité du réseau."
                },
                {
                    label: "Remplacer tous les équipements pour des modèles 'verts' modernes (coût initial élevé).",
                    effects: { nird: -10, autonomie: -10, ecologie: +10, inclusivite: 0 },
                    feedback: "C'est mieux pour l'énergie, mais le bilan carbone de la production du nouveau matériel annule une partie du gain écologique."
                }
            ]
        },
        {
            id: "accessibilite",
            title: "06. L'Inclusivité Numérique",
            description: "Vous mettez en place de nouveaux outils. Comment assurez-vous que les élèves ayant des troubles (dyslexie, malvoyance) y aient un accès optimisé ?",
            choices: [
                {
                    label: "Proposer les réglages de base du système d'exploitation et fournir un manuel d'utilisation standard.",
                    effects: { nird: -5, autonomie: 0, ecologie: 0, inclusivite: -10 },
                    feedback: "Vos outils ne sont pas adaptés à tous. Une partie des élèves risque d'être exclue de leur usage."
                },
                {
                    label: "Installer des logiciels d'assistance spécifiques (synthèse vocale, loupe) et proposer une formation personnalisée et évolutive.",
                    effects: { nird: +20, autonomie: +10, ecologie: 0, inclusivite: +30 },
                    feedback: "Bravo ! L'inclusion est maximale. Tous les élèves, quelles que soient leurs différences, peuvent pleinement exploiter les ressources numériques."
                }
            ]
        },
        {
            id: "impression",
            title: "07. La Politique d'Impression",
            description: "L'impression est une source majeure de gaspillage de papier et de cartouches d'encre. Vous avez 10 imprimantes obsolètes et coûteuses en consommables.",
            choices: [
                {
                    label: "Remplacer les imprimantes par deux modèles multifonctions récents, réglés en noir et blanc par défaut et sans impression recto-verso.",
                    effects: { nird: +10, autonomie: 0, ecologie: +20, inclusivite: 0 },
                    feedback: "Très bon compromis ! Vous réduisez le nombre de machines (impact écologique) et la consommation de papier."
                },
                {
                    label: "Laisser les imprimantes jusqu'à la panne totale et acheter des cartouches non officielles (moins chères).",
                    effects: { nird: -10, autonomie: +5, ecologie: -10, inclusivite: 0 },
                    feedback: "Attention : les cartouches non officielles peuvent nuire à la qualité, et garder du matériel énergivore est un mauvais choix écologique."
                }
            ]
        },
        {
            id: "formation",
            title: "08. Résistance du Personnel",
            description: "Suite au passage à LibreOffice ou Linux (selon vos choix précédents), une partie du personnel enseignant se plaint du manque de formation et refuse d'utiliser les nouveaux outils.",
            choices: [
                {
                    label: "Obliger le personnel à suivre des formations intensives sur les outils libres (sans rémunération additionnelle).",
                    effects: { nird: -5, autonomie: +10, ecologie: 0, inclusivite: -15 },
                    feedback: "L'autonomie augmente, mais la résistance et le moral du personnel baissent (inclusivité faible). Une formation sans support est un échec."
                },
                {
                    label: "Mettre en place une communauté d'entraide interne et proposer des tutoriels vidéo créés par les employés les plus à l'aise (valorisation des compétences).",
                    effects: { nird: +15, autonomie: +15, ecologie: +5, inclusivite: +20 },
                    feedback: "Excellent pour l'inclusivité et l'autonomie ! Le partage de connaissances renforce la communauté et l'appropriation des outils."
                }
            ]
        },
        {
            id: "moteur_recherche",
            title: "09. Moteur de Recherche et Données",
            description: "Quel moteur de recherche recommandez-vous aux élèves pour leurs travaux, sachant que la majorité utilise Google ?",
            choices: [
                {
                    label: "Continuer à utiliser Google par défaut pour la familiarité et la rapidité.",
                    effects: { nird: -10, autonomie: -10, ecologie: 0, inclusivite: 0 },
                    feedback: "Vous renforcez la dépendance à une entreprise qui utilise les données de vos élèves pour son profit."
                },
                {
                    label: "Installer Qwant ou Ecosia par défaut sur tous les postes.",
                    effects: { nird: +15, autonomie: +5, ecologie: +15, inclusivite: 0 },
                    feedback: "Bonne initiative ! Les requêtes sont plus respectueuses de la vie privée (Qwant) ou financent des projets écologiques (Ecosia)."
                }
            ]
        },
        {
            id: "achat_materiel",
            title: "10. Sourcing et Durabilité",
            description: "Vous devez acheter 20 nouveaux ordinateurs portables. Comment vous assurez-vous de leur durabilité et de l'éthique de leur fabrication ?",
            choices: [
                {
                    label: "Acheter le modèle le moins cher et le plus récent chez un fournisseur classique.",
                    effects: { nird: -15, autonomie: -15, ecologie: -10, inclusivite: 0 },
                    feedback: "Danger ! Matériel difficilement réparable, conditions de fabrication obscures et cycle de vie court."
                },
                {
                    label: "Privilégier l'achat de matériel reconditionné localement, ou opter pour des marques éthiques et facilement réparables (comme Fairphone, si possible).",
                    effects: { nird: +25, autonomie: +20, ecologie: +20, inclusivite: +5 },
                    feedback: "C'est l'excellence du NIRD ! Vous favorisez l'économie circulaire, la réparation (autonomie) et réduisez l'impact écologique du neuf."
                }
            ]
        },
        {
            id: "privacy",
            title: "11. Politique de Collecte de Données",
            description: "Le département d'analyse veut installer un outil pour suivre le temps passé par les élèves sur chaque application, afin d'optimiser l'enseignement.",
            choices: [
                {
                    label: "Installer l'outil sans en informer spécifiquement les élèves et parents, pour obtenir des données 'naturelles'.",
                    effects: { nird: -20, autonomie: 0, ecologie: 0, inclusivite: -20 },
                    feedback: "Violation du RGPD ! Le manque de transparence et la collecte intrusive de données détruisent la confiance et la sécurité numérique."
                },
                {
                    label: "Refuser la collecte individuelle. Utiliser uniquement des données agrégées et anonymes, et obtenir le consentement explicite.",
                    effects: { nird: +30, autonomie: +5, ecologie: 0, inclusivite: +25 },
                    feedback: "Priorité à la vie privée ! Vous respectez les droits numériques de vos élèves et vous leur enseignez la valeur de leurs données."
                }
            ]
        },
        {
            id: "hebergement_serveur",
            title: "12. Hébergement des Applications",
            description: "Vous développez une application interne pour la gestion des notes et des emplois du temps. Où héberger cette application ?",
            choices: [
                {
                    label: "Utiliser un serveur cloud mutualisé chez un grand hébergeur (Amazon AWS, Azure, OVH).",
                    effects: { nird: -10, autonomie: -10, ecologie: -5, inclusivite: 0 },
                    feedback: "Dépendance à un acteur externe et impact environnemental important (grandes fermes de serveurs)."
                },
                {
                    label: "Héberger l'application sur un serveur local, peu énergivore, et géré par vos équipes.",
                    effects: { nird: +20, autonomie: +25, ecologie: +10, inclusivite: 0 },
                    feedback: "Très bonne maîtrise ! L'autonomie est maximale et vous réduisez l'impact écologique du transport des données et des serveurs distants."
                }
            ]
        },
        {
            id: "developpement_interne",
            title: "13. Audit Logiciel et FOSS",
            description: "Une grande partie de vos outils spécialisés sont sous licence propriétaire, ce qui vous empêche de les modifier ou de les auditer (risque de 'backdoor').",
            choices: [
                {
                    label: "Continuer avec les logiciels propriétaires, en acceptant les risques de sécurité (backdoors) et les coûts de licence.",
                    effects: { nird: -15, autonomie: -20, ecologie: 0, inclusivite: 0 },
                    feedback: "Gros risque en termes de sécurité et d'autonomie. Vous ne pouvez ni vérifier, ni modifier, ni pérenniser vos outils."
                },
                {
                    label: "Lancer un plan de migration vers des solutions logicielles libres (FOSS), même si cela demande une formation et un effort d'adaptation initial.",
                    effects: { nird: +30, autonomie: +30, ecologie: 0, inclusivite: +10 },
                    feedback: "Choix héroïque ! Le FOSS garantit la sécurité (audit public), l'autonomie et favorise la collaboration numérique."
                }
            ]
        },
        {
            id: "dechet_electronique",
            title: "14. Gestion des Déchets Électroniques",
            description: "Vous avez un stock d'anciens claviers, souris, et câbles qui ne sont plus utilisables. Comment vous en débarrassez-vous de manière responsable ?",
            choices: [
                {
                    label: "Les confier à un service de recyclage certifié par un grand acteur national (filière classique D3E).",
                    effects: { nird: +10, autonomie: 0, ecologie: +10, inclusivite: 0 },
                    feedback: "C'est légal et écologique. Le matériel est démantelé selon les normes."
                },
                {
                    label: "Donner les équipements à une association locale d'insertion et de réparation (Emmaüs Connect, Les Ateliers du Bocage), pour reconditionnement et réemploi.",
                    effects: { nird: +20, autonomie: +5, ecologie: +20, inclusivite: +15 },
                    feedback: "L'excellence ! Vous favorisez l'économie circulaire (réemploi) et contribuez à l'inclusion en fournissant du matériel reconditionné à bas coût."
                }
            ]
        },
        {
            id: "fracture_numerique",
            title: "15. Lutte contre la Fracture Numérique",
            description: "Plusieurs élèves de votre établissement n'ont pas d'ordinateur ou de connexion Internet à la maison, impactant leur travail scolaire.",
            choices: [
                {
                    label: "Mettre en place un service de prêt de matériel (issu de la filière de réemploi) et négocier des accès internet subventionnés.",
                    effects: { nird: +25, autonomie: +10, ecologie: +10, inclusivite: +30 },
                    feedback: "Très haute Inclusivité ! Vous agissez directement pour combler le fossé numérique et utilisez du matériel reconditionné (écologie)."
                },
                {
                    label: "Mettre les ressources scolaires en ligne et laisser les élèves gérer leur accès (responsabilité des familles).",
                    effects: { nird: -10, autonomie: 0, ecologie: 0, inclusivite: -25 },
                    feedback: "Vous créez une barrière d'accès invisible pour les familles les plus précaires, renforçant la fracture numérique."
                }
            ]
        }

    ];


