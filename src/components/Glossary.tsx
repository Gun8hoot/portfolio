export type Lang = "en" | "fr";
export type Localized = Record<Lang, string>;
// url: project page opened from the card
// aliases: other spellings that show the same card (e.g. the French word order "crypter runtime")
export type Entry = Localized & { url: string; aliases?: string[] };

// Matching is case-sensitive: the key and every alias must match the text exactly.
export const GLOSSARY: Record<string, Entry> = {
	// languages
	"C": {
		url: "https://en.cppreference.com/w/c",
		en: "General-purpose low-level language created in the early 1970s, used for operating systems and embedded software.",
		fr: "Langage bas niveau polyvalent créé au début des années 1970, utilisé pour les systèmes d'exploitation et l'embarqué.",
	},
	"C++": {
		url: "https://isocpp.org",
		en: "Extension of C with classes, templates and a large standard library, used where performance matters, like games and browsers.",
		fr: "Extension du C avec classes, templates et une grande bibliothèque standard, utilisée là où la performance compte, comme les jeux et les navigateurs.",
	},
	"C++98": {
		url: "https://en.cppreference.com/w/cpp/98",
		en: "The C++ standard as published in 1998; 42 requires it so students learn the core of the language without the conveniences added since.",
		fr: "La norme C++ telle que publiée en 1998 ; 42 l'impose pour que les étudiants apprennent le cœur du langage, sans les facilités ajoutées depuis.",
	},
	"JS": {
		aliases: ["JavaScript"],
		url: "https://developer.mozilla.org/docs/Web/JavaScript",
		en: "The scripting language of the web, running in browsers and on servers through Node.js.",
		fr: "Le langage de script du web, qui s'exécute dans les navigateurs et sur les serveurs via Node.js.",
	},
	"TS": {
		aliases: ["TypeScript"],
		url: "https://www.typescriptlang.org",
		en: "JavaScript with static types, translated into plain JavaScript before it runs.",
		fr: "JavaScript avec des types statiques, traduit en JavaScript classique avant son exécution.",
	},
	"Shell": {
		aliases: ["shell", "shells"],
		url: "https://www.gnu.org/software/bash/",
		en: "Command-line interpreters like bash and sh, and the scripts written for them to automate tasks.",
		fr: "Interpréteurs de commandes comme bash et sh, et les scripts écrits pour automatiser des tâches.",
	},
	"Python": {
		url: "https://www.python.org",
		en: "Readable high-level language, widely used for scripting, automation, data and security tooling.",
		fr: "Langage de haut niveau lisible, très utilisé pour le script, l'automatisation, les données et les outils de sécurité.",
	},
	"GNU Make": {
		url: "https://www.gnu.org/software/make/",
		en: "Build tool that reads a Makefile to rebuild only what changed in a project.",
		fr: "Outil de build qui lit un Makefile pour ne recompiler que ce qui a changé.",
	},

	// reversing
	"Ghidra": {
		url: "https://ghidra-sre.org",
		en: "Open-source reverse engineering suite released by the NSA, with a disassembler and decompiler to analyze compiled programs.",
		fr: "Suite de reverse engineering open source publiée par la NSA, avec désassembleur et décompilateur pour analyser des programmes compilés.",
	},
	"Radare2": {
		url: "https://github.com/radareorg/radare2",
		en: "Open-source command-line reverse engineering framework to disassemble, debug and patch binaries.",
		fr: "Framework de reverse engineering open source en ligne de commande pour désassembler, déboguer et patcher des binaires.",
	},
	"JADX": {
		url: "https://github.com/skylot/jadx",
		en: "Decompiler that turns Android APK and DEX files back into readable Java code.",
		fr: "Décompilateur qui retransforme les fichiers APK et DEX Android en code Java lisible.",
	},

	// systems
	"Linux": {
		url: "https://www.kernel.org",
		en: "Open-source operating system kernel at the core of most servers, Android and countless distributions.",
		fr: "Noyau de système d'exploitation open source au coeur de la plupart des serveurs, d'Android et de nombreuses distributions.",
	},
	"NGINX": {
		url: "https://nginx.org",
		en: "Fast web server and reverse proxy, also used as a load balancer.",
		fr: "Serveur web et reverse proxy rapide, aussi utilisé comme répartiteur de charge.",
	},
	"Docker": {
		url: "https://www.docker.com",
		en: "Packages an application and its dependencies into containers so it runs the same everywhere.",
		fr: "Empaquette une application et ses dépendances dans des conteneurs pour qu'elle s'exécute partout de la même façon.",
	},
	"Git": {
		url: "https://git-scm.com",
		en: "Distributed version control system that tracks changes to source code.",
		fr: "Système de gestion de versions distribué qui suit les modifications du code source.",
	},
	"AppArmor": {
		url: "https://apparmor.net",
		en: "Linux security module that confines programs with per-application profiles.",
		fr: "Module de sécurité Linux qui confine les programmes avec des profils par application.",
	},

	// databases
	"MongoDB": {
		url: "https://www.mongodb.com",
		en: "Document-oriented NoSQL database that stores data as JSON-like documents.",
		fr: "Base de données NoSQL orientée documents, qui stocke les données sous forme de documents de type JSON.",
	},
	"MariaDB": {
		url: "https://mariadb.org",
		en: "Open-source relational database forked from MySQL.",
		fr: "Base de données relationnelle open source issue d'un fork de MySQL.",
	},

	// security
	"nmap": {
		url: "https://nmap.org",
		en: "Network scanner that discovers hosts and open ports and detects the services running on them.",
		fr: "Scanner réseau qui découvre les machines et les ports ouverts, et détecte les services qui y tournent.",
	},
	"Hashcat": {
		url: "https://hashcat.net/hashcat/",
		en: "Fast password recovery tool that cracks hashes using CPU and GPU power.",
		fr: "Outil rapide de récupération de mots de passe qui casse des hashes en utilisant le CPU et le GPU.",
	},
	"Burp Suite": {
		url: "https://portswigger.net/burp",
		en: "Web security testing toolkit built around an intercepting proxy, used to inspect and modify HTTP traffic.",
		fr: "Boîte à outils de test de sécurité web, centrée sur un proxy d'interception pour inspecter et modifier le trafic HTTP.",
	},
	"Wireshark": {
		url: "https://www.wireshark.org",
		en: "Network protocol analyzer that captures and inspects packets in detail.",
		fr: "Analyseur de protocoles réseau qui capture et inspecte les paquets en détail.",
	},

	// protocols
	"SSH": {
		url: "https://www.openssh.com",
		en: "Protocol for secure remote login and encrypted file transfer over untrusted networks.",
		fr: "Protocole de connexion à distance sécurisée et de transfert de fichiers chiffré sur des réseaux non fiables.",
	},
	"FTP": {
		url: "https://www.rfc-editor.org/rfc/rfc959",
		en: "Old protocol for transferring files between hosts; it sends data and credentials unencrypted.",
		fr: "Ancien protocole de transfert de fichiers entre machines ; il envoie données et identifiants en clair.",
	},
	"DNS": {
		url: "https://www.rfc-editor.org/rfc/rfc1035",
		en: "The internet's address book: it translates the domain names you type into the IP addresses machines actually use.",
		fr: "L'annuaire d'Internet : il traduit les noms de domaine que vous saisissez en adresses IP, celles qu'utilisent réellement les machines.",
	},
	"IP": {
		url: "https://www.rfc-editor.org/rfc/rfc791",
		en: "The protocol that addresses and routes data between devices across networks; the foundation the internet is built on.",
		fr: "Le protocole qui adresse et route les données entre appareils à travers les réseaux ; le socle sur lequel repose Internet.",
	},
	"HTTP": {
		url: "https://www.rfc-editor.org/rfc/rfc9110",
		en: "The protocol web browsers and servers use to request and send pages and data; HTTPS is its encrypted version.",
		fr: "Le protocole utilisé par les navigateurs et les serveurs web pour demander et envoyer des pages et des données ; HTTPS en est la version chiffrée.",
	},
	"DHCP": {
		url: "https://www.rfc-editor.org/rfc/rfc2131",
		en: "Protocol that automatically assigns an IP address and network settings to a device when it joins a network.",
		fr: "Protocole qui attribue automatiquement une adresse IP et des paramètres réseau à un appareil quand il rejoint un réseau.",
	},
	"ASM x86-x64": {
		aliases: ["ASM", "assembly", "assembleur"],
		url: "https://en.wikipedia.org/wiki/X86_assembly_language",
		en: "Assembly language of x86 and x86-64 processors, the human-readable form of machine code.",
		fr: "Langage d'assemblage des processeurs x86 et x86-64, la forme lisible du code machine.",
	},
	"Windows": {
		url: "https://www.microsoft.com/windows",
		en: "Microsoft's operating system, the dominant desktop platform.",
		fr: "Système d'exploitation de Microsoft, la plateforme de bureau dominante.",
	},
	"MS-DOS": {
		url: "https://en.wikipedia.org/wiki/MS-DOS",
		en: "Microsoft Disk Operating System: the command-line operating system PCs ran before Windows; its text-only interface is the look retro themes imitate.",
		fr: "Microsoft Disk Operating System : le système d'exploitation en ligne de commande des PC d'avant Windows ; son interface purement textuelle est celle qu'imitent les thèmes rétro.",
	},
	"Windows 98": {
		url: "https://en.wikipedia.org/wiki/Windows_98",
		en: "Consumer version of Windows released in 1998, known for its gray beveled windows and teal desktop; a classic reference for retro designs.",
		fr: "Version grand public de Windows sortie en 1998, connue pour ses fenêtres grises aux bords en relief et son bureau turquoise ; une référence classique des designs rétro.",
	},

	// words used in the text of the page
	"42": {
		url: "https://42.fr",
		en: "Tuition-free programming school with no teachers: students learn through projects and by helping each other.",
		fr: "École de programmation gratuite et sans professeurs : on apprend par projets et en s'entraidant.",
	},
	"42 common core": {
		url: "https://42.fr",
		aliases: ["tronc commun de 42", "42 core curriculum", "42 Common Core", "common core"],
		en: "The mandatory first part of the 42 curriculum: a series of projects done through peer learning.",
		fr: "La première partie obligatoire du cursus de 42 : une série de projets réalisés en apprentissage entre pairs.",
	},
	"Django": {
		url: "https://www.djangoproject.com",
		en: "High-level Python web framework that comes with an ORM, authentication and an admin interface.",
		fr: "Framework web Python de haut niveau fourni avec un ORM, l'authentification et une interface d'administration.",
	},
	"Office 365": {
		aliases: ["Microsoft 365", "Microsoft Office"],
		url: "https://www.microsoft.com/microsoft-365",
		en: "Microsoft's office suite: Word for text documents, Excel for spreadsheets, PowerPoint for slides, plus tools like Outlook, Teams and SharePoint for collaboration.",
		fr: "La suite bureautique de Microsoft : Word pour les documents texte, Excel pour les tableurs, PowerPoint pour les présentations, plus des outils comme Outlook, Teams et SharePoint pour la collaboration.",
	},
	"Markdown": {
		aliases: ["markdown"],
		url: "https://en.wikipedia.org/wiki/Markdown",
		en: "Lightweight markup language: plain text with simple symbols (#, *, -) that converts into formatted HTML, used for READMEs, documentation and note-taking.",
		fr: "Langage de balisage léger : du texte brut avec des symboles simples (#, *, -) qui se convertit en HTML formaté, utilisé pour les README, la documentation et la prise de notes.",
	},
	"DINUM": {
		url: "https://www.numerique.gouv.fr/dinum/",
		en: "The French interministerial digital directorate, in charge of the State's digital strategy.",
		fr: "La Direction interministérielle du numérique, chargée de la stratégie numérique de l'État.",
	},
	"LZ4": {
		url: "https://lz4.org",
		en: "Lossless compression algorithm that favors speed over compression ratio: compression is fast, decompression even faster.",
		fr: "Algorithme de compression sans perte qui privilégie la vitesse au taux de compression : la compression est rapide, la décompression encore plus.",
	},
	"AES-256": {
		url: "https://en.wikipedia.org/wiki/Advanced_Encryption_Standard",
		en: "AES with a 256-bit key: the symmetric block cipher standardized by NIST and widely used to encrypt data.",
		fr: "AES avec une clé de 256 bits : le chiffrement symétrique par blocs standardisé par le NIST, très utilisé pour chiffrer des données.",
	},
	"runtime crypter": {
		aliases: ["crypter runtime"],
		url: "https://www.malwarebytes.com/blog/news/2015/12/malware-crypters-the-deceptive-first-layer",
		en: "A runtime crypter encrypts a program to prevent static analysis; the decryption and decompression happen in memory while the program is running.",
		fr: "Un crypter runtime chiffre un programme pour empêcher l'analyse statique ; le déchiffrement et la décompression se font en mémoire, pendant l'exécution du programme.",
	},
	"Low-level development": {
		aliases: ["développement bas niveau", "low-level development"],
		url: "https://en.wikipedia.org/wiki/Low-level_programming_language",
		en: "Programming close to the hardware: managing memory manually, working with pointers and understanding how code maps to the CPU and memory, instead of relying on the abstractions of a high-level language.",
		fr: "Programmation proche du matériel : gestion manuelle de la mémoire, manipulation de pointeurs et compréhension de la façon dont le code se traduit au niveau du processeur et de la mémoire, plutôt que de s'appuyer sur les abstractions d'un langage haut niveau.",
	},
	"reverse engineering": {
		aliases: ["rétro-ingénierie", "Reverse engineering"],
		url: "https://www.geeksforgeeks.org/software-engineering/software-engineering-reverse-engineering",
		en: "Reverse engineering is the process of analyzing compiled software to deduce its original design and functionality.",
		fr: "La rétro-ingénierie est le processus d'analyse d'un logiciel compilé pour en déduire la conception et le fonctionnement d'origine.",
	},
	"ELF": {
		url: "https://en.wikipedia.org/wiki/Executable_and_Linkable_Format",
		en: "Executable and Linkable Format: the standard file format of executables, libraries and object files on Linux and Unix systems.",
		fr: "Executable and Linkable Format : le format de fichier standard des exécutables, bibliothèques et fichiers objets sous Linux et Unix.",
	},
	"wiper": {
		url: "https://www.crowdstrike.com/en-us/cybersecurity-101/malware/wiper-attack/",
		en: "A wiper is malicious software designed to delete or destroy data on a system so it cannot be recovered.",
		fr: "Un wiper est un logiciel malveillant conçu pour effacer ou détruire les données d'un système, de sorte qu'elles ne puissent plus être récupérées.",
	},
	"malware": {
		aliases: ["malwares", "Malware", "Malwares"],
		url: "https://en.wikipedia.org/wiki/Malware",
		en: "Short for \"malicious software\": any program designed to harm a system, steal data or take control of it — from viruses and worms to ransomware, spyware and wipers.",
		fr: "Contraction de « logiciel malveillant » : tout programme conçu pour nuire à un système, voler des données ou en prendre le contrôle — des virus et vers aux ransomwares, spywares et wipers.",
	},
	"Penetration testing": {
		aliases: ["pentest", "pentesting", "Pentesting"],
		url: "https://www.ibm.com/think/topics/penetration-testing",
		en: "A penetration test is an authorized attack on a system: you look for weaknesses, exploit them and see what a real attacker could reach.",
		fr: "Le pentest est une attaque autorisée contre un système : on y cherche des faiblesses, on les exploite et on voit jusqu'où un attaquant pourrait aller.",
	},
	"Bash": {
		url: "https://www.gnu.org/software/bash/",
		en: "Bourne Again Shell: the default command interpreter on most Linux systems, used both to type commands interactively and to write automation scripts.",
		fr: "Bourne Again Shell : l'interpréteur de commandes par défaut de la plupart des systèmes Linux, utilisé aussi bien pour taper des commandes de façon interactive que pour écrire des scripts d'automatisation.",
	},
	"TUI": {
		aliases: ["interface utilisateur en mode texte (TUI)", "interfaces en mode texte (TUI)", "text user interface (TUI)", "TUIs"],
		url: "https://en.wikipedia.org/wiki/Text-based_user_interface",
		en: "An interactive interface drawn in a terminal with text characters instead of graphics.",
		fr: "Une interface interactive dessinée dans un terminal avec des caractères plutôt que des graphiques.",
	},
	"WordPress": {
		url: "https://wordpress.org",
		en: "WordPress is a web content management system (CMS) that makes it easy to create and manage sites such as blogs.",
		fr: "WordPress est un système de gestion de contenu web (CMS) permettant de créer et de gérer facilement des sites comme des blogs.",
	},
	"reverse proxy": {
		url: "https://www.cloudflare.com/learning/cdn/glossary/reverse-proxy/",
		en: "Server placed in front of one or more web servers, receiving client requests and forwarding them to the right backend server.",
		fr: "Serveur placé devant un ou plusieurs serveurs web, qui reçoit les requêtes des clients et les redirige vers le bon serveur en arrière-plan.",
	},
	"frontend": {
		url: "https://en.wikipedia.org/wiki/Front-end_web_development",
		en: "The part of a website or application that the user sees and interacts with: the pages, the buttons, the menus and their appearance.",
		fr: "Partie d'un site ou d'une application que l'utilisateur voit et avec laquelle il interagit : les pages, les boutons, les menus et leur apparence.",
	},
	"backend": {
		url: "https://www.geeksforgeeks.org/blogs/backend-development/",
		en: "The invisible part of a website or application that works behind the scenes. It handles requests, applies business rules and communicates with the database.",
		fr: "Partie invisible d'un site ou d'une application qui travaille en coulisses. Elle traite les demandes, applique les règles métier et échange avec la base de données.",
	},
	"base de données": {
		aliases: ["databases", "database"],
		url: "https://en.wikipedia.org/wiki/Database",
		en: "A place where software stores information in an organized way, so that data can be added, removed, modified or viewed simply and from a central location.",
		fr: "Endroit où un logiciel stocke des informations de façon organisée, afin de pouvoir ajouter, supprimer, modifier ou consulter ces données simplement et de façon centralisée.",
	},
	"accès anonyme": {
		aliases: ["anonymous access"],
		url: "https://en.wikipedia.org/wiki/File_Transfer_Protocol#Anonymous_FTP",
		en: "On many FTP servers, an option can allow or disallow logging in to the \"anonymous\" account, giving access to the files on the server without needing a guest account.",
		fr: "Sur de nombreux serveurs FTP, une option peut autoriser ou non la connexion au compte « anonymous », donnant accès aux fichiers présents sur le serveur sans avoir à créer de compte invité.",
	},
	"IRC": {
		url: "https://www.rfc-editor.org/rfc/rfc2812",
		en: "Internet Relay Chat: a text chat protocol where clients connect to a server and join channels to exchange public or private messages. A server is typically run in a single thread, watching every client connection with a multiplexer.",
		fr: "Internet Relay Chat : un protocole de discussion textuelle où les clients se connectent à un serveur et rejoignent des salons pour échanger des messages publics ou privés. Un serveur est généralement géré en un seul thread, qui surveille toutes les connexions clientes avec un multiplexeur.",
	},
	"raycasting": {
		url: "https://en.wikipedia.org/wiki/Ray_casting",
		en: "Rendering technique that casts one ray per screen column to find the nearest wall, used by early 3D games like Wolfenstein 3D.",
		fr: "Technique de rendu qui lance un rayon par colonne d'écran pour trouver le mur le plus proche, utilisée par les premiers jeux 3D comme Wolfenstein 3D.",
	},
	"microservices": {
		url: "https://en.wikipedia.org/wiki/Microservices",
		en: "Architecture that splits an application into small independent services communicating over the network.",
		fr: "Architecture qui découpe une application en petits services indépendants qui communiquent par le réseau.",
	},

	// web
	"React": {
		url: "https://react.dev",
		en: "JavaScript library for building user interfaces out of reusable components.",
		fr: "Bibliothèque JavaScript pour construire des interfaces utilisateur à partir de composants réutilisables.",
	},
	"Bun": {
		url: "https://bun.sh",
		en: "Fast all-in-one JavaScript runtime, bundler and package manager, used here as this site's server.",
		fr: "Runtime, bundler et gestionnaire de paquets JavaScript rapide et tout-en-un, utilisé ici comme serveur de ce site.",
	},
	"ExpressJS": {
		aliases: ["Express"],
		url: "https://expressjs.com",
		en: "Minimal web framework for Node.js, used to build APIs and backend servers in JavaScript/TypeScript.",
		fr: "Framework web minimaliste pour Node.js, utilisé pour construire des API et des serveurs backend en JavaScript/TypeScript.",
	},
	"Docker Compose": {
		url: "https://docs.docker.com/compose/",
		en: "Tool that defines and runs multi-container Docker applications from a single YAML file.",
		fr: "Outil qui définit et démarre des applications Docker multi-conteneurs à partir d'un seul fichier YAML.",
	},
	"PHP-FPM": {
		url: "https://www.php.net/manual/en/install.fpm.php",
		en: "FastCGI Process Manager for PHP: runs and manages PHP processes efficiently behind a web server like NGINX.",
		fr: "FastCGI Process Manager pour PHP : exécute et gère efficacement les processus PHP derrière un serveur web comme NGINX.",
	},
	"TLS": {
		url: "https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/",
		en: "Transport Layer Security: the cryptographic protocol that encrypts and authenticates connections, for example HTTPS.",
		fr: "Transport Layer Security : le protocole cryptographique qui chiffre et authentifie les connexions, par exemple HTTPS.",
	},
	"Cloudflare": {
		url: "https://www.cloudflare.com",
		en: "CDN and security service that sits in front of a website, caching content, filtering malicious traffic and hiding the origin server.",
		fr: "Service de CDN et de sécurité placé devant un site web, qui met en cache le contenu, filtre le trafic malveillant et masque le serveur d'origine.",
	},

	// ops
	"DevOps": {
		url: "https://www.redhat.com/en/topics/devops/what-is-devops",
		en: "Set of practices that merges development and operations to ship and run software faster and more reliably.",
		fr: "Ensemble de pratiques qui rapproche développement et exploitation pour livrer et faire tourner des logiciels plus vite et plus fiablement.",
	},
	"DevSecOps": {
		url: "https://www.redhat.com/en/topics/devops/what-is-devsecops",
		en: "DevOps with security built into every stage of the pipeline, instead of being checked only at the end.",
		fr: "Le DevOps avec la sécurité intégrée à chaque étape du pipeline, plutôt que vérifiée seulement à la fin.",
	},
	"Proxmox": {
		url: "https://www.proxmox.com",
		en: "Open-source virtualization platform for running and managing virtual machines and containers on a server.",
		fr: "Plateforme de virtualisation open source pour exécuter et gérer des machines virtuelles et des conteneurs sur un serveur.",
	},

	// homelab
	"Raspberry Pi": {
		url: "https://www.raspberrypi.com",
		en: "Low-cost, credit-card-sized single-board computer, often used for home servers, IoT and learning projects.",
		fr: "Ordinateur monocarte peu coûteux, de la taille d'une carte de crédit, souvent utilisé pour des serveurs personnels, l'IoT et l'apprentissage.",
	},
	"Jellyfin": {
		url: "https://jellyfin.org",
		en: "Open-source, self-hosted media server for streaming your own movies, shows and music.",
		fr: "Serveur multimédia open source et auto-hébergé pour streamer ses propres films, séries et musiques.",
	},
	"Forgejo": {
		url: "https://forgejo.org",
		en: "Self-hosted, open-source Git server forked from Gitea, used to host repositories and code review outside GitHub.",
		fr: "Serveur Git open source et auto-hébergé, forké de Gitea, utilisé pour héberger des dépôts et faire de la revue de code en dehors de GitHub.",
	},

	// networking
	"Unix socket": {
		aliases: ["Unix sockets", "sockets Unix", "socket Unix"],
		url: "https://man7.org/linux/man-pages/man7/socket.7.html",
		en: "Endpoint through which programs exchange data on Unix systems: between processes on one machine (local sockets) or over a network (TCP/UDP sockets).",
		fr: "Point de communication par lequel des programmes échangent des données sous Unix : entre processus d'une même machine (sockets locaux) ou via le réseau (sockets TCP/UDP).",
	},

	// platforms, people and jobs mentioned in the whoami text
	"OSINT": {
		url: "https://en.wikipedia.org/wiki/Open-source_intelligence",
		en: "Open-source intelligence: finding and cross-checking information from public sources such as websites, social networks, satellite images and public records.",
		fr: "Renseignement d'origine sources ouvertes : trouver et recouper des informations issues de sources publiques comme les sites web, les réseaux sociaux, les images satellites ou les registres publics.",
	},
	"Bellingcat": {
		url: "https://www.bellingcat.com",
		en: "Independent international collective of researchers and investigators that relies on OSINT (open-source intelligence) to verify and document events. It became widely known for its investigations into the Skripal poisoning (2018), where it identified the suspects; the downing of flight MH17 (2014), which it traced back to the missile system used; and the poisoning of Alexei Navalny (2020).",
		fr: "Collectif international indépendant de chercheurs et d'enquêteurs qui s'appuie sur l'OSINT (renseignement d'origine sources ouvertes) pour vérifier et documenter des événements. Il s'est fait connaître notamment par ses enquêtes sur l'affaire Skripal (2018), où il a identifié les suspects ; sur la destruction du vol MH17 (2014), qu'il a fait remonter jusqu'au système de missiles utilisé ; et sur l'empoisonnement d'Alexeï Navalny (2020).",
	},
	"SOC": {
		url: "https://en.wikipedia.org/wiki/Security_operations_center",
		en: "Security Operations Center: the team that monitors an organisation's systems around the clock, sorts security alerts and responds to incidents.",
		fr: "Security Operations Center (centre des opérations de sécurité) : l'équipe qui surveille en continu les systèmes d'une organisation, trie les alertes de sécurité et réagit aux incidents.",
	},
	"system administration": {
		aliases: ["network/system administration", "administration réseau/système", "administration système", "System administration"],
		url: "https://en.wikipedia.org/wiki/System_administrator",
		en: "Installing, configuring and maintaining servers and networks so that services stay available, secure and up to date.",
		fr: "Installer, configurer et maintenir des serveurs et des réseaux pour que les services restent disponibles, sécurisés et à jour.",
	},
	"self-hosting": {
		aliases: ["Self-hosting", "auto-héberger", "auto-hébergement"],
		url: "https://en.wikipedia.org/wiki/Self-hosting_(web_services)",
		en: "Running services like websites, storage or media servers on hardware you control instead of relying on a third-party provider.",
		fr: "Faire tourner soi-même ses services (sites web, stockage, serveurs média…) sur du matériel que l'on contrôle plutôt que chez un fournisseur tiers.",
	},
	"cybersecurity": {
		aliases: ["Cybersecurity", "cybersécurité", "Cybersécurité"],
		url: "https://en.wikipedia.org/wiki/Computer_security",
		en: "Protecting computers, networks and data from attacks, theft and damage, by finding weaknesses and fixing them before others exploit them.",
		fr: "Protéger les ordinateurs, les réseaux et les données contre les attaques, le vol et les dégâts, en trouvant les failles et en les corrigeant avant que d'autres ne les exploitent.",
	},
	"investigative journalism": {
		aliases: ["journalisme d'investigation"],
		url: "https://en.wikipedia.org/wiki/Investigative_journalism",
		en: "In-depth reporting that digs into hidden or disputed facts, often over months, by cross-checking documents, data and sources.",
		fr: "Journalisme de fond qui creuse des faits cachés ou contestés, souvent pendant des mois, en recoupant documents, données et sources.",
	},
	"rabbit hole": {
		url: "https://en.wikipedia.org/wiki/Down_the_rabbit_hole",
		en: "An idiom from Alice in Wonderland: a subject so absorbing that you keep going deeper and deeper into it.",
		fr: "Expression tirée d'Alice au pays des merveilles : un sujet si captivant qu'on s'y enfonce de plus en plus profondément.",
	},

	// concepts and tools named in the project descriptions
	"Anubis": {
		url: "https://anubis.techaro.lol",
		en: "Open-source web firewall that asks each visitor's browser to solve a small proof-of-work puzzle, which blocks bots and AI scrapers without bothering real people.",
		fr: "Pare-feu web open source qui demande au navigateur de chaque visiteur de résoudre un petit calcul (preuve de travail), ce qui bloque les bots et les scrapers d'IA sans gêner les vrais utilisateurs.",
	},
	"miniLibX": {
		url: "https://github.com/42Paris/minilibx-linux",
		en: "Very small graphics library provided by 42 for opening a window, drawing pixels and reading keyboard and mouse events.",
		fr: "Toute petite bibliothèque graphique fournie par 42 pour ouvrir une fenêtre, dessiner des pixels et lire les événements du clavier et de la souris.",
	},
	"Wolfenstein 3D": {
		url: "https://en.wikipedia.org/wiki/Wolfenstein_3D",
		en: "First-person shooter released in 1992 by id Software, one of the games that made 3D graphics popular on the PC.",
		fr: "Jeu de tir à la première personne sorti en 1992 chez id Software, l'un des jeux qui ont popularisé la 3D sur PC.",
	},
	"slither.io": {
		url: "https://slither.io",
		en: "Online multiplayer browser game where each player controls a growing snake and tries to make the others crash into it.",
		fr: "Jeu multijoueur en ligne dans le navigateur où chaque joueur dirige un serpent qui grandit et cherche à faire percuter les autres contre lui.",
	},
	"Kanagawa": {
		aliases: ["Kanagawa Dragon"],
		url: "https://github.com/rebelot/kanagawa.nvim",
		en: "Dark color palette inspired by Hokusai's The Great Wave off Kanagawa, born as a Neovim theme; its Dragon variant is the darker, more muted one.",
		fr: "Palette de couleurs sombres inspirée de La Grande Vague de Kanagawa d'Hokusai, née comme thème Neovim ; la variante Dragon est la plus sombre et la plus sobre.",
	},
	"Gutmann method": {
		aliases: ["algorithme de Gutmann", "méthode de Gutmann"],
		url: "https://en.wikipedia.org/wiki/Gutmann_method",
		en: "Secure-deletion technique that overwrites data 35 times with specific patterns, designed for the old magnetic hard drives.",
		fr: "Technique d'effacement sécurisé qui réécrit les données 35 fois avec des motifs précis, conçue pour les anciens disques durs magnétiques.",
	},
	"AST": {
		aliases: ["abstract syntax tree", "arbre syntaxique abstrait"],
		url: "https://en.wikipedia.org/wiki/Abstract_syntax_tree",
		en: "Abstract syntax tree: a tree representing the structure of a command or program, built when the text is analyzed so that it can then be executed.",
		fr: "Abstract syntax tree (arbre syntaxique abstrait) : un arbre qui représente la structure d'une commande ou d'un programme, construit lors de l'analyse du texte pour pouvoir ensuite l'exécuter.",
	},
	"builtin": {
		aliases: ["builtins"],
		url: "https://www.gnu.org/software/bash/manual/html_node/Shell-Builtin-Commands.html",
		en: "Command built into the shell itself rather than a separate program; cd, for example, has to be one because it changes the shell's own working directory.",
		fr: "Commande intégrée au shell lui-même plutôt que programme séparé ; cd, par exemple, doit en être une car elle modifie le répertoire courant du shell.",
	},
	"$PATH": {
		url: "https://en.wikipedia.org/wiki/PATH_(variable)",
		en: "Environment variable listing the directories where the shell looks for the program behind each command you type.",
		fr: "Variable d'environnement qui liste les dossiers où le shell cherche le programme correspondant à chaque commande saisie.",
	},
	"pipe": {
		aliases: ["pipes", "Unix pipes", "pipes Unix", "pipe()"],
		url: "https://man7.org/linux/man-pages/man7/pipe.7.html",
		en: "Unix mechanism that sends the output of one process straight into the input of another, like in ls | grep txt.",
		fr: "Mécanisme Unix qui envoie la sortie d'un processus directement en entrée d'un autre, comme dans ls | grep txt.",
	},
	"thread": {
		aliases: ["threads"],
		url: "https://en.wikipedia.org/wiki/Thread_(computing)",
		en: "Independent flow of execution inside a program; several threads can run at the same time, for example on different CPU cores.",
		fr: "Flux d'exécution indépendant à l'intérieur d'un programme ; plusieurs threads peuvent tourner en même temps, par exemple sur différents coeurs du processeur.",
	},
	"poll": {
		url: "https://man7.org/linux/man-pages/man2/poll.2.html",
		en: "System call that waits until one of many sockets or files is ready to be read or written, so a single process can serve many clients.",
		fr: "Appel système qui attend que l'un de nombreux sockets ou fichiers soit prêt à être lu ou écrit, pour qu'un seul processus puisse servir de nombreux clients.",
	},
	"I/O multiplexing": {
		aliases: ["multiplexage d'entrées/sorties", "multiplexage", "I/O multiplexer", "multiplexeur"],
		url: "https://beej.us/guide/bgnet/html/#poll",
		en: "Watching many connections from a single process and reacting to whichever one is ready, instead of dedicating a thread or process to each client.",
		fr: "Surveiller de nombreuses connexions depuis un seul processus et réagir à celle qui est prête, plutôt que de dédier un thread ou un processus à chaque client.",
	},
	"Dockerfile": {
		aliases: ["Dockerfiles"],
		url: "https://docs.docker.com/reference/dockerfile/",
		en: "Text file that lists the steps to build a Docker image: base system, packages to install, files to copy and command to run.",
		fr: "Fichier texte qui liste les étapes de construction d'une image Docker : système de base, paquets à installer, fichiers à copier et commande à lancer.",
	},
	"virtual machine": {
		aliases: ["virtual machines", "machine virtuelle", "machines virtuelles"],
		url: "https://en.wikipedia.org/wiki/Virtual_machine",
		en: "A computer simulated in software, with its own operating system, running isolated inside a real machine.",
		fr: "Un ordinateur simulé par logiciel, avec son propre système d'exploitation, qui tourne de façon isolée à l'intérieur d'une vraie machine.",
	},
	"port forwarding": {
		url: "https://en.wikipedia.org/wiki/Port_forwarding",
		en: "Router rule that sends incoming traffic on a given port to a specific machine of the local network, so a service can be reached from the internet.",
		fr: "Règle du routeur qui envoie le trafic entrant sur un port donné vers une machine précise du réseau local, pour qu'un service soit joignable depuis Internet.",
	},
	"managed switch": {
		aliases: ["switch manageable"],
		url: "https://en.wikipedia.org/wiki/Network_switch",
		en: "Network switch that can be configured (VLANs, port settings, monitoring), unlike a basic switch that simply connects devices.",
		fr: "Switch réseau que l'on peut configurer (VLAN, réglages des ports, supervision), contrairement à un switch basique qui se contente de relier des appareils.",
	},
	"NoSQL": {
		url: "https://en.wikipedia.org/wiki/NoSQL",
		en: "Family of databases that do not use the classic tables-and-SQL model: data is stored as documents, key-value pairs or graphs, for example.",
		fr: "Famille de bases de données qui n'utilisent pas le modèle classique tables + SQL : les données sont stockées par exemple sous forme de documents, de paires clé-valeur ou de graphes.",
	},
	"API": {
		url: "https://en.wikipedia.org/wiki/API",
		en: "Application Programming Interface: the set of requests a program accepts so that other programs can use it, for example a website asking its server for data.",
		fr: "Application Programming Interface : l'ensemble des requêtes qu'un programme accepte pour que d'autres programmes puissent l'utiliser, par exemple un site web qui demande des données à son serveur.",
	},
	"AI": {
		aliases: ["AIs", "IA", "IAs", "artificial intelligence", "intelligence artificielle"],
		url: "https://en.wikipedia.org/wiki/Artificial_intelligence",
		en: "Artificial intelligence: computer systems trained on data to perform tasks that normally require human intelligence, like writing text or recognizing images.",
		fr: "Intelligence artificielle : des systèmes informatiques entraînés sur des données pour réaliser des tâches qui demandent normalement l'intelligence humaine, comme rédiger un texte ou reconnaître des images.",
	},
	"gateway": {
		aliases: ["gateways", "API gateway"],
		url: "https://en.wikipedia.org/wiki/API_gateway",
		en: "The single front door of an API: it receives all client requests and routes each one to the right internal service.",
		fr: "La porte d'entrée unique d'une API : elle reçoit toutes les requêtes des clients et achemine chacune vers le bon service interne.",
	},
	"hackathon": {
		aliases: ["hackathons"],
		url: "https://en.wikipedia.org/wiki/Hackathon",
		en: "Intensive event, usually a few days long, where teams build a working prototype around a theme, from the first idea to the demo.",
		fr: "Événement intensif, généralement de quelques jours, où des équipes construisent un prototype fonctionnel autour d'un thème, de la première idée à la démonstration.",
	},
};
