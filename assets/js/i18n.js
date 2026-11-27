/*
	Traduction du site : français (texte d'origine dans index.html), anglais et espagnol.
	Chaque texte traduisible porte un attribut data-i18n="clé" dans index.html.
	Pour modifier une traduction, change le texte correspondant à la clé ci-dessous.
*/

(function () {

	var translations = {

		en: {
			"hero.kicker": "Portfolio · Bachelor in Business & Marketing (BUT TC)",
			"hero.title": "Hi, I'm <strong>Augustin Tissier</strong>",
			"hero.lead": "Second-year student at IUT Montpellier-Sète, Customer Success Manager at Alchi.ai and creator of the Surpasse Toi app.",
			"hero.discover": "Discover",
			"hero.cv": "My resume",

			"one.title": "Who am I?",
			"one.p1": "My name is Augustin and I'm a second-year student in a Bachelor in Business and Marketing (BUT TC) at IUT Montpellier-Sète. I'm training in marketing, sales, communication and IT.",
			"one.p2": "My career goal is mainly entrepreneurship. In the long run, I want to create and grow my own company, offering innovative services or solutions that meet real needs. I want to build a meaningful project that brings real added value and helps people in different fields. Entrepreneurship appeals to me for the freedom it offers, the variety of tasks, the responsibilities and the opportunities to grow.",
			"one.p3": "I'm also open to another career path: finance. This field interests me for its strategic, analytical and economic side. After my bachelor's degree, I could go on to a master's degree specialised in finance, to gain in-depth skills and move towards a career in this sector.",

			"two.title": "My skills",
			"two.p1": "During my business studies, I have developed skills in sales and negotiation, marketing, communication, management and digital tools (Excel, Canva, GIMP, HTML/CSS).",
			"two.p2": "To learn more about my background, you can read my <a href=\"augustin.cv.pdf\" target=\"_blank\">resume by clicking here</a>.",
			"two.p3": "My motivations and goals are detailed in my <a href=\"augustin.lm.pdf\" target=\"_blank\">cover letter</a>.",

			"pro.title": "Professional projects",
			"pro.intro": "My work experience.",
			"pro.alchi": "Since May 2026, I have been a Customer Success Manager at Alchi.ai, a sales SaaS platform. I support clients every day, run email prospecting sequences, create Instagram videos and help develop new features.",
			"pro.gend.title": "Gendarmerie reservist",
			"pro.gend": "Since January 2026, I have been a reservist in the French Gendarmerie at the Lepic barracks in Montpellier. This experience teaches me rigour, discipline and teamwork under instructions, as well as stress management and composure in demanding situations.",
			"pro.plage.title": "Beach attendant",
			"pro.plage": "In summer 2023, I worked as a beach attendant at Zenith plage in Palavas. I developed my sense of service and customer relations, my ease with the public, as well as my stamina and autonomy within a seasonal team.",

			"perso.title": "Personal projects",
			"perso.intro": "What I build and what I love outside of class.",
			"perso.surpasse": "I created Surpasse Toi on my own: a discipline and goal-tracking app with an AI coach. I built it with Claude Code, managed the code on GitHub and deployed it on Vercel. The app is currently in free beta.",
			"perso.voyage.title": "Travel",
			"perso.voyage": "I travelled to the United States, where I discovered New York, Boston and Chicago. These trips allowed me to practise English every day, discover another culture and another way of doing business, and broaden my horizons.",
			"perso.sport.title": "Sport",
			"perso.sport": "Sport plays a big part in my life: 9 years of handball, badminton for 3 years and running, with a half marathon in 1h39 and a 5 km in 18:50. It has taught me perseverance, team spirit and a taste for hard work.",

			"tools.title": "Tools I master",
			"tools.intro": "The apps I use every day.",
			"tools.lemlist.title": "Prospecting: lemlist",
			"tools.lemlist": "I use lemlist to create email prospecting campaigns: automated sequences, personalised messages, follow-ups and results analysis (open and reply rates) to improve performance.",
			"tools.dev.title": "Development & AI",
			"tools.dev": "I build websites and apps with Claude Code. I use GitHub to manage my code, Vercel and Cloudflare to deploy, Supabase for databases and Hermes Agent to automate tasks.",
			"tools.office.title": "Office & design",
			"tools.office": "I master Excel (formulas, charts and dashboards), Word for professional documents and Canva to create communication visuals. I also have a basic knowledge of GIMP and HTML/CSS, as this website shows.",

			"contact.title": "Contact",
			"contact.linkedin": "My LinkedIn",
			"btn.view": "View"
		},

		es: {
			"hero.kicker": "Portafolio · Grado en Técnicas de Comercialización (BUT TC)",
			"hero.title": "Hola, soy <strong>Augustin Tissier</strong>",
			"hero.lead": "Estudiante de segundo año en el IUT de Montpellier-Sète, Customer Success Manager en Alchi.ai y creador de la aplicación Surpasse Toi.",
			"hero.discover": "Descubrir",
			"hero.cv": "Mi CV",

			"one.title": "¿Quién soy?",
			"one.p1": "Me llamo Augustin y soy estudiante de segundo año del grado en Técnicas de Comercialización (BUT TC) en el IUT de Montpellier-Sète. Me formo en marketing, ventas, comunicación e informática.",
			"one.p2": "Mi proyecto profesional se orienta principalmente hacia el emprendimiento. A largo plazo, me gustaría crear y desarrollar mi propia empresa, con el objetivo de ofrecer servicios o soluciones innovadoras que respondan a necesidades reales. Quiero construir un proyecto con sentido, que aporte un verdadero valor añadido y que ayude a los demás en distintos ámbitos. El emprendimiento me atrae especialmente por la libertad que ofrece, la diversidad de las misiones, las responsabilidades y las posibilidades de evolución.",
			"one.p3": "Sin embargo, también estoy abierto a otra vía profesional: el sector de las finanzas. Este ámbito me interesa por su aspecto estratégico, analítico y económico. Después de mi grado, podría cursar un máster especializado en finanzas para adquirir competencias avanzadas y orientarme hacia una profesión en este sector.",

			"two.title": "Mis competencias",
			"two.p1": "Durante mi formación en el BUT TC, he desarrollado competencias en ventas y negociación, marketing, comunicación, gestión y herramientas digitales (Excel, Canva, GIMP, HTML/CSS).",
			"two.p2": "Para saber más sobre mi trayectoria, puedes consultar mi <a href=\"augustin.cv.pdf\" target=\"_blank\">CV haciendo clic aquí</a>.",
			"two.p3": "Mis motivaciones y mi proyecto se detallan en mi <a href=\"augustin.lm.pdf\" target=\"_blank\">carta de motivación</a>.",

			"pro.title": "Proyectos profesionales",
			"pro.intro": "Mis experiencias profesionales.",
			"pro.alchi": "Desde mayo de 2026, soy Customer Success Manager en Alchi.ai, una plataforma SaaS de ventas. Acompaño a los clientes a diario, gestiono secuencias de prospección por email, creo vídeos de Instagram y participo en el desarrollo de nuevas funcionalidades.",
			"pro.gend.title": "Gendarme reservista",
			"pro.gend": "Desde enero de 2026, soy gendarme reservista en el cuartel Lepic de Montpellier. Esta experiencia me enseña rigor, disciplina y trabajo en equipo siguiendo instrucciones, así como la gestión del estrés y la sangre fría en situaciones exigentes.",
			"pro.plage.title": "Empleado de playa",
			"pro.plage": "Durante el verano de 2023, trabajé como empleado de playa en Zenith plage, en Palavas. Allí desarrollé mi sentido del servicio y de la atención al cliente, mi soltura con el público, así como mi resistencia y mi autonomía dentro de un equipo de temporada.",

			"perso.title": "Proyectos personales",
			"perso.intro": "Lo que construyo y lo que me apasiona fuera de clase.",
			"perso.surpasse": "Creé yo solo Surpasse Toi, una aplicación de disciplina y seguimiento de objetivos con un coach de IA. La desarrollé con Claude Code, gestioné el código en GitHub y la publiqué en Vercel. Hoy la aplicación está en beta gratuita.",
			"perso.voyage.title": "Viajes",
			"perso.voyage": "Viajé a Estados Unidos, donde descubrí Nueva York, Boston y Chicago. Estos viajes me permitieron practicar el inglés a diario, descubrir otra cultura y otra forma de hacer negocios, y ampliar mi apertura de mente.",
			"perso.sport.title": "Deporte",
			"perso.sport": "El deporte ocupa un lugar importante en mi vida: 9 años de balonmano, bádminton desde hace 3 años y running, con una media maratón en 1h39 y unos 5 km en 18:50. Me ha enseñado la perseverancia, el espíritu de equipo y el gusto por el esfuerzo.",

			"tools.title": "Las herramientas que domino",
			"tools.intro": "Las aplicaciones que uso a diario.",
			"tools.lemlist.title": "Prospección: lemlist",
			"tools.lemlist": "Domino lemlist para crear campañas de prospección por email: secuencias automatizadas, personalización de los mensajes, seguimientos y análisis de resultados (tasas de apertura y de respuesta) para mejorar el rendimiento.",
			"tools.dev.title": "Desarrollo e IA",
			"tools.dev": "Desarrollo sitios web y aplicaciones con Claude Code. Uso GitHub para gestionar mi código, Vercel y Cloudflare para publicarlos, Supabase para las bases de datos y Hermes Agent para automatizar tareas.",
			"tools.office.title": "Ofimática y diseño",
			"tools.office": "Domino Excel (fórmulas, gráficos y cuadros de mando), Word para mis documentos profesionales y Canva para crear visuales de comunicación. También tengo nociones de GIMP y HTML/CSS, como demuestra este sitio.",

			"contact.title": "Contacto",
			"contact.linkedin": "Mi LinkedIn",
			"btn.view": "Ver"
		}
	};

	var elements = document.querySelectorAll('[data-i18n]');
	var buttons = document.querySelectorAll('.lang-switch [data-lang]');

	// Le français est le texte déjà écrit dans index.html : on le garde de côté.
	elements.forEach(function (el) {
		el.setAttribute('data-i18n-fr', el.innerHTML);
	});

	function setLang(lang) {
		if (lang !== 'en' && lang !== 'es') lang = 'fr';

		elements.forEach(function (el) {
			var key = el.getAttribute('data-i18n');
			var text = lang === 'fr' ? null : translations[lang][key];
			el.innerHTML = text || el.getAttribute('data-i18n-fr');
		});

		document.documentElement.lang = lang;
		buttons.forEach(function (b) {
			b.classList.toggle('active', b.getAttribute('data-lang') === lang);
		});

		try { localStorage.setItem('lang', lang); } catch (e) {}
	}

	buttons.forEach(function (b) {
		b.addEventListener('click', function () {
			setLang(b.getAttribute('data-lang'));
		});
	});

	var saved = 'fr';
	try { saved = localStorage.getItem('lang') || 'fr'; } catch (e) {}
	setLang(saved);

})();
