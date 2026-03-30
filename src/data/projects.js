export const projects = [
  {
    id: "adventureworks-dwh",
    title: "AdventureWorks DWH",
    subtitle: "Pipeline ETL End-to-End & Data Warehouse",
    shortDescription:
      "Transformation d'une base transactionnelle de 70+ tables en un entrepôt décisionnel en étoile, orchestré par Apache Airflow. Dashboard analytique Power BI & Streamlit.",
    problemStatement:
      "Adventure Works Cycles, fabricant et distributeur de vélos, disposait d'une base OLTP de plus de 70 tables non optimisée pour l'analyse. Les équipes métier ne pouvaient pas répondre rapidement aux questions stratégiques sur les ventes, la performance produit ou la rentabilité par territoire.",
    solution:
      "Conception et implémentation d'un pipeline ETL complet qui extrait les données depuis 7 vues SQL Server, les valide avec un système de quarantaine, les transforme en schéma en étoile (2 tables de faits, 6 dimensions), et les charge avec une logique SCD Type 2 pour le suivi historique.",
    impact: [
      "121 317 lignes de faits traitées avec intégrité référentielle garantie",
      "Pipeline automatisé via Airflow (exécution quotidienne à 6h00 UTC)",
      "34 tests unitaires couvrant validation, transformation et chargement",
      "Dashboard analytique 3 pages répondant à 5 axes métier",
    ],
    dataSource: "AdventureWorks2019 — Base de données exemple Microsoft SQL Server (OLTP)",
    steps: [
      {
        name: "Extraction",
        description:
          "Lecture de 7 vues SQL Server créées dans la base source. Chaque vue isole les données nécessaires pour une dimension ou une table de faits.",
      },
      {
        name: "Validation",
        description:
          "Contrôle des colonnes obligatoires, conversion des dates, dédoublonnage sur clés métier. Les lignes invalides sont mises en quarantaine dans des fichiers CSV horodatés.",
      },
      {
        name: "Transformation",
        description:
          "Construction du schéma en étoile : DimDate générée en Python, lookups de clés de substitution via merge pandas, fillna pour les valeurs manquantes acceptables.",
      },
      {
        name: "Chargement",
        description:
          "Stratégies différenciées : INSERT statique pour les dimensions fixes, SCD Type 2 pour le suivi historique (produits, clients, vendeurs), INSERT incrémentiel + UPDATE via table temporaire pour les faits.",
      },
    ],
    techStack: [
      "Python 3.11",
      "pandas",
      "SQL Server 2019",
      "SQLAlchemy",
      "Apache Airflow 2.x",
      "Docker / WSL2",
      "pytest",
      "Power BI",
      "Streamlit",
    ],
    insights: [
      "48% des clients n'ont pas d'adresse renseignée → décision de conserver avec fillna 'Unknown' plutôt que de rejeter",
      "29 161 lignes avec marge négative identifiées et documentées — donnée métier valide (promotions agressives)",
      "Les commandes en ligne n'ont pas de salesperson_id → NULL conservé comme information métier, pas comme erreur",
    ],
    metrics: [
      { label: "Tables source", value: "70+" },
      { label: "Lignes de faits", value: "121K" },
      { label: "Dimensions", value: "6" },
      { label: "Tests unitaires", value: "34" },
    ],
    githubUrl: "https://github.com/AstreetM/adventureworks-dwh",
    dashboardUrl: "https://adventureworks-dashboard.streamlit.app/",
    tags: ["ETL", "Star Schema", "SCD2", "Airflow", "Python", "Power BI"],
    color: "#586643",
    previewImage: "/ExecutiveSummary.png",
    dashboardImages: [
      { src: "/ExecutiveSummary.png", title: "Executive Summary", description: "KPIs globaux, évolution du CA, performance par territoire et répartition online/offline" },
      { src: "/AnalyseProduitClient.png", title: "Produits & Clients", description: "Top 10 produits, quantités par catégorie, top clients et analyse CA vs Marge" },
      { src: "/TerritoireOperations.png", title: "Territoire & Opérations", description: "Croissance YoY, CA par continent, délais d'expédition et taux de commandes en ligne" },
    ],
    architectureDiagram: `AdventureWorks2019 (OLTP, 70+ tables)
    │
    │  7 vues SQL (couche d'extraction)
    ▼
Pipeline ETL (Python)
┌─────────────┐
│  extract.py │ → lecture des 7 vues
│ validate.py │ → contrôle qualité + quarantaine
│transform.py │ → schéma en étoile + clés de substitution
│    load.py  │ → SCD2, chargements incrémentiels
└─────────────┘
    │
    ▼
AdventureWorksDWH (Schéma en étoile)
    │
    ├──→ Power BI (Dashboard 3 pages)
    └──→ Streamlit (Dashboard interactif live)
    │
    ▼
Apache Airflow (orchestration quotidienne)`,
    designDecisions: [
      {
        question: "Pourquoi SCD Type 2 sur 3 dimensions ?",
        answer:
          "Les produits changent de prix et de catégorie, les clients changent d'adresse, les vendeurs changent de territoire. Le SCD2 permet d'analyser les ventes selon le contexte historique exact au moment de chaque transaction.",
      },
      {
        question: "Pourquoi séparer FactSales et FactSalesHeader ?",
        answer:
          "FactSales capture le grain le plus fin (1 ligne par ligne de commande) pour l'analyse produit. FactSalesHeader capture le niveau commande pour l'analyse des totaux, frais de port et délais de livraison.",
      },
      {
        question: "Pourquoi une table temporaire pour les UPDATE ?",
        answer:
          "Un UPDATE ligne par ligne en Python causerait N aller-retours vers SQL Server. La stratégie table temporaire + UPDATE JOIN réduit cela à une seule requête, quelle que soit la volumétrie.",
      },
    ],
  },
  {
    id: "superstore-dwh",
    title: "Global Superstore DWH",
    subtitle: "Pipeline ETL Production-Ready & Orchestration Avancée",
    shortDescription:
      "Pipeline ETL de niveau production avec 4 DAGs Airflow, validation enterprise et Data Warehouse en étoile pour un retailer mondial.",
    problemStatement:
      "Un retailer mondial disposait de données de ventes brutes (51 290 transactions) dans un fichier CSV unique. Sans structure analytique, il était impossible de répondre aux questions sur la performance par marché, l'impact des remises sur la rentabilité, ou la contribution des segments clients.",
    solution:
      "Construction d'un Data Warehouse en étoile avec un pipeline ETL robuste incluant une couche de validation enterprise (auto-correction, quarantaine, rapport d'anomalies), un chargement SCD2 intelligent, et une orchestration Airflow avec 4 DAGs spécialisés.",
    impact: [
      "51 290 transactions nettoyées et structurées en schéma décisionnel",
      "4 DAGs Airflow : ETL quotidien, contrôle qualité, reporting automatisé, maintenance hebdomadaire",
      "Détection automatique des anomalies : clés orphelines, marges aberrantes, volumétrie anormale",
      "Architecture production-ready avec archivage SCD2 et purge automatique des fichiers rejetés",
    ],
    dataSource: "Global Superstore Dataset — Kaggle (51 290 lignes, données de ventes retail mondiales)",
    steps: [
      {
        name: "Extraction & Validation",
        description:
          "Lecture du CSV avec pipeline de validation enterprise : normalisation des noms de colonnes, correction automatique des formats de dates (7 formats supportés), nettoyage des symboles monétaires, dédoublonnage et quarantaine des lignes invalides.",
      },
      {
        name: "Transformation",
        description:
          "Construction de 4 dimensions (Customer SCD2, Product SCD2, Shipping statique, Date incrémentale) et 1 table de faits. Calcul de la marge dérivée (profit/sales). Dédoublonnage sur clé métier pour éviter l'explosion SCD2.",
      },
      {
        name: "Chargement",
        description:
          "Upsert SCD2 pour Customer et Product avec détection de changement sur colonnes métier uniquement. Upsert intelligent FactSales via clé composite (order_id + product_key) avec stratégie table temporaire pour les mises à jour bulk.",
      },
      {
        name: "Orchestration",
        description:
          "4 DAGs Airflow : ETL principal (02h00), contrôles qualité avec intégrité référentielle (04h00), rapport quotidien avec détection d'anomalies (06h00), nettoyage hebdomadaire avec archivage SCD2 et UPDATE STATISTICS.",
      },
    ],
    techStack: [
      "Python 3.12",
      "pandas 2.x",
      "SQL Server 2022",
      "SQLAlchemy",
      "Apache Airflow 2.9.1",
      "Docker Compose",
      "WSL2 + Ubuntu",
    ],
    insights: [
      "La validation multi-formats de dates (7 formats) a récupéré 100% des dates sans perte — critique pour un dataset international",
      "La stratégie de détection de changement compare uniquement les colonnes métier, évitant les faux positifs liés aux métadonnées SCD2",
      "L'upsert FactSales ne charge jamais la table complète en mémoire — seules les clés composites sont lues pour le diff",
    ],
    metrics: [
      { label: "Transactions", value: "51K" },
      { label: "DAGs Airflow", value: "4" },
      { label: "Formats date", value: "7" },
      { label: "Taux rejet", value: "<0.01%" },
    ],
    githubUrl: "https://github.com/AstreetM/superstore-dwh",
    tags: ["ETL", "Star Schema", "SCD2", "Airflow", "Docker", "Data Quality"],
    color: "#455234",
    architectureDiagram: `superstore.csv (51 290 lignes)
    │
    ▼
Extraction & Validation Enterprise
┌──────────────────────────────────┐
│ • Normalisation colonnes          │
│ • Auto-correction dates (7 fmt)  │
│ • Nettoyage numériques ($,€,£)   │
│ • Quarantaine → rejected/*.csv   │
└──────────────────────────────────┘
    │
    ▼
Transformation → Star Schema
    │
    ▼
SQL Server DWH (SuperstoreDW)
    │
    ▼
Apache Airflow (4 DAGs)
├── ETL quotidien (02h00)
├── Contrôle qualité (04h00)
├── Rapport quotidien (06h00)
└── Maintenance (dimanche 03h00)`,
    designDecisions: [
      {
        question: "Pourquoi 4 DAGs séparés au lieu d'un seul ?",
        answer:
          "La séparation permet de relancer un contrôle qualité sans relancer l'ETL, de monitorer indépendamment chaque responsabilité, et de planifier la maintenance sans impacter les opérations quotidiennes.",
      },
      {
        question: "Pourquoi une clé composite (order_id, product_key) ?",
        answer:
          "Le dataset source a une ligne par produit commandé. Utiliser seulement order_id comme clé causerait des pertes de données et des échecs de détection de doublons.",
      },
      {
        question: "Pourquoi valider AVANT transformer ?",
        answer:
          "Transformer des données invalides produirait des clés de substitution corrompues (customer_key NULL → violation FK en base). La validation en amont garantit l'intégrité du pipeline.",
      },
    ],
  },
];