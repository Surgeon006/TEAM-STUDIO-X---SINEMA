(() => {
const languageCodes = {
  English: "en",
  French: "fr",
  Spanish: "es",
  Yoruba: "yo",
  Igbo: "ig",
  Hausa: "ha",
};

const translations = Object.fromEntries(
  [
    ["HOME", "ACCUEIL", "INICIO", "ÌBẸ̀RẸ̀", "MBIDO", "FARKO"],
    ["MOVIES", "FILMS", "PELÍCULAS", "ÀWỌN FÍÍMÙ", "FIIMU", "FINAN-FINAI"],
    ["LIVE", "EN DIRECT", "EN VIVO", "LÁÀYÈ", "NDỤ", "Kai tsaye"],
    ["YOU", "VOUS", "TÚ", "ÌWỌ", "GỊ", "KAI"],
    ["Home", "Accueil", "Inicio", "Ilé", "Ụlọ", "Gida"],
    ["Movies", "Films", "Películas", "Àwọn fíìmù", "Fiimu", "Fina-finai"],
    ["Live", "En direct", "En vivo", "Láàyè", "Ndụ", "Kai tsaye"],
    ["You", "Vous", "Tú", "Ìwọ", "Gị", "Kai"],
    ["Menu", "Menu", "Menú", "Àkójọ", "Ndepụta", "Menu"],
    ["Toggle account menu", "Ouvrir ou fermer le menu du compte", "Abrir o cerrar el menú de cuenta", "Ṣí tàbí pa àkójọ àkọọ́lẹ̀", "Mepee ma ọ bụ mechie menu akaụntụ", "Buɗe ko rufe menu na asusu"],
    ["Feed", "Fil d’actualité", "Novedades", "Ìròyìn", "Akụkọ", "Labari"],
    ["Explore", "Explorer", "Explorar", "Ṣàwárí", "Chọpụta", "Bincika"],
    ["Legal", "Mentions légales", "Legal", "Òfin", "Iwu", "Doka"],
    ["Connect With Us", "Suivez-nous", "Conéctate con nosotros", "Kàn sí wa", "Kpọtụrụ anyị", "Tuntuɓe mu"],
    ["Contact", "Contact", "Contacto", "Kàn sí wa", "Kpọtụrụ", "Tuntuɓi"],
    ["Stay Updated", "Restez informé", "Mantente al día", "Máa gba ìròyìn", "Nọgide na-amata", "Kasance da sabbin labarai"],
    ["Hi, Favour", "Bonjour, Favour", "Hola, Favour", "Báwo, Favour", "Ndewo, Favour", "Sannu, Favour"],
    ["Search titles", "Rechercher des titres", "Buscar títulos", "Wa àwọn àkọlé", "Chọọ aha", "Nemo sunayen"],
    ["Search events", "Rechercher des événements", "Buscar eventos", "Wa àwọn ìṣẹ̀lẹ̀", "Chọọ mmemme", "Nemo abubuwan"],
    ["Open search", "Ouvrir la recherche", "Abrir búsqueda", "Ṣí ìwá kiri", "Mepee ọchụchọ", "Buɗe bincike"],
    ["Close search", "Fermer la recherche", "Cerrar búsqueda", "Pa ìwá kiri", "Mechie ọchụchọ", "Rufe bincike"],
    ["Open navigation menu", "Ouvrir le menu de navigation", "Abrir el menú de navegación", "Ṣí àkójọ ìtọ́sọ́nà", "Mepee menu igodo", "Buɗe menu na kewayawa"],
    ["Close navigation menu", "Fermer le menu de navigation", "Cerrar el menú de navegación", "Pa àkójọ ìtọ́sọ́nà", "Mechie menu igodo", "Rufe menu na kewayawa"],
    ["Coming Soon", "Prochainement", "Próximamente", "Ń bọ̀ láìpẹ́", "Na-abịa n'oge na-adịghị anya", "Yana zuwa nan ba da jimawa ba"],
    ["Continue Watching", "Reprendre le visionnage", "Seguir viendo", "Tẹ̀ síwájú wíwo", "Gaa n'ihu na-ekiri", "Ci gaba da kallo"],
    ["Trending: Top 10 TV Shows Today", "Tendances : les 10 meilleures séries du jour", "Tendencias: las 10 mejores series de hoy", "Àwọn eré orí tẹlifíṣọ̀n tó gbajúmọ̀ jù lọ lónìí", "Ihe nkiri TV iri kacha ewu ewu taa", "Manyan shirye-shiryen TV goma na yau"],
    ["Trending Now", "Tendances du moment", "Tendencias ahora", "Ohun tó gbajúmọ̀ lọ́wọ́lọ́wọ́", "Ihe na-ewu ewu ugbu a", "Abubuwan da suka shahara yanzu"],
    ["Today's Top Picks for You", "Nos meilleurs choix du jour", "Las mejores opciones de hoy para ti", "Àwọn àṣàyàn tó dára jù fún ọ lónìí", "Nhọrọ kacha mma taa maka gị", "Manyan zaɓuɓɓukan yau gare ka"],
    ["From the community", "De la communauté", "De la comunidad", "Láti ọ̀dọ̀ àwùjọ", "Site n'aka obodo", "Daga al'umma"],
    ["My List", "Ma liste", "Mi lista", "Àkójọ mi", "Ndepụta m", "Jerin nawa"],
    ["New on Sinema", "Nouveautés sur Sinema", "Nuevo en Sinema", "Tuntun lórí Sinema", "Ọhụrụ na Sinema", "Sabbi a Sinema"],
    ["Live Now", "En direct maintenant", "En vivo ahora", "Láàyè báyìí", "Na-agbasa ugbu a", "Kai tsaye yanzu"],
    ["Upcoming Live Events", "Événements en direct à venir", "Próximos eventos en vivo", "Àwọn ìṣẹ̀lẹ̀ tó ń bọ̀ láàyè", "Mmemme ndụ na-abịa", "Abubuwan kai tsaye masu zuwa"],
    ["Popular in Nigeria", "Populaire au Nigeria", "Popular en Nigeria", "Ohun tó gbajúmọ̀ ní Nàìjíríà", "Ihe ewu ewu na Naịjirịa", "Shahararru a Najeriya"],
    ["Because You Watched Mentalist", "Parce que vous avez regardé Mentalist", "Porque viste Mentalist", "Nítorí o wo Mentalist", "N'ihi na ị kiriri Mentalist", "Domin ka kalli Mentalist"],
    ["Critically Acclaimed Bingeworthy TV Dramas", "Séries dramatiques saluées par la critique", "Dramas televisivos aclamados por la crítica", "Àwọn eré orí tẹlifíṣọ̀n tó gbajúmọ̀ lọ́dọ̀ àwọn aṣàríyàn", "Ihe nkiri TV dị egwu ndị nkatọ toro", "Wasannin TV masu yabo daga masu sharhi"],
    ["Squad Review: Watch Party Discussion", "Critique de l’équipe : discussion de la séance", "Reseña del grupo: debate de la sesión", "Àyẹ̀wò ẹgbẹ́: ìjíròrò nípa wíwo pọ̀", "Nyocha otu: mkparịta ụka ihe nkiri ọnụ", "Binciken rukuni: tattaunawar kallon fim"],
    ["Highlights, favorite scenes, and ratings from members of the community.", "Les moments forts, scènes préférées et notes de la communauté.", "Momentos destacados, escenas favoritas y valoraciones de la comunidad.", "Àwọn àkókò pàtàkì, àwọn ìran àyànfẹ́ àti ìwọ̀n láti ọ̀dọ̀ àwùjọ.", "Ihe ndị pụtara ìhè, ihe nkiri kacha amasị na ọkwa ndị obodo nyere.", "Manyan lokuta, fitattun fage da maki daga al'umma."],
    ["Game Breakdown Discussion", "Discussion et analyse du jeu", "Debate y análisis del juego", "Ìjíròrò àti ìtúpalẹ̀ eré", "Mkparịta ụka gbasara egwuregwu", "Tattaunawa da nazarin wasan"],
    ["Ranking every round by tension, strategy, and standout moments.", "Classement des manches selon le suspense, la stratégie et les moments forts.", "Clasificación de cada ronda por tensión, estrategia y momentos destacados.", "Ṣíṣètò gbogbo ìpele gẹ́gẹ́ bí ìdààmú, ọgbọ́n àti àwọn àkókò pàtàkì.", "Ịhazi agba ọ bụla site na nrụgide, atụmatụ na oge pụrụ iche.", "Jera kowane zagaye bisa tashin hankali, dabara da manyan lokuta."],
    ["Scene Spotlight & Frame Notes", "Zoom sur une scène et notes de réalisation", "Escena destacada y notas de encuadre", "Ìran pàtàkì àti àkọsílẹ̀ àwòrán", "Ihe nkiri pụrụ iche na nkọwa onyonyo", "Fitacciyar fage da bayanan hoto"],
    ["Visual notes and pacing takeaways shared by viewers this week.", "Notes visuelles et réflexions sur le rythme partagées cette semaine.", "Notas visuales y observaciones sobre el ritmo compartidas esta semana.", "Àwọn àkọsílẹ̀ àwòrán àti ìmọ̀ nípa ìṣísẹ̀ tí àwọn olùwò pín ní ọ̀sẹ̀ yìí.", "Nkọwa onyonyo na echiche gbasara ọsọ akụkọ nke ndị kiriri kesara n'izu a.", "Bayanan gani da darussa kan saurin labari da masu kallo suka raba a wannan makon."],
    ["Hidden Details: Episode Four", "Détails cachés : épisode quatre", "Detalles ocultos: episodio cuatro", "Àwọn kúlẹ̀kúlẹ̀ tó fara sin: ìṣẹ̀lẹ̀ kẹrin", "Nkọwa zoro ezo: Nkeji nke anọ", "Bayanan da aka ɓoye: Kashi na huɗu"],
    ["Members share the small clues that changed how they saw the story.", "Les membres partagent les petits indices qui ont changé leur regard sur l’histoire.", "Los miembros comparten las pequeñas pistas que cambiaron su forma de ver la historia.", "Àwọn ọmọ ẹgbẹ́ pín àwọn àmì kéékèèké tó yí bí wọ́n ṣe rí ìtàn náà padà.", "Ndị otu kesara obere ihe ngosi gbanwere otú ha si ghọta akụkọ ahụ.", "Mambobi sun raba ƙananan alamun da suka canza yadda suka fahimci labarin."],
    ["What Makes a Great Finale?", "Qu’est-ce qui fait une grande finale ?", "¿Qué hace que un final sea excelente?", "Kí ló ń mú kí ìparí eré dára?", "Gịnị na-eme ka ngwụcha bụrụ nke ọma?", "Me ke sa ƙarshe ya yi kyau?"],
    ["A community discussion about endings that stay with you.", "Une discussion sur les fins qui vous marquent.", "Un debate sobre finales que dejan huella.", "Ìjíròrò àwùjọ nípa àwọn ìparí tó máa ń wà lọ́kàn.", "Mkparịta ụka obodo gbasara ngwụcha na-anọ n'uche.", "Tattaunawar al'umma game da ƙarshe da ba a mantawa."],
    ["Favorite Scenes This Month", "Scènes préférées du mois", "Escenas favoritas de este mes", "Àwọn ìran àyànfẹ́ oṣù yìí", "Ihe nkiri kacha amasị n'ọnwa a", "Fitattun fage na wannan watan"],
    ["Share the moments that made you pause, rewind, or watch again.", "Partagez les moments qui vous ont fait faire une pause, revenir en arrière ou revoir la scène.", "Comparte los momentos que te hicieron pausar, retroceder o volver a mirar.", "Pín àwọn àkókò tó mú kí o dá dúró, padà sẹ́yìn tàbí tún wo.", "Kesaa oge mere ka ị kwụsị, laghachi azụ, ma ọ bụ lee ọzọ.", "Raba lokutan da suka sa ka dakata, komawa baya ko sake kallo."],
    ["What Are You Watching Next?", "Que regarderez-vous ensuite ?", "¿Qué vas a ver después?", "Kí ni o máa wo lẹ́yìn èyí?", "Kedu ihe ị ga-ekiri ọzọ?", "Me za ka kalla na gaba?"],
    ["Get recommendations from other members of the community.", "Découvrez les recommandations des autres membres.", "Recibe recomendaciones de otros miembros de la comunidad.", "Gba àwọn ìmọ̀ràn láti ọ̀dọ̀ àwọn ọmọ àwùjọ míì.", "Nweta ndụmọdụ n'aka ndị ọzọ nọ n'obodo.", "Sami shawarwari daga sauran membobin al'umma."],
    ["Behind the Story", "Dans les coulisses de l’histoire", "Detrás de la historia", "Lẹ́yìn ìtàn náà", "N'azụ akụkọ ahụ", "Bayan labarin"],
    ["Talk through the twists, themes, and details worth revisiting.", "Échangez sur les rebondissements, les thèmes et les détails à revoir.", "Comenta los giros, temas y detalles que vale la pena revisar.", "Jíròrò àwọn ìyípadà, kókó àti kúlẹ̀kúlẹ̀ tó yẹ kí a tún yẹ̀ wò.", "Kparịta ntụgharị, isiokwu na nkọwa kwesịrị ileghachi anya.", "Tattauna karkacewa, jigogi da bayanan da suka dace a sake dubawa."],
    ["Popular in Nigeria", "Populaire au Nigeria", "Popular en Nigeria", "Ohun tó gbajúmọ̀ ní Nàìjíríà", "Ihe ewu ewu na Naịjirịa", "Shahararru a Najeriya"],
    ["LIVE", "EN DIRECT", "EN VIVO", "LÁÀYÈ", "NA-AGBASA", "KAI TSAYE"],
    ["Upcoming movie premiere", "Première de film à venir", "Próximo estreno de película", "Ìfilọ́lẹ̀ fíìmù tó ń bọ̀", "Mmemme mmalite ihe nkiri na-abịa", "Farkon fim mai zuwa"],
    ["Upcoming boxing event", "Prochain événement de boxe", "Próximo evento de boxeo", "Ìṣẹ̀lẹ̀ ìjà afẹ́ṣẹ́ ń bọ̀", "Mmemme ịkụ ọkpọ na-abịa", "Taron dambe mai zuwa"],
    ["Upcoming acoustic session", "Prochaine session acoustique", "Próxima sesión acústica", "Ìpàdé orin akústíkì tó ń bọ̀", "Oge egwu akustik na-abịa", "Taron kiɗan acoustic mai zuwa"],
    ["Late Night Premiere Stream", "Diffusion de la première en soirée", "Transmisión del estreno nocturno", "Ìgbékalẹ̀ ìfilọ́lẹ̀ òru", "Mgbasa mmalite abalị", "Yawo na farkon shirin dare"],
    ["Director Q&A Room", "Rencontre avec le réalisateur", "Sala de preguntas al director", "Yàrá ìbéèrè àti ìdáhùn pẹ̀lú olùdarí", "Ụlọ ajụjụ na azịza onye nduzi", "Zauren tambayoyi da darakta"],
    ["Action Marathon Channel", "Chaîne marathon d’action", "Canal de maratón de acción", "Kánálì eré ìjà láìdáwọ́ dúró", "Ọwa ihe nkiri agha na-aga n'ihu", "Tashar fim ɗin aksiyon ba kakkautawa"],
    ["Indie Shorts Showcase", "Sélection de courts métrages indépendants", "Muestra de cortos independientes", "Àfihàn fíìmù kúkúrú olómìnira", "Ngosipụta obere ihe nkiri nọọrọ onwe ya", "Nunin gajerun fina-finan masu zaman kansu"],
    ["Behind the Lens Q&A", "Questions-réponses derrière la caméra", "Preguntas y respuestas tras la cámara", "Ìbéèrè àti ìdáhùn lẹ́yìn kámẹ́rà", "Ajụjụ na azịza n'azụ igwefoto", "Tambayoyi da amsoshi a bayan kyamara"],
    ["Midnight Film Club", "Club cinéma de minuit", "Club de cine de medianoche", "Ẹgbẹ́ fíìmù ọ̀gànjọ́ òru", "Otu ihe nkiri etiti abalị", "Ƙungiyar fim ta tsakar dare"],
    ["Open Mic Premiere", "Première micro ouvert", "Estreno de micrófono abierto", "Ìfilọ́lẹ̀ gbohungbohun ṣíṣí", "Mmalite igwe okwu mepere emepe", "Farkon taron makirufo a buɗe"],
    ["Cinema After Dark", "Cinéma après la tombée de la nuit", "Cine después del anochecer", "Sinimá lẹ́yìn òru", "Sinima mgbe ọchịchịrị gachara", "Fim bayan dare"],
    ["Friday Screening Night", "Soirée cinéma du vendredi", "Noche de cine del viernes", "Alẹ́ fíìmù ọjọ́ Ẹtì", "Abalị ihe nkiri Fraịde", "Daren kallon fim na Juma'a"],
    ["Sci Fi Worldbuilding Panel", "Table ronde sur la création d’univers de science-fiction", "Panel de creación de mundos de ciencia ficción", "Ìjíròrò nípa dídá ayé sáyẹ́ǹsì àròsọ", "Mkparịta ụka ime ụwa akụkọ sayensị", "Taron gina duniyar almara ta kimiyya"],
    ["Soundtrack Deep Dive", "Plongée au cœur de la bande originale", "Análisis profundo de la banda sonora", "Ìwádìí jíjinlẹ̀ orin fíìmù", "Nnyocha miri emi egwu ihe nkiri", "Bincike mai zurfi kan kiɗan fim"],
    ["Weekend Watch Party", "Séance de visionnage du week-end", "Sesión para ver películas el fin de semana", "Ìpàdé wíwo fíìmù ní òpin ọ̀sẹ̀", "Oge ikiri ihe nkiri ngwụcha izu", "Taron kallon fim na ƙarshen mako"],
    ["Autumn Story Lab", "Atelier d’écriture d’automne", "Taller de historias de otoño", "Yàrá ìtàn ìgbà òtútù", "Ụlọ nyocha akụkọ mgbụsị akwụkwọ", "Taron ƙirƙirar labari na kaka"],
    ["Filmmaker Roundtable", "Table ronde de cinéastes", "Mesa redonda de cineastas", "Ìjíròrò yíká àwọn olùṣe fíìmù", "Mkparịta ụka ndị na-eme ihe nkiri", "Taron tattaunawa masu shirya fim"],
    ["Documentary Showcase", "Sélection de documentaires", "Muestra de documentales", "Àfihàn fíìmù àkọsílẹ̀", "Ngosipụta ihe nkiri akwụkwọ", "Nunin fina-finan bayanai"],
    ["Script to Screen", "Du scénario à l’écran", "Del guion a la pantalla", "Láti àfọwọ́kọ dé ojú ìwòran", "Site n'edemede ruo na ihuenyo", "Daga rubutun labari zuwa allo"],
    ["Big moments. Front row access.", "Les grands moments, au premier rang.", "Grandes momentos. En primera fila.", "Àwọn àkókò ńlá. Ijókòó iwájú.", "Oge ukwu. Oche n'ihu.", "Manyan lokuta. Wurin zama na gaba."],
    ["My Ticket", "Mon billet", "Mi entrada", "Tíkẹ́ẹ̀tì mi", "Tiketi m", "Tikiti nawa"],
    ["All events", "Tous les événements", "Todos los eventos", "Gbogbo ìṣẹ̀lẹ̀", "Mmemme niile", "Dukkan abubuwa"],
    ["Concerts", "Concerts", "Conciertos", "Àwọn eré orin", "Egwú egwu", "Kide-kide"],
    ["Sports", "Sports", "Deportes", "Eré ìdárayá", "Egwuregwu", "Wasanni"],
    ["Comedy", "Humour", "Comedia", "Awada", "Ihe ọchị", "Ban dariya"],
    ["Theater & premieres", "Théâtre et premières", "Teatro y estrenos", "Eré ìtàgé àti ìfilọ́lẹ̀", "Ụlọ ihe nkiri na mmalite", "Gidan wasan kwaikwayo da farawa"],
    ["Event details", "Détails de l’événement", "Detalles del evento", "Àlàyé ìṣẹ̀lẹ̀", "Nkọwa mmemme", "Cikakkun bayanai"],
    ["Your next front row moment starts here. Unlock single live broadcasts with instant replay access.", "Votre prochain moment au premier rang commence ici. Accédez à des diffusions en direct à l’unité avec replay instantané.", "Tu próximo momento en primera fila empieza aquí. Accede a transmisiones en vivo individuales con repetición instantánea.", "Àkókò iwájú rẹ tó ń bọ̀ bẹ̀rẹ̀ níbí. Ṣí ìgbékalẹ̀ kọ̀ọ̀kan pẹ̀lú àǹfààní láti tún wo lẹ́sẹ̀kẹsẹ̀.", "Oge gị n'oche n'ihu na-amalite ebe a. Nweta mgbasa ozi ndụ n'otu n'otu na nleleghachi ozugbo.", "Lokacinka na gaba a sahun gaba yana farawa a nan. Buɗe watsa shirye-shirye kai tsaye tare da damar sake kallo nan take."],
    ["View Ticket", "Voir le billet", "Ver entrada", "Wo Tíkẹ́ẹ̀tì", "Lee Tiketi", "Duba tikiti"],
    ["Live now", "En direct", "En vivo ahora", "Láàyè báyìí", "Na-agbasa ugbu a", "Kai tsaye yanzu"],
    ["Concert • Streaming now", "Concert • Diffusion en cours", "Concierto • En transmisión", "Eré orin • Ń gbé kalẹ̀ báyìí", "Egwú • Na-agbasa ugbu a", "Kide-kide • Ana watsawa yanzu"],
    ["Sports • Matchday Live", "Sports • Match en direct", "Deportes • Partido en vivo", "Eré ìdárayá • Eré ọjọ́ náà láàyè", "Egwuregwu • Egwuregwu ụbọchị", "Wasanni • Wasan yau kai tsaye"],
    ["Reality • 24/7 Live Feed", "Téléréalité • En direct 24 h/24", "Reality • En vivo 24/7", "Eré òtítọ́ • Láàyè ní gbogbo ìgbà", "Eziokwu • Na-agbasa awa 24/7", "Shirin gaskiya • Kai tsaye awa 24/7"],
    ["Buy access", "Acheter l’accès", "Comprar acceso", "Ra àǹfààní", "Zụta ohere", "Saya damar shiga"],
    ["Coming up next", "À suivre", "A continuación", "Èyí tó ń bọ̀", "Na-abịa ọzọ", "Mai zuwa"],
    ["Remind me", "Me le rappeler", "Avísame", "Rántí mi", "Chetara m", "Tunatar da ni"],
    ["Premium premieres", "Premières premium", "Estrenos prémium", "Àwọn ìfilọ́lẹ̀ Pírímíọ̀mù", "Mmalite Premium", "Fina-finan farko na Premium"],
    ["Premiere night + live Q&A", "Soirée de première et questions-réponses en direct", "Noche de estreno y preguntas en vivo", "Alẹ́ ìfilọ́lẹ̀ àti ìbéèrè àti ìdáhùn láàyè", "Abalị mmalite na ajụjụ na azịza ndụ", "Daren farko da tambayoyi kai tsaye"],
    ["From $12.99", "À partir de 12,99 $", "Desde $12.99", "Láti $12.99", "Malite na $12.99", "Daga $12.99"],
    ["Your event. Your ticket. No extra subscription.", "Votre événement. Votre billet. Aucun abonnement supplémentaire.", "Tu evento. Tu entrada. Sin suscripción adicional.", "Ìṣẹ̀lẹ̀ rẹ. Tíkẹ́ẹ̀tì rẹ. Kò sí àfikún ìforúkọsílẹ̀.", "Mmemme gị. Tiketi gị. Enweghị ndenye aha ọzọ.", "Taronka. Tikitinka. Babu ƙarin biyan kuɗi."],
    ["Choose an event", "Choisir un événement", "Elige un evento", "Yan ìṣẹ̀lẹ̀ kan", "Họrọ mmemme", "Zaɓi taro"],
    ["See the price and access terms before you pay.", "Consultez le prix et les conditions d’accès avant de payer.", "Consulta el precio y las condiciones de acceso antes de pagar.", "Wo iye owó àti òfin àǹfààní kí o tó sanwó.", "Lelee ọnụahịa na usoro ohere tupu ịkwụ ụgwọ.", "Duba farashi da sharuddan shiga kafin ka biya."],
    ["PPV purchases are separate from your plan.", "Les achats à la séance sont distincts de votre forfait.", "Las compras PPV son independientes de tu plan.", "Ìrà PPV yàtọ̀ sí ètò rẹ.", "Ịzụta PPV dị iche na atụmatụ gị.", "Sayen PPV daban yake da shirin ku."],
    ["Watch live", "Regarder en direct", "Ver en vivo", "Wo láàyè", "Lelee ndụ", "Kalli kai tsaye"],
    ["Find your access in My Tickets at showtime.", "Retrouvez votre accès dans Mes billets à l’heure de diffusion.", "Encuentra tu acceso en Mis entradas a la hora del evento.", "Wá àǹfààní rẹ nínú Tíkẹ́ẹ̀tì Mi ní àkókò eré.", "Chọta ohere gị na Tiketi M n'oge mmemme.", "Nemo damar shigarka a Tikitina a lokacin shirin."],
    ["Privacy Police", "Politique de confidentialité", "Política de privacidad", "Ìlànà àṣírí", "Iwu nzuzo", "Manufar sirri"],
    ["Terms of Use", "Conditions d’utilisation", "Términos de uso", "Òfin lílo", "Usoro ojiji", "Sharuɗɗan amfani"],
    ["Cookie Policy", "Politique relative aux cookies", "Política de cookies", "Ìlànà Kúkì", "Iwu kuki", "Manufar kuki"],
    ["Instagram", "Instagram", "Instagram", "Instagram", "Instagram", "Instagram"],
    ["Facebook", "Facebook", "Facebook", "Facebook", "Facebook", "Facebook"],
    ["X (Twitter)", "X (Twitter)", "X (Twitter)", "X (Twitter)", "X (Twitter)", "X (Twitter)"],
    ["TikTok", "TikTok", "TikTok", "TikTok", "TikTok", "TikTok"],
    ["Get the latest entertainment news and updates delivered to your inbox", "Recevez les dernières actualités et nouveautés du divertissement dans votre boîte mail.", "Recibe las últimas noticias y novedades de entretenimiento en tu correo.", "Gba àwọn ìròyìn àti àfikún eré ìnàjú tuntun sí àpótí ìmẹ́lì rẹ.", "Nweta akụkọ ntụrụndụ na mmelite kachasị ọhụrụ na igbe ozi gị.", "Samo sabbin labaran nishaɗi zuwa akwatin imel ɗinka."],
    ["Suscribe", "S’abonner", "Suscribirse", "Forúkọ sílẹ̀", "Debanye aha", "Yi rajista"],
    ["© 2026 Entertainment. ALL rights reserved.", "© 2026 Divertissement. Tous droits réservés.", "© 2026 Entretenimiento. Todos los derechos reservados.", "© 2026 Eré ìnàjú. Gbogbo ẹ̀tọ́ wà ní ìpamọ́.", "© 2026 Ntụrụndụ. Ikike niile echekwara.", "© 2026 Nishaɗi. An kiyaye duk haƙƙoƙi."],
    ["Your daily destination for the latest in entertainment, music, celebrity news, movies and pop culture", "Votre destination quotidienne pour l’actualité du divertissement, de la musique, des célébrités, du cinéma et de la culture pop.", "Tu destino diario para lo último en entretenimiento, música, noticias de famosos, películas y cultura pop.", "Ibi tí o ti máa ń rí ìròyìn tuntun nípa eré ìnàjú, orin, àwọn gbajúmọ̀, fíìmù àti àṣà ìgbàlódé.", "Ebe ị ga-enweta akụkọ ọhụrụ gbasara ntụrụndụ, egwu, ndị ama ama, ihe nkiri na omenala pop.", "Wurin samun sabbin labaran nishaɗi, kiɗa, fitattun mutane, fina-finai da al'adun zamani."],
    ["Unlimited movies, TV shows, and more", "Films, séries et bien plus en illimité", "Películas, series y mucho más sin límites", "Àwọn fíìmù àti eré orí tẹlifíṣọ̀n láìní ààlà", "Ihe nkiri na ọtụtụ ihe ndị ọzọ na-enweghị oke", "Fina-finai da shirye-shiryen TV marasa iyaka"],
    ["Starts at #2,500. Cancel anytime.", "À partir de 2 500 ₦. Annulez à tout moment.", "Desde ₦2,500. Cancela cuando quieras.", "Ó bẹ̀rẹ̀ ní #2,500. O lè fagilé nígbàkigbà.", "Malite na #2,500. Ị nwere ike ịkwụsị mgbe ọ bụla.", "Farawa daga ₦2,500. Soke duk lokacin da kake so."],
    ["Ready to watch? Enter your email to create or restart your membership.", "Prêt à regarder ? Saisissez votre e-mail pour créer ou réactiver votre abonnement.", "¿Listo para ver? Ingresa tu correo para crear o reactivar tu membresía.", "Ṣé o ti múra láti wo? Tẹ ìmẹ́lì rẹ láti dá ọmọ ẹgbẹ́ sílẹ̀ tàbí tún un bẹ̀rẹ̀.", "Ị dịla njikere ikiri? Tinye ozi-e gị ka ịmepụta ma ọ bụ malite otu gị ọzọ.", "A shirye ka kallo? Shigar da imel don ƙirƙira ko sake kunna membobinka."],
    ["GET STARTED", "COMMENCER", "COMENZAR", "BẸ̀RẸ̀", "MALITE", "FARA"],
    ["More Reasons to Join", "Encore plus de raisons de nous rejoindre", "Más razones para unirte", "Àwọn ìdí míì láti darapọ̀", "Ihe ndị ọzọ mere ị ga-eji sonyere", "Ƙarin dalilan shiga"],
    ["Stream", "Diffusion", "Streaming", "Ṣàn káàkiri", "Mgbasa", "Yawo"],
    ["Enjoy unlimited entertainment with movies and shows ready to stream whenever you are.", "Profitez d’un divertissement illimité avec des films et des séries à regarder quand vous le souhaitez.", "Disfruta de entretenimiento ilimitado con películas y series listas para ver cuando quieras.", "Gbádùn eré ìnàjú láìní ààlà pẹ̀lú àwọn fíìmù àti eré tó ṣe tán láti wò nígbàkigbà.", "Nwee ntụrụndụ na-enweghị oke site na ihe nkiri ị nwere ike ile mgbe ọ bụla.", "Ji nishaɗi marar iyaka da fina-finai da za ka kalla duk lokacin da kake so."],
    ["TV", "Télévision", "Televisión", "Tẹlifíṣọ̀n", "Igwe onyonyo", "Talabijin"],
    ["Bring your favourite shows and channels together for an entertainment experience you'll love.", "Retrouvez vos séries et chaînes préférées pour une expérience de divertissement inoubliable.", "Reúne tus series y canales favoritos para disfrutar de una experiencia de entretenimiento que te encantará.", "Kó àwọn eré àti kánálì àyànfẹ́ rẹ jọ fún eré ìnàjú tó máa dùn mọ́ ọ.", "Kpọkọta ihe nkiri na ọwa kacha amasị gị ka ị nweta ntụrụndụ ga-atọ gị ụtọ.", "Haɗa shirye-shiryenka da tashoshinka da ka fi so domin nishaɗi mai daɗi."],
    ["Exclusive Content", "Contenu exclusif", "Contenido exclusivo", "Àkóónú pàtàkì", "Ọdịnaya pụrụ iche", "Abun ciki na musamman"],
    ["Get access to exclusive movies, shows and special releases you won't find anywhere else.", "Accédez à des films, séries et sorties spéciales exclusifs que vous ne trouverez nulle part ailleurs.", "Accede a películas, series y estrenos exclusivos que no encontrarás en ningún otro lugar.", "Wọlé sí àwọn fíìmù àti eré pàtàkì tí o kò ní rí níbòmíràn.", "Nweta ihe nkiri na mmemme pụrụ iche ị gaghị ahụ ebe ọzọ.", "Samun fina-finai da shirye-shirye na musamman da ba za ka samu a wani wuri ba."],
    ["Community", "Communauté", "Comunidad", "Àwùjọ", "Obodo", "Al'umma"],
    ["Connect with fellow movie lovers, share your thoughts and discover what everyone is watching.", "Échangez avec d’autres cinéphiles, partagez vos idées et découvrez ce que tout le monde regarde.", "Conecta con otros amantes del cine, comparte tus opiniones y descubre qué está viendo todo el mundo.", "Bá àwọn olùfẹ́ fíìmù mìíràn sọ̀rọ̀, pín èrò rẹ, kí o sì mọ ohun tí gbogbo ènìyàn ń wò.", "Soro na ndị ọzọ hụrụ ihe nkiri n'anya, kesaa echiche gị ma chọpụta ihe ndị mmadụ na-ekiri.", "Haɗu da masu son fina-finai, raba ra'ayoyinka kuma gano abin da kowa ke kallo."],
    ["All", "Tout", "Todo", "Gbogbo", "Niile", "Duka"],
    ["Action", "Action", "Acción", "Ìjà", "Agha", "Aksiyon"],
    ["Horror", "Horreur", "Terror", "Ẹ̀rù", "Egwu", "Tsoro"],
    ["Anime", "Anime", "Anime", "Anime", "Anime", "Anime"],
    ["Crime", "Policier", "Crimen", "Ọ̀daràn", "Mpụ", "Laifi"],
    ["Romance", "Romance", "Romance", "Ìfẹ́", "Ịhụnanya", "Soyayya"],
    ["Kids & Family", "Enfants et famille", "Infantil y familiar", "Fún ọmọdé àti ẹbí", "Ụmụaka na ezinụlọ", "Yara da iyali"],
    ["Sci Fi", "Science-fiction", "Ciencia ficción", "Sáyẹ́ǹsì àròsọ", "Akụkọ sayensị", "Almara ta kimiyya"],
    ["Thrillers", "Thrillers", "Suspenso", "Àwọn fíìmù amóríyá", "Ihe nkiri na-akpali akpali", "Fina-finan ban sha'awa"],
    ["Stand up", "Stand-up", "Monólogos", "Awada lórí pèpéle", "Ihe ọchị n'elu ikpo okwu", "Tsayuwar barkwanci"],
    ["Dramas", "Drames", "Dramas", "Eré ìbànújẹ́", "Ihe nkiri dị egwu", "Wasannin kwaikwayo"],
    ["Fantasy", "Fantastique", "Fantasía", "Àròsọ", "Echiche efu", "Almara"],
    ["Continue Watching", "Reprendre le visionnage", "Seguir viendo", "Tẹ̀ síwájú wíwo", "Gaa n'ihu na-ekiri", "Ci gaba da kallo"],
    ["Now on Sinema", "À voir sur Sinema", "Ahora en Sinema", "Lọ́wọ́lọ́wọ́ lórí Sinema", "Ugbu a na Sinema", "Yanzu a Sinema"],
    ["Live film conversation", "Discussion cinéma en direct", "Conversación de cine en vivo", "Ìjíròrò nípa fíìmù láàyè", "Mkparịta ụka ihe nkiri ndụ", "Tattaunawar fim kai tsaye"],
    ["Live football match", "Match de football en direct", "Partido de fútbol en vivo", "Eré bọ́ọ̀lù ẹlẹ́sẹ̀ láàyè", "Egwuregwu bọọlụ ndụ", "Wasan ƙwallon ƙafa kai tsaye"],
    ["Live music performance", "Concert en direct", "Actuación musical en vivo", "Ìṣe orin láàyè", "Egwu ndụ", "Waƙa kai tsaye"],
    ["Search", "Rechercher", "Buscar", "Wá kiri", "Chọọ", "Bincika"],
    ["Featured title", "Titre à la une", "Título destacado", "Àkọlé pàtàkì", "Aha pụrụ iche", "Fitaccen take"],
    ["Featured movies", "Films à la une", "Películas destacadas", "Àwọn fíìmù pàtàkì", "Ihe nkiri pụrụ iche", "Fitattun fina-finai"],
    ["Movie genres", "Genres de films", "Géneros de películas", "Irú fíìmù", "Ụdị ihe nkiri", "Nau'in fina-finai"],
    ["Continue Watching", "Reprendre le visionnage", "Seguir viendo", "Tẹ̀ síwájú wíwo", "Gaa n'ihu na-ekiri", "Ci gaba da kallo"],
    ["Today's Top Picks for You", "Nos meilleurs choix du jour", "Las mejores opciones de hoy para ti", "Àwọn àṣàyàn tó dára jù fún ọ lónìí", "Nhọrọ kacha mma taa maka gị", "Manyan zaɓuɓɓukan yau gare ka"],
    ["Action Marathon Channel", "Chaîne marathon d’action", "Canal de maratón de acción", "Kánálì eré ìjà láìdáwọ́ dúró", "Ọwa ihe nkiri agha na-aga n'ihu", "Tashar fim ɗin aksiyon ba kakkautawa"],
    ["MobLand", "MobLand", "MobLand", "MobLand", "MobLand", "MobLand"],
    ["Earth's mightiest heroes face a threat powerful enough to change everything. Old allies and new champions must unite before the world they know is gone.", "Les plus grands héros de la Terre affrontent une menace capable de tout changer. Anciens alliés et nouveaux champions doivent s’unir avant que leur monde ne disparaisse.", "Los héroes más poderosos de la Tierra se enfrentan a una amenaza capaz de cambiarlo todo. Viejos aliados y nuevos campeones deben unirse antes de que su mundo desaparezca.", "Àwọn akọni tó lágbára jù lórí Ilẹ̀ Ayé dojú kọ ewu tó lè yí ohun gbogbo padà. Àwọn ọ̀rẹ́ àtijọ́ àti akọni tuntun gbọ́dọ̀ parapọ̀ kí ayé wọn tó parun.", "Ndị dike kachasị ike n'ụwa chere ihe iyi egwu nwere ike ịgbanwe ihe niile ihu. Ndị enyi ochie na ndị dike ọhụrụ ga-ejikọta ọnụ tupu ụwa ha amara agwụ.", "Manyan jarumai a duniya sun fuskanci barazanar da za ta iya canza komai. Tsofaffin abokai da sabbin jarumai dole su haɗa kai kafin duniyarsu ta ɓace."],
    ["Paul Atreides joins forces with Chani and the Fremen, seeking justice against the conspirators who destroyed his family. As prophecy and power close in, he must choose between love and the fate of the universe.", "Paul Atréides s’allie à Chani et aux Fremen pour obtenir justice contre ceux qui ont détruit sa famille. Alors que prophétie et pouvoir se rapprochent, il doit choisir entre l’amour et le destin de l’univers.", "Paul Atreides se une a Chani y los fremen para buscar justicia contra quienes destruyeron a su familia. Mientras la profecía y el poder se acercan, debe elegir entre el amor y el destino del universo.", "Paul Atreides darapọ̀ mọ́ Chani àti àwọn Fremen láti wá ìdájọ́ òdodo sí àwọn tó pa ẹbí rẹ̀ run. Bí àsọtẹ́lẹ̀ àti agbára ṣe ń sún mọ́ ọn, ó gbọ́dọ̀ yan láàárín ìfẹ́ àti ọjọ́ ọ̀la àgbáyé.", "Paul Atreides sonyere Chani na Fremen ịchọ ikpe ziri ezi megide ndị bibiri ezinụlọ ya. Ka amụma na ike na-abịaru nso, ọ ga-ahọrọ n'etiti ịhụnanya na ọdịnihu eluigwe na ala.", "Paul Atreides ya haɗa kai da Chani da Fremen don neman adalci kan waɗanda suka hallaka iyalinsa. Yayin da annabci da iko ke matsowa, dole ya zaɓi tsakanin soyayya da makomar duniya."],
    ["Fresh out of college, Andy Sachs lands a job at Runway magazine, where she works under the exacting Miranda Priestly. Ambition opens doors, but the pressure of the fashion world could cost Andy more than she expects.", "À peine diplômée, Andy Sachs obtient un poste au magazine Runway, sous la direction exigeante de Miranda Priestly. L’ambition ouvre des portes, mais la pression du monde de la mode pourrait lui coûter plus qu’elle ne l’imagine.", "Recién graduada, Andy Sachs consigue trabajo en la revista Runway, bajo las exigencias de Miranda Priestly. La ambición abre puertas, pero la presión del mundo de la moda podría costarle más de lo que espera.", "Lẹ́yìn tí Andy Sachs ṣẹ̀ṣẹ̀ jáde ní kọ́lẹ́ẹ̀jì, ó rí iṣẹ́ ní ìwé ìròyìn Runway lábẹ́ Miranda Priestly tó ń béèrè púpọ̀. Ìfẹ́ láti ṣàṣeyọrí ń ṣí ilẹ̀kùn, ṣùgbọ́n ìdààmú ayé aṣọ lè ná Andy ju bó ṣe rò lọ.", "Mgbe Andy Sachs gụsịrị kọleji ọhụrụ, ọ nwetara ọrụ na magazin Runway ebe ọ na-arụ ọrụ n'okpuru Miranda Priestly siri ike. Ọchịchọ ịga nke ọma na-emepe ụzọ, mana nrụgide ejiji nwere ike ịkwụ Andy ụgwọ karịa ka ọ tụrụ anya ya.", "Bayan kammala jami'a, Andy Sachs ta sami aiki a mujallar Runway ƙarƙashin Miranda Priestly mai tsauri. Burin nasara yana buɗe ƙofofi, amma matsin duniyar kwalliya na iya jawo mata fiye da yadda ta zata."],
    ["Peter Parker swings into a new chapter as danger rises across New York City. With everything on the line, he must discover what kind of hero the city needs now.", "Peter Parker entame un nouveau chapitre alors que le danger grandit à New York. Tout est en jeu : il doit découvrir le héros dont la ville a besoin.", "Peter Parker comienza un nuevo capítulo mientras aumenta el peligro en Nueva York. Con todo en juego, debe descubrir qué tipo de héroe necesita la ciudad.", "Peter Parker wọ inú ìpele tuntun bí ewu ṣe ń pọ̀ sí i ní New York. Bí gbogbo nǹkan ṣe wà lójú ewu, ó gbọ́dọ̀ mọ irú akọni tí ìlú náà nílò.", "Peter Parker banyere n'isiakwụkwọ ọhụrụ ka ihe egwu na-abawanye na New York City. Ihe niile nọ n'ihe ize ndụ, ọ ga-achọpụta ụdị dike obodo ahụ chọrọ ugbu a.", "Peter Parker ya shiga sabon babi yayin da hatsari ke ƙaruwa a New York. Da komai ke cikin haɗari, dole ya gano irin gwarzon da birnin ke buƙata."],
    ["All", "Tout", "Todo", "Gbogbo", "Niile", "Duka"],
    ["Horror", "Horreur", "Terror", "Ẹ̀rù", "Egwu", "Tsoro"],
    ["Comedy", "Comédie", "Comedia", "Awada", "Ihe ọchị", "Ban dariya"],
    ["Kids & Family", "Enfants et famille", "Infantil y familiar", "Fún ọmọdé àti ẹbí", "Ụmụaka na ezinụlọ", "Yara da iyali"],
    ["Romance", "Romance", "Romance", "Ìfẹ́", "Ịhụnanya", "Soyayya"],
    ["Thrillers", "Thrillers", "Suspenso", "Àwọn fíìmù amóríyá", "Ihe nkiri na-akpali akpali", "Fina-finan ban sha'awa"],
    ["Stand up", "Stand-up", "Monólogos", "Awada lórí pèpéle", "Ihe ọchị n'elu ikpo okwu", "Tsayuwar barkwanci"],
    ["Dramas", "Drames", "Dramas", "Eré ìbànújẹ́", "Ihe nkiri dị egwu", "Wasannin kwaikwayo"],
    ["Fantasy", "Fantastique", "Fantasía", "Àròsọ", "Echiche efu", "Almara"],
    ["New User?", "Nouvel utilisateur ?", "¿Nuevo usuario?", "Olùlò tuntun?", "Onye ọrụ ọhụrụ?", "Sabon mai amfani?"],
    ["Enter your details to create an account.", "Saisissez vos informations pour créer un compte.", "Ingresa tus datos para crear una cuenta.", "Tẹ àlàyé rẹ sílẹ̀ láti dá àkọọ́lẹ̀ sílẹ̀.", "Tinye nkọwa gị iji mepụta akaụntụ.", "Shigar da bayananka don ƙirƙirar asusu."],
    ["First Name", "Prénom", "Nombre", "Orúkọ àkọ́kọ́", "Aha mbụ", "Sunan farko"],
    ["Last Name", "Nom", "Apellido", "Orúkọ ìkẹyìn", "Aha ikpeazụ", "Sunan ƙarshe"],
    ["Email", "E-mail", "Correo electrónico", "Ìmẹ́lì", "Ozi-e", "Imel"],
    ["Email address", "Adresse e-mail", "Dirección de correo electrónico", "Àdírẹ́sì ìmẹ́lì", "Adreesị ozi-e", "Adireshin imel"],
    ["Password", "Mot de passe", "Contraseña", "Ọ̀rọ̀ aṣínà", "Okwuntughe", "Kalmar sirri"],
    ["New Password", "Nouveau mot de passe", "Nueva contraseña", "Ọ̀rọ̀ aṣínà tuntun", "Okwuntughe ọhụrụ", "Sabuwar kalmar sirri"],
    ["Confirm New Password", "Confirmer le nouveau mot de passe", "Confirmar nueva contraseña", "Jẹ́rìí ọ̀rọ̀ aṣínà tuntun", "Kwenye okwuntughe ọhụrụ", "Tabbatar da sabuwar kalmar sirri"],
    ["Remember me", "Se souvenir de moi", "Recuérdame", "Rántí mi", "Chetara m", "Ka tuna da ni"],
    ["Forgot Password?", "Mot de passe oublié ?", "¿Olvidaste tu contraseña?", "Ṣé o gbàgbé ọ̀rọ̀ aṣínà?", "Chefuru okwuntughe?", "Ka manta da kalmar sirri?"],
    ["Login", "Connexion", "Iniciar sesión", "Wọlé", "Banye", "Shiga"],
    ["Welcome Back!", "Bon retour !", "¡Bienvenido de nuevo!", "Ẹ kú àbọ̀!", "Nnọọ ọzọ!", "Barka da dawowa!"],
    ["Login into your account", "Connectez-vous à votre compte", "Inicia sesión en tu cuenta", "Wọlé sínú àkọọ́lẹ̀ rẹ", "Banye na akaụntụ gị", "Shiga asusunka"],
    ["or", "ou", "o", "tàbí", "ma ọ bụ", "ko"],
    ["Continue with Google", "Continuer avec Google", "Continuar con Google", "Tẹ̀ síwájú pẹ̀lú Google", "Gaa n'ihu na Google", "Ci gaba da Google"],
    ["Continue with Apple", "Continuer avec Apple", "Continuar con Apple", "Tẹ̀ síwájú pẹ̀lú Apple", "Gaa n'ihu na Apple", "Ci gaba da Apple"],
    ["Continue with Facebook", "Continuer avec Facebook", "Continuar con Facebook", "Tẹ̀ síwájú pẹ̀lú Facebook", "Gaa n'ihu na Facebook", "Ci gaba da Facebook"],
    ["Continue", "Continuer", "Continuar", "Tẹ̀ síwájú", "Gaa n'ihu", "Ci gaba"],
    ["Sign Up", "S’inscrire", "Registrarse", "Forúkọ sílẹ̀", "Debanye aha", "Yi rajista"],
    ["Already have account?", "Vous avez déjà un compte ?", "¿Ya tienes una cuenta?", "Ṣé o ti ní àkọọ́lẹ̀ tẹ́lẹ̀?", "Ị nwere akaụntụ ugbua?", "Kana da asusu tuni?"],
    ["Don't have an account?", "Vous n’avez pas de compte ?", "¿No tienes una cuenta?", "Ṣé o kò ní àkọọ́lẹ̀?", "Ị nweghị akaụntụ?", "Ba ka da asusu ba?"],
    ["At least one uppercase letter", "Au moins une lettre majuscule", "Al menos una letra mayúscula", "Ó kéré tán lẹ́tà ńlá kan", "Opekempe otu mkpụrụedemede ukwu", "Aƙalla babban harafi ɗaya"],
    ["At least one lowercase letter", "Au moins une lettre minuscule", "Al menos una letra minúscula", "Ó kéré tán lẹ́tà kékeré kan", "Opekempe otu mkpụrụedemede nta", "Aƙalla ƙaramin harafi ɗaya"],
    ["At least one number", "Au moins un chiffre", "Al menos un número", "Ó kéré tán nọ́mbà kan", "Opekempe otu nọmba", "Aƙalla lamba ɗaya"],
    ["At least one special character", "Au moins un caractère spécial", "Al menos un carácter especial", "Ó kéré tán àmì àkànṣe kan", "Opekempe otu mkpụrụedemede pụrụ iche", "Aƙalla alama ta musamman ɗaya"],
    ["Reset Password", "Réinitialiser le mot de passe", "Restablecer contraseña", "Tún ọ̀rọ̀ aṣínà ṣe", "Tọgharịa okwuntughe", "Sake saita kalmar sirri"],
    ["Please enter your new password", "Veuillez saisir votre nouveau mot de passe", "Ingresa tu nueva contraseña", "Jọ̀wọ́ tẹ ọ̀rọ̀ aṣínà tuntun rẹ sílẹ̀", "Biko tinye okwuntughe ọhụrụ gị", "Shigar da sabuwar kalmar sirrinka"],
    ["Password reset successful!", "Mot de passe réinitialisé avec succès !", "¡Contraseña restablecida correctamente!", "A tún ọ̀rọ̀ aṣínà ṣe dáadáa!", "Emegharịala okwuntughe nke ọma!", "An sake saita kalmar sirri cikin nasara!"],
    ["Your password has been updated.", "Votre mot de passe a été mis à jour.", "Tu contraseña se ha actualizado.", "A ti ṣe àtúnṣe ọ̀rọ̀ aṣínà rẹ.", "Emelitere okwuntughe gị.", "An sabunta kalmar sirrinka."],
    ["Continue to Login", "Continuer vers la connexion", "Continuar al inicio de sesión", "Tẹ̀ síwájú sí Wọlé", "Gaa n'ihu na nbanye", "Ci gaba zuwa shiga"],
    ["Reset password", "Réinitialiser le mot de passe", "Restablecer contraseña", "Tún ọ̀rọ̀ aṣínà ṣe", "Tọgharịa okwuntughe", "Sake saita kalmar sirri"],
    ["Enter the same email address again to confirm your reset request.", "Saisissez à nouveau la même adresse e-mail pour confirmer votre demande de réinitialisation.", "Vuelve a ingresar el mismo correo para confirmar la solicitud de restablecimiento.", "Tún tẹ àdírẹ́sì ìmẹ́lì kan náà láti jẹ́rìí ìbéèrè àtúnṣe rẹ.", "Tinye otu adreesị ozi-e ahụ ọzọ iji kwenye arịrịọ nrụgharị gị.", "Sake shigar da adireshin imel ɗin don tabbatar da buƙatar sake saita."],
    ["Confirm email", "Confirmer l’e-mail", "Confirmar correo", "Jẹ́rìí ìmẹ́lì", "Kwenye ozi-e", "Tabbatar da imel"],
    ["Confirm your email address", "Confirmez votre adresse e-mail", "Confirma tu dirección de correo electrónico", "Jẹ́rìí àdírẹ́sì ìmẹ́lì rẹ", "Kwenye adreesị ozi-e gị", "Tabbatar da adireshin imel ɗinka"],
    ["the email address you entered", "l’adresse e-mail que vous avez saisie", "la dirección de correo que ingresaste", "àdírẹ́sì ìmẹ́lì tí o tẹ̀ sí", "adreesị ozi-e i tinyere", "adireshin imel ɗin da ka shigar"],
    ["Your profile", "Votre profil", "Tu perfil", "Àkọọ́lẹ̀ rẹ", "Profaịlụ gị", "Bayanan martabarka"],
    ["Member account", "Compte membre", "Cuenta de miembro", "Àkọọ́lẹ̀ ọmọ ẹgbẹ́", "Akaụntụ onye otu", "Asusun memba"],
    ["Profile overview", "Vue d’ensemble du profil", "Resumen del perfil", "Àkótán àkọọ́lẹ̀", "Nchịkọta profaịlụ", "Taƙaitaccen bayanin martaba"],
    ["Downloads", "Téléchargements", "Descargas", "Àwọn ohun tí a gbà sílẹ̀", "Nbudata", "Abubuwan da aka sauke"],
    ["Subscription", "Abonnement", "Suscripción", "Ìforúkọsílẹ̀", "Ndenye aha", "Biyan kuɗi"],
    ["My Tickets", "Mes billets", "Mis entradas", "Tíkẹ́ẹ̀tì mi", "Tiketi m", "Tikitina"],
    ["Settings", "Paramètres", "Configuración", "Àwọn ètò", "Ntọala", "Saituna"],
    ["Log out", "Se déconnecter", "Cerrar sesión", "Jáde", "Pụọ", "Fita"],
    ["Manage your account, subscription and preferences", "Gérez votre compte, votre abonnement et vos préférences", "Administra tu cuenta, suscripción y preferencias", "Ṣàkóso àkọọ́lẹ̀, ìforúkọsílẹ̀ àti àṣàyàn rẹ", "Jikwaa akaụntụ, ndenye aha na nhọrọ gị", "Sarrafa asusu, biyan kuɗi da zaɓuɓɓukanka"],
    ["Edit Profile", "Modifier le profil", "Editar perfil", "Ṣàtúnṣe àkọọ́lẹ̀", "Dezie profaịlụ", "Gyara bayanan martaba"],
    ["ACTIVE", "ACTIF", "ACTIVA", "Ń ṢIṢẸ́", "NA-ARỤ ỌRỤ", "A KAN AIKI"],
    ["Your front-row pass to everything you love.", "Votre accès privilégié à tout ce que vous aimez.", "Tu pase de primera fila para todo lo que te encanta.", "Àǹfààní ìjókòó iwájú sí gbogbo ohun tí o fẹ́ràn.", "Tiketi gị n'oche n'ihu maka ihe niile ị hụrụ n'anya.", "Damar zama a sahun gaba ga duk abin da kake so."],
    ["4K Ultra HD • Ad-free viewing • 4 screens", "4K Ultra HD • Sans publicité • 4 écrans", "4K Ultra HD • Sin anuncios • 4 pantallas", "4K Ultra HD • Láìsí ìpolówó • Ibojú mẹ́rin", "4K Ultra HD • Enweghị mgbasa ozi • Ihuenyo 4", "4K Ultra HD • Babu talla • Fuska 4"],
    ["1 title", "1 titre", "1 título", "Àkọlé 1", "Aha 1", "Take 1"],
    ["Manage plan", "Gérer l’abonnement", "Administrar plan", "Ṣàkóso ètò", "Jikwaa atụmatụ", "Sarrafa shiri"],
    ["Manage downloads", "Gérer les téléchargements", "Administrar descargas", "Ṣàkóso àwọn ohun tí a gbà sílẹ̀", "Jikwaa nbudata", "Sarrafa abubuwan da aka sauke"],
    ["Movie • 2h 14m •", "Film • 2 h 14 min •", "Película • 2 h 14 min •", "Fíìmù • 2 wákàtí 14 ìṣẹ́jú •", "Ihe nkiri • 2 awa 14 nkeji •", "Fim • awa 2 minti 14 •"],
    ["Ready to watch offline", "Prêt à regarder hors ligne", "Listo para ver sin conexión", "Ó ti múra láti wò láìsí Íńtánẹ́ẹ̀tì", "Dị njikere ikiri na-anọghị n'ịntanetị", "A shirye don kallo ba tare da intanet ba"],
    ["Download storage", "Stockage des téléchargements", "Almacenamiento de descargas", "Ìpamọ́ ohun tí a gbà sílẹ̀", "Ebe nchekwa nbudata", "Ma'ajiyar abubuwan da aka sauke"],
    ["1.2 GB used", "1,2 Go utilisés", "1,2 GB usados", "A ti lo 1.2 GB", "Ejirila 1.2 GB", "An yi amfani da 1.2 GB"],
    ["View all", "Tout voir", "Ver todo", "Wo gbogbo rẹ̀", "Lee ihe niile", "Duba duka"],
    ["Coming soon", "Bientôt disponible", "Próximamente", "Ń bọ̀ láìpẹ́", "Na-abịa n'oge na-adịghị anya", "Yana zuwa nan ba da jimawa ba"],
    ["All settings", "Tous les paramètres", "Toda la configuración", "Gbogbo àwọn ètò", "Ntọala niile", "Dukkan saituna"],
    ["Account & security", "Compte et sécurité", "Cuenta y seguridad", "Àkọọ́lẹ̀ àti ààbò", "Akaụntụ na nchekwa", "Asusu da tsaro"],
    ["Manage your profile details and password", "Gérez les informations de votre profil et votre mot de passe", "Administra los datos de tu perfil y tu contraseña", "Ṣàkóso àlàyé àkọọ́lẹ̀ àti ọ̀rọ̀ aṣínà rẹ", "Jikwaa nkọwa profaịlụ na okwuntughe gị", "Sarrafa bayanan martaba da kalmar sirrinka"],
    ["Display name", "Nom affiché", "Nombre visible", "Orúkọ tí a ń fi hàn", "Aha ngosi", "Sunan nunawa"],
    ["Contact email", "E-mail de contact", "Correo de contacto", "Ìmẹ́lì ìbánisọ̀rọ̀", "Ozi-e kọntaktị", "Imel na tuntuɓa"],
    ["Mobile number", "Numéro de téléphone", "Número de móvil", "Nọ́mbà fóònù alágbèéká", "Nọmba ekwentị mkpanaaka", "Lambar wayar hannu"],
    ["Save profile", "Enregistrer le profil", "Guardar perfil", "Fi àkọọ́lẹ̀ pamọ́", "Chekwaa profaịlụ", "Ajiye bayanan martaba"],
    ["Preferred audio and subtitle language", "Langue audio et de sous-titres préférée", "Idioma preferido de audio y subtítulos", "Èdè ohùn àti àkọlé ìsàlẹ̀ ààyò", "Asụsụ ọdịyo na ndepụta okwu masịrị gị", "Yaren sauti da fassarar da ka fi so"],
    ["Language", "Langue", "Idioma", "Èdè", "Asụsụ", "Harshe"],
    ["Choose the language used across all SINEMA screens", "Choisissez la langue utilisée sur toutes les pages SINEMA", "Elige el idioma para todas las pantallas de SINEMA", "Yan èdè tí a máa lò lórí gbogbo ojú ìwé SINEMA", "Họrọ asụsụ a ga-eji na ihuenyo SINEMA niile", "Zaɓi yaren da za a yi amfani da shi a duk shafukan SINEMA"],
    ["Display language", "Langue d’affichage", "Idioma de visualización", "Èdè ìfihàn", "Asụsụ ngosi", "Yaren nuni"],
    ["Site language updated.", "Langue du site mise à jour.", "Se actualizó el idioma del sitio.", "A ti ṣe àtúnṣe èdè ojúlé náà.", "Emelitere asụsụ saịtị ahụ.", "An sabunta yaren shafin."],
    ["Language changed across SINEMA.", "La langue a été modifiée sur tout SINEMA.", "El idioma cambió en todo SINEMA.", "A ti yí èdè padà káàkiri SINEMA.", "Agbanweela asụsụ na SINEMA niile.", "An canza harshe a duk SINEMA."],
    ["Language & subtitles", "Langue et sous-titres", "Idioma y subtítulos", "Èdè àti àkọlé ìsàlẹ̀", "Asụsụ na ndepụta okwu", "Harshe da fassara"],
    ["Choose your preferred audio and subtitle language", "Choisissez votre langue audio et de sous-titres préférée", "Elige tu idioma preferido de audio y subtítulos", "Yan èdè ohùn àti àkọlé ìsàlẹ̀ tó fẹ́ràn", "Họrọ asụsụ ọdịyo na ndepụta okwu masịrị gị", "Zaɓi yaren sauti da fassarar da ka fi so"],
    ["English", "Anglais", "Inglés", "Gẹ̀ẹ́sì", "Bekee", "Turanci"],
    ["French", "Français", "Francés", "Faransé", "French", "Faransanci"],
    ["Spanish", "Espagnol", "Español", "Sípáníìṣì", "Spanish", "Sifaniyanci"],
    ["Yoruba", "Yorouba", "Yoruba", "Yorùbá", "Yoruba", "Yoruba"],
    ["Igbo", "Igbo", "Igbo", "Ígbò", "Igbo", "Igbo"],
    ["Hausa", "Haoussa", "Hausa", "Hausa", "Hausa", "Hausa"],
    ["Playback & devices", "Lecture et appareils", "Reproducción y dispositivos", "Sísẹ́ àti àwọn ẹ̀rọ", "Nkpọghachi na ngwaọrụ", "Kunna da na'urori"],
    ["Streaming quality, autoplay and connected devices", "Qualité de diffusion, lecture automatique et appareils connectés", "Calidad de reproducción, reproducción automática y dispositivos conectados", "Dídára ìgbékalẹ̀, ìṣeré aládàáṣiṣẹ́ àti àwọn ẹ̀rọ tó so pọ̀", "Ogo mgbasa, ịkpọgharị akpaghị aka na ngwaọrụ ejikọrọ", "Ingancin yawo, kunnawa kai tsaye da na'urorin da aka haɗa"],
    ["Download quality", "Qualité de téléchargement", "Calidad de descarga", "Dídára gbígbà sílẹ̀", "Ogo nbudata", "Ingancin saukewa"],
    ["Choose the quality used for offline downloads", "Choisissez la qualité des téléchargements hors ligne", "Elige la calidad para las descargas sin conexión", "Yan dídára tí a ó lò fún gbígbà sílẹ̀ láìsí Íńtánẹ́ẹ̀tì", "Họrọ ogo a ga-eji maka nbudata na-anọghị n'ịntanetị", "Zaɓi ingancin saukewa don kallo ba tare da intanet ba"],
    ["Standard", "Standard", "Estándar", "Déédé", "Ọkọlọtọ", "Na al'ada"],
    ["HD", "HD", "HD", "HD", "HD", "HD"],
    ["Full HD", "Full HD", "Full HD", "Full HD", "Full HD", "Full HD"],
    ["4K HDR", "4K HDR", "4K HDR", "4K HDR", "4K HDR", "4K HDR"],
    ["Black Widow", "Black Widow", "Black Widow", "Black Widow", "Black Widow", "Black Widow"],
    ["Privacy Policy", "Politique de confidentialité", "Política de privacidad", "Ìlànà àṣírí", "Iwu nzuzo", "Manufar sirri"],
    ["Classic and modern movie posters", "Affiches de films classiques et modernes", "Carteles de películas clásicas y modernas", "Àwọn póòsítà fíìmù àtijọ́ àti òde òní", "Pọsta ihe nkiri ochie na nke oge a", "Hotunan talla na fina-finai na"],
    ["Movie showcase", "Présentation de films", "Muestra de películas", "Àfihàn fíìmù", "Ngosipụta ihe nkiri", "Nunin fina-finai"],
    ["Toggle password visibility", "Afficher ou masquer le mot de passe", "Mostrar u ocultar contraseña", "Fi hàn tàbí fi ọ̀rọ̀ aṣínà pamọ́", "Gosi ma ọ bụ zoo okwuntughe", "Nuna ko ɓoye kalmar sirri"],
    ["Toggle new password visibility", "Afficher ou masquer le nouveau mot de passe", "Mostrar u ocultar la nueva contraseña", "Fi ọ̀rọ̀ aṣínà tuntun hàn tàbí pamọ́", "Gosi ma ọ bụ zoo okwuntughe ọhụrụ", "Nuna ko ɓoye sabuwar kalmar sirri"],
    ["Toggle confirm password visibility", "Afficher ou masquer la confirmation du mot de passe", "Mostrar u ocultar la confirmación de contraseña", "Fi ìjẹ́rìí ọ̀rọ̀ aṣínà hàn tàbí pamọ́", "Gosi ma ọ bụ zoo nkwenye okwuntughe", "Nuna ko ɓoye tabbatar da kalmar sirri"],
    ["Password requirements", "Exigences relatives au mot de passe", "Requisitos de contraseña", "Àwọn ohun tí ọ̀rọ̀ aṣínà nílò", "Ihe achọrọ maka okwuntughe", "Abubuwan da kalmar sirri ke buƙata"],
    ["Search titles", "Rechercher des titres", "Buscar títulos", "Wa àwọn àkọlé", "Chọọ aha", "Nemo sunayen"],
    ["Search events", "Rechercher des événements", "Buscar eventos", "Wa àwọn ìṣẹ̀lẹ̀", "Chọọ mmemme", "Nemo abubuwan"],
    ["No titles match your search.", "Aucun titre ne correspond à votre recherche.", "Ningún título coincide con tu búsqueda.", "Kò sí àkọlé tó bá ìwá rẹ mu.", "Enweghị aha dabara na ọchụchọ gị.", "Babu sunan da ya dace da bincikenka."],
    ["Unable to save profile details.", "Impossible d’enregistrer les informations du profil.", "No se pudieron guardar los datos del perfil.", "A kò lè fi àlàyé àkọọ́lẹ̀ pamọ́.", "Enweghị ike ịchekwa nkọwa profaịlụ.", "An kasa ajiye bayanan martaba."],
    ["Unable to save download quality.", "Impossible d’enregistrer la qualité de téléchargement.", "No se pudo guardar la calidad de descarga.", "A kò lè fi àṣàyàn dídára gbígbà sílẹ̀ pamọ́.", "Enweghị ike ịchekwa ogo nbudata.", "An kasa ajiye zaɓin ingancin saukewa."],
    ["Incorrect email or password.", "E-mail ou mot de passe incorrect.", "Correo electrónico o contraseña incorrectos.", "Ìmẹ́lì tàbí ọ̀rọ̀ aṣínà kò tọ́.", "Ozi-e ma ọ bụ okwuntughe ezighi ezi.", "Imel ko kalmar sirri ba daidai ba."],
    ["Unable to verify your account. Please try again.", "Impossible de vérifier votre compte. Veuillez réessayer.", "No se pudo verificar tu cuenta. Inténtalo de nuevo.", "A kò lè jẹ́rìí àkọọ́lẹ̀ rẹ. Jọ̀wọ́ tún gbìyànjú.", "Enweghị ike ịchọpụta akaụntụ gị. Biko nwaa ọzọ.", "An kasa tabbatar da asusunka. Sake gwadawa."],
    ["Unable to create your account. Please try again.", "Impossible de créer votre compte. Veuillez réessayer.", "No se pudo crear tu cuenta. Inténtalo de nuevo.", "A kò lè dá àkọọ́lẹ̀ rẹ sílẹ̀. Jọ̀wọ́ tún gbìyànjú.", "Enweghị ike ịmepụta akaụntụ gị. Biko nwaa ọzọ.", "An kasa ƙirƙirar asusunka. Sake gwadawa."],
    ["Secure password verification is unavailable. Open this site using HTTPS or localhost.", "La vérification sécurisée du mot de passe est indisponible. Ouvrez ce site en HTTPS ou sur localhost.", "La verificación segura de contraseña no está disponible. Abre este sitio con HTTPS o localhost.", "Ìjẹ́rìí ọ̀rọ̀ aṣínà tó ní ààbò kò sí. Ṣí ojúlé yìí nípasẹ̀ HTTPS tàbí localhost.", "Nyocha okwuntughe echekwara adịghị. Mepee saịtị a site na HTTPS ma ọ bụ localhost.", "Tabbatar da kalmar sirri mai tsaro babu. Buɗe shafin ta HTTPS ko localhost."],
    ["Saved account data is invalid. Clear this site's saved data and sign up again.", "Les données du compte enregistrées sont invalides. Effacez les données enregistrées de ce site et inscrivez-vous à nouveau.", "Los datos guardados de la cuenta no son válidos. Borra los datos guardados de este sitio y regístrate otra vez.", "Àlàyé àkọọ́lẹ̀ tí a fi pamọ́ kò tọ́. Pa àlàyé ojúlé yìí rẹ́ kí o sì tún forúkọ sílẹ̀.", "Data akaụntụ echekwara ezighi ezi. Hichapụ data saịtị a ma debanye aha ọzọ.", "Bayanan asusun da aka ajiye ba daidai ba ne. Share bayanan shafin sannan ka sake rajista."],
    ["An account with this email already exists. Please sign in instead.", "Un compte associé à cette adresse existe déjà. Veuillez vous connecter.", "Ya existe una cuenta con este correo. Inicia sesión.", "Àkọọ́lẹ̀ kan tó ní ìmẹ́lì yìí ti wà tẹ́lẹ̀. Jọ̀wọ́ wọlé.", "Akaụntụ nwere ozi-e a adịlarị. Biko banye.", "Akwai asusu mai wannan imel. Shiga maimakon haka."],
    ["Enter the same email address you used on the previous screen.", "Saisissez la même adresse e-mail que sur l’écran précédent.", "Ingresa el mismo correo que usaste en la pantalla anterior.", "Tẹ àdírẹ́sì ìmẹ́lì kan náà tí o lò lójú ìwé tó ṣáájú.", "Tinye otu adreesị ozi-e i jiri na ihuenyo gara aga.", "Shigar da adireshin imel ɗin da ka yi amfani da shi a shafin baya."],
    ["Your event. Your ticket. No extra subscription.", "Votre événement. Votre billet. Aucun abonnement supplémentaire.", "Tu evento. Tu entrada. Sin suscripción adicional.", "Ìṣẹ̀lẹ̀ rẹ. Tíkẹ́ẹ̀tì rẹ. Kò sí àfikún ìforúkọsílẹ̀.", "Mmemme gị. Tiketi gị. Enweghị ndenye aha ọzọ.", "Taronka. Tikitinka. Babu ƙarin biyan kuɗi."],
    ["Save profile", "Enregistrer le profil", "Guardar perfil", "Fi àkọọ́lẹ̀ pamọ́", "Chekwaa profaịlụ", "Ajiye bayanan martaba"],
    ["Your profile — Editing enabled", "Votre profil — Modification activée", "Tu perfil — Edición activada", "Àkọọ́lẹ̀ rẹ — A ti ṣí àtúnṣe", "Profaịlụ gị — Agbanyela ndezi", "Bayanan martabarka — An kunna gyara"],
    ["Your profile", "Votre profil", "Tu perfil", "Àkọọ́lẹ̀ rẹ", "Profaịlụ gị", "Bayanan martabarka"],
    ["SINEMA: Home", "SINEMA : Accueil", "SINEMA: Inicio", "SINEMA: Ìbẹ̀rẹ̀", "SINEMA: Mbido", "SINEMA: Farko"],
    ["SINEMA: Movies", "SINEMA : Films", "SINEMA: Películas", "SINEMA: Àwọn fíìmù", "SINEMA: Fiimu", "SINEMA: Fina-finai"],
    ["SINEMA: Live Pay Per View", "SINEMA : Événements en direct à la séance", "SINEMA: Eventos en vivo de pago por visión", "SINEMA: Ìṣẹ̀lẹ̀ láàyè tí a ń sanwó fún", "SINEMA: Mmemme ndụ akwụ ụgwọ", "SINEMA: Abubuwan kai tsaye na biya"],
    ["SINEMA — Your Profile", "SINEMA — Votre profil", "SINEMA — Tu perfil", "SINEMA — Àkọọ́lẹ̀ rẹ", "SINEMA — Profaịlụ gị", "SINEMA — Bayanan martabarka"],
    ["SINEMA: Unlimited Movies, TV Shows, and More", "SINEMA : Films, séries et bien plus en illimité", "SINEMA: Películas, series y mucho más sin límites", "SINEMA: Àwọn fíìmù àti eré orí tẹlifíṣọ̀n láìní ààlà", "SINEMA: Ihe nkiri na ọtụtụ ihe ndị ọzọ na-enweghị oke", "SINEMA: Fina-finai da shirye-shiryen TV marasa iyaka"],
    ["SINEMA: Login", "SINEMA : Connexion", "SINEMA: Iniciar sesión", "SINEMA: Wọlé", "SINEMA: Banye", "SINEMA: Shiga"],
    ["SINEMA: Sign Up", "SINEMA : Inscription", "SINEMA: Registro", "SINEMA: Forúkọ sílẹ̀", "SINEMA: Debanye aha", "SINEMA: Rajista"],
    ["SINEMA: Reset Password", "SINEMA : Réinitialiser le mot de passe", "SINEMA: Restablecer contraseña", "SINEMA: Tún ọ̀rọ̀ aṣínà ṣe", "SINEMA: Tọgharịa okwuntughe", "SINEMA: Sake saita kalmar sirri"],
    ["SINEMA: Set New Password", "SINEMA : Définir un nouveau mot de passe", "SINEMA: Crear nueva contraseña", "SINEMA: Ṣètò ọ̀rọ̀ aṣínà tuntun", "SINEMA: Tọọ okwuntughe ọhụrụ", "SINEMA: Saita sabuwar kalmar sirri"],
    ["SINEMA: Reset Password Confirmation", "SINEMA : Confirmation de réinitialisation", "SINEMA: Confirmación de restablecimiento", "SINEMA: Ìjẹ́rìí àtúnṣe ọ̀rọ̀ aṣínà", "SINEMA: Nkwenye nrụgharị okwuntughe", "SINEMA: Tabbatar da sake saitin kalmar sirri"],
    ["BLACK WIDOW", "BLACK WIDOW", "BLACK WIDOW", "BLACK WIDOW", "BLACK WIDOW", "BLACK WIDOW"],
    ["Watch Now", "Regarder maintenant", "Ver ahora", "Wo báyìí", "Lelee ugbu a", "Kalla yanzu"],
    ["IMDb rating: 6.6 out of 10", "Note IMDb : 6,6 sur 10", "Calificación IMDb: 6,6 de 10", "Ìwọ̀n IMDb: 6.6 nínú 10", "Ọkwa IMDb: 6.6 n'ime 10", "Makin IMDb: 6.6 cikin 10"],
    ["Scroll left", "Faire défiler vers la gauche", "Desplazar a la izquierda", "Rọ sí òsì", "Pịgharịa n'aka ekpe", "Gungura hagu"],
    ["Scroll right", "Faire défiler vers la droite", "Desplazar a la derecha", "Rọ sí ọ̀tún", "Pịgharịa n'aka nri", "Gungura dama"],
    ["Show MobLand slide", "Afficher la diapositive MobLand", "Mostrar diapositiva de MobLand", "Fi àwòrán MobLand hàn", "Gosi ihe ngosi MobLand", "Nuna hoton MobLand"],
    ["Show Black Widow slide", "Afficher la diapositive Black Widow", "Mostrar diapositiva de Black Widow", "Fi àwòrán Black Widow hàn", "Gosi ihe ngosi Black Widow", "Nuna hoton Black Widow"],
    ["Show Avengers: Doomsday slide", "Afficher la diapositive Avengers: Doomsday", "Mostrar diapositiva de Avengers: Doomsday", "Fi àwòrán Avengers: Doomsday hàn", "Gosi ihe ngosi Avengers: Doomsday", "Nuna hoton Avengers: Doomsday"],
    ["Show Dune: Part Two slide", "Afficher la diapositive Dune : Deuxième partie", "Mostrar diapositiva de Dune: Parte dos", "Fi àwòrán Dune: Part Two hàn", "Gosi ihe ngosi Dune: Part Two", "Nuna hoton Dune: Part Two"],
    ["Show The Devil Wears Prada slide", "Afficher la diapositive Le Diable s’habille en Prada", "Mostrar diapositiva de El diablo viste de Prada", "Fi àwòrán The Devil Wears Prada hàn", "Gosi ihe ngosi The Devil Wears Prada", "Nuna hoton The Devil Wears Prada"],
    ["Show Spider Man: Brand New Day slide", "Afficher la diapositive Spider-Man : Brand New Day", "Mostrar diapositiva de Spider-Man: Brand New Day", "Fi àwòrán Spider Man: Brand New Day hàn", "Gosi ihe ngosi Spider Man: Brand New Day", "Nuna hoton Spider Man: Brand New Day"],
    ["Black Widow details", "Détails de Black Widow", "Detalles de Black Widow", "Àlàyé Black Widow", "Nkọwa Black Widow", "Bayanan Black Widow"],
    ["Coming soon titles", "Titres à venir", "Próximos títulos", "Àwọn àkọlé tó ń bọ̀", "Aha ndị na-abịa", "Sunayen masu zuwa"],
    ["Artwork placeholder", "Illustration provisoire", "Imagen provisional", "Àwòrán àpẹẹrẹ", "Foto nnọchi", "Hoton wucin gadi"],
    ["Natasha Romanoff confronts the secrets of her past as she reunites with familiar faces and faces the dangerous organisation that shaped her into a deadly assassin. A mission of redemption, family and unfinished business awaits.", "Natasha Romanoff affronte les secrets de son passé en retrouvant des visages familiers et l’organisation dangereuse qui a fait d’elle une redoutable assassine. Une mission de rédemption, de famille et d’affaires inachevées l’attend.", "Natasha Romanoff se enfrenta a los secretos de su pasado al reencontrarse con viejos conocidos y con la peligrosa organización que la convirtió en una asesina letal. Le espera una misión de redención, familia y asuntos pendientes.", "Natasha Romanoff dojú kọ àṣírí àtijọ́ rẹ̀ bí ó ṣe tún pàdé àwọn ojú tó mọ̀ àti àjọ tó léwu tó sọ ọ́ di apaniyan. Iṣẹ́ ìràpadà, ẹbí àti àwọn ohun tí kò tíì parí ń dúró dè é.", "Natasha Romanoff chere ihe nzuzo nke oge gara aga ihu ka ọ na-ezute ndị ọ maara na nzukọ dị ize ndụ mere ya onye ogbu mmadụ. Ọrụ mgbapụta, ezinụlọ na ihe ndị fọdụrụ na-echere ya.", "Natasha Romanoff ta fuskanci sirrin baya yayin da ta sake haɗuwa da sanannun mutane da ƙungiyar haɗari da ta mai da ita ƙwararriyar kisa. Aikin fansa, iyali da al'amuran da ba a gama ba na jiranta."],
    ["The Devil Wears Prada", "Le Diable s’habille en Prada", "El diablo viste de Prada", "The Devil Wears Prada", "The Devil Wears Prada", "The Devil Wears Prada"],
    ["Spider Man: Brand New Day", "Spider-Man : Brand New Day", "Spider-Man: Brand New Day", "Spider Man: Brand New Day", "Spider Man: Brand New Day", "Spider Man: Brand New Day"],
    ["Avengers: Doomsday", "Avengers : Doomsday", "Avengers: Doomsday", "Avengers: Doomsday", "Avengers: Doomsday", "Avengers: Doomsday"],
    ["Dune: Part Two", "Dune : Deuxième partie", "Dune: Parte dos", "Dune: Part Two", "Dune: Part Two", "Dune: Part Two"],
    ["The Devil Wears Prada 2", "Le Diable s’habille en Prada 2", "El diablo viste de Prada 2", "The Devil Wears Prada 2", "The Devil Wears Prada 2", "The Devil Wears Prada 2"],
    ["To reset your password, submit your registered email address below. We will send an email with instructions on how to get access again.", "Pour réinitialiser votre mot de passe, saisissez ci-dessous l’adresse e-mail associée à votre compte. Nous vous enverrons les instructions pour récupérer l’accès.", "Para restablecer tu contraseña, ingresa abajo el correo registrado. Te enviaremos instrucciones para recuperar el acceso.", "Láti tún ọ̀rọ̀ aṣínà ṣe, tẹ ìmẹ́lì tí o fi forúkọ sílẹ̀ sílẹ̀. A ó fi ìtọ́sọ́nà ránṣẹ́ sí ọ láti tún wọlé.", "Iji tọgharịa okwuntughe gị, tinye ozi-e ị debanyere aha n'okpuru. Anyị ga-ezitere gị ntuziaka iji nwetaghachi ohere.", "Don sake saita kalmar sirri, shigar da imel ɗin rijistarka a ƙasa. Za mu aiko maka da umarni don dawo da shiga."],
    ["Your reset password request has been sent to your registered email", "Votre demande de réinitialisation a été envoyée à l’adresse e-mail associée à votre compte", "La solicitud para restablecer tu contraseña se envió a tu correo registrado", "A ti fi ìbéèrè àtúnṣe ọ̀rọ̀ aṣínà rẹ ránṣẹ́ sí ìmẹ́lì tí o fi forúkọ sílẹ̀", "E zigala arịrịọ nrụgharị okwuntughe gị na ozi-e ị debanyere aha", "An aika buƙatar sake saita kalmar sirrinka zuwa imel ɗin rijistarka"],
    ["Please check your inbox and follow the instructions.", "Veuillez consulter votre boîte de réception et suivre les instructions.", "Revisa tu bandeja de entrada y sigue las instrucciones.", "Jọ̀wọ́ ṣàyẹ̀wò àpótí ìmẹ́lì rẹ kí o sì tẹ̀lé ìtọ́sọ́nà.", "Biko lelee igbe ozi gị ma soro ntuziaka ndị ahụ.", "Duba akwatin imel ɗinka kuma bi umarnin."],
    ["Enter the same email address again to confirm your reset request.", "Saisissez à nouveau la même adresse e-mail pour confirmer votre demande de réinitialisation.", "Vuelve a ingresar el mismo correo para confirmar la solicitud de restablecimiento.", "Tún tẹ àdírẹ́sì ìmẹ́lì kan náà láti jẹ́rìí ìbéèrè àtúnṣe rẹ.", "Tinye otu adreesị ozi-e ahụ ọzọ iji kwenye arịrịọ nrụgharị gị.", "Sake shigar da adireshin imel ɗin don tabbatar da buƙatar sake saita."],
    ["Passwords do not match. Please try again.", "Les mots de passe ne correspondent pas. Veuillez réessayer.", "Las contraseñas no coinciden. Inténtalo de nuevo.", "Àwọn ọ̀rọ̀ aṣínà kò bá ara wọn mu. Jọ̀wọ́ tún gbìyànjú.", "Okwuntughe ndị ahụ adabaghị. Biko nwaa ọzọ.", "Kalmomin sirri ba su dace ba. Sake gwadawa."],
    ["Continue to Login", "Continuer vers la connexion", "Continuar al inicio de sesión", "Tẹ̀ síwájú sí Wọlé", "Gaa n'ihu na nbanye", "Ci gaba zuwa shiga"],
    ["Featured studios and networks", "Studios et réseaux à la une", "Estudios y cadenas destacados", "Àwọn ilé iṣẹ́ àti nẹ́tíwọ́ọ̀kì pàtàkì", "Ụlọ ọrụ na netwọkụ pụrụ iche", "Fitattun kamfanoni da hanyoyin sadarwa"],
    ["More Reasons to Join", "Encore plus de raisons de nous rejoindre", "Más razones para unirte", "Àwọn ìdí míì láti darapọ̀", "Ihe ndị ọzọ mere ị ga-eji sonyere", "Ƙarin dalilan shiga"],
    ["Account menu", "Menu du compte", "Menú de cuenta", "Àkójọ àkọọ́lẹ̀", "Menu akaụntụ", "Menu na asusu"],
    ["Play download", "Lire le téléchargement", "Reproducir descarga", "Tẹ ohun tí a gbà sílẹ̀ ṣiṣẹ́", "Kpọọ ihe ebudatara", "Kunna abin da aka sauke"],
    ["Delete download", "Supprimer le téléchargement", "Eliminar descarga", "Pa ohun tí a gbà sílẹ̀ rẹ́", "Hichapụ ihe ebudatara", "Share abin da aka sauke"],
    ["Preferred audio and subtitle language", "Langue audio et de sous-titres préférée", "Idioma preferido de audio y subtítulos", "Èdè ohùn àti àkọlé ìsàlẹ̀ ààyò", "Asụsụ ọdịyo na ndepụta okwu masịrị gị", "Yaren sauti da fassarar da ka fi so"],
    ["Download quality", "Qualité de téléchargement", "Calidad de descarga", "Dídára gbígbà sílẹ̀", "Ogo nbudata", "Ingancin saukewa"],
    ["Include an uppercase letter, a lowercase letter, a number, and a special character.", "Incluez une majuscule, une minuscule, un chiffre et un caractère spécial.", "Incluye una mayúscula, una minúscula, un número y un carácter especial.", "Fi lẹ́tà ńlá, lẹ́tà kékeré, nọ́mbà àti àmì àkànṣe kan sínú rẹ̀.", "Tinye mkpụrụedemede ukwu, mkpụrụedemede nta, nọmba na mkpụrụedemede pụrụ iche.", "Ha da babban harafi, ƙaramin harafi, lamba da alama ta musamman."],
    ["Subscribed", "Abonné", "Suscrito", "Forúkọ sílẹ̀", "Debanyere aha", "An yi rajista"],
    ["Profile details saved in this browser. Sign-in credentials are unchanged.", "Les informations du profil sont enregistrées dans ce navigateur. Vos identifiants de connexion n’ont pas changé.", "Los datos del perfil se guardaron en este navegador. Las credenciales de inicio de sesión no cambiaron.", "A fi àlàyé àkọọ́lẹ̀ pamọ́ sínú ẹ̀rọ aṣàwákiri yìí. Àlàyé ìwọlé kò yí padà.", "Echekwara nkọwa profaịlụ na ihe nchọgharị a. Okwuntughe nbanye agbanwebeghị.", "An ajiye bayanan martaba a wannan burauza. Bayanan shiga ba su canza ba."],
    ["Unable to load saved profile details.", "Impossible de charger les informations du profil enregistrées.", "No se pudieron cargar los datos guardados del perfil.", "A kò lè ṣí àlàyé àkọọ́lẹ̀ tí a fi pamọ́.", "Enweghị ike ibunye nkọwa profaịlụ echekwara.", "An kasa loda bayanan martaba da aka ajiye."],
    ["Unable to load saved preferences.", "Impossible de charger les préférences enregistrées.", "No se pudieron cargar las preferencias guardadas.", "A kò lè ṣí àwọn àṣàyàn tí a fi pamọ́.", "Enweghị ike ibunye nhọrọ echekwara.", "An kasa loda zaɓuɓɓukan da aka ajiye."],
    ["Saved profile details are invalid. Update and save your profile to replace them.", "Les informations du profil enregistrées sont invalides. Modifiez et enregistrez votre profil pour les remplacer.", "Los datos guardados del perfil no son válidos. Actualiza y guarda tu perfil para reemplazarlos.", "Àlàyé àkọọ́lẹ̀ tí a fi pamọ́ kò tọ́. Ṣàtúnṣe kí o sì fi àkọọ́lẹ̀ rẹ pamọ́ láti rọ́pò wọn.", "Nkọwa profaịlụ echekwara ezighi ezi. Dezie ma chekwaa profaịlụ gị iji dochie ha.", "Bayanan martaba da aka ajiye ba daidai ba ne. Gyara sannan ka ajiye bayanan martabarka don maye gurbinsu."],
    ["Premium", "Premium", "Prémium", "Pírímíọ̀mù", "Premium", "Premium"],
    ["Movie", "Film", "Película", "Fíìmù", "Ihe nkiri", "Fim"],
    ["SIGN UP", "S’INSCRIRE", "REGISTRARSE", "FORÚKỌ SÍLẸ̀", "DEBANYE AHA", "YI RAJISTA"],
    ["Theater & premieres", "Théâtre et premières", "Teatro y estrenos", "Eré ìtàgé àti ìfilọ́lẹ̀", "Ụlọ ihe nkiri na mmalite", "Gidan wasan kwaikwayo da farawa"],
    ["LIVE & EXCLUSIVE", "EN DIRECT ET EN EXCLUSIVITÉ", "EN VIVO Y EXCLUSIVO", "LÁÀYÈ ÀTI PÀTÀKÌ", "NDỤ NA PỤRỤ ICHE", "KAI TSAYE KUMA NA MUSAMMAN"],
    ["All events", "Tous les événements", "Todos los eventos", "Gbogbo ìṣẹ̀lẹ̀", "Mmemme niile", "Dukkan abubuwa"],
    ["Sat, 9:00 PM • Sports", "Sam. 21 h • Sports", "Sáb., 21:00 • Deportes", "Ọjọ́ Àbámẹ́ta, 9 alẹ́ • Eré ìdárayá", "Satọde, elekere 9 nke abalị • Egwuregwu", "Asabar, 9 na dare • Wasanni"],
    ["Sun, 8:00 PM • Concert", "Dim. 20 h • Concert", "Dom., 20:00 • Concierto", "Ọjọ́ Àìkú, 8 alẹ́ • Eré orin", "Sọnde, elekere 8 nke abalị • Egwu", "Lahadi, 8 na dare • Kide-kide"],
    ["Next Fri, 7:30 PM • Comedy", "Ven. prochain, 19 h 30 • Humour", "Próximo vie., 19:30 • Comedia", "Ẹtì tó ń bọ̀, 7:30 alẹ́ • Awada", "Fraịde na-abịa, elekere 7:30 nke abalị • Ihe ọchị", "Juma'a mai zuwa, 7:30 na dare • Ban dariya"],
    ["Next Sat, 6:00 PM • Concert", "Sam. prochain, 18 h • Concert", "Próximo sáb., 18:00 • Concierto", "Àbámẹ́ta tó ń bọ̀, 6 alẹ́ • Eré orin", "Satọde na-abịa, elekere 6 nke mgbede • Egwu", "Asabar mai zuwa, 6 na yamma • Kide-kide"],
    ["Next Sun, 8:30 PM • Special", "Dim. prochain, 20 h 30 • Spécial", "Próximo dom., 20:30 • Especial", "Àìkú tó ń bọ̀, 8:30 alẹ́ • Pàtàkì", "Sọnde na-abịa, elekere 8:30 nke abalị • Pụrụ iche", "Lahadi mai zuwa, 8:30 na dare • Na musamman"],
    ["Fri, 9:00 PM • Comedy", "Ven., 21 h • Humour", "Vie., 21:00 • Comedia", "Ẹtì, 9 alẹ́ • Awada", "Fraịde, elekere 9 nke abalị • Ihe ọchị", "Juma'a, 9 na dare • Ban dariya"],
    ["Sign Up", "S’inscrire", "Registrarse", "Forúkọ sílẹ̀", "Debanye aha", "Yi rajista"],
    ["Set New Password", "Définir un nouveau mot de passe", "Crear nueva contraseña", "Ṣètò ọ̀rọ̀ aṣínà tuntun", "Tọọ okwuntughe ọhụrụ", "Saita sabuwar kalmar sirri"],
    ["Your profile — Editing enabled", "Votre profil — Modification activée", "Tu perfil — Edición activada", "Àkọọ́lẹ̀ rẹ — A ti ṣí àtúnṣe", "Profaịlụ gị — Agbanyela ndezi", "Bayanan martabarka — An kunna gyara"],
    ["Site language updated.", "Langue du site mise à jour.", "Se actualizó el idioma del sitio.", "A ti ṣe àtúnṣe èdè ojúlé náà.", "Emelitere asụsụ saịtị ahụ.", "An sabunta yaren shafin."],
    ["Primary navigation", "Navigation principale", "Navegación principal", "Ìtọ́sọ́nà pàtàkì", "Nduzi isi", "Babban kewayawa"],
    ["Featured Pay Per View Event", "Événement à la séance à la une", "Evento destacado de pago por visión", "Ìṣẹ̀lẹ̀ pàtàkì tí a ń sanwó fún", "Mmemme ịkwụ ụgwọ pụrụ iche", "Fitaccen taron biyan kuɗi"],
    ["Live event categories", "Catégories d’événements en direct", "Categorías de eventos en vivo", "Àwọn ẹ̀ka ìṣẹ̀lẹ̀ láàyè", "Ụdị mmemme ndụ", "Rukunin abubuwan kai tsaye"],
    ["How pay per view works", "Comment fonctionne le paiement à la séance", "Cómo funciona el pago por visión", "Bí sísanwó fún ìṣẹ̀lẹ̀ kọ̀ọ̀kan ṣe ń ṣiṣẹ́", "Otu ịkwụ ụgwọ maka ikiri si arụ ọrụ", "Yadda biyan kuɗi don kallo ke aiki"],
    ["Featured movie slides", "Diapositives de films à la une", "Diapositivas de películas destacadas", "Àwọn àwòrán fíìmù pàtàkì", "Ihe ngosi ihe nkiri pụrụ iche", "Hotunan fitattun fina-finai"],
    ["Live concert stream • Eko Convention Centre", "Concert en direct • Centre des congrès Eko", "Concierto en vivo • Centro de Convenciones Eko", "Ìgbékalẹ̀ eré orin láàyè • Eko Convention Centre", "Mgbasa egwu ndụ • Eko Convention Centre", "Yawo da kide-kide kai tsaye • Cibiyar Taro ta Eko"],
    ["Enter your email address", "Saisissez votre adresse e-mail", "Ingresa tu dirección de correo electrónico", "Tẹ àdírẹ́sì ìmẹ́lì rẹ sílẹ̀", "Tinye adreesị ozi-e gị", "Shigar da adireshin imel ɗinka"],
    ["Confirm your email", "Confirmer votre adresse e-mail", "Confirma tu correo electrónico", "Jẹ́rìí ìmẹ́lì rẹ", "Kwenye ozi-e gị", "Tabbatar da imel ɗinka"],
    ["No titles match your search.", "Aucun titre ne correspond à votre recherche.", "Ningún título coincide con tu búsqueda.", "Kò sí àkọlé tó bá ìwá rẹ mu.", "Enweghị aha dabara na ọchụchọ gị.", "Babu sunan da ya dace da bincikenka."],
  ].map(([source, ...localized]) => [
    source,
    Object.fromEntries(
      ["French", "Spanish", "Yoruba", "Igbo", "Hausa"].map((language, index) => [
        language,
        localized[index],
      ])
    ),
  ])
);

const attributeNames = ["alt", "aria-label", "placeholder", "title"];
const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();
const originalDocumentTitle = document.title;
let currentLanguage = "English";

function localizeMessage(source, language) {
  if (language === "English") return source;
  const knownTranslation = translations[source]?.[language];
  if (knownTranslation) return knownTranslation;

  const greetings = {
    French: "Bonjour",
    Spanish: "Hola",
    Yoruba: "Báwo",
    Igbo: "Ndewo",
    Hausa: "Sannu",
  };
  const greetingMatch = source.match(/^Hi,\s*(.+)$/);
  if (greetingMatch) return `${greetings[language]}, ${greetingMatch[1]}`;

  const subscribedMatch = source.match(/^Subscribed (.+) for SINEMA updates\.$/);
  if (subscribedMatch) {
    const subscribed = {
      French: `Inscription de ${subscribedMatch[1]} aux actualités SINEMA.`,
      Spanish: `${subscribedMatch[1]} se suscribió a las novedades de SINEMA.`,
      Yoruba: `A forúkọ ${subscribedMatch[1]} sílẹ̀ fún àwọn ìròyìn SINEMA.`,
      Igbo: `Edebanyela ${subscribedMatch[1]} aha maka ozi SINEMA.`,
      Hausa: `An yi rajistar ${subscribedMatch[1]} don sabbin labaran SINEMA.`,
    };
    return subscribed[language];
  }

  const selectedMatch = source.match(/^Selected \((.+)\)$/);
  if (selectedMatch) {
    const selected = {
      French: `Sélectionné (${selectedMatch[1]})`,
      Spanish: `Seleccionado (${selectedMatch[1]})`,
      Yoruba: `A ti yan (${selectedMatch[1]})`,
      Igbo: `Ahọpụtara (${selectedMatch[1]})`,
      Hausa: `An zaɓa (${selectedMatch[1]})`,
    };
    return selected[language];
  }

  const languagePreferenceMatch = source.match(
    /^(.+) audio and subtitle preference saved in this browser\.$/
  );
  if (languagePreferenceMatch) {
    const saved = {
      French: `Préférence audio et sous-titres ${translations[languagePreferenceMatch[1]]?.[language] ?? languagePreferenceMatch[1]} enregistrée dans ce navigateur.`,
      Spanish: `Preferencia de audio y subtítulos ${translations[languagePreferenceMatch[1]]?.[language] ?? languagePreferenceMatch[1]} guardada en este navegador.`,
      Yoruba: `A fi àṣàyàn ohùn àti àkọlé ìsàlẹ̀ ${translations[languagePreferenceMatch[1]]?.[language] ?? languagePreferenceMatch[1]} pamọ́ sínú ẹ̀rọ aṣàwákiri yìí.`,
      Igbo: `Echekwara nhọrọ ọdịyo na ndepụta okwu ${translations[languagePreferenceMatch[1]]?.[language] ?? languagePreferenceMatch[1]} na ihe nchọgharị a.`,
      Hausa: `An ajiye zaɓin sauti da fassara na ${translations[languagePreferenceMatch[1]]?.[language] ?? languagePreferenceMatch[1]} a wannan burauza.`,
    };
    return saved[language];
  }

  const qualityPreferenceMatch = source.match(
    /^(.+) download quality preference saved in this browser\.$/
  );
  if (qualityPreferenceMatch) {
    const saved = {
      French: `Préférence de qualité de téléchargement ${qualityPreferenceMatch[1]} enregistrée dans ce navigateur.`,
      Spanish: `Preferencia de calidad de descarga ${qualityPreferenceMatch[1]} guardada en este navegador.`,
      Yoruba: `A fi àṣàyàn dídára gbígbà sílẹ̀ ${qualityPreferenceMatch[1]} pamọ́ sínú ẹ̀rọ aṣàwákiri yìí.`,
      Igbo: `Echekwara nhọrọ ogo nbudata ${qualityPreferenceMatch[1]} na ihe nchọgharị a.`,
      Hausa: `An ajiye zaɓin ingancin saukewa ${qualityPreferenceMatch[1]} a wannan burauza.`,
    };
    return saved[language];
  }

  const errorMatch = source.match(
    /^(Unable to (?:save|load) (?:profile details|language preference|download quality|saved preferences))(?:: (.+))?$/
  );
  if (errorMatch) {
    const errorLabels = {
      "Unable to save profile details": {
        French: "Impossible d’enregistrer les informations du profil",
        Spanish: "No se pudieron guardar los datos del perfil",
        Yoruba: "A kò lè fi àlàyé àkọọ́lẹ̀ pamọ́",
        Igbo: "Enweghị ike ịchekwa nkọwa profaịlụ",
        Hausa: "An kasa ajiye bayanan martaba",
      },
      "Unable to save language preference": {
        French: "Impossible d’enregistrer la préférence de langue",
        Spanish: "No se pudo guardar la preferencia de idioma",
        Yoruba: "A kò lè fi àṣàyàn èdè pamọ́",
        Igbo: "Enweghị ike ịchekwa nhọrọ asụsụ",
        Hausa: "An kasa ajiye zaɓin harshe",
      },
      "Unable to save download quality": {
        French: "Impossible d’enregistrer la qualité de téléchargement",
        Spanish: "No se pudo guardar la calidad de descarga",
        Yoruba: "A kò lè fi àṣàyàn dídára gbígbà sílẹ̀ pamọ́",
        Igbo: "Enweghị ike ịchekwa ogo nbudata",
        Hausa: "An kasa ajiye zaɓin ingancin saukewa",
      },
      "Unable to load saved preferences": {
        French: "Impossible de charger les préférences enregistrées",
        Spanish: "No se pudieron cargar las preferencias guardadas",
        Yoruba: "A kò lè ṣí àwọn àṣàyàn tí a fi pamọ́",
        Igbo: "Enweghị ike ibunye nhọrọ echekwara",
        Hausa: "An kasa loda zaɓuɓɓukan da aka ajiye",
      },
    };
    const prefix = errorLabels[errorMatch[1]]?.[language];
    if (prefix) return errorMatch[2] ? `${prefix} : ${errorMatch[2]}` : `${prefix}.`;
  }

  const comingSoonMatch = source.match(/^Coming Soon (\d+)$/);
  if (comingSoonMatch) {
    const translated = {
      French: `Prochainement ${comingSoonMatch[1]}`,
      Spanish: `Próximamente ${comingSoonMatch[1]}`,
      Yoruba: `Ń bọ̀ láìpẹ́ ${comingSoonMatch[1]}`,
      Igbo: `Na-abịa n'oge na-adịghị anya ${comingSoonMatch[1]}`,
      Hausa: `Yana zuwa nan ba da jimawa ba ${comingSoonMatch[1]}`,
    };
    return translated[language];
  }

  return source;
}

function translateTextNode(node, language) {
  if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
  const original = originalTextNodes.get(node);
  if (!original.trim()) return;

  const leading = original.match(/^\s*/)[0];
  const trailing = original.match(/\s*$/)[0];
  const translated = localizeMessage(original.trim().replace(/\s+/g, " "), language);
  const nextValue = `${leading}${translated}${trailing}`;
  if (node.nodeValue !== nextValue) node.nodeValue = nextValue;
}

function translateAttributes(element, language) {
  let originals = originalAttributes.get(element);
  if (!originals) {
    originals = new Map();
    originalAttributes.set(element, originals);
  }

  attributeNames.forEach((attribute) => {
    if (!element.hasAttribute(attribute)) return;
    const current = element.getAttribute(attribute);
    let state = originals.get(attribute);
    if (!state || current !== state.translated) {
      state = { source: current, translated: current };
      originals.set(attribute, state);
    }

    const translated = localizeMessage(state.source, language);
    if (current !== translated) element.setAttribute(attribute, translated);
    state.translated = translated;
  });
}

function visitSubtree(root, language) {
  if (root.nodeType === Node.TEXT_NODE) {
    translateTextNode(root, language);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root !== document.body) return;

  if (root.nodeType === Node.ELEMENT_NODE) translateAttributes(root, language);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement?.closest("script, style, noscript") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  });
  let node;
  while ((node = walker.nextNode())) translateTextNode(node, language);
  root.querySelectorAll?.("*").forEach((element) => translateAttributes(element, language));
}

function updateDocumentTitle(language) {
  const pageTitle = localizeMessage(originalDocumentTitle, language);
  if (document.title !== pageTitle) document.title = pageTitle;
}

function applyLanguage(language, persist = false) {
  const selectedLanguage = Object.hasOwn(languageCodes, language) ? language : "English";
  let saved = true;
  if (persist) {
    try {
      localStorage.setItem("sinemaPreferredLanguage", selectedLanguage);
    } catch (error) {
      saved = false;
      const feedback = document.getElementById("preferencesFeedback");
      if (feedback) {
        feedback.textContent = `Unable to save language preference: ${
          error instanceof Error ? error.message : "storage is unavailable"
        }`;
        feedback.hidden = false;
        feedback.classList.add("is-error");
      }
    }
  }

  currentLanguage = selectedLanguage;
  if (siteLanguageSelect) siteLanguageSelect.value = selectedLanguage;
  document.documentElement.lang = languageCodes[selectedLanguage];
  updateDocumentTitle(selectedLanguage);
  visitSubtree(document.body, selectedLanguage);
  if (persist && saved) {
    const feedback = document.getElementById("preferencesFeedback");
    if (feedback) {
      feedback.textContent = "Language changed across SINEMA.";
      feedback.hidden = false;
      feedback.classList.remove("is-error");
    }
  }
}

let savedLanguage = "English";
try {
  savedLanguage = localStorage.getItem("sinemaPreferredLanguage") || "English";
} catch (error) {
  const feedback = document.getElementById("preferencesFeedback");
  if (feedback) {
    feedback.textContent = `Unable to load language preference: ${
      error instanceof Error ? error.message : "storage is unavailable"
    }`;
    feedback.hidden = false;
    feedback.classList.add("is-error");
  }
}

const siteLanguageSelect = document.getElementById("languageSelect");
if (siteLanguageSelect && Object.hasOwn(languageCodes, savedLanguage)) {
  siteLanguageSelect.value = savedLanguage;
  siteLanguageSelect.addEventListener("change", () => applyLanguage(siteLanguageSelect.value, true));
}

applyLanguage(savedLanguage);

window.addEventListener("storage", (event) => {
  if (event.key !== "sinemaPreferredLanguage") return;
  applyLanguage(event.newValue || "English");
});

const translationObserver = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    if (mutation.type === "attributes") {
      translateAttributes(mutation.target, currentLanguage);
      return;
    }

    mutation.addedNodes.forEach((node) => visitSubtree(node, currentLanguage));
  });
});

translationObserver.observe(document.body, {
  attributes: true,
  attributeFilter: attributeNames,
  childList: true,
  subtree: true,
});
})();
