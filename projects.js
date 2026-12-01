/* TOUTES les données des projets et compétences SISR (Référentiel officiel E5) */
const SKL = {
  "B1.1": "Gérer le patrimoine informatique",
  "B1.2": "Répondre aux incidents et aux demandes d'assistance et d'évolution",
  "B1.3": "Développer la présence en ligne de l'organisation",
  "B1.4": "Travailler en mode projet",
  "B1.5": "Mettre à disposition des utilisateurs un service informatique",
  "B1.6": "Organiser son développement professionnel",
};

const P = [
  {
    id: "infra",
    cat: ["sys", "net", "sec"],
    tag: "Infrastructure & Sécurité",
    title: "Infrastructure Réseau & Active Directory",
    short:
      "Architecture segmentée (VLANs/DMZ), pare-feu pfSense, annuaire AD, durcissement GPO/LAPS et accès VPN.",
    stack: "Cisco · VMware · Hyper-V · pfSense · Windows Server · OpenVPN",
    skills: ["B1.1", "B1.2", "B1.4", "B1.5"],
    e5Context: "formation",
    e5Period: "2025 – 2026",
    intro:
      "Conception et déploiement du socle d'infrastructure d'une entreprise : segmentation réseau, filtrage périmétrique, gestion centralisée des identités sous Active Directory, durcissement des postes clients et accès distant chiffré.",
    goal: "Construire un réseau d'entreprise cloisonné, administrable de manière centralisée et protégé contre les mouvements latéraux.",
    env: "Hyperviseurs VMware & Hyper-V, équipements Cisco Packet Tracer, pare-feu pfSense, contrôleur de domaine Windows Server 2022, postes clients Windows 10/11.",
    concepts: [
      [
        "VLAN",
        "Réseau local virtuel : sépare logiquement des machines sur un même switch pour limiter la propagation d'une attaque.",
      ],
      [
        "DMZ",
        "Zone tampon qui héberge les serveurs exposés à Internet, isolée du réseau interne.",
      ],
      [
        "Router-on-a-stick",
        "Un seul lien trunk entre switch et routeur/pare-feu qui porte tous les VLANs, avec routage inter-VLAN par sous-interfaces.",
      ],
      [
        "Liste blanche",
        "Politique du « tout est interdit sauf ce qui est explicitement autorisé » appliquée aux règles du pare-feu.",
      ],
      [
        "GPO",
        "Stratégies de groupe Active Directory qui appliquent une configuration de sécurité à tous les postes du domaine.",
      ],
      [
        "LAPS",
        "Génère un mot de passe administrateur local unique par poste, stocké dans l'AD et renouvelé automatiquement.",
      ],
    ],
    steps: [
      [
        "Topologie et plan d'adressage",
        "Segmentation en trois VLANs (DMZ, LAN serveurs, LAN clients) avec routage inter-VLAN en router-on-a-stick. La DMZ isole les serveurs exposés des données internes. Chaque zone reçoit son propre sous-réseau pour faciliter le filtrage.",
      ],
      [
        "Pare-feu pfSense",
        "Création des interfaces par VLAN et des règles de filtrage en liste blanche : seul le trafic nécessaire est autorisé entre zones. Chaque règle est ordonnée et documentée.",
      ],
      [
        "Active Directory & DNS",
        "Promotion du contrôleur de domaine AD DS, installation du DNS, création de l'arborescence d'OU et des utilisateurs, puis jonction des postes au domaine.",
      ],
      [
        "Hardening : GPO et LAPS",
        "GPO restrictives (blocage des périphériques USB) et Microsoft LAPS : un mot de passe administrateur local différent sur chaque poste, ce qui empêche le mouvement latéral en cas de compromission.",
      ],
      [
        "Accès distant OpenVPN",
        "Serveur OpenVPN sur pfSense pour un accès distant chiffré aux ressources internes, avec authentification des utilisateurs.",
      ],
    ],
    imgs: [
      [0, "image/11.png", "Topologie du réseau (Packet Tracer)"],
      [1, "image/2.png", "Console pfSense — Vue d'ensemble des interfaces"],
      [
        1,
        "image/5.png",
        "Configuration du VLAN ID sur la carte réseau virtuelle",
      ],
      [
        1,
        "image/7.png",
        "Tableau de bord pfSense (Statistiques et statut système)",
      ],
      [1, "image/10.png", "Règles de filtrage pare-feu pfSense (Clients)"],
      [
        2,
        "image/4.png",
        "Configuration et sélection d'installation Microsoft Server 2022",
      ],
      [
        2,
        "image/1.png",
        "Utilisateurs et ordinateurs Active Directory (OU et PCs)",
      ],
      [
        2,
        "image/6.png",
        "Écran de connexion au domaine PROJET\\Administrateur",
      ],
      [2, "image/12.png", "Jonction de la station au domaine PROJET.AD"],
      [
        3,
        "image/8.png",
        "Attribut LAPS (ms-Mcs-AdmPwd) dans l'Active Directory",
      ],
      [4, "image/14.png", "Configuration du serveur OpenVPN sur pfSense"],
    ],
    pbs: [
      [
        "Routage inter-VLAN bloqué par défaut",
        "Ajout explicite des règles de passage sur chaque interface VLAN dans pfSense et vérification de la passerelle par défaut des clients.",
      ],
    ],
    result: [
      "Réseau segmenté en trois zones isolées et filtrées en liste blanche.",
      "Domaine Active Directory opérationnel avec postes durcis (GPO et rotation LAPS).",
      "Télétravail sécurisé opérationnel via tunnel OpenVPN.",
    ],
    recos: [
      "Documenter chaque règle de pare-feu et la tenir à jour.",
      "Appliquer le principe du moindre privilège sur les comptes d'administration.",
      "Limiter et tracer les accès administrateur (LAPS, VPN).",
    ],
  },
  {
    id: "glpi",
    cat: ["sys"],
    tag: "Patrimoine & ITSM",
    title: "Gestion de parc, Dossier d'inventaire & GLPI",
    short:
      "Recensement complet du parc informatique (dossier d'inventaire), agent de remontée automatique et gestion des tickets sous GLPI 11.",
    stack: "GLPI 11 · GLPI Agent · Apache · MariaDB · Linux · Inventaire",
    skills: ["B1.1", "B1.2", "B1.4", "B1.5"],
    e5Context: "pro",
    e5Period: "2025 – 2026",
    intro:
      "Constitution d'un dossier d'inventaire complet du patrimoine informatique et déploiement d'un centre de services GLPI 11 : recensement matériel et logiciel, suivi du cycle de vie des actifs et traitement des incidents de la déclaration à la clôture.",
    goal: "Disposer d'un référentiel fiable du parc informatique (dossier d'inventaire) et structurer le support utilisateurs avec traçabilité complète des tickets.",
    env: "Serveur Linux (VMware / VirtualBox) avec pile LAMP (Apache, MariaDB, PHP), GLPI 11, agents d'inventaire sur postes Windows et Linux.",
    concepts: [
      [
        "Dossier d'inventaire",
        "Cartographie exhaustive des actifs matériels, logiciels, licences, adresses IP et affectations utilisateurs du SI.",
      ],
      [
        "ITSM",
        "Gestion des services informatiques : processus qui organisent le support rendu aux utilisateurs.",
      ],
      [
        "Ticket",
        "Fiche qui trace une demande ou un incident : demandeur, catégorie, priorité, suivi et solution.",
      ],
      [
        "Agent d'inventaire",
        "Service installé sur les postes qui remonte automatiquement la configuration matérielle et logicielle vers GLPI.",
      ],
      [
        "Profil",
        "Jeu de droits : utilisateur (self-service), technicien, administrateur.",
      ],
    ],
    steps: [
      [
        "Déploiement du serveur GLPI 11",
        "Installation de la pile LAMP (Apache, MariaDB, PHP) sous Linux, création de la base de données et configuration du VirtualHost sécurisé.",
      ],
      [
        "Dossier d'inventaire & Recensement du parc",
        "Structuration des entités, lieux et catégories d'actifs. Déploiement des agents GLPI pour remonter automatiquement postes, serveurs, OS, numéros de série, licences et suivi des garanties.",
      ],
      [
        "Côté technicien (Gestion des incidents)",
        "Tableau de bord et traitement des incidents : prise en charge du ticket, qualification (urgence/impact), liaison avec le matériel inventorié, échange et clôture.",
        null,
      ],
      [
        "Côté utilisateur (Portail Self-Service)",
        "Ouverture d'une demande d'assistance via le catalogue de services et suivi en temps réel de l'état d'avancement.",
        null,
      ],
    ],
    imgs: [
      [
        2,
        "image/glpi_tech_tickets.png",
        "Dashboard Technicien — File d'attente, parc et tri par priorité",
      ],
      [
        2,
        "image/glpi_tech_detail.png",
        "Prise en charge et résolution d'un ticket par l'équipe support",
      ],
      [
        3,
        "image/glpi_user_home.png",
        "Portail d'accueil Self-Service (Vue Utilisateur)",
      ],
      [
        3,
        "image/glpi_user_tickets.png",
        "Suivi des tickets et statuts en temps réel côté demandeur",
      ],
    ],
    result: [
      "Dossier d'inventaire complet et actualisé automatiquement par les agents.",
      "Centre de services (Helpdesk) 100 % opérationnel avec séparation stricte des rôles.",
      "Traçabilité intégrale des incidents liés aux équipements du parc.",
    ],
    recos: [
      "Maintenir l'inventaire à jour lors de chaque entrée ou sortie de matériel.",
      "Séparer rigoureusement les profils utilisateurs et techniciens.",
      "Définir des catégories et des niveaux d'impact clairs pour prioriser les demandes.",
    ],
  },
  {
    id: "stockage",
    cat: ["sys", "sec"],
    tag: "Stockage, Chiffrement & PRA",
    title: "Stockage RAID HPE ProLiant, Chiffrement LUKS & PRA",
    short:
      "Configuration RAID matérielle sur serveur HPE, chiffrement de disques Linux (LUKS) et sauvegarde/restauration Veeam.",
    stack: "HPE ProLiant · RAID · Linux · LUKS · cryptsetup · Veeam",
    skills: ["B1.1", "B1.5"],
    e5Context: "formation",
    e5Period: "2025 – 2026",
    intro:
      "Maîtrise complète de la chaîne de disponibilité et de confidentialité des données : création de grappes RAID matérielles sur serveur HPE ProLiant, chiffrement de volumes Linux au repos avec LUKS et validation d'un Plan de Reprise d'Activité avec Veeam.",
    goal: "Garantir à la fois la tolérance aux pannes matérielles (RAID), la confidentialité des données sensibles (LUKS) et la continuité d'activité après sinistre (Veeam).",
    env: "Serveur physique HPE ProLiant (BIOS System Utilities), machines virtuelles Linux (VMware / VirtualBox), Veeam Agent.",
    table: [
      ["Niveau", "Disques min.", "Capacité utile", "Tolérance", "Usage"],
      ["RAID 0", "2", "100 %", "Aucune", "Performance pure"],
      ["RAID 1", "2", "50 %", "1 disque", "Miroir, système"],
      [
        "RAID 5",
        "3",
        "n − 1 disque",
        "1 disque",
        "Compromis capacité/sécurité",
      ],
      ["RAID 10", "4", "50 %", "1 par miroir", "Performance et sécurité"],
    ],
    concepts: [
      [
        "Volume logique RAID",
        "Ensemble de disques physiques présenté au système comme un seul disque avec redondance ou parité.",
      ],
      [
        "LUKS / dm-crypt",
        "Standard Linux de chiffrement de disque par bloc : rend les données illisibles en cas de vol physique.",
      ],
      [
        "Mapper (/dev/mapper)",
        "Périphérique virtuel déchiffré monté par le noyau Linux après saisie de la phrase de passe.",
      ],
      [
        "PRA & Hot Restore",
        "Plan de Reprise d'Activité permettant de restaurer une machine ou un volume à chaud après incident.",
      ],
    ],
    steps: [
      [
        "Configuration RAID sur HPE ProLiant",
        "Accès aux System Utilities au démarrage (F9) puis au menu System Configuration. Sélection des disques physiques et création du volume logique selon le niveau de tolérance requis.",
      ],
      [
        "Partitionnement & Chiffrement LUKS sous Linux",
        "Création d'une partition avec fdisk, sauvegarde préalable des données, initialisation du conteneur chiffré LUKS et ouverture dans /dev/mapper.",
        "lsblk\nsudo fdisk /dev/sdb      # n, p, 1, Entrée, Entrée, w\nsudo cryptsetup luksFormat /dev/sdb1\nsudo cryptsetup luksOpen /dev/sdb1 mon_luks\nsudo mkfs.ext4 /dev/mapper/mon_luks",
      ],
      [
        "Montage, restauration et verrouillage LUKS",
        "Montage du système de fichiers ext4 déchiffré, copie des données protégées, puis démontage et fermeture propre du volume.",
        "sudo mount /dev/mapper/mon_luks /mnt/disque_TP\nsudo cp -a /tmp/* /mnt/disque_TP/\nsudo umount /mnt/disque_TP\nsudo cryptsetup luksClose mon_luks",
      ],
      [
        "Sauvegarde et test de restauration Veeam",
        "Exécution des sauvegardes système via Veeam et test de restauration pour valider le Plan de Reprise d'Activité.",
      ],
    ],
    imgs: [
      [0, "image/HPEF9.png", "Écran de démarrage HPE ProLiant (touche F9)"],
      [
        0,
        "image/HPESC.png",
        "Menu System Configuration (Contrôleur de stockage RAID)",
      ],
      [3, "image/3.png", "Sauvegarde et restauration système Veeam Agent"],
    ],
    pbs: [
      [
        "Écrasement des données lors du luksFormat",
        "Sauvegarde systématique des fichiers dans /tmp avant le formatage chiffré, puis restauration.",
      ],
    ],
    result: [
      "Grappes RAID configurées sur matériel HPE ProLiant.",
      "Volume Linux chiffré de bout en bout avec procédure d'ouverture/fermeture validée.",
      "Sauvegardes et restauration testées avec Veeam.",
    ],
    recos: [
      "Le RAID assure la disponibilité matérielle mais ne remplace jamais une sauvegarde externe.",
      "Sauvegarder l'en-tête LUKS (luksHeaderBackup) et stocker la clé dans un coffre sécurisé.",
      "Tester périodiquement les restaurations Veeam.",
    ],
  },
  {
    id: "monitoring-wireshark",
    cat: ["obs", "net", "sys"],
    tag: "Observabilité & Diagnostic",
    title: "Supervision Prometheus/Grafana & Analyse Wireshark",
    short:
      "Stack Docker de monitoring (métriques systèmes/réseau) couplée à l'analyse de trames Wireshark pour le diagnostic et l'audit des flux.",
    stack: "Docker · Prometheus · Grafana · Node Exporter · Wireshark · HTTP",
    skills: ["B1.2", "B1.5"],
    e5Context: "formation",
    e5Period: "2025 – 2026",
    intro:
      "Mise en place d'une chaîne complète d'observabilité et de diagnostic réseau : supervision continue des ressources matérielles via Prometheus et Grafana sous Docker, associée à l'inspection approfondie des paquets sous Wireshark pour diagnostiquer les flux et identifier les failles de transmission en clair.",
    goal: "Surveiller la santé des serveurs en temps réel (MCO) et savoir analyser finement les trames réseau pour résoudre des incidents ou prouver la nécessité du chiffrement.",
    env: "Serveur Linux avec Docker Compose, agents Node Exporter (Linux/Windows), sonde Wireshark en capture réseau.",
    concepts: [
      [
        "Prometheus & Node Exporter",
        "Collecte périodique (modèle pull) des métriques CPU, RAM, disque et interfaces réseau des serveurs.",
      ],
      [
        "Grafana",
        "Visualisation des séries temporelles sous forme de tableaux de bord et déclenchement d'alertes.",
      ],
      [
        "bcrypt",
        "Hachage cryptographique utilisé pour sécuriser l'accès à l'API Prometheus.",
      ],
      [
        "Analyse de trames (Sniffing)",
        "Capture et filtrage des paquets réseau (Wireshark) pour inspecter les en-têtes et charges utiles applicatives.",
      ],
    ],
    steps: [
      [
        "Déploiement du socle Docker & Sécurisation bcrypt",
        "Installation de Docker Compose, génération d'un hash bcrypt pour l'authentification de base Prometheus et externalisation des secrets dans un fichier .env.",
        "python3 -c \"import getpass,bcrypt;print(bcrypt.hashpw(getpass.getpass('Password:').encode(),bcrypt.gensalt()).decode())\"\n\n# /monitoring/prometheus/web.yml\nbasic_auth_users:\n  admin: <TON_HASH_BCRYPT>",
      ],
      [
        "Orchestration Prometheus & Grafana",
        "Déploiement des conteneurs et raccordement des agents Node Exporter Linux et Windows pour remonter l'état du parc.",
        'services:\n  prometheus:\n    image: prom/prometheus:latest\n    command:\n      - "--config.file=/etc/prometheus/prometheus.yml"\n      - "--web.config.file=/etc/prometheus/web.yml"\n    ports: ["9090:9090"]\n    volumes:\n      - ./prometheus/web.yml:/etc/prometheus/web.yml:ro\n  grafana:\n    image: grafana/grafana:latest\n    ports: ["3000:3000"]\n    environment:\n      - GF_SECURITY_ADMIN_PASSWORD=${GRAFANA_PASSWORD}',
      ],
      [
        "Diagnostic & Audit de flux avec Wireshark",
        "Capture du trafic réseau et application de filtres d'affichage pour isoler les requêtes applicatives (ex. : interception de requêtes HTTP POST transportant des identifiants en clair).",
        'http.request.method == "POST"',
      ],
    ],
    imgs: [
      [
        2,
        "image/wireshark_post.png",
        "Inspection Wireshark — Identification d'un mot de passe en clair dans une trame HTTP POST",
      ],
    ],
    pbs: [
      [
        "Exposition des identifiants dans le compose et sur le réseau",
        "Utilisation d'un fichier .env pour Grafana et recommandation de migration systématique de HTTP vers HTTPS/TLS.",
      ],
    ],
    result: [
      "Plateforme de supervision centralisée et protégée pour le maintien en condition opérationnelle.",
      "Capacité à diagnostiquer les anomalies réseau et démontrer l'exposition des flux non chiffrés.",
    ],
    recos: [
      "Placer Grafana et les interfaces d'administration derrière un reverse proxy HTTPS.",
      "Bannir HTTP pour toute authentification et forcer TLS.",
    ],
  },
  {
    id: "wazuh",
    cat: ["sec", "obs"],
    tag: "Détection & Vulnérabilités",
    title: "SIEM Wazuh & Audit de vulnérabilités OpenVAS",
    short:
      "Déploiement d'un SIEM Wazuh (dépannage LVM/APT, détection force brute SSH) et scan de vulnérabilités OpenVAS.",
    stack: "Wazuh · OpenVAS · Ubuntu · LVM · Kali Linux",
    skills: ["B1.2", "B1.5"],
    e5Context: "formation",
    e5Period: "2025 – 2026",
    intro:
      "Mise en œuvre d'une défense proactive : centralisation et corrélation des journaux de sécurité avec le SIEM Wazuh, validation par simulation d'attaque brute-force, et cartographie des failles du parc avec le scanner OpenVAS / Greenbone.",
    goal: "Détecter les tentatives d'intrusion en temps réel et identifier les vulnérabilités logicielles avant qu'elles ne soient exploitées.",
    env: "Serveur Wazuh & OpenVAS sous Ubuntu (VMware / Hyper-V), agents sur machines Debian/Windows, machine de test Kali Linux.",
    concepts: [
      [
        "SIEM (Wazuh)",
        "Collecte les journaux des agents, corrèle les événements et génère des alertes hiérarchisées (niveaux 0 à 15).",
      ],
      [
        "Scan de vulnérabilités (OpenVAS)",
        "Analyse active des services exposés sur le réseau pour repérer les CVE connues et prioriser les correctifs.",
      ],
      [
        "LVM",
        "Gestionnaire de volumes logiques Linux permettant d'étendre l'espace disque à chaud.",
      ],
    ],
    steps: [
      [
        "Redimensionnement LVM & Dépannage APT",
        "Extension du volume logique Ubuntu face à la montée en charge des index, puis nettoyage d'un verrouillage de paquets dpkg avant installation propre.",
        "sudo growpart /dev/sda 3\nsudo pvresize /dev/sda3\nsudo lvextend -l +100%FREE -r /dev/mapper/ubuntu--vg-ubuntu--lv",
      ],
      [
        "Enrôlement des agents & Détection force brute",
        "Raccordement d'un agent Debian, simulation d'une attaque SSH depuis Kali Linux et levée d'une alerte critique de niveau 10.",
        "sudo /var/ossec/bin/agent-auth -m 192.168.91.128 -A Debian-Cible",
      ],
      [
        "Audit de vulnérabilités OpenVAS",
        "Synchronisation des bases NVT/SCAP, lancement d'un scan complet sur le réseau interne et analyse des rapports de criticité.",
      ],
    ],
    imgs: [
      [1, "image/wazuh_alert.jpg", "Dashboard Wazuh et alerte de sécurité"],
      [2, "image/9.png", "OpenVAS : Synchronisation des bases de vulnérabilités"],
      [
        2,
        "image/13.png",
        "Tableau de bord OpenVAS / Greenbone (NVTs et SCAP)",
      ],
    ],
    pbs: [
      [
        "Saturation disque et base APT corrompue",
        "Extension LVM à chaud et purge complète de /var/ossec avant réinstallation.",
      ],
    ],
    result: [
      "SIEM opérationnel avec détection en temps réel des attaques par force brute.",
      "Rapport de vulnérabilités OpenVAS exploité pour durcir les serveurs.",
    ],
    recos: [
      "Dimensionner largement le stockage pour la rétention des logs SIEM.",
      "Planifier des scans OpenVAS réguliers après chaque mise à jour majeure.",
    ],
  },
  {
    id: "veille",
    cat: ["sec"],
    tag: "Automatisation & Veille",
    title: "Bot de veille cyber automatisé",
    short:
      "Script Python et GitHub Actions qui collecte et envoie chaque matin les alertes CERT-FR, Zataz et The Hacker News.",
    stack: "Python · GitHub Actions · RSS · SMTP",
    skills: ["B1.3", "B1.6"],
    e5Context: "formation",
    e5Period: "2025 – 2026",
    gh: "https://github.com/NVLManjiro/Ma-Veille-Cyber",
    intro:
      "Bot Python serverless qui interroge des flux RSS de référence, filtre les alertes critiques par mots-clés et envoie un condensé quotidien par email via GitHub Actions.",
    goal: "Automatiser la veille technologique et cybersécurité pour repérer rapidement les failles affectant les systèmes administrés.",
    env: "Python 3, dépôt GitHub, exécuteur GitHub Actions (ubuntu-latest), envoi SMTP sécurisé.",
    concepts: [
      [
        "Flux RSS",
        "Format XML standard qui publie les dernières alertes d'un site de manière structurée.",
      ],
      [
        "Cron & Serverless",
        "Planification quotidienne ('0 7 * * *') exécutée sur un conteneur éphémère GitHub sans serveur à maintenir.",
      ],
      [
        "Secrets GitHub",
        "Variables chiffrées injectées à l'exécution pour protéger les identifiants SMTP.",
      ],
    ],
    steps: [
      [
        "Récupération et parsing RSS",
        "Interrogation des flux du CERT-FR, de Zataz et de The Hacker News, puis extraction des titres, liens et dates.",
      ],
      [
        "Filtrage par mots-clés",
        "Sélection des bulletins critiques concernant les systèmes et outils d'infrastructure.",
      ],
      [
        "Orchestration GitHub Actions & SMTP",
        "Exécution quotidienne planifiée et envoi par mail via les secrets du dépôt.",
        "name: Veille Quotidienne\non:\n  schedule:\n    - cron: '0 7 * * *'\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Lancer le script de veille\n        env:\n          GMAIL_PASSWORD: ${{ secrets.GMAIL_PASSWORD }}\n        run: python veille_cyber.py",
      ],
    ],
    imgs: [],
    pbs: [
      [
        "Décalage horaire UTC du cron GitHub",
        "Prise en compte du fuseau UTC (envoi à 8h hiver / 9h été en France).",
      ],
    ],
    result: [
      "Veille cyber quotidienne reçue automatiquement sans infrastructure à héberger.",
      "Code source documenté et versionné sur GitHub.",
    ],
    recos: [
      "Toujours utiliser un mot de passe d'application dédié et les secrets GitHub.",
      "Croiser sources institutionnelles (CERT-FR) et presse spécialisée.",
    ],
  },
];

const CATS = {
  all: "Tous",
  sys: "Systèmes & Parc",
  net: "Réseaux",
  sec: "Cybersécurité & Stockage",
  obs: "Observabilité",
};

function docMd(p) {
  let s =
    "# " +
    p.title +
    "\n\n**Auteur :** Mathys Policarpe — BTS SIO SISR (2e année · Alternance Ensitech Nantes)\n**Technologies :** " +
    p.stack +
    "\n**Compétences E5 :** " +
    p.skills.map((k) => k + " " + SKL[k]).join(" ; ") +
    "\n\n" +
    p.intro +
    "\n\n";
  if (p.goal) s += "## Objectif\n\n" + p.goal + "\n\n";
  if (p.env) s += "## Environnement\n\n" + p.env + "\n\n";
  if (p.concepts)
    s +=
      "## Notions clés\n\n" +
      p.concepts.map((c) => "- **" + c[0] + "** : " + c[1]).join("\n") +
      "\n\n";
  if (p.table)
    s +=
      "## Comparatif\n\n" +
      p.table
        .map(
          (r, i) =>
            "| " +
            r.join(" | ") +
            " |" +
            (i ? "" : "\n|" + r.map(() => "---").join("|") + "|"),
        )
        .join("\n") +
      "\n\n";
  p.steps.forEach((t, i) => {
    s += "## Étape " + (i + 1) + " : " + t[0] + "\n\n" + t[1] + "\n\n";
    if (t[2]) s += "```\n" + t[2] + "\n```\n\n";
  });
  if (p.pbs)
    s +=
      "## Problèmes rencontrés\n\n" +
      p.pbs.map((b) => "- **" + b[0] + "** → " + b[1]).join("\n") +
      "\n\n";
  if (p.result)
    s += "## Résultats\n\n" + p.result.map((r) => "- " + r).join("\n") + "\n\n";
  if (p.recos)
    s +=
      "## Bonnes pratiques\n\n" +
      p.recos.map((r) => "- " + r).join("\n") +
      "\n";
  return s;
}

/* Documentation utilisateur GLPI */
Object.assign(P.find((p) => p.id === "glpi"), {
  ug: {
    who: "Tout utilisateur disposant d'un compte GLPI avec le profil <b>Self-Service</b> : il peut déclarer un incident, faire une demande d'assistance et suivre l'avancement de ses tickets, sans passer par mail ou téléphone.",
    need: [
      "Un navigateur web récent (Chrome, Firefox ou Edge).",
      "L'adresse du portail GLPI fournie par le support.",
      "Un identifiant et un mot de passe personnels.",
    ],
    steps: [
      [
        "Se connecter au portail",
        "1. Ouvrir le navigateur et saisir l'adresse du portail GLPI.<br>2. Renseigner son <b>identifiant</b> et son <b>mot de passe</b>, puis cliquer sur <b>Se connecter</b>.<br>3. La page « Besoin d'aide ? Une question ? » s'affiche : c'est l'accueil du portail Self-Service.",
      ],
      [
        "Créer une demande d'assistance",
        "1. Cliquer sur <b>Signaler un incident</b> (quelque chose ne marche plus) ou <b>Demander un service</b> (vous avez besoin de quelque chose).<br>2. Choisir la <b>catégorie</b> (matériel, logiciel, réseau, accès) et l'<b>urgence</b> réelle.<br>3. Saisir un <b>titre</b> court et une <b>description</b> détaillée : message d'erreur exact, depuis quand, sur quel poste, ce qui a déjà été essayé.<br>4. Joindre une capture d'écran si besoin, puis cliquer sur <b>Envoyer</b>. Un numéro de ticket est attribué.",
      ],
      [
        "Suivre l'avancement de ses tickets",
        "1. Depuis l'accueil, ouvrir <b>Voir vos tickets</b>.<br>2. Repérer le <b>statut</b> : <b>Nouveau</b> (enregistré), <b>En cours</b> (pris en charge par un technicien), <b>En attente</b> (le support attend une information de votre part), <b>Résolu</b> (solution apportée), <b>Clos</b> (terminé).<br>3. Cliquer sur un ticket pour consulter l'historique des échanges et les pièces jointes.",
      ],
      [
        "Répondre et valider la solution",
        "1. Ouvrir le ticket et écrire un message dans la zone de réponse pour ajouter une information.<br>2. Quand le statut passe à <b>Résolu</b> et que tout fonctionne : cliquer sur <b>Approuver la solution</b>, le ticket est clos.<br>3. Si le problème persiste : <b>Refuser la solution</b> en expliquant pourquoi, le ticket est rouvert.",
      ],
    ],
    imgs: [
      [0, "image/glpi_user_home.png", "Portail d'accueil Self-Service (Vue Utilisateur)"],
      [2, "image/glpi_user_tickets.png", "Suivi des tickets et statuts en temps réel côté demandeur"],
    ],
    help: [
      ["Mot de passe oublié", "Contacter le support : seul un administrateur peut le réinitialiser."],
      ["Je ne vois pas mes tickets", "Vérifier que vous êtes connecté avec le bon compte et que le filtre de statut n'exclut pas les tickets clos."],
      ["Ticket « En attente » depuis longtemps", "Le support attend une information de votre part : ouvrir le ticket et répondre."],
      ["Le problème persiste après « Résolu »", "Refuser la solution en expliquant pourquoi : le ticket est rouvert."],
      ["Je dois modifier mon ticket après l'envoi", "Ce n'est pas possible, mais vous pouvez ajouter une réponse avec les nouvelles informations."],
    ],
  },
});

function docUser(p) {
  const u = p.ug,
    txt = (s) => s.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "");
  let s =
    "# " + p.title + " : guide utilisateur\n\n**Auteur :** Mathys Policarpe — BTS SIO SISR\n**Outil :** " +
    p.stack + "\n\n";
  s += "## À qui s'adresse ce guide\n\n" + txt(u.who) + "\n\n";
  s += "## Avant de commencer\n\n" + u.need.map((n) => "- " + n).join("\n") + "\n\n";
  u.steps.forEach((t, i) => {
    s += "## Étape " + (i + 1) + " : " + t[0] + "\n\n" + txt(t[1]) + "\n\n";
    (u.imgs || []).filter((m) => m[0] === i).forEach((m) => (s += "![" + m[2] + "](" + m[1] + ")\n\n"));
  });
  s +=
    "## En cas de problème\n\n| Situation | Que faire |\n|---|---|\n" +
    u.help.map((b) => "| " + b[0] + " | " + b[1] + " |").join("\n") +
    "\n\n## Contact\n\nmathys.policarpe@ensitech.eu\n";
  return s;
}
