import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import type { Lang, Localized } from "./Glossary";
import { Term, TermProvider, renderTerms } from "./Term";
import type { ProjectWindowData } from "./ProjectWindow";
import { ContactForm } from "./ContactForm";
import { CopyToast, useCopyToast } from "./CopyToast";

// Each picture must be imported, not just referenced by path: Bun's bundler only
// discovers and serves an asset when it sees a real `import`, the same way it
// discovers index.css's fonts through `url(...)`. A plain string path here
// (e.g. picture: "../assets/logos/midona.svg") will 404, even if the file exists.
import midonaPicture from "../assets/images/logo/midona.svg";
import ctrl_tuiPreview from "../assets/images/preview/ctrl_tui.png";
import cube3dPreview from "../assets/images/preview/cube3d.gif";
import transcendencePreview from "../assets/images/preview/transcendence.gif";
import minishellPreview from "../assets/images/preview/minishell.gif";

// The ProjectWindow only ever appears on a click, so it gets its own chunk instead of the
// main bundle: it is warmed up as soon as the visitor shows interest in a project (hover,
// focus — see primeProject) and shortly after the page appears, so by the time a window
// actually opens the chunk is loaded and the Suspense fallback below stays invisible.
const loadProjectWindow = () => import("./ProjectWindow");
const ProjectWindow = lazy(() => loadProjectWindow().then((m) => ({ default: m.ProjectWindow })));

type Profile = { label: string; href: string };
export type Project = {
	label: string;
	state: "finished" | "wip";
	status: "open" | "closed"; // open or closed source
	stack: string[]; // languages/tools used, shown as a grey field next to state/status
	categories: Localized[]; // what kind of project it is (offensive security, graphical project…), shown on its own line under the stack
	shortDescription: Localized; // ~2 lines, shown under the project on the frontpage
	description: Localized; // longer and more precise, shown in the project window
	learned: Localized; // what you learned building it, shown in the project window
	picture: string; // path to the project's picture/image, shown in the project window
	href: string;
};
type SkillGroup = { label: Localized; items: string[] };
type Hackathon = {
	name: string;
	status: "open" | "closed"; // open or closed source, like a project
	stack: string[]; // shown in the project window
	picture: string; // shown in the project window (falls back to text only if the file is missing)
	learned?: Localized; // optional: the window simply has no "what I learned" part without it
	organizer: Localized;
	date: string; // start date as YYYY-MM-DD, shown in the visitor's language
	duration: Localized;
	location: Localized;
	position: Localized;
	link: string;
	description: Localized; // shown in the project window
};

// Every text that is not project or skill data.
const UI = {
	en: {
		titles: { description: "whoami", skills: "skills", projects: "projects", hackathons: "hackathons", links: "links", contact: "contact" },
		intro: `Hi, I'm Nathan "Gun8hoot" Clavel, a student at 42 Le Havre (France), aspiring to build a career in cybersecurity.`,
		story: [
			"I have been using computers since I was very young, but cybersecurity only really caught my attention when I came across videos and articles about the work of the Bellingcat collective. The way they use OSINT in their research impressed me so much that I started digging into it myself.",
			"From there I moved on to pentesting, then to low-level development and reverse engineering, and I have been falling deeper down the computer science rabbit hole ever since.",
		],
		searching: "I'm currently looking for a 4 to 6-month internship, mainly in system administration, anywhere in France, starting in January 2027.",
		ssh: "A terminal version of this portfolio is available. To access it, log in using: ssh portfolio@nathan.clavel.sh",
		states: { finished: "Finished", wip: "In progress" },
		statuses: { open: "Open source", closed: "Closed source" },
		hackathon: { organizer: "organized by", date: "date", duration: "duration", location: "location" },
		project: { description: "description", learned: "what I learned", viewRepo: "Go to repository", close: "Close", enlarge: "Enlarge the picture" },
		contact: {
			nameLabel: "Name",
			emailLabel: "Email",
			messageLabel: "Message",
			send: "Send",
			sending: "Sending…",
			success: "Message sent — thanks, I'll get back to you soon!",
			error: "Something went wrong. Please try again later.",
			captchaMissing: "Please complete the verification first.",
			captchaFailed: "The verification failed, please try again.",
			captchaUnavailable: "The verification could not be loaded. Check your connection or disable your content blocker, then reload the page.",
			invalid: "Please check the fields and try again.",
			e2ee: "Your message is forwarded to me end-to-end encrypted (E2EE) using the Matrix communication protocol.",
		},
	},
	fr: {
		titles: { description: "whoami", skills: "compétences", projects: "projets", hackathons: "hackathons", links: "liens", contact: "contact" },
		intro: `Bonjour, je suis Nathan « Gun8hoot » Clavel, étudiant à 42 Le Havre (France), avec pour ambition de faire carrière dans la cybersécurité.`,
		story: [
			"J'utilise des ordinateurs depuis tout petit, mais je ne me suis vraiment intéressé à la cybersécurité qu'en tombant sur des vidéos et des articles parlant du travail du collectif Bellingcat. La façon dont ils utilisent l'OSINT dans leurs recherches m'a tellement impressionné que je me suis mis à creuser le sujet par moi-même.",
			"Je suis ensuite passé au pentest, puis au développement bas niveau et à la rétro-ingénierie, et depuis, je m'enfonce toujours plus profondément dans l'informatique.",
		],
		searching: "Je suis actuellement à la recherche d'un stage de 4 à 6 mois, principalement en administration système, dans la France entière, à partir de janvier 2027.", // TO CREATE REDIRECTION
		ssh: "Une version « terminal » de ce portfolio est disponible. Pour y accéder, connectez-vous à l'aide de : ssh portfolio@nathan.clavel.sh",
		states: { finished: "Terminé", wip: "En cours" },
		statuses: { open: "Open source", closed: "Code fermé" },
		hackathon: { organizer: "organisé par", date: "date", duration: "durée", location: "lieu" },
		project: { description: "description", learned: "ce que j'ai appris", viewRepo: "Voir le dépôt", close: "Fermer", enlarge: "Agrandir l'image" },
		contact: {
			nameLabel: "Nom",
			emailLabel: "Email",
			messageLabel: "Message",
			send: "Envoyer",
			sending: "Envoi…",
			success: "Message envoyé — merci, je vous répondrai très bientôt !",
			error: "Une erreur est survenue, réessayez plus tard.",
			captchaMissing: "Merci de terminer d'abord la vérification.",
			captchaFailed: "La vérification a échoué, réessayez.",
			captchaUnavailable: "La vérification n'a pas pu être chargée. Vérifiez votre connexion ou désactivez votre bloqueur de contenu, puis rechargez la page.",
			invalid: "Merci de vérifier les champs et de réessayer.",
			e2ee: "Votre message m'est transmis chiffré de bout en bout (E2EE) via le protocole de communication Matrix.",
		},
	},
};

const PROFILES: Profile[] = [
	{ label: "LinkedIn", href: "https://www.linkedin.com/in/clavel-nathan" },
	{ label: "GitHub", href: "https://github.com/Gun8hoot" },
	{ label: "Root-Me", href: "https://www.root-me.org/Gun8hoot" },
	{ label: "HackTheBox", href: "https://app.hackthebox.com/public/users/1595967" },
	{ label: "TryHackMe", href: "https://tryhackme.com/p/Gun8hoot" },
	{ label: "CryptoHack", href: "https://cryptohack.org/user/Gun8hoot/" },
	{ label: "Email", href: "mailto:nathan.clavel@tutamail.com" },
];

// TODO: the remaining `picture` fields below are still plain string placeholders — they will
// 404 (and fall back to the full-width text layout) until you add the file under
// src/assets/logos/ AND `import` it at the top of this file like midonaPicture above.
const PROJECTS: Project[] = [
	{
		label: "Midona", state: "wip", status: "open",
		stack: ["C++", "ASM", "GNU Make"],
		categories: [
			{ en: "Offensive security", fr: "Sécurité offensive" },
			{ en: "Low-level programming", fr: "Programmation bas niveau" },
		],
		shortDescription: {
			en: "A runtime crypter for ELF binaries that compresses them with LZ4 and encrypts them with AES-256.",
			fr: "Un crypter runtime pour binaires ELF, qui les compresse avec LZ4 et les chiffre en AES-256 avant leur exécution.",
		},
		description: {
			en: "Midona takes an ELF binary, compresses it with LZ4 and encrypts it with AES-256. At runtime, the program decrypts itself in memory without ever writing the unencrypted version back to disk, which makes reverse engineering much harder.",
			fr: "Midona prend un programme ELF, le compresse avec LZ4 et le chiffre en AES-256. À l'exécution, le programme se déchiffre en mémoire sans jamais écrire la version en clair sur le disque, ce qui complique la rétro-ingénierie.",
		},
		learned: {
			en: "Implementing AES-256 and LZ4 myself gave me a real understanding of how these two algorithms work internally. It was also the first time I got to apply my assembly skills on a concrete project, after having learned them in a more theoretical setting. Finally, working directly with ELF files taught me their structure in depth.",
			fr: "Implémenter moi-même AES-256 et LZ4 m'a fait vraiment comprendre le fonctionnement interne de ces deux algorithmes. Ça a aussi été l'occasion de mettre en pratique mes compétences en assembleur sur un projet concret pour la première fois, après les avoir acquises de façon plus théorique. Enfin, travailler directement sur des fichiers ELF m'a permis d'en comprendre la structure en profondeur.",
		},
		picture: midonaPicture,
		href: "https://github.com/Gun8hoot/Midona",
	},
	{
		// Assumption: marked "wip" since a homelab is an ongoing, continuously evolving setup
		// rather than something that's ever really "finished" — change if you'd rather call it done.
		label: "Homelab", state: "wip", status: "open",
		stack: ["Docker", "Linux", "Proxmox"],
		categories: [
			{ en: "System administration", fr: "Administration système" },
			{ en: "Virtualization", fr: "Virtualisation" },
		],
		shortDescription: {
			en: "Three-node infrastructure dedicated to self-hosting services and malware analysis in an isolated environment.",
			fr: "Infrastructure à trois noeuds dédiée à l'auto-hébergement de services et à l'analyse de malware en environnement isolé.",
		},
		description: {
			en: "My homelab is made of three machines with very different jobs. The first, a Raspberry Pi, hosts services I use every day: ad blocking, a media server, a monitoring dashboard and my own Git server. The second, a laptop running Proxmox, is mainly a lab where I can safely open and study malware inside virtual machines, fully cut off from the rest of my network, but it also runs regular virtual machines for other work. The third laptop handles file storage and processing services such as Jellyfin and Forgejo.",
			fr: "Mon homelab est composé de trois machines aux rôles bien distincts. La première, un Raspberry Pi, héberge des services que j'utilise au quotidien : blocage de publicités, serveur multimédia, tableau de bord de supervision et mon propre serveur Git. La deuxième, un portable sous Proxmox, sert avant tout de laboratoire où je peux étudier des malwares en toute sécurité dans des machines virtuelles, complètement coupées du reste de mon réseau, mais fait aussi tourner des machines virtuelles classiques pour d'autres travaux. Le troisième portable gère les services de stockage et de traitement de fichiers, comme Jellyfin et Forgejo.",
		},
		learned: {
			en: "This project strengthened my network administration skills, particularly around DNS configuration, port forwarding, and setting up a managed switch, which I had never done before. It also taught me what it takes to build and maintain a self-hosted infrastructure over time, especially making sure each service is configured properly. It was my first experience with Proxmox.",
			fr: "Ce projet a renforcé mes compétences en administration réseau, notamment la configuration DNS, le port forwarding et la mise en place d'un switch manageable, que je n'avais encore jamais pratiquée. Il m'a aussi appris ce qu'implique la construction et le maintien dans la durée d'une infrastructure auto-hébergée, en particulier la bonne configuration de chaque service. C'était aussi ma première expérience avec Proxmox.",
		},
		picture: "",
		href: "https://github.com/gun8hoot/homelab",
	},
	{
		label: "Inception", state: "finished", status: "open",
		stack: ["Docker", "Shell", "GNU Make"],
		categories: [
			{ en: "Infrastructure", fr: "Infrastructure" },
			{ en: "Virtualization", fr: "Virtualisation" },
		],
		shortDescription: {
			en: "Containerized infrastructure built with Docker Compose to host a WordPress site, using NGINX, PHP-FPM and MariaDB.",
			fr: "Infrastructure conteneurisée via Docker Compose pour héberger un site WordPress, avec NGINX, PHP-FPM et MariaDB.",
		},
		description: {
			en: "Inception is a solo 42 project where you build a containerized WordPress infrastructure from scratch using Docker Compose, without relying on pre-built Docker images. NGINX is the infrastructure's sole entry point: it routes requests to the appropriate internal services without exposing them directly. The infrastructure consists of three containers (NGINX, WordPress/PHP-FPM and MariaDB), each built from its own Dockerfile.",
			fr: "Inception est un projet solo de 42 où l'on construit de zéro une infrastructure WordPress conteneurisée avec Docker Compose, sans utiliser d'images Docker préfabriquées. NGINX est l'unique point d'entrée de l'infrastructure : il redirige les requêtes vers les bons services internes sans jamais les exposer directement. L'infrastructure comprend trois conteneurs (NGINX, WordPress/PHP-FPM et MariaDB), chacun construit à partir de son propre Dockerfile.",
		},
		learned: {
			en: "This project gave me a deep understanding of Docker: building images from scratch with Dockerfiles, managing named volumes for data persistence, and setting up container networking. I also learned to configure services I didn't know in detail beforehand, such as NGINX (including TLS setup), MariaDB, and PHP-FPM, and to get them communicating with each other in a multi-container architecture.",
			fr: "Ce projet m'a fait comprendre Docker en profondeur : la construction d'images depuis zéro avec des Dockerfiles, la gestion des volumes nommés pour la persistance des données, ainsi que la mise en réseau de conteneurs. J'ai également appris à configurer moi-même des services que je ne connaissais pas en détail, comme NGINX (avec la gestion du TLS), MariaDB ou encore PHP-FPM, et à les faire communiquer entre eux dans une architecture multi-conteneurs.",
		},
		picture: "",
		href: "https://github.com/Gun8hoot/42-Common-Core/tree/main/inception",
	},
	{
		label: "ft_transcendence", state: "finished", status: "open",
		stack: ["HTML", "CSS", "JavaScript", "TypeScript", "Docker"],
		categories: [
			{ en: "Web development", fr: "Développement web" },
			{ en: "Backend development", fr: "Développement backend" },
			{ en: "DevOps", fr: "DevOps" },
		],
		shortDescription: {
			en: "Online multiplayer game inspired by slither.io, with a retro interface styled after MS-DOS and Windows 98.",
			fr: "Jeu multijoueur en ligne inspiré de slither.io, avec une interface rétro imitant MS-DOS et Windows 98.",
		},
		description: {
			en: "ft_transcendence is 42's final group project for the common core. Since the subject leaves a lot of freedom, we chose to build a slither.io-style game with a retro Windows 98 design. To run the game, our infrastructure includes: a reverse proxy (NGINX) that routes requests to the right containers and serves the frontend assets; a NoSQL database (MongoDB) storing user credentials and scores; an API split into several microservices; a service called Anubis that protects the infrastructure against bots and AI; and a container hosting the game server, which manages the state of the ongoing match.",
			fr: "ft_transcendence est le projet de groupe final du tronc commun de 42. Le sujet laissant une grande liberté, nous avons choisi de réaliser un jeu similaire à slither.io, avec un design rétro inspiré de Windows 98. Pour faire fonctionner le jeu, notre infrastructure comprend : un reverse proxy (NGINX) qui redirige les requêtes vers les bons conteneurs et sert les différents éléments du frontend ; une base de données NoSQL (MongoDB) qui stocke les identifiants, mots de passe et scores des utilisateurs ; une API répartie en plusieurs microservices ; un service nommé Anubis qui protège l'infrastructure contre les bots et les IA ; et un conteneur hébergeant le serveur de jeu, qui gère l'état de la partie en cours.",
		},
		learned: {
			en: "This project marked my first real experience with web development. I designed and built the infrastructure and backend, including the API and the gateway, and had to get the different services communicating reliably.",
			fr: "Ce projet a marqué ma première véritable expérience du développement web. J'ai conçu et construit l'infrastructure et le backend, dont l'API et la gateway, et j'ai dû faire communiquer les différents services de façon fiable.",
		},
		picture: transcendencePreview,
		href: "https://github.com/banne227/ft_transcendence/",
	},
	{
		label: "Cube3D", state: "finished", status: "open",
		stack: ["C", "GNU Make"],
		categories: [
			{ en: "Game development", fr: "Développement de jeux" },
			{ en: "Low-level programming", fr: "Programmation bas niveau" },
		],
		shortDescription: {
			en: "Raycasting renderer inspired by Wolfenstein 3D, written in C with miniLibX, for first-person maze exploration.",
			fr: "Moteur de rendu en raycasting inspiré de Wolfenstein 3D, écrit en C avec la miniLibX, pour explorer un labyrinthe à la première personne.",
		},
		description: {
			en: "cub3D is a 42 common core project in which we built a raycasting rendering engine in C, capable of generating a first-person 3D view in real time. The program lets you explore a maze defined in a .cub scene file, which describes the wall layout, the textures depending on their orientation (north, south, east, west), and the floor and ceiling colors.",
			fr: "cub3D est un projet du tronc commun de 42, dans lequel nous avons développé en C un moteur de rendu en raycasting capable de générer en temps réel une vue 3D à la première personne. Le programme permet d'explorer un labyrinthe défini dans un fichier de scène au format .cub, qui décrit la disposition des murs, les textures selon leur orientation (nord, sud, est, ouest) ainsi que les couleurs du sol et du plafond.",
		},
		learned: {
			en: "I implemented the complete map file parsing, door handling, a minimap with a field-of-view ray, and the weapon system. Keeping the game smooth also took optimization work.",
			fr: "J'ai implémenté l'intégralité du parsing du fichier de carte, la gestion des portes, une minimap avec un rayon de champ de vision, ainsi que le système d'arme. Garder le jeu fluide a aussi demandé un travail d'optimisation.",
		},
		picture: cube3dPreview,
		href: "https://github.com/Gun8hoot/Cube3D",
	},
	{
		label: "Minishell", state: "finished", status: "open",
		stack: ["C", "GNU Make"],
		categories: [
			{ en: "Systems programming", fr: "Programmation système" },
			{ en: "Low-level programming", fr: "Programmation bas niveau" },
		],
		shortDescription: {
			en: "Interactive shell written in C, with support for redirections, pipes and environment variables.",
			fr: "Shell interactif en C, avec gestion des redirections, des pipes et des variables d'environnement.",
		},
		description: {
			en: "Minishell is a 42 group project in which we recreated a Bash-like command interpreter, written in C. It supports several builtins (echo, cd, whoami, among others), the execution of external commands looked up via the $PATH environment variable, and input/output redirection to files or between processes through pipes.",
			fr: "Minishell est un projet de groupe de 42 dans lequel nous avons recréé un interpréteur de commandes inspiré de Bash, écrit en C. Il prend en charge plusieurs builtins (echo, cd, whoami, entre autres), l'exécution de commandes externes recherchées dans les chemins de la variable d'environnement $PATH, ainsi que la redirection des entrées/sorties vers des fichiers ou entre processus via des pipes.",
		},
		learned: {
			en: "This project gave me a solid understanding of how a shell like Bash works internally: reading input, processing it, and executing it. I also learned to use Unix pipes through the pipe() system call wrapper in C. The project represented commands using an AST (abstract syntax tree), which was my first practical exposure to binary trees.",
			fr: "Ce projet m'a donné une solide compréhension du fonctionnement interne d'un shell comme Bash : la lecture de l'entrée, son traitement, puis son exécution. J'ai aussi appris à utiliser les pipes Unix via le wrapper d'appel système pipe() en C. Le projet représentait les commandes à l'aide d'un AST (arbre syntaxique abstrait) : c'était la première fois que je manipulais des arbres binaires.",
		},
		picture: minishellPreview,
		href: "https://github.com/thlibers/minishell",
	},
	{
		label: "PyFTPAnon", state: "finished", status: "open",
		stack: ["Python"],
		categories: [
			{ en: "Offensive security", fr: "Sécurité offensive" },
			{ en: "Network programming", fr: "Programmation réseau" },
		],
		shortDescription: {
			en: "A Python scanner that checks whether an FTP server allows anonymous, account-free logins.",
			fr: "Un scanner Python qui vérifie si un serveur FTP autorise les connexions anonymes sans compte.",
		},
		description: {
			en: "PyFTPAnon is a Python tool that scans an FTP server to detect whether anonymous access is enabled — a misconfiguration that lets anyone log in with the anonymous:anonymous credentials and freely access the hosted files.",
			fr: "PyFTPAnon est un outil Python qui scanne un serveur FTP pour détecter si l'accès anonyme y est activé, une mauvaise configuration qui laisse n'importe qui se connecter avec l'identifiant anonymous:anonymous et accéder librement aux fichiers hébergés.",
		},
		learned: {
			en: "This project introduced me to the fundamentals of the FTP protocol, including client-server file access. It was also my first time using Python.",
			fr: "Ce projet m'a initié aux fondamentaux du protocole FTP, notamment l'accès aux fichiers entre client et serveur. J'y ai aussi découvert Python.",
		},
		picture: "",
		href: "https://github.com/Gun8hoot/PyFTPAnon",
	},
	{
		label: "WWipp", state: "finished", status: "open",
		stack: ["C", "GNU Make"],
		categories: [
			{ en: "Offensive security", fr: "Sécurité offensive" },
			{ en: "Low-level programming", fr: "Programmation bas niveau" },
		],
		shortDescription: {
			en: "A Linux wiper written in C that walks a filesystem and securely erases every file it finds.",
			fr: "Un wiper pour Linux écrit en C qui parcourt un système de fichiers et efface chaque fichier de façon sécurisée.",
		},
		description: {
			en: "WWipp is an educational C tool that replicates the behavior of a wiper — a type of malware that renders file contents unrecoverable. It recursively walks the files and directories given as arguments and erases them using the Gutmann method (35 overwrite passes), spreading the work across multiple threads to wipe several files in parallel.",
			fr: "WWipp est un outil éducatif en C qui reproduit le comportement d'un wiper, un type de malware qui rend le contenu des fichiers irrécupérable. Il parcourt récursivement les fichiers et dossiers passés en argument et les efface grâce à l'algorithme de Gutmann (35 passes de réécriture), en répartissant le travail sur plusieurs threads pour effacer plusieurs fichiers en parallèle.",
		},
		learned: {
			en: "This project gave me a clear understanding of how Linux manages files on disk, and why deletion alone does not erase file content. It was also good C practice.",
			fr: "Ce projet m'a donné une compréhension claire de la façon dont Linux gère les fichiers sur le disque, et de pourquoi la suppression seule n'efface pas le contenu d'un fichier. C'était aussi un bon exercice de C.",
		},
		picture: "",
		href: "https://github.com/Gun8hoot/WWipp",
	},
	{
		label: "ft_irc", state: "finished", status: "open",
		stack: ["C++", "GNU Make"],
		categories: [
			{ en: "Network programming", fr: "Programmation réseau" },
			{ en: "Systems programming", fr: "Programmation système" },
		],
		shortDescription: {
			en: "Multi-client IRC server written in C++98, handled in a single thread via an I/O multiplexer, with channel management, messaging and channel modes.",
			fr: "Serveur IRC multi-clients en C++98, géré en un seul thread via un multiplexeur d'entrées/sorties, avec gestion des salons, des messages et des modes de canal.",
		},
		description: {
			en: "ft_irc is a 42 common core group project in which we built an IRC server in C++98, without spawning additional processes or threads to distribute the load: all connection handling relies on I/O multiplexing via poll. The server allows multiple users to connect simultaneously and supports authentication, channel creation and management (with channel modes), as well as private and channel messaging.",
			fr: "ft_irc est un projet de groupe du tronc commun de 42, dans lequel nous avons construit un serveur IRC en C++98, sans créer de processus ou de thread supplémentaire pour répartir la charge : toute la gestion des connexions repose sur un multiplexage d'entrées/sorties via poll. Le serveur permet à plusieurs utilisateurs de se connecter simultanément et prend en charge l'authentification, la création et la gestion de salons (avec leurs modes), ainsi que l'échange de messages privés et de canal.",
		},
		learned: {
			en: "This project taught me the IRC protocol end to end, from client identification to channel and message handling. It also deepened my knowledge of Unix sockets, as the server manages multiple client connections simultaneously.",
			fr: "Ce projet m'a appris le protocole IRC de bout en bout, de l'identification des clients à la gestion des salons et des messages. Il a aussi approfondi mes connaissances des sockets Unix, le serveur gérant plusieurs connexions clientes simultanément.",
		},
		picture: "",
		href: "https://github.com/thlibers/irc",
	},
	{
		label: "Portfolio", state: "finished", status: "open",
		stack: ["TypeScript", "CSS", "HTML"],
		categories: [
			{ en: "Web development", fr: "Développement web" },
			{ en: "DevOps", fr: "DevOps" },
		],
		shortDescription: {
			en: "The terminal-themed site you're on right now, built with React and served with Bun.",
			fr: "Le site au thème terminal que vous consultez en ce moment, construit avec React et servi avec Bun.",
		},
		description: {
			en: "This is the site you're currently on. The frontend is built with React and served directly by Bun, while the contact form talks to a separately deployed Express API. For the design, I wanted a look reminiscent of text-based interfaces (TUIs), blended with Markdown file formatting. The colors come from the Kanagawa Dragon palette, one I'm particularly fond of. To make the site more accessible, technical and software terms are underlined, and each one opens an explanatory card on hover or tap.",
			fr: "C'est le site sur lequel vous vous trouvez actuellement. Le frontend est développé en React et servi directement par Bun, tandis que le formulaire de contact communique avec une API Express déployée séparément. Pour le design, je voulais un rendu rappelant les interfaces en mode texte (TUI), mélangé au formatage d'un fichier Markdown. Les couleurs s'inspirent de la palette Kanagawa Dragon, que j'apprécie particulièrement. Pour rendre le site plus accessible, les termes techniques et logiciels sont soulignés : au survol ou au tap, chacun ouvre une carte explicative.",
		},
		learned: {
			en: "This was my first experience managing and securing a production server, including a complete DNS setup with Cloudflare and a real-world NGINX configuration. The frontend was built with AI assistance, as web development is not my primary field.",
			fr: "Ce fut ma première expérience de gestion et de sécurisation d'un serveur en production, incluant une configuration DNS complète avec Cloudflare et une configuration NGINX en conditions réelles. Le frontend a été réalisé avec l'assistance de l'IA, le développement web n'étant pas mon domaine principal.",
		},
		picture: "",
		href: "https://github.com/Gun8hoot/portfolio",
	},
];

// An empty list hides the hackathons section.
const HACKATHONS: Hackathon[] = [
	{
		name: "42 x DINUM",
		status: "open",
		stack: ["Python", "TypeScript", "Docker", "GNU Make"],
		// TODO: put the PassOn screenshot under src/assets/images/preview/ and import it at the top
		// of this file like ctrl_tuiPreview. Until then the window shows the text only.
		picture: "",
		organizer: { en: "42, DINUM", fr: "42, DINUM" },
		date: "2025-09-14",
		duration: { en: "5 days", fr: "5 jours" },
		location: { en: "Forty-Two, Isle of Oléron, France", fr: "Forty-Two, Île d'Oléron, France" },
		position: { en: "", fr: "" },
		link: "https://github.com/liliane0128/PassOn_Dinum",
		description: {
			en: "This project was part of a hackathon organized by 42 and DINUM, the French government's digital agency: our team built PassOn, an assistant that helps a civil servant leaving a job hand their work over properly. It reads through someone's documents and files and uses AI to turn them into a clear, structured handover sheet, which the employee can check and their manager can still correct, all inside the government's own office tools, so nothing leaves their existing account. I built the infrastructure and the backend.",
			fr: "Ce projet faisait partie d'un hackathon organisé par 42 et la DINUM, l'agence numérique de l'État : notre équipe y a construit PassOn, un assistant qui aide un agent à bien transmettre son travail quand il quitte son poste. Il lit les documents et fichiers de la personne puis utilise l'IA pour les transformer en une fiche de passation claire et structurée, que l'agent peut vérifier et que son manager peut encore corriger, le tout dans les outils bureautiques de l'État, sans que rien ne sorte de son compte existant. J'ai réalisé l'infrastructure et le backend.",
		},
		learned: {
			en: "Building the backend for this project gave me practical experience with the Django framework, structuring routes, data and logic under the time constraints of a hackathon.",
			fr: "Construire le backend de ce projet m'a donné une expérience pratique du framework Django, en structurant les routes, les données et la logique sous les contraintes de temps d'un hackathon.",
		},
	},
];

// A hackathon opens in the same window as a project.
const hackathonWindow = (h: Hackathon): ProjectWindowData => ({
	label: h.name,
	state: "finished",
	status: h.status,
	stack: h.stack,
	description: h.description,
	learned: h.learned,
	picture: h.picture,
	href: h.link,
});

// "2025-03-14" -> "March 14, 2025" / "14 mars 2025"
const formatDate = (iso: string, lang: Lang) =>
	new Date(iso).toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const SKILLS: SkillGroup[] = [
	{ label: { en: "languages", fr: "langages" }, items: ["C", "C++", "JS", "TS", "Shell", "Python", "GNU Make", "ASM x86-x64"] },
	{ label: { en: "reversing", fr: "reverse" }, items: ["Ghidra", "Radare2", "JADX"] },
	{ label: { en: "systems", fr: "systèmes" }, items: ["Linux", "Docker", "Git", "AppArmor"] },
	{ label: { en: "services", fr: "services" }, items: ["NGINX"] },
	{ label: { en: "security", fr: "sécurité" }, items: ["Hashcat", "Burp Suite"] },
	{ label: { en: "network", fr: "réseaux"}, items: ["Wireshark", "nmap"]},
	{ label: { en: "protocols", fr: "protocoles" }, items: ["IP", "SSH", "DHCP", "HTTP", "DNS", "FTP"] },
	{ label: { en: "documentations", fr: "documentations" }, items: ["Office 365", "Markdown"] },
];

// "https://www.github.com/Gun8hoot/" -> "github.com/Gun8hoot"
// "mailto:contact@nathan.clavel.sh"  -> "contact@nathan.clavel.sh"
const shortUrl = (href: string) =>
	href.replace(/^https?:\/\/(www\.)?/, "").replace(/^mailto:/, "").replace(/\/$/, "");

// The lines that fall in one after another when the page appears after the boot, in page order.
const FALL_LINES = [
	".name",
	".section_title",
	".description > p",
	".social > li",
	".skill_row",
	".project > li",
	".hackathons > li",
	".contact_form > .contact_field",
	".contact_form > .contact_note",
	".contact_form > .contact_submit",
].join(", ");

// animated: the intro animations are on (the name first, then every line falls in);
// off: the page just slides in from the right.
export function Portfolio({ lang, animated = false }: { lang: Lang; animated?: boolean })
{
	// Read once, when the page appears: switching the toggle later only counts for the next visit
	// (changing it now would replay the entrance).
	const [intro] = useState(animated);
	const mainRef = useRef<HTMLElement>(null);
	const t = UI[lang];
	const [openProject, setOpenProject] = useState<ProjectWindowData | null>(null);
	// Placeholder pictures ("" while a screenshot does not exist yet) are known broken
	// without any request: seed them so those windows open in the full-width layout
	// right away, like the old eager preload did.
	const [brokenPictures, setBrokenPictures] = useState<Set<string>>(
		() => new Set([...PROJECTS, ...HACKATHONS].filter((p) => !p.picture).map((p) => p.picture)),
	);
	const copyToast = useCopyToast();

	// Clicking the Email link copies the address instead of opening the visitor's mail client.
	const copyEmail = async (e: MouseEvent, href: string) => {
		e.preventDefault();
		const email = href.replace(/^mailto:/, "");
		try {
			await navigator.clipboard.writeText(email);
		} catch {
			// Clipboard API unavailable (older Safari, non-HTTPS, permission denied): fall back
			// to the old select-and-copy trick with a throwaway, invisible textarea.
			try {
				const area = document.createElement("textarea");
				area.value = email;
				area.style.position = "fixed";
				area.style.opacity = "0";
				document.body.appendChild(area);
				area.select();
				document.execCommand("copy");
				document.body.removeChild(area);
			} catch {
				return; // copying truly isn't possible here: don't claim it worked
			}
		}
		copyToast.show();
	};

	// The boothist screen leaves the page scrolled to the bottom: start at the top.
	useLayoutEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	// Intro: number the lines in page order (before the first paint) so each one falls in
	// a little after the previous one. The name comes first, alone.
	useLayoutEffect(() => {
		if (!intro || !mainRef.current) return;
		let n = 0;
		for (const el of mainRef.current.querySelectorAll<HTMLElement>(FALL_LINES)) {
			el.classList.add("fall");
			if (el.classList.contains("name")) {
				el.classList.add("fall--name");
			} else {
				el.style.setProperty("--fall", String(n++));
			}
		}
	}, [intro]);

	// Touch visitors get no hover: warm the ProjectWindow chunk a little after the page
	// appears, so a first tap still opens the window instantly (its picture then loads
	// on the tap itself, via primeProject inside the onClick).
	useEffect(() => {
		const id = window.setTimeout(() => void loadProjectWindow(), 1500);
		return () => window.clearTimeout(id);
	}, []);

	// Hover / keyboard focus: the visitor is one step from opening this project's window.
	// Fetch that project's picture (the preview GIFs weigh up to 17 MB — nothing is
	// downloaded before this point) and make sure the ProjectWindow chunk is loaded, so
	// both are ready before the click lands. A failing picture is remembered the same way
	// the old page-load preload did, so the window still opens in the full-width layout
	// on its very first paint.
	const primed = useRef<Set<string>>(new Set());
	const primeProject = (picture: string) => {
		void loadProjectWindow();
		if (!picture || primed.current.has(picture)) return;
		primed.current.add(picture);
		const img = new Image();
		img.onerror = () =>
			setBrokenPictures((prev) => (prev.has(picture) ? prev : new Set(prev).add(picture)));
		img.src = picture;
	};

	return (
		<TermProvider lang={lang}>
			<main ref={mainRef} className={`portfolio ${intro ? "portfolio--fall" : "portfolio--slide"}`}>
				<h1 className="name">
					Nathan "Gun8hoot" Clavel<span className="cursor" aria-hidden="true">█</span>
				</h1>

				<h2 className="section_title">{t.titles.description}</h2>
				<div className="description">
					<p>{renderTerms(t.intro)}</p>
					{t.story.map((paragraph) => (
						<p key={paragraph}>{renderTerms(paragraph)}</p>
					))}
					<p>{renderTerms(t.searching)}</p>
					{/*<p>{renderTerms(t.ssh)}</p>*/}
				</div>

				<h2 className="section_title">{t.titles.links}</h2>
				<ul className="social">
					{PROFILES.map(({ label, href }) =>
						label === "Email" ? (
							<li key={label}>
								{/* copies the address instead of opening a mail client; href kept so middle-click
								   / "open in new tab" / screen readers still get a real mailto: link */}
								<a className="link" href={href} onClick={(e) => copyEmail(e, href)}>
									<span className="link_name">{label}</span>
									<span className="link_url">{shortUrl(href)}</span>
								</a>
							</li>
						) : (
							<li key={label}>
								<a className="link" href={href} target="_blank" rel="noopener noreferrer">
									<span className="link_name">{label}</span>
									<span className="link_url">{shortUrl(href)}</span>
								</a>
							</li>
						),
					)}
				</ul>

				<h2 className="section_title">{t.titles.projects}</h2>
				<ul className="project">
					{PROJECTS.map((project) => {
						const { label, state, status, stack, categories, shortDescription, picture } = project;
						return (
							<li key={label}>
								{/* clicking a project opens the ProjectWindow instead of navigating away;
							    hover / focus fetches its picture first (lazy, see primeProject) */}
								<button
								type="button"
								className="link"
								onPointerEnter={() => primeProject(picture)}
								onFocus={() => primeProject(picture)}
								onClick={() => {
									primeProject(picture);
									setOpenProject(project);
								}}
							>
									<span className="link_name">{label}</span>
									<span className={`project_state ${state === "finished" ? "project_state--done" : "project_state--wip"}`}>{t.states[state]}</span>
									<span className="link_url">{t.statuses[status]}</span>
							</button>
							{/* one line under the project row: languages/tools on the left,
							    categories right-aligned under the status tag */}
							<div className="project_meta">
								<p className="project_stack">{stack.join(", ")}</p>
								{categories.length > 0 && (
									<p className="project_categories">{categories.map((c) => c[lang]).join(", ")}</p>
								)}
							</div>
								{shortDescription[lang] && <p className="project_desc">{renderTerms(shortDescription[lang])}</p>}
							</li>
						);
					})}
				</ul>

				{openProject && (
					// the fallback is the dimmed backdrop alone, so even the very first window
					// gives instant feedback if its chunk is not loaded yet
					<Suspense fallback={<div className="project_overlay" />}>
						<ProjectWindow
							key={openProject.label}
							project={openProject}
							lang={lang}
							pictureBroken={brokenPictures.has(openProject.picture)}
							ui={{
								description: t.project.description,
								learned: t.project.learned,
								viewRepo: t.project.viewRepo,
								close: t.project.close,
								enlarge: t.project.enlarge,
								states: t.states,
								statuses: t.statuses,
							}}
							onClose={() => setOpenProject(null)}
						/>
					</Suspense>
				)}

				{HACKATHONS.length > 0 && (
					<>
						<h2 className="section_title">{t.titles.hackathons}</h2>
						<ul className="hackathons">
							{HACKATHONS.map((hackathon) => {
								const { name, status, organizer, date, duration, location, position, picture } = hackathon;
								return (
								<li key={`${name}-${date}`}>
									{/* like a project: opens the ProjectWindow instead of navigating away,
								    with the same hover / focus prefetch of its picture */}
									<button
									type="button"
									className="link"
									onPointerEnter={() => primeProject(picture)}
									onFocus={() => primeProject(picture)}
									onClick={() => {
										primeProject(picture);
										setOpenProject(hackathonWindow(hackathon));
									}}
								>
										<span className="link_name">{name}</span>
										<span className="hack_position">{position[lang]}</span>
										<span className="link_url">{t.statuses[status]}</span>
									</button>
									<dl className="hack_meta">
										<div><dt>{t.hackathon.organizer}</dt><dd>{organizer[lang]}</dd></div>
										<div><dt>{t.hackathon.date}</dt><dd>{formatDate(date, lang)}</dd></div>
										<div><dt>{t.hackathon.duration}</dt><dd>{duration[lang]}</dd></div>
										<div><dt>{t.hackathon.location}</dt><dd>{renderTerms(location[lang])}</dd></div>
									</dl>
								</li>
								);
							})}
						</ul>
					</>
				)}

				<h2 className="section_title">{t.titles.contact}</h2>
				<ContactForm ui={t.contact} lang={lang} />
			</main>

			{copyToast.toast !== null && (
				<CopyToast lang={lang} toastKey={copyToast.toast} onClose={copyToast.hide} />
			)}
		</TermProvider>
	);
}
