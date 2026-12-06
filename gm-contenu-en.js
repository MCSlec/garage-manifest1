/* gm-contenu-en.js — Garage Manifest : prose des fiches en anglais.
 *
 * Ce que c'est : la traduction anglaise des textes LONGS du catalogue, qui ne passent pas
 * par un glossaire : notes « À savoir », signatures sonores, notes de génération et de
 * motorisation (gm-specs.js). Chargé SEULEMENT quand l'app est en anglais (gm-specs.js
 * l'ajoute lui-même) : un joueur francophone ne télécharge rien de plus.
 *
 * Clé = empreinte FNV-1a 32 bits du texte français, rogné (GMSpecs.empreinte). Pourquoi pas
 * l'id de la voiture : un même texte sert à plusieurs voitures, et l'empreinte ÉCHOUE quand
 * la source change. Une note française corrigée n'affiche donc jamais l'ancienne traduction :
 * elle repasse en français balisé lang="fr", et banc-i18n.js signale la traduction manquante
 * (avec le texte) et l'orpheline. Jamais une traduction périmée présentée comme à jour.
 *
 * Règles de traduction (contrôlées par banc-i18n.js) : mêmes chiffres que le français (« ch »
 * devient « PS », milliers à la virgule, décimales au point) ; noms de marques, de modèles et
 * titres d'œuvres inchangés (sauf leur titre anglais officiel) ; anglais britannique.
 * Exceptions de chiffres NOMMÉES dans banc-i18n.js (CHIFFRES_EXEMPTES).
 *
 * Un IIFE, une seule fuite globale : window.GMContenuEN. Rien d'autre n'est lu ni écrit.
 */
(function (global) {
  'use strict';
  const TEXTES = {
    /* lamera-cup */
    "4be6e7de": "A French one-make racing barchetta with a tubular chassis and composite body, designed for an affordable and spectacular championship. Under 600 kg with a mid-mounted engine: the power-to-weight ratio of a pure sports car at a controlled cost.",
    "e3e2d848": "Tubular chassis, silhouette-style polyester body. No ABS, no traction control — only the steering is assisted. Road tyres (Continental SportContact 5), no slicks: built for endurance racing at a controlled cost.",
    /* mitjet-2l */
    "9f889fea": "A one-make silhouette racing car with a tubular chassis and a body evoking a saloon, for a popular and inexpensive championship. Light and rear-wheel drive, it has trained many amateur drivers on French circuits.",
    "86ed0927": "750 kg, 6-speed SADEV sequential gearbox, rear-wheel drive. No electronic aids — the driving is considered as formative as it is demanding.",
    "3d1ac419": "Replaced the naturally aspirated engine after more than a decade. Restricted from over 280 PS actual output to preserve reliability.",
    /* mitjet-supertourisme */
    "4cfea598": "The most advanced version of the Mitjet range, for the top category of the one-make championship. More power and worked-on aerodynamics. Accessible circuit racing “the French way”, in a spectacular silhouette format.",
    "e1286b21": "Recognised as the FFSA French Supertourisme Championship from 2015.",
    /* mitjet-offroad */
    "d6327918": "The off-road version of the Mitjet, with raised, long-travel suspension for dirt racing and rallycross. The accessible one-make concept applied to off-road racing, spectacular and affordable.",
    "c7d8c055": "Off-road version of the Mitjet, entered from its very first year in the Gers-Armagnac rally and the Baja Aragón.",
    /* cadillac-lyriq */
    "7cd9dc09": "The large electric SUV that marks Cadillac's turn towards an all-electric line-up. A huge 33-inch curved screen and an illuminated “black crystal” grille. The rebirth of American luxury in the battery era, betting on technology.",
    "6db5099c": "Cadillac's first dedicated EV, on the Ultium platform shared with GM.",
    "b9c56e44": "33-inch curved OLED screen, Super Cruise hands-free driving.",
    /* kia-ev9 */
    "83fb0280": "Kia's large seven-seat electric SUV, with a strongly angular style, World Car of the Year 2024. An 800 V system for fast charging, swivelling seats. Proof that Kia can play in the upper end of the electric market.",
    "e59d53a9": "Large seven-seat electric SUV. Very fast charging thanks to its 800-volt architecture.",
    /* byd-dolphin */
    "7dbc0813": "BYD's affordable electric compact, spearhead of the Chinese offensive in Europe. “Blade” battery with blade-shaped cells, safe and compact. An aggressive value-for-money proposition that shakes up European makers on their own turf.",
    "b5011082": "Electric compact from the world's largest maker of electrified vehicles. In-house Blade battery.",
    /* zeekr-001 */
    "3c18bf34": "An upmarket electric shooting brake from the Geely group (owner of Volvo and Lotus), with sports-car performance. The three-motor FR version exceeds 1200 PS. China's technological move upmarket, aimed squarely at European premium brands.",
    "872a0072": "The premium Chinese electric shooting brake. The 1265 PS FR version does 0-100 in under 2.1 s.",
    /* hongqi-h9 */
    "22ac501d": "“Red Flag”: China's historic prestige brand, that of the Party's official limousines and military parades. The H9 is a large luxury saloon with an imposing fan-shaped grille, a symbol of the revival of Chinese luxury.",
    "743be6c7": "Chinese prestige saloon. Hongqi (“red flag”) is the brand of the Chinese state's official limousines.",
    /* tata-nano */
    "c39e2ef2": "Designed to be the cheapest car in the world (about $2,000 at launch), to put Indian families riding motorbikes into cars. A bold industrial and social gamble by Ratan Tata, sadly hampered by a “poor man's car” image that hurt sales.",
    "1b548dbd": "Designed to replace the two-wheeler of Indian families. A GenX version with an automated manual gearbox arrived in 2015.",
    /* mercedes-cla45 */
    "37159670": "The compact “four-door coupé” in AMG form. The most powerful 2.0 turbo four-cylinder in the world (421 PS), each engine hand-assembled by a single technician. Drift Mode as standard. A compact bombshell with racy styling.",
    "3594ac2c": "Together with the A 45, the first AMG on a front-wheel-drive platform, with 4MATIC all-wheel drive.",
    "49c44b58": "The M139 is mounted back to front, turbo on the bulkhead side. The CLA 45 S reaches 421 PS, a record for a production four-cylinder at its launch.",
    /* mercedes-c43 */
    "851d569d": "The mid-range AMG of the C-Class, below the C 63. The switch from the twin-turbo V6 to a hybrid 4-cylinder with an F1-derived electric turbo was controversial, but brings flexibility and efficiency. The versatile sports saloon in the middle of the AMG range.",
    "513a44ca": "4MATIC all-wheel drive.",
    "ade52763": "F1-derived electric turbocharger and starter-generator.",
    /* mercedes-gt63 */
    "1384678b": "The four-door saloon of the AMG GT range, not to be confused with the sports coupé. The E Performance hybrid version exceeds 840 PS, making it one of the most powerful four-doors in the world. AMG grand touring taken to excess.",
    "df4422e5": "E-Class platform, not that of the AMG GT coupé. A six-cylinder GT 53 completes the range.",
    "75cac45b": "Electric motor on the rear axle. Combined power and torque, 1,470 Nm.",
    /* vw-golf-gte */
    "06d15a89": "The plug-in hybrid version of the sporty Golf, with blue pinstripes (instead of the GTI's red). It offers GTI performance with the option of driving on electric power alone in town. The compromise between fun and frugality.",
    "dc0d30f8": "The “hybrid GTI”: the GTI spirit and around fifty kilometres in electric mode.",
    "49235f53": "The GTE matches the GTI's power, 245 PS.",
    "54819512": "A battery of nearly 20 kWh and more than 130 km of electric range: the GTE now outpowers the GTI.",
    /* vw-passat-w8 */
    "5ece8a4d": "An ordinary-looking family saloon... with a W eight-cylinder engine (two VR4s side by side) and all-wheel drive, the fruit of Ferdinand Piëch's megalomania. A fascinating, complex and rare technological sleeper, prelude to the Phaeton.",
    "a5d04dd5": "A W8 engine unique in motoring history, 4Motion all-wheel drive as standard. Extremely rare today.",
    /* peugeot-308-gti */
    "1a37e91a": "The GTi by Peugeot Sport with 272 PS, a Torsen limited-slip differential and Alcon brakes. A formidably effective hot hatch, underrated next to the Golf GTI and Mégane R.S. Peugeot's last true combustion-engined GTi.",
    "02bac19d": "The 270 gets a Torsen limited-slip differential and 19-inch wheels.",
    /* peugeot-508-pse */
    "92a1045a": "“Peugeot Sport Engineered”: the most powerful production Peugeot ever built, a plug-in hybrid with 360 PS combined and all-wheel drive. Green “Kryptonite” pinstripes, specific brakes. Peugeot's sporty, electrified vision.",
    "2d8dcc8c": "The most powerful production Peugeot ever built. Continuously controlled dampers.",
    /* audi-s1 */
    "5a05bb7a": "The smallest Audi with quattro all-wheel drive, a 231 PS pocket rocket in the body of the A1. Manual gearbox only. A power-to-weight ratio and traction that already make it a sought-after youngtimer.",
    "d72a0adc": "The only A1 with quattro all-wheel drive. Haldex rear differential.",
    /* mini-jcw-gp */
    "0b6ce777": "The most extreme MINI, built in numbered limited series: two seats only (rear bench removed), roll bar, aggressive aerodynamics. The 2020 GP3 with 306 PS set a blistering time at the Nürburgring. The track above all.",
    "59a771db": "2,000 numbered units, bucket seats, no rear bench.",
    "5ef50b4a": "2,000 units, widened composite wings.",
    "1bf2e4a3": "2 seats only, carbon wheel arches. The most powerful production Mini ever built.",
    /* vw-up-gti */
    "d638a01d": "VW's smallest GTI, which deliberately matches the power-to-weight ratio of the original Golf GTI Mk1: a successful tribute to the lightness and liveliness of the early days. Red pinstripe and tartan seats, naturally. A charming toy.",
    "5e64cf10": "Deliberately matches the power-to-weight ratio of the 1976 Golf GTI Mk1.",
    /* ford-mustang-mach1 */
    "365e1bbd": "The legendary “Mach 1” name (from the 70s) returns on a souped-up Mustang GT: improved cooling, specific aero, Tremec manual gearbox. The compromise between the GT and the Shelby, track-oriented. The rumble of the naturally aspirated Coyote V8.",
    "2d3b5eb1": "Period power figures were in SAE gross, not comparable with modern figures: they are not listed here.",
    "67281eb8": "The Mach 1 survived on the small Mustang II after the oil crisis — the episode fans would rather forget.",
    "0e2593a0": "“Shaker” bonnet scoop borrowed from 1969, which shakes with the engine.",
    "b017d793": "Parts from the Shelby GT350 and GT500. 480 PS (SAE) in the United States, 460 PS homologated in Europe.",
    /* jaguar-ftype-r */
    "40e3ee7e": "The most radical versions of the F-Type, with a supercharged 5.0 V8. Their valved exhaust crackles and pops theatrically on the overrun, one of the most spectacular sounds on the market. The SVR exceeds 300 km/h.",
    "14642359": "The valved exhaust: one of the most extrovert sounds on the market.",
    "2d3d7f2c": "Titanium exhaust, 322 km/h.",
    /* audi-s7 */
    "e681b145": "The large sporty 5-door coupé, below the RS7. The first generation with its 4.0 twin-turbo V8, then a diesel V6 with a 48 V electric compressor. The elegance of the A7's fastback lines with the extra performance of the S range.",
    "26cc5695": "Four-door coupé with a hatchback, the mechanical twin of the S6.",
    "236c82ed": "Like the S6, it switched to diesel in Europe.",
    /* toyota-supra-mk3 */
    "a798682a": "The third Supra, the first to become a model in its own right (split from the Celica). The 7M-GTE turbocharged six-cylinder and pop-up headlights. The direct ancestor of the legendary A80 (2JZ), an increasingly sought-after JDM youngtimer.",
    "9d23b620": "The first Supra split from the Celica.",
    "1ad6a1a4": "The first 2JZ does not exist yet: it is the 1JZ that starts the twin-turbo line.",
    /* chevrolet-camaro-z28 */
    "73d6a2fd": "The Z/28 badge, born for Trans-Am racing, denotes the most track-honed Camaros. The modern version (2014), with a naturally aspirated 7.0 V8 (LS7) and extreme weight saving (no air conditioning, a single speaker), set a blistering time at the Nürburgring.",
    "601f44c5": "Trans-Am homologation: displacement capped at 5.0 L by the rules.",
    "9f00b1c5": "The COPOs, ordered off-catalogue by dealers, are the most sought after.",
    "2320a46d": "No air conditioning or radio as standard, carbon-ceramic brakes. Uncompromisingly track-focused.",
    /* chevrolet-camaro-zl1 */
    "59d000f6": "The most powerful Camaro, with a supercharged 6.2 V8 shared with the Corvette. The track-oriented 1LE version set a record time for an American car at the Nürburgring. The eternal duel with the Mustang Shelby GT500, in its most extreme form.",
    "57c9af32": "The ZL1 1LE, carbon wing and Multimatic DSSV dampers.",
    /* vw-golf-mk1 */
    "30c6e395": "The compact that saved VW after the Beetle, styled by Giugiaro. Above all, the Golf GTI Mk1 (1976), weighing under 840 kg for 110 PS, invented the hot hatch and founded a line that is still going half a century later.",
    "57aecb32": "Styled by Giugiaro. It replaced the Beetle. More than 50 years old, ever rarer on the road.",
    /* ford-fiesta-xr2i */
    "03755671": "The sporty Fiestas of the 80s and 90s: the naturally aspirated XR2i and the livelier RS Turbo, with its specific wheels and characteristic side stripe. Popular, playful youngtimers, now increasingly rare and prized.",
    "5b34b55c": "The first truly fast Fiesta, Group A homologation.",
    "12c5edac": "Pop-up headlights on the first series. The affordable sports car of the late 80s.",
    "ad0a998a": "End of the line before the arrival of the modern Fiesta ST.",
    /* peugeot-206-rc */
    "4e89d50f": "The most extreme 206, with a naturally aspirated 2.0 16v engine of 177 PS (a high specific output for the time without a turbo). A playful chassis that carries on the tradition of small sporty Peugeots. Sold as the GTi 180 outside France.",
    "fc06608f": "Sold as the 206 GTi 180 outside France.",
    /* vw-t3 */
    "aa93e28d": "The last generation of rear-engined Kombi. The syncro all-wheel-drive version (developed with Steyr-Puch) is much prized by adventurers. The Westfalia camper van is a cult object of “van life” and surfers.",
    "3698273c": "The last rear-engined Kombi. The Syncro 4x4 and Westfalia camper versions are much prized.",
    /* vw-t4 */
    "6609e596": "The break with the past: the first front-engined, front-wheel-drive Transporter, abandoning the rear-engined layout inherited from the Beetle. The California makes it a benchmark factory-built camper van. Still a much sought-after base for van conversions.",
    "085ef124": "The first front-engined Transporter. The VR6 makes it a surprisingly fast van.",
    /* vw-181 */
    "26edb2aa": "An open-top utility vehicle with an angular body, derived from the Beetle, originally designed for the German army. Nicknamed the “Thing” in the United States, “Kurierwagen” in Germany. A minimalist adventurer turned quirky cult object.",
    "8824feaa": "“Trekker” or “Thing”. A light utility vehicle derived from the Beetle, with a military inspiration.",
    /* vw-sharan */
    "7cba10c8": "The VW group's large seven-seat MPV, born from the partnership with Ford (twin of the Galaxy and the SEAT Alhambra). Sliding rear doors, fold-away seats. The ultimate versatile family car for large tribes. Figures for the Sharan II 2.0 TDI 150; it previously carried those of the 2.0 TSI 220.",
    "6383c95f": "Large MPV, twin of the SEAT Alhambra and the first-generation Ford Galaxy.",
    /* vw-caddy */
    "12927e67": "The small, versatile utility vehicle, also offered as a family leisure vehicle and as a compact camper (California). Based on the Golf in recent generations. A clever little van that has won over tradespeople and families alike.",
    "c05f6cb6": "Utility and leisure vehicle derived from the Golf, then from dedicated platforms.",
    /* audi-50 */
    "9fdec3cb": "Audi's first city car, which directly gave birth to the VW Polo (its twin). A modern, well-conceived small front-wheel-drive car. Short-lived (four years), it was quickly absorbed by its more popular cousin, the Polo.",
    "6fd7beeb": "The basis of the first Polo, sold by Volkswagen under that name from 1975.",
    /* audi-100 */
    "53b08dae": "The 1982 C3 set a drag coefficient record (Cd 0.30) thanks to its flush windows, revolutionising automotive aerodynamics. Ancestor of the A6. The five-cylinder turbo S4/quattro version is a sought-after discreet sports saloon. Figures for the Audi 100 C4 2.0 E (1990).",
    "e98f32ed": "The C3 (1982) was the first saloon with a drag coefficient as low as 0.30 — a benchmark at the time.",
    /* bmw-neue-klasse */
    "443101cc": "The car that saved BMW from bankruptcy and defined its DNA: a compact rear-wheel-drive sports saloon, with the famous “Hofmeister kink” on the rear pillar. The direct ancestor of the whole 3 Series line and of modern BMW identity.",
    "20e56405": "The range that saved BMW from bankruptcy and defined the brand's sporting DNA.",
    /* mercedes-190 */
    "6d2c0f72": "The “Baby-Benz”, Mercedes' first compact. The 2.5-16 Evolution II, with its Cosworth cylinder head and outsized wing, was a DTM homologation special and the direct rival of the E30 M3 on track. Legendary Mercedes robustness. Figures for the 190 E 2.0; the 190 E 2.3-16 and 2.5-16 have their own entries.",
    "4bb3d070": "The “Baby-Benz”. The 190 E 2.5-16 Evolution II, developed with Cosworth, was born for the DTM.",
    /* opel-zafira */
    "f2ffb305": "The seven-seat compact MPV with the “Flex7” system: the third-row seats fold into the floor without having to be removed, an innovation at its launch. The rare turbocharged OPC version gives it an unexpected sporty side. Figures for the Zafira B 1.6 115; it previously carried those of the 240 PS OPC 2.0 turbo.",
    "48ae282c": "Compact MPV that pioneered the Flex7 fold-away seat system.",
    /* nissan-juke */
    "9a309e47": "The small crossover with divisive styling (stacked headlights, bulging bonnet) that started the trend for bold urban SUVs. The sharper Nismo RS version and above all the ultra-rare Juke-R (with a GT-R engine!) give it sporting credentials. Figures for the Juke II 1.0 DIG-T 114; the Juke Nismo RS has its own entry.",
    "c81106f9": "A radical design that created the compact SUV-coupé segment.",
    "27e34700": "A second generation with calmer styling, less divisive than the first.",
    /* honda-crv */
    "accb34f3": "One of the pioneers of the comfortable compact SUV, a worldwide best-seller for Honda. Honda reliability and roominess as expected. Early generations had a picnic table built into the boot floor, a clever idea. Figures for the CR-V VI e:HEV 2WD: torque of the electric traction motor; sources give 315 or 335 Nm depending on the version, hence the ≈.",
    "17e1ffbb": "A pioneer of the comfortable compact SUV, originally with its spare wheel on the tailgate.",
    "836ac5b5": "The hybrid CR-V becomes the main version in Europe.",
    /* lexus-rx */
    "8df8aa33": "The SUV that invented the premium hybrid SUV segment and made Lexus a worldwide success. Legendary comfort, quietness and reliability. A best-seller that converted generations of buyers to Japanese luxury and to hybrids. Figures for the RX V 350h, combined power, no published system torque (Lexus hybrid); it previously carried those of the 450h+ plug-in hybrid.",
    "8fcb00a6": "Pioneer of the premium hybrid SUV. Lexus's worldwide best-seller.",
    /* hyundai-santa-fe */
    "69c22d3b": "Hyundai's large family SUV, named after the American city. The latest generation has a strongly angular style, huge rear doors and seven seats. A roomy family car that lifted the Korean brand's image. Figures for the Santa Fe V 1.6 T-GDi HEV 215; system torque not listed for lack of consistent published figures (spec sheets give that of the combustion engine). It previously carried those of the Santa Fe IV plug-in hybrid.",
    "b5218e62": "Hyundai's first SUV, which became a pillar of the range.",
    /* kia-picanto */
    "d23cfc42": "Kia's entry-level city car, appreciated for its value for money and 7-year warranty. The turbocharged GT-Line version gives it a sporty look. A clever little city runabout, one of the last truly small affordable cars on the market. Figures for the Picanto III 1.0 67.",
    "f4b8abc4": "Entry-level city car; the turbocharged GT-Line adds a sporty touch.",
    "f3ea83d0": "The entry-level engine.",
    "0ccf6544": "The only four-cylinder in the range; automated manual gearbox as an option.",
    /* jaguar-fpace */
    "67e22ba5": "Jaguar's first SUV, the brand's best-seller. The SVR version with its supercharged 5.0 V8 and thunderous sound makes it one of the sportiest and loudest SUVs on the market. Jaguar's commercial lifeline. Figures for the F-Pace P250; it previously carried those of the supercharged V8 SVR.",
    "284b60aa": "Jaguar's first SUV. The SVR with its supercharged 5.0 V8 exceeds 550 PS.",
    /* volvo-xc40 */
    "403cd15d": "Volvo's premium compact SUV, Car of the Year 2018. Also offered as an electric version (formerly Recharge, then EX40), one of the first 100% electric Volvos. Clean Scandinavian design and the brand's trademark safety. Figures for the XC40 B3; it previously carried those of the twin-motor electric Recharge.",
    "97e113c9": "Volvo's first compact SUV. European Car of the Year 2018.",
    /* volvo-xc60 */
    "ee626ac6": "Volvo's best-selling SUV, World Car of the Year 2018. The T8 plug-in hybrid combines a turbo, a supercharger and an electric motor to exceed 450 PS. Packed with safety systems, true to the brand's DNA. Figures for the XC60 II B4 petrol; it previously carried those of the T8 Polestar Engineered.",
    "aa7abd82": "Volvo's best-selling SUV. The Polestar Engineered pushes the plug-in hybrid beyond 400 PS.",
    /* volvo-v60 */
    "e9f65235": "Volvo's sporty estate, carrying on the tradition of fast Swedish estates. The Polestar Engineered version, a hybrid with over 450 PS, gold Brembo calipers and Öhlins dampers, is the discreet wolf disguised as a family car. Figures for the V60 II B4 petrol; it previously carried those of the T8 Polestar Engineered.",
    "70bc39e4": "The 367 PS Polestar was developed with the brand's in-house racing team.",
    "64cc228d": "The V60 Cross Country is the raised version.",
    /* landrover-discovery */
    "d1ffca05": "The large seven-seat family 4x4, as capable off-road as it is comfortable on the road. Its raised-roof body with “stadium seating” (raised rear seats) and asymmetric rear end are signatures. The upmarket adventurer. Figures for the Discovery 5 D250; it previously carried 360 PS and 700 Nm, top-of-the-range figures.",
    "19707535": "Designed on the basis of the Range Rover for a more accessible positioning.",
    "8bf7c91a": "The Terrain Response system, adjusting the drivetrain to the type of ground.",
    "d0f572c6": "Switch to an aluminium monocoque structure.",
    /* skoda-octavia */
    "86311d2b": "The backbone of Škoda: a compact with the roominess of a larger saloon, based on the Golf, at a sensible price. The RS version uses the GTI's mechanicals in a roomier body. The VW group's clever best-seller. Figures for the Octavia IV 1.5 TSI (weight with driver, varies with equipment); the Octavia RS has its own entry.",
    "1a2d9e6e": "The RS combines family space with Golf GTI mechanicals. The RS estate is a discreet favourite among connoisseurs.",
    /* skoda-fabia */
    "638835e9": "The VW group's city car with a Czech accent, renowned for its solidity and roominess. The Fabia RS and above all the rally version (R5/Rally2), formidable in competition, give it a sporty side little known to the general public. Figures for the Fabia IV 1.0 MPI 80; the RS has its own entry.",
    "a0f8f9cb": "Its R5 and then Rally2 racing cousin has dominated the WRC2 championship for ten years.",
    "ba29eb90": "Same engine as the Ibiza V and the Polo VI.",
    "faac1c3b": "The most common version.",
    /* audi-a8 */
    "fff965d7": "Audi's flagship saloon, pioneer of the all-aluminium body (ASF structure) in 1994. The brand's technology showcase. Figures for the A8 55 TFSI (D5, 2018); the S8 and its twin-turbo V8 have their own entry. Made famous by the film “Ronin”.",
    "1b0dda55": "The 1994 D2 was the first production saloon with an all-aluminium body (ASF structure).",
    /* audi-s4 */
    "907c11f6": "Audi's mid-range sports saloon, below the RS4. A 3.0 V6 first supercharged then turbocharged, quattro all-wheel drive: a fast, discreet all-weather cruiser. The B5 version with its twin-turbo V6 is a sought-after youngtimer. Figures for the S4 B9 3.0 TFSI; it previously mixed the power of one version with the weight of another.",
    "ad497a70": "The engine of the RS4 B5, in civilised form. Saloon and Avant.",
    "78bf13dd": "A V8 in a compact car: the most unusual S4 of the line.",
    "61ef97cb": "The positive-displacement supercharger replaces the V8. Sport differential as an option.",
    "b060a184": "Switch from supercharger to a single turbo.",
    "6d42d1ac": "Diesel version reserved for Europe, 700 Nm of torque.",
    "a7048219": "The naturally aspirated V8 slipped into a compact family car — the engine the next generation would drop.",
    "5bb14644": "Despite the “T” in TFSI, a V6 with a positive-displacement supercharger — neither turbo nor V8.",
    "2f85c9ca": "A new turbo V6, lighter than the supercharged engine it replaces — +60 Nm.",
    "76b3bf7e": "Arriving in 2019, it replaced the petrol engine in Europe — 700 Nm, 200 more than the TFSI.",
    /* audi-s5 */
    "413639d6": "Audi's sports coupé, below the RS5. The first generation with its magnificent-sounding naturally aspirated 4.2 V8 is now the most sought after, before the switch to a more efficient forced-induction V6. An elegant all-wheel-drive GT.",
    "b68b6115": "The only naturally aspirated V8 in the S5 line — and the reason B8s hold their value so well. Coupé only.",
    "740cbd19": "The cabriolet NEVER got the V8: from 2009 it had the supercharged V6.",
    "d3665589": "The V8 disappears from the coupé too. Less sound, more low-end torque.",
    "6fb22f66": "A single turbo nestled in the V. A 5-door Sportback added to the range.",
    "b2c65fad": "48 V system. 700 Nm from 2,500 rpm.",
    "4908e6f2": "Only the coupé had the V8 — the Cabriolet and Sportback already got the supercharged V6.",
    "c8c277cd": "The facelift drops the V8 for the S4's supercharged V6: same torque, 21 PS less.",
    "679f6c03": "Back to the original V8's 354 PS, with 100 kg less.",
    "61d7bd31": "The first diesel S5, in 2019 — the sports coupé switches to diesel in Europe.",
    /* peugeot-307 */
    "b433967c": "Car of the Year 2002. A generously sized compact, offered as a hatchback, an SW estate with a panoramic glass roof and a CC coupé-cabriolet with a retractable hard top. A family best-seller of the 2000s, replacing the 306. Figures for the 307 1.6 16V 110 (5-door); it previously carried those of the 2.0 16V 180, the 206 RC engine.",
    "c0c2c2b2": "Car of the Year 2002. The CC with its retractable hard top was a great success.",
    /* peugeot-5008 */
    "cb0ef5fd": "Peugeot's large seven-seat SUV, with the i-Cockpit and a carefully finished interior. The first generation was an MPV before the switch to an SUV in 2017. The brand's accessible upmarket family car. Figures for the 5008 II 1.2 PureTech 130 (131 PS actual).",
    "6f475d10": "The first generation was a seven-seat MPV, before the switch to an SUV.",
    "cb12e3fc": "Switch from MPV to 7-seat SUV.",
    /* renault-twingo-rs */
    "6adb6dc1": "The little Twingo woken up by Renault Sport in Dieppe: a lively naturally aspirated 1.6 16v, a playful Cup chassis, featherweight. Renault Sport's most affordable entry-level sports car, now a charming and undervalued youngtimer.",
    "3d608842": "Signed by Renault Sport: a chassis honed like a go-kart. The Gordini version revives the blue livery with white stripes.",
    /* renault-clio-rs-line */
    "4f685a6b": "The Clio's sporty trim after the end of the true R.S. models: a dynamic look and bucket seats, without the souped-up mechanicals of previous generations. A compromise between a sporty appearance and economical everyday use.",
    "a1d74afb": "Sporty trim, without Renault Sport mechanicals.",
    /* mazda-mx5-rf */
    "f7b5b5b1": "The “Retractable Fastback” version of the MX-5 (ND): a retractable hard top with a targa-style coupé line, instead of the soft top. The charm of the best-selling roadster in history, with the refinement of a powered hard top.",
    "1b791172": "Retractable hard top with fixed roll hoop. The 2.0 rises to 184 PS in 2019.",
    /* lucid-air */
    "cfce90a5": "The benchmark electric saloon for range (over 800 km EPA) and performance. The three-motor Sapphire exceeds 1200 PS. Founded by a former Tesla chief engineer, Lucid targets the technological top end of the market.",
    "bd7177dd": "The three-motor Sapphire exceeds 1200 PS. One of the longest ranges on the market.",
    /* rivian-r1t */
    "799fed36": "The first electric pick-up to reach the market, ahead of the Cybertruck. One motor per wheel for total off-road control (it can spin on the spot, the “tank turn”). The pass-through “gear tunnel” storage is a clever idea. The electric adventurer.",
    "35f67f39": "The first electric pick-up to reach the market. A storage “tunnel” runs through the body behind the cab.",
    /* hyundai-ioniq5n */
    "b825bfc0": "The N division's first true electric sports car: it simulates a gearbox and a combustion-engine sound (“N e-Shift”) to recreate the emotion. Hailed by the press as proof that electric can be fun. A turning point.",
    "0903a35c": "Simulates an 8-speed gearbox and a combustion-engine sound — a deliberate gamble to make electric driving playful.",
    /* peugeot-104 */
    "777b595d": "The smallest four-door saloon in Europe at its launch. The short, lively and light ZS coupé is the sought-after sporty version. Its mechanical base was used for the Citroën LN/Visa and Talbot Samba. A versatile city car of the seventies.",
    "33da0932": "The smallest four-door in Europe at its launch. Basis of the Citroën LN/LNA and Talbot Samba.",
    /* peugeot-404 */
    "2fce201f": "Styled by Pininfarina and reputed to be indestructible, it reigned in Africa, where it still runs as a bush taxi. A multiple winner of the East African Safari Rally. The coupé and cabriolet are elegant classics. A pillar of Peugeot's worldwide expansion.",
    "a02d1724": "Pininfarina design. A long career in Africa, reputed to be indestructible. Wins in the East African Safari Rally.",
    /* simca-1000 */
    "a8ea8d1e": "The popular rear-engined saloon, turned into a little bombshell by Simca. The 1972 Rallye 2 is the most common of the three: 1,294 cm³, two twin-choke carburettors and four disc brakes for just 860 kg. The much rarer Rallye 3 succeeded it in 1977. It trained generations of French amateur drivers.",
    "383c6d02": "A rear-engined little bombshell, queen of the grassroots rallies of the 70s.",
    "1e150986": "The popular French rear-wheel-drive car, queen of amateur hill climbs.",
    "926029de": "1,000 homologation units. Central rev counter and specific wheels.",
    /* fiat-multipla */
    "29280185": "One of the most polarising designs in history (a double row of windows at the front), regularly ranked “the ugliest car in the world”... yet exhibited at MoMA for its audacity. Six real seats, three abreast in two rows. A genius of interior space.",
    "38cb7245": "Six real seats in two rows. Its divisive styling earned it a place in an exhibition at New York's MoMA.",
    /* alfa-sprint-gt */
    "6583b094": "The “Bertone”, a coupé styled by a young Giugiaro at Bertone, with timeless lines. The lightened aluminium GTAs (“Alleggerita”) were touring-car racing beasts. One of the most beautiful Alfa coupés, adored by collectors.",
    "a8fb4e11": "The Giulia Sprint GT, styled by Giorgetto Giugiaro at Bertone when he was barely 25.",
    /* alfa-159 */
    "5635dad4": "The saloon (and Sportwagon) designed by Giugiaro, often cited as one of the most beautiful saloons of its decade. Heavy but racy. The star of the “Midsomer Murders” series. An elegant swan song before the Giulia era. Figures for the 159 1.9 JTDm 150; it previously carried those of the 3.2 JTS V6, the top of the range.",
    "d1a99538": "GM Epsilon platform shared with the Opel Vectra. The Q4 uses the all-wheel drive of the 156 GTA.",
    /* bac-mono */
    "51d9904a": "A road-legal single-seater: one seat, in the middle, in an F1 driving position. Under 580 kg, carbon chassis and body. The driving experience closest to a racing car that money can buy, hand-built in Liverpool.",
    "ea9f6613": "A road-legal single-seater, featherweight at around 555 kg. Hand-assembled in Liverpool.",
    /* ford-focus */
    "8cd04ca9": "The compact whose chassis was hailed as the dynamic benchmark of its segment from 1998, thanks to its “Control Blade” multi-link rear suspension. The line peaks with the RS and ST (dedicated entries). A worldwide best-seller. Figures for the Focus IV 1.0 EcoBoost 125; it previously carried those of the 280 PS Focus ST 2.3. The RS has its own entry.",
    "3f0d846b": "“New Edge” design and Control Blade rear suspension: the best chassis in the segment.",
    "c0fd111a": "The ST and RS of this generation revive the Focus's sporting reputation.",
    "ffc094da": "The first global Focus, sold identically on every continent.",
    "7d640bec": "The three-cylinder 1.0 EcoBoost can deactivate a cylinder to save fuel.",
    /* ford-puma */
    "cddb1f50": "Two lives: a pretty little sports coupé in the late 90s (advertised by a digitally resurrected Steve McQueen), then a best-selling urban SUV from 2019. The ST version, with a turbocharged three-cylinder, is the sporty one of the range. Figures for the Puma 1.0 EcoBoost 125 mHEV; the Puma ST has its own entry.",
    "da655706": "The “MegaBox” double-floored boot, washable and drainable.",
    /* chevrolet-impala-64 */
    "ba2b4579": "The absolute icon of the American West Coast lowrider scene, ubiquitous in hip-hop culture and music videos. The 1964 model (the “64 Impala”) is the most emblematic. The SS 409 is the muscle version. A monument of American popular culture.",
    "9c3a0c02": "The SS 409 is its most sought-after version.",
    /* ktm-xbow */
    "38d23124": "The first car from motorcycle maker KTM: a track barchetta with no roof or windscreen, on a carbon monocoque (a first at this price level), engineered by Dallara. Audi turbo engine. The motorcycle spirit applied to the car: extreme lightness and radicalism.",
    "15b9d7c8": "Carbon monocoque, under 800 kg. The X-Bow R adds an engine derived from the Audi S3.",
    "4e18e9aa": "Closed body, windscreen — the most civilised road-legal version of the range.",
    /* ariel-atom */
    "aa29cbb5": "A completely bare exoskeleton tubular chassis, with no bodywork or roof: the car reduced to its essence. Under 600 kg. The 500 V8 version, with a superbike engine, accelerates faster than a Bugatti Veyron. The rawest driving experience there is.",
    "db654d01": "No bodywork: the tubular chassis is entirely exposed.",
    "da9f4a63": "Only 25 built. Zero to 100 km/h in 2.3 s, quicker off the line than a Bugatti Veyron of the time.",
    "6dd9722b": "About 595 kg.",
    /* bmw-m550i */
    "2c6cfdbf": "The “almost M” 5 Series: the M550i's V8 offers performance close to the M5 for much less money, with total discretion. The upmarket sleeper par excellence, often as fast as dedicated sports cars.",
    "fae1c34f": "Almost the power of the previous-generation M5.",
    /* bmw-x3m */
    "1699bf21": "The compact M SUVs, powered by the S58 six-cylinder also found in the M3 and M4. The Competition version exceeds 500 PS, turning these family SUVs into surprising track machines.",
    "f55964c8": "The M3's straight-six in a compact SUV.",
    /* bmw-x5m-comp */
    "2fe74ed8": "The large M SUVs, pushed to over 600 PS in Competition form. Tanks capable of keeping up with sports cars on track despite their 2.3 tonnes. The X6 M is the SUV-coupé version of this show of strength.",
    "44a7880b": "The X5 M and X6 M share everything except the roofline.",
    /* bmw-m2-cs */
    "05e94b77": "The most radical version of the most compact M, often cited as the most fun BMW M of the modern era: compact size, rear-wheel drive, six-cylinder, available with a manual gearbox. Carbon parts, honed chassis. A gem for purists.",
    "80585c64": "Carbon bonnet and roof, adjustable dampers. 2,200 units.",
    "8997aa20": "The most radical M2, lightened and pushed further, the peak of the latest compact M.",
    "7390578d": "The S55 engine from the M4 Competition, manual gearbox available — 2,200 units.",
    "abe272e1": "Switch to the S58: +80 PS and +100 Nm over the previous generation, 302 km/h.",
    /* bmw-m4-csl */
    "e202c6c8": "“Coupé Sport Leichtbau”: the CSL badge returns on the M4, with 100 kg less than the Competition, pure rear-wheel drive and a track chassis. 1,000 units. Set a Nürburgring record for a production BMW. Heir to the E46 M3 CSL.",
    "579d1384": "100 kg less, 2 seats, 1,000 units. Lap record at the Nürburgring for a production BMW.",
    /* bmw-m3-cs */
    "01e8cd91": "The most powerful M saloon of its time: boost pressure raised from 1.7 to 2.1 bar, lightened forged crankshaft, numerous carbon parts. Same engine as the M4 CSL, but with four doors and all-wheel drive. The first M3 CS came in 2018 on the F80 base, with 1,200 units.",
    "1b033d55": "The final chapter of the F80 generation, 1,200 units. 0 to 100 km/h in 3.9 s.",
    "4c7a0b82": "Same engine as the M4 CSL, but 5 seats and M xDrive.",
    /* bmw-m4-cs */
    "6fa83c3f": "The intermediate step between the M4 Competition and the radical CSL. The first M4 CS (F82, 2017) paved the way for modern CS versions at BMW M; the second (G82) uses the CSL's 550 PS calibration while keeping four seats.",
    "84704440": "BMW M's first modern CS, presented before the M3 CS.",
    "2b5d52c4": "The CSL's calibration, with four seats kept.",
    "ff6a0b86": "Same 460 PS S55 calibration as the F80 M3 CS, which inherited it the following year.",
    "1e997549": "Same power as the CSL, but four seats and 200 kg more.",
    /* vw-golf-gti-clubsport */
    "aa7dc1d4": "The sharpest GTI, between the standard GTI and the all-wheel-drive Golf R. Front limited-slip differential, stiffened chassis, revised aerodynamics. The lightened two-seat Clubsport S set a Nürburgring record for a front-wheel-drive car in 2016.",
    "b66e41aa": "The Clubsport S, 2 seats and 400 units, took back the front-wheel-drive record at the Nürburgring.",
    "915432f4": "Specific chassis and differential, Nürburgring mode.",
    /* vw-t-roc-r */
    "372224a0": "The small urban SUV with the Golf R's mechanicals: 300 PS and all-wheel drive, with an optional Akrapovič exhaust that crackles. A crossover with hot-hatch performance, a rarity in the segment.",
    "ab5d4736": "Golf R mechanicals in a compact SUV body.",
    /* renault-megane-etech */
    "3b655833": "The electric rebirth of the Mégane, on the dedicated CMF-EV platform. A compact crossover with taut styling and an ultra-high-tech interior (large OpenR screen). Renault's electric turn on its emblematic compact model.",
    "55010d5d": "Dedicated CMF-EV platform; wound-rotor motor, without rare earths.",
    /* peugeot-308-gt */
    "cb2be4ea": "The sporty version of the 308, from the GT trim to the GTi by Peugeot Sport badge with 272 PS and a limited-slip differential. A high-performance compact that carries on the brand's sporting tradition, alongside the 205 and 208 GTi (dedicated entries). Figures for the 308 II GT 1.6 THP 205; the GTi has its own entry.",
    "ccd406f4": "A “civilised” sporty version, alongside the 308 GTi, which has its own entry.",
    "7a821902": "The new Peugeot crest logo appears on this generation.",
    /* alpine-a110-s */
    "59ac9016": "The sharpest versions of the modern A110, faithful to the lightness philosophy inherited from the Berlinette: barely more than a tonne. The track-oriented R adds carbon parts. A deliberate counterpoint to heavy, overpowered sports cars.",
    "6427e43f": "Firmer chassis, stiffer anti-roll bars than the base version.",
    "5d991c93": "Carbon wheels and bonnet: 34 kg less than the S. Track-oriented.",
    /* honda-civic-si */
    "88631967": "The “accessible” sporty version of the Civic, below the Type R, very popular in North America. The modern turbo VTEC, a precise manual gearbox and a playful chassis. Honda's everyday sports car, loyal and endearing since the 80s.",
    "8eaaa690": "The CRX Si introduced the badge in the United States; the Civic hatchback got it in 1986.",
    "5854883a": "Sixteen-valve cylinder head and 1,000 rpm more than its predecessor.",
    "0576c77f": "The first VTEC on an Si. In Japan, the SiR got the 170 PS B16A.",
    "768454e4": "The Japanese SiR's engine finally reaches the United States.",
    "f3a84367": "Three-door hatchback built in Swindon, with a dashboard-mounted gear lever.",
    "f6a28f60": "Limited-slip differential as standard, rev limiter at 8,000 rpm.",
    "17d74189": "More torque, fewer revs: the 2.4 litre divides purists.",
    "876a44a9": "The first turbo on an Si.",
    "2f3c1403": "Saloon and manual gearbox only.",
    /* nissan-gtr-nismo */
    "ff7050c5": "The ultimate version of “Godzilla”, developed by Nismo (Nissan Motorsport): GT3-derived turbos, carbon aerodynamics, honed chassis. It set Nürburgring records. Each engine is still hand-assembled by a single Takumi.",
    "5ccbd0d6": "Turbos from the GT3, carbon aero, chassis reinforced with structural adhesive.",
    /* nio-et5 */
    "a0dd113b": "The Chinese electric saloon aimed at the Tesla Model 3, with a unique asset: battery-swap stations that replace the empty pack in a few minutes, instead of recharging. A new business and technology model championed by NIO.",
    "9dcf9703": "Battery swapped in three minutes at robotised stations: an alternative to fast charging.",
    /* xpeng-p7 */
    "ea7eec58": "A sporty Chinese electric saloon, with butterfly doors on the Wing version. Packed with driver aids (the XPILOT system). One of the flagships of the new generation of Chinese electric makers, with an aggressive price-to-technology ratio.",
    "48c9d5eb": "Sporty Chinese electric saloon, with butterfly doors on the Wing version.",
    /* porsche-cayman-s */
    "11e17b5b": "The muscular version of the mid-engined coupé, whose balance is often judged superior to the 911's. The 718 GTS 4.0 brings back the naturally aspirated flat-6 after the turbocharged flat-4 episode that had disappointed purists. A pure sports car for connoisseurs.",
    "5e39d2ef": "The first Cayman S: the closed coupé, stiffer than the Boxster it derives from.",
    "378e22dd": "Electromechanical steering and a longer wheelbase for more stability.",
    "d8555353": "30 mm lower, PASM and sports exhaust as standard. The most sought-after 981 after the GT4.",
    "b484dc47": "The switch to the turbocharged flat-4, more powerful but less tuneful, disappointed some of the faithful.",
    "8c8858bf": "The return of the naturally aspirated six-cylinder after a customer revolt.",
    /* porsche-boxster-s */
    "a8e4606a": "The sporty version of the mid-engined roadster, more powerful and sharper. The GTS 4.0 with its naturally aspirated flat-6 is the peak of the line, winning enthusiasts back after the controversial switch to a turbocharged four-cylinder.",
    "9a7f77b4": "The muscular version of the roadster that saved Porsche in the 90s.",
    "54c35906": "The 981 GTS rises to 330 PS.",
    "c6c2240d": "The GTS 4.0 brings back the naturally aspirated six-cylinder so long demanded by customers.",
    /* porsche-911-carrera-s */
    "e9460c2f": "The more powerful version of the Carrera, the heart of the 911 range. The switch to turbocharging in 2015 (991.2) divided naturally aspirated purists. The 992s, with wide tracks as standard and a 480 PS twin-turbo flat-6, make it a formidably effective everyday sports car.",
    "fabf10da": "The 996 marks the controversial switch to water cooling and “fried egg” headlights.",
    "dd329b14": "The switch to turbocharging in 2015 (991.2) sparked debate among naturally aspirated purists.",
    "f16aff6f": "Wide-track body for all versions, a tribute to older 911s.",
    /* porsche-911-gts */
    "f5b5b618": "The ideal compromise between the Carrera S and the GT3: sports equipment as standard, honed chassis, darkened look. The 992.2 GTS introduces a mild-hybrid flat-6, the first electrified road-going 911. Many enthusiasts' favourite version.",
    "4aa7bf94": "The wide Carrera 4 body, an uprated Carrera S engine.",
    "6a86df3d": "The GTS, the ideal compromise between Carrera S and GT3, with sports equipment as standard.",
    "42c4b363": "The 992.2 GTS of 2024 introduces an electrically assisted turbo.",
    /* porsche-911-targa */
    "42693c84": "The brushed stainless-steel roll hoop is its timeless signature, born of fears that convertibles would be banned in the United States in the 60s. The modern roof folds away automatically in a spectacular mechanical ballet. The charm of open-air driving, 911-style.",
    "9bd6c9b5": "The stainless roll hoop was born of a fear that convertibles would be banned in the United States.",
    "a5a43f56": "Sliding glass roof, no roll hoop.",
    "4d3dbc06": "The roll hoop returns, with a fully automated soft top.",
    /* porsche-macan-gts */
    "7555399e": "The highest-performance versions of Porsche's best-selling compact SUV, reputed to handle like a real sports car. The GTS and the Turbo, with their twin-turbo V6, turn the family SUV into a surprising track machine.",
    "111b58cd": "Lowered chassis, bigger brakes. The most dynamic SUV in the segment according to the press.",
    "2448fbed": "The first electric Macan, on the PPE platform, with an 800-volt system for fast charging.",
    /* porsche-panamera-turbo */
    "d9c10384": "The pinnacle of the four-door sports saloon. The Turbo S E-Hybrid exceeds 780 PS: supercar performance for four people and their luggage, with the option of driving on electric power alone in town.",
    "5e9cfaaf": "The 971 Turbo S E-Hybrid reaches 700 PS.",
    "5b39ee31": "The most powerful production Porsche after the 918.",
    /* porsche-taycan-turbo */
    "c846a502": "The most powerful versions of the first electric Porsche. The facelifted Turbo GT exceeds 1100 PS on overboost and took back the Nürburgring record for an electric car. The “Turbo” name lives on despite the absence of any turbo, out of tradition.",
    "1a7657c7": "Two-speed gearbox on the rear axle, unique among electric cars.",
    "f5255563": "The Turbo GT took back the Nürburgring record for an electric car.",
    /* mercedes-a35 */
    "67161306": "The entry-level AMG, below the A 45. An all-wheel-drive hot hatch, with mechanicals close to the Golf R but a firmer chassis and AMG personality. The gateway to the world of the sporty three-pointed star.",
    "48f66374": "The entry-level AMG: uprated Golf R mechanicals, firmer chassis.",
    /* mercedes-e53 */
    "0818eb7a": "The mid-range AMG of the E-Class, with a hybridised straight-six (with a 48 V electric compressor). Less extreme than the V8 E 63, but more efficient and flexible. The fast and refined business saloon in the middle of the AMG range.",
    "e5f51cc7": "The electric compressor fills in the turbo's response time.",
    "65f974f3": "The hybrid E 53 AMG combines an inline 6 and electric power for colossal torque.",
    /* mercedes-glc43 */
    "b303d0dc": "AMG's sporty compact SUV. The GLC 63 S E Performance combines a 4-cylinder with F1-derived hybrid technology to exceed 670 PS, a bold (and divisive) technical choice on an SUV, after the V8 of previous generations.",
    "c1981580": "The V8 gives way to a four-cylinder. Combined power and torque.",
    /* mercedes-gle63 */
    "518394c8": "AMG's large sporty SUV, from the hybrid six-cylinder (53) to the twin-turbo V8 (63). The E-Active Body Control active anti-roll suspension lets this colossus of over 2.4 tonnes corner surprisingly flat. German technological excess.",
    "a09ffd2e": "Successor to the ML 63 AMG.",
    "2b42303d": "Active anti-roll air suspension.",
    /* mercedes-g63 */
    "f61ed737": "The military G-Class turned into a 585 PS icon of ostentatious luxury. Three locking differentials, off-road ability intact despite the AMG V8. The bank-vault thunk of its doors and its silhouette, unchanged since 1979, are cult.",
    "8f2adf1f": "Three locking differentials kept despite the power.",
    "76c78435": "Independent front suspension, but the rigid rear axle is retained.",
    /* bmw-330i */
    "265226b6": "The sporty core of the 3 Series range, the benchmark dynamic saloon. The 330e plug-in hybrid adds an electric mode for town, with an “XtraBoost” button that releases the full combined power. The right balance between fun and reason.",
    "b9ab951d": "330e: combined power.",
    "bb76ae64": "The 330e reaches 292 PS in XtraBoost mode.",
    /* peugeot-206 */
    "2980ef78": "The best-selling Peugeot in history (over 10 million units). The 206 WRC, with its much-widened tracks, won three consecutive manufacturers' titles in rallying. The RC/GTi 180 is the sporty road version. A worldwide success. Figures for the 206 1.4 75 (120 Nm of torque, as for most model years; the first ones quoted 111 Nm); the 206 RC has its own entry.",
    "7657e9de": "Nearly ten million units: the best-selling Peugeot in history.",
    "f6fa4e85": "Common-rail injection arrives in the segment.",
    "59610afb": "Direct heir to the 306 S16 in a smaller format.",
    "9e17bc2d": "PSA's most highly tuned 2.0. Specific brakes and chassis.",
    "67a2cacc": "The most common 206 — one of the best-selling cars in Europe in the early 2000s.",
    "39f83ab3": "The versatile compromise of the range, the TU5 16-valve engine.",
    "eceaf04f": "Heir to the GTIs when the 206 arrived, with disc brakes on all four wheels.",
    "8ae8d214": "HDi common rail, one of the first modern diesels brought to a city car.",
    "42cd574d": "Engine developed with Ford, the most powerful diesel in the 206.",
    /* brabus-rocket */
    "602bb652": "The tuner Brabus, a recognised manufacturer in its own right, pushes a Mercedes-AMG to 1000 PS. “Rocket”: Brabus's line of fastest saloons, exceeding 330 km/h. High-end German tuning in its most extreme form.",
    "06b11aa0": "362.4 km/h in 2006: the fastest saloon in the world.",
    "f5c85cb8": "Rebored engine, specific crankshaft and con-rods.",
    /* brabus-900-g */
    "ce51130a": "The Mercedes G-Class turned by Brabus into a 900 PS tank, with massive wheel-arch extensions and a thunderous sound. The most ostentatious luxury SUV, prized in the Middle East and by celebrities. Excess in its purest form.",
    "927cde16": "Engine rebored by Brabus.",
    /* mansory-venatus */
    "56d88686": "The tuner Mansory, known for its extreme and divisive exposed-carbon transformations, takes on the Lamborghini Urus. More power, widebody bodywork. Flashy aesthetics pushed to the limit, loved or hated.",
    "6a7dd317": "Forged carbon body.",
    /* abt-rs6-r */
    "afd6f57e": "ABT, Audi's official tuner (and a Formula E team), pushes the RS6 Avant to 740 PS in a limited series. The ultimate family estate, discreet in its excess. Carbon kit, numbered badges. The most serious high-end tuning for Audi.",
    "a96b369f": "ABT tuning in a limited series.",
    /* techart-gtstreet-r */
    "e49000a0": "The Porsche specialist tuner TechArt turns the 911 Turbo S into an 800 PS beast with aggressive aerodynamics. A complete homologated body kit, made-to-measure interior. The refinement of German Porsche tuning, in limited series.",
    "df717a64": "Based on the 911 Turbo S. Full carbon body kit and functional aero. Based on the 992, a series limited to 87 units.",
    /* porsche-911-gt2 */
    "e946c978": "The 911 Turbo stripped of its four-wheel drive and lightened: rear-wheel drive only, manual gearbox, for purists of the “widowmaker”. Figures for the 997 GT2; the 993 and 996 appear in its generations, and the GT2 RS has its own entry.",
    "db94d905": "Rear-wheel drive, riveted wings: the road version built to homologate the racing car in the GT2 class. 57 road units.",
    "b2ea7393": "Carbon-ceramic brakes as standard. 1,287 units.",
    "03a97bb0": "680 Nm, manual gearbox. 1,242 units. The 2010 GT2 RS has its own entry.",
    /* porsche-911-st */
    "7dc8344e": "The GT3 RS engine in the body of a GT3 Touring, manual gearbox and no rear-wheel steering: the lightest 992. 1,963 units, for the 911's 60th anniversary.",
    "a9ee4192": "GT3 Touring body, six-speed manual gearbox, no rear-wheel steering. 1,963 units, for the 911's 60th anniversary.",
    /* ruf-ctr3 */
    "ee044009": "The first RUF on its own platform, developed with Multimatic: the flat-6 moves to a mid-mounted position. Heir to the CTR “Yellowbird”.",
    "409f3812": "The first RUF on its own platform, developed with Multimatic.",
    /* ruf-scr */
    "b59f7962": "A naturally aspirated 4-litre flat-6 in a carbon monocoque and body designed by RUF: the look of an old 911, without owing it anything any more.",
    "08edc3f9": "Carbon monocoque and body designed by RUF.",
    /* gemballa-avalanche */
    "299f71bd": "Unveiled at the Geneva motor show, based on the 911 Turbo S (991): double carbon wing, vented bonnet. Weight not disclosed.",
    "9c6276d0": "Unveiled at the Geneva motor show. 950 Nm.",
    /* gemballa-marsien */
    "6b1dd9cb": "An off-road 911 Turbo S (992), in the spirit of the Paris-Dakar 959: double-wishbone suspension, up to 250 mm of ground clearance. 830 PS optional with bigger turbos. Weight not disclosed.",
    "e3370ca6": "Off-road 911, up to 250 mm of ground clearance. 40 units.",
    /* guntherwerks-400r */
    "457eefc4": "A 993 rebodied in carbon, with its air-cooled flat-6 enlarged to 4 litres: 431 hp and 320 lb-ft, i.e. 437 PS and 434 Nm. Claimed weight about 2,500 lb. 25 units.",
    "8e3176f4": "Carbon body. 25 units.",
    /* gemballa-mirage-gt */
    "885f7e11": "Based on the Porsche Carrera GT, one of the most radical and rare transformations ever carried out, in a handful of examples. One of them was destroyed in an infamous crash in Los Angeles. Exceptional, hand-crafted tuning.",
    "ab52c51f": "A transformation of the Carrera GT.",
    /* 9ff-gt9 */
    "2f0ed056": "The tuner 9ff moved the 911's engine to the middle and pushed power to over 1000 PS, reaching more than 400 km/h. An unrecognisable road-legal racing 911, built in a handful of units. Extreme Porsche tuning.",
    "9043fe6b": "Based on a lengthened Porsche 911 (997).",
    /* singer-911 */
    "b63e5732": "Singer restores and elevates Porsche 964s with an unrivalled obsession for detail: carbon body, flat-6 developed by Williams, jeweller-grade finish. Each car costs more than a new supercar. The “restomod” raised to an absolute art form.",
    "f7795483": "Each car starts from a customer-supplied 964, completely dismantled. A seven-figure bill and a wait of several years.",
    "4a264808": "9,000 rpm, four-camshaft valvetrain. 75 units.",
    /* liberty-walk-lb */
    "3806dced": "The cult Japanese tuner of Akira Nakai (RWB) and the “bosozoku” scene: body kits with riveted widened wings in an extreme widebody style, on supercar bases (Lamborghini, Ferrari, GT-R). Every car is unique and provocative.",
    "ef7b7803": "Cult Japanese tuner: body kits with riveted widened wings, an extreme “widebody” look. Every car is unique.",
    /* alpina-b3 */
    "ce365cbe": "Alpina, a recognised manufacturer (not just a tuner), turns the 3 Series into a GT focused on torque and comfort at very high speed rather than on the track. The hushed and fast B3 Touring estate is the refined alternative to the M3.",
    "1f1eae0e": "Twenty-spoke wheels and side stripes: the Alpina signature.",
    "73246daa": "The anti-M3: the same performance, with grand-touring tuning. The Touring came three years before the M3 Touring.",
    /* novitec-n-largo */
    "0f8b6baf": "Novitec, an official tuner of Ferrari and Lamborghini, creates limited “N-Largo” series with widened bodies and power raised beyond 1000 PS. The most legitimate high-end tuning for Italian exotics.",
    "f2d7b8ae": "Official German tuner. The N-Largo models are limited series with widened bodies and raised power.",
    /* porsche-boxster */
    "dccf566a": "The mid-engined roadster that saved Porsche financially in the 90s, by sharing parts with the 911. Its balance is often judged superior to the 911's. The GTS 4.0 brings back the much-demanded naturally aspirated flat-6.",
    "002b5bab": "The roadster that saved Porsche financially.",
    "76b4eaaa": "The 981 gains a much stiffer chassis and electromechanical steering.",
    "e15ce400": "Return to the “718” name, a tribute to the racing barchettas of the 50s.",
    "d4d525ca": "The flat-4 returns to Porsche for the first time since the late 1960s — +100 Nm over the old naturally aspirated six.",
    "8bb60eee": "The return of the naturally aspirated six demanded by customers, rev limiter at 7,800 rpm — 293 km/h with the manual gearbox.",
    /* porsche-cayman */
    "a392d08f": "The closed coupé version of the Boxster, stiffer, long held back in power so as not to compete with the 911. The GT4 and GTS 4.0 lift that restriction with the naturally aspirated flat-6: many consider them purer than a 911.",
    "11064d2c": "The original Cayman, derived from the Boxster but with a closed, much stiffer body.",
    "8ad2dbfc": "Longer wheelbase, electromechanical steering.",
    "fb707e15": "The switch to the turbocharged flat-4 caused an outcry among purists.",
    /* ferrari-mondial */
    "985be0bf": "The only four-seat Ferrari with a mid-mounted V8, long the most accessible Ferrari and therefore unloved. Now rediscovered as a real, affordable V8 Ferrari, practical (four real seats) and with a magnificent sound. A cabriolet was derived from it.",
    "a7362bbd": "The only four-seat Ferrari with a mid-mounted V8. Long the most accessible Ferrari.",
    /* toyota-gt-one */
    "163b079a": "A GT1 made road-legal through a loophole in the rules: the regulation luggage space was... the spare-wheel well. Dominant at Le Mans in 1999 before punctures and a cruel failure. One of the most beautiful racing cars of the late 90s.",
    "ebb29dc2": "Homologated in GT1 thanks to a regulation “boot” that was actually the fuel tank. Pole position at Le Mans in 1999.",
    /* nissan-r390 */
    "0d6b5112": "Nissan's GT1 for Le Mans, of which a single road car was built (the minimum for homologation), making it one of the rarest cars in the world. Styled by Ian Callum. 3rd at Le Mans in 1998, a feat against Porsche and Mercedes. Figures for the 1998 race car: 650 PS with a 35 mm restrictor, minimum regulation weight of 1,000 kg.",
    "e69444cf": "Third at Le Mans in 1998. A single road car was built for homologation; it was never sold.",
    /* bentley-speed8 */
    "d9dfaffe": "Bentley's victory at the 2003 Le Mans 24 Hours, the brand's first since 1930, reviving the legend of the “Bentley Boys”. Developed with Audi know-how (VW Group). A carefully orchestrated return to the top.",
    "4b7e0080": "A Le Mans win in 2003, seventy-three years after the last one. Developed with Audi Sport engineers.",
    /* lotus-79 */
    "843ebf47": "The first F1 car to fully exploit ground effect (a “wing car”): Venturi tunnels under the car sucked it down onto the track. A revolution by Colin Chapman. Mario Andretti world champion in 1978. The iconic black and gold JPS livery.",
    "fd453e66": "The first F1 car to fully exploit ground effect. Mario Andretti champion in 1978: the car seemed glued to the track.",
    /* brawn-bgp001 */
    "c6815133": "F1's fairy tale: born from the ashes of the Honda team, bought for one pound by Ross Brawn, it won both world titles in its first and only season with Jenson Button. The famous “double diffuser” caused a scandal — and won.",
    "ebbe52db": "Team bought for a symbolic pound after Honda withdrew. Controversial double diffuser. World champion the same year with Jenson Button.",
    /* vw-sp2 */
    "de6ab358": "A beautifully styled Brazilian sports coupé, on Beetle mechanicals. Built only in Brazil (exports were banned), it is an absolute rarity in Europe. Its weak engine led people to say “SP” = “Sem Potência” (no power), but its styling is superb. Power to the DIN standard (65 PS; 75 PS SAE); published torque of 12.1 mkgf, standard not specified.",
    "b9cc5979": "Designed and built by Volkswagen do Brasil, in a country closed to imports. 10,205 units.",
    /* ford-falcon-xb */
    "2e418463": "The black XB GT Coupé became the “Interceptor” (Pursuit Special) of Mad Max, one of the most famous film cars in history. A pure Australian muscle car, with its big V8 and fake supercharger on the bonnet.",
    "d9819147": "The black XB GT Coupé became Mad Max's “Interceptor”, one of the most famous film cars.",
    /* holden-commodore */
    "1f2e9d7f": "The queen of Australian V8 Supercars, against the Ford Falcon in a legendary national duel. Exported to the United States (Chevrolet SS, Pontiac G8) and the United Kingdom (Vauxhall). The HSV GTS exceeds 585 PS. Died with the Australian car industry in 2020.",
    "b7f9a86a": "The basis of the Australian V8 Supercars, against the Ford Falcon.",
    "177f8dc3": "Exported to the United States as the Chevrolet SS and Pontiac G8.",
    /* mercedes-w123 */
    "afa25599": "Reputed to be virtually indestructible: many examples exceed a million kilometres, notably the diesel taxis of the whole world. The benchmark of Mercedes robustness. Saloon, estate, coupé: a complete range that has become a cult youngtimer.",
    "009f898a": "Reputed to be virtually indestructible: many exceed a million kilometres, notably the diesel taxis.",
    /* toyota-aygo */
    "5d12539a": "The minimalist city car built as a triplet with the Peugeot 107/108 and Citroën C1, produced on the same line in the Czech Republic. Designed for minimal cost and fuel consumption in town. A first step into motoring for many young drivers.",
    "8e60420b": "Developed with PSA — twin of the Peugeot 107/108 and Citroën C1.",
    "aff8d936": "Switch to a crossover format.",
    /* honda-e */
    "531a97b0": "An adorable retro-futuristic electric city car, rear-wheel drive, with camera mirrors and a dashboard made entirely of screens. Loved by the press but hampered by a modest range and a high price. A little-known gem.",
    "585013cc": "Camera mirrors, a dashboard of screens from end to end.",
    /* suzuki-swift */
    "86dfa2c3": "The reliable and playful Japanese city car, whose Sport version (under a tonne) is one of the lightest and most affordable modern hot hatches. A lively chassis that puts fun first. Figures for the Swift 1.2 Dualjet (2017); the Swift Sport has its own entry.",
    "78da17ae": "The light and lively Swift Sport is one of the most affordable and endearing modern hot hatches.",
    /* skoda-superb */
    "83469156": "Benchmark rear-seat space, worthy of a limousine, at a sensible price. The “TwinDoor” boot of the 2nd generation (both a saloon boot and a hatch) was a brilliant trick. The VW group's clever big family cruiser. Figures for the Superb III 1.5 TSI 150; it previously carried those of the all-wheel-drive 2.0 TSI 280, the top of the range.",
    "f01c0ac1": "Benchmark rear-seat space, worthy of a limousine, at a sensible price. The “TwinDoor” boot of the 2nd generation.",
    "e4f7c7b5": "Two cylinders deactivated at low load (ACT).",
    "bb31e670": "Diesel from the EA288 family, like the 2.0 TDIs of the Tiguan II and the Golf VIII.",
    /* peugeot-402 */
    "26d63c36": "The aerodynamic “fuseau Sochaux” styling of the 30s, with its headlights set behind the grille, a bold stylistic move. The Éclipse with its electrically retractable hard top was 60 years ahead of modern coupé-cabriolets.",
    "d4aa4594": "Aerodynamic “fuseau Sochaux” styling, headlights set behind the grille.",
    /* peugeot-604 */
    "37076bb5": "Peugeot's upmarket saloon, styled by Pininfarina. The first French car to get a turbodiesel (1979), starting the brand's diesel tradition. The PRV V6 for petrol. A plush flagship of the 70s and 80s, an official car of its time.",
    "c03fac4e": "Upmarket saloon, the first French car to get a turbodiesel.",
    /* citroen-ax */
    "8c8cbabc": "640 kg in the base versions: a record for lightness at the time, which gave it exceptional fuel economy. The lively GT and GTi, and the ultra-rare Sport (rally homologation, 3,000 units) are the sought-after hot versions. Figures for the 1986 AX 10 E; the GT, GTi and Sport have their own entries or generation lines.",
    "53300b09": "640 kg in the base versions: a record for lightness at the time.",
    "05bbdfcc": "About 720 kg: it used less fuel than it weighed, said the testers.",
    /* citroen-c2 */
    "5dec98a6": "The playful little three-door, whose VTS and VTR versions use the 1.6 16v engine of the 206 RC. The C2 also raced in rallies (Super 1600), carrying on the Citroën sporting tradition. An affordable sporty city car of the 2000s.",
    "3592ed55": "The VTS and VTR use the 1.6 16v engine of the 206 RC.",
    /* renault-4cv */
    "3d627761": "The first French car built in more than a million units, nicknamed “the pat of butter” for its shape and original colour (salvaged German army paint). It put post-war France on wheels. Rear engine.",
    "65ad5f55": "The first French car built in more than a million units. Nicknamed “the pat of butter”.",
    /* renault-dauphine */
    "78d6cef2": "Two million units, a worldwide success for Renault. The Gordini (“Dauphine Gordini”) and the Ondine, tuned by the Sorcerer, are the sought-after sporty versions. An elegant popular saloon of France's post-war boom years.",
    "336095eb": "Two million units. The Gordini and the Ondine are its sought-after versions.",
    /* renault-6 */
    "f9dcf338": "A versatile two-box saloon, positioned between the 4L and the 16. A practical hatchback, soft suspension typical of French cars. Built for decades in South America. An unpretentious but robust and endearing family car of the seventies.",
    "f275fd43": "A versatile two-box saloon, between the 4L and the 16.",
    /* renault-14 */
    "450ad45c": "Its advertising campaign comparing it to a pear (for its rounded shape) stuck to it for good, hurting sales despite its qualities. The “Douvrin” engine shared with Peugeot. A missed opportunity turned curiosity.",
    "0eaa0369": "Its advertising comparing it to a pear stuck to it for good, hurting sales.",
    /* renault-16 */
    "10287cce": "Car of the Year 1966. A pioneer of the hatchback on an upmarket saloon, a concept that would become universal. A novel modular rear bench. A major innovation that invented the modern versatile family car.",
    "b3caf9ef": "Car of the Year 1966. A pioneer of the hatchback on an upmarket saloon.",
    /* renault-18 */
    "9e7527d1": "The family saloon of the 80s, also offered as a robust estate. The Turbo version was one of the first mass-produced turbocharged family cars, a discreet sports car. Built all over the world, a pillar of the Renault range.",
    "1d42dc64": "The Turbo was one of the first mass-produced turbocharged family saloons.",
    /* renault-20-30 */
    "e053559a": "Renault's top of the range in the 70s. The 30 introduced the PRV (Peugeot-Renault-Volvo) V6, while the 20 made do with 4 cylinders. A comfortable flagship with a hatchback, modern for its time, now almost extinct.",
    "eee6ea18": "Renault's top of the range. The 30 introduced the PRV V6 developed with Peugeot and Volvo.",
    /* toyota-crown */
    "e9e47720": "The oldest Toyota nameplate still in production (since 1955). Long the car of Japanese taxis, police and dignitaries. A status symbol in Japan, spanning countless generations, now a raised saloon-SUV.",
    "b057b546": "The oldest Toyota nameplate still in production. Long the car of Japanese taxis and police.",
    /* toyota-camry */
    "7f4e144a": "One of the best-selling saloons in the world, a symbol of reliability and longevity (many exceed a million km). The absolute best-seller in the United States for decades. The sportier TRD version breaks with its sensible image.",
    "e9f67e73": "One of the best-selling saloons in the world, renowned for its near-legendary reliability.",
    /* toyota-gr-corolla */
    "6c39779d": "The GR Yaris's turbocharged three-cylinder, but in the Corolla, with three exhaust outlets. All-wheel drive with variable distribution, manual gearbox. The rally compact for the whole family, developed by Gazoo Racing.",
    "d19f130c": "The GR Yaris's three-cylinder, with three exhaust outlets.",
    /* mitsubishi-galant-vr4 */
    "8b231b57": "The saloon that served as a laboratory for the future Lancer Evo: its 4G63 turbo and all-wheel drive went straight into the first Lancer Evolution, in 1992. The early Japanese sleeper. Figures for the 1990 manual version, to the Japanese standard.",
    "c36f8722": "All-wheel drive and four-wheel steering.",
    "b91e25f7": "210 PS with the automatic gearbox. Power figures to the Japanese standard.",
    /* mitsubishi-fto */
    "e78540a9": "A Japanese coupé with a MIVEC variable-timing V6, screaming at high revs. Its “INVECS” adaptive-learning automatic gearbox was a novelty. Japanese Car of the Year 1994. An elegant JDM coupé, underrated in Europe.",
    "3b7275a0": "Japanese Car of the Year 1994. The MIVEC V6 revs to 7,500 rpm.",
    /* nissan-patrol */
    "3a3b491c": "The large indestructible 4x4, historic rival of the Toyota Land Cruiser, reigning over deserts and tracks all over the world. Renowned for its extreme endurance. The recent V8 versions also make it a luxury SUV in the Middle East.",
    "9d10959c": "Large indestructible 4x4, historic rival of the Toyota Land Cruiser.",
    /* renault-espace-f1 */
    "0377eb0e": "An Espace MPV fitted with the V10 of the world-champion Williams-Renault F1 car, to mark 10 years of the Espace. A one-off. 0 to 100 km/h in 2.8 seconds in 1994. The craziest concept ever to come out of Renault, with four F1 bucket seats.",
    "781957d5": "A concept that remained a one-off, never sold. An MPV with a carbon chassis and the Williams-Renault V10: 0 to 100 km/h in 2.8 s, 312 km/h.",
    /* ferrari-f80 */
    "022056f1": "Ferrari's new halo hypercar, heir to the F40, F50, Enzo and LaFerrari. A hybrid twin-turbo V6 derived from endurance racing (the 499P, Le Mans winner) rather than a V12, a choice that sparked debate. Extreme active aerodynamics. 799 units.",
    "bc049d18": "Succeeds the LaFerrari. Combined power. 799 units.",
    /* ferrari-12cilindri */
    "c85d91ea": "A manifesto: celebrating the front-mounted naturally aspirated V12, screaming to 9,500 rpm, in the era of electrification. The name says it all. Clean styling evoking the 70s Daytona. Proof that Ferrari wants to keep the twelve-cylinder alive.",
    "3916c653": "Rev limiter at 9,500 rpm. Successor to the 812.",
    /* bizzarrini-5300gt */
    "ea3d567a": "Giotto Bizzarrini, a former Ferrari engineer (father of the 250 GTO), created his own GT with a Corvette V8 mounted very far back (“front-mid”) for balance. A class winner at Le Mans in 1965. One of the most beautiful and rare Italian GTs.",
    "cc972f6c": "Road version of the racing Iso Grifo A3/C, by Giotto Bizzarrini, former engineer of the Ferrari 250 GTO. 133 units.",
    /* jaguar-xk8 */
    "da77f6d0": "The large GT coupé that relaunched Jaguar, the brand's first V8. The supercharged XKR appears in the James Bond film “Die Another Day”. Elegant lines inherited from the E-Type, a hushed British grand tourer. Figures for the XK8 4.0 coupé (294 PS); it previously carried those of the supercharged XKR 4.2.",
    "8d2098be": "Jaguar's first V8.",
    "fe567d2b": "Supercharged version.",
    "35654426": "Displacement increased to 4.2 litres.",
    /* tvr-griffith */
    "9818c37b": "A brutal bombshell: a big V8 in a light roadster, with no electronic aids at all (no ABS, no traction control), not even exterior door handles (a hidden button). Reputed to be treacherous and wild, the very essence of TVR.",
    "0fdafd3f": "About 1,060 kg. No ABS, no airbags, no traction control: TVR doctrine.",
    "40d9dff7": "Invisible door handles, opened by a button hidden under the mirror.",
    /* morgan-3wheeler */
    "604b1649": "Three wheels, a big motorcycle V-twin exposed at the front, a driving position like a Second World War fighter plane. Registered as a motorcycle in some countries. A raw and unique driving experience, out of time.",
    "55ee2375": "The return of a formula Morgan built from 1910 to 1952: two wheels at the front, one at the rear, and an exposed V-twin in front of the radiator.",
    "630b10f2": "The American V-twin gives way to a Ford three-cylinder, to meet emissions standards.",
    /* donkervoort-d8 */
    "730c2155": "The extreme Dutch interpretation of the Lotus Seven: Audi's turbocharged five-cylinder in under 700 kg. Able to pull more than 2 g in corners, a record for a road car. Hand-built, with no aids at all. Figures for the 2013 D8 GTO (340 PS, 450 Nm); the entry previously carried those of the GTO-JD70 (415 PS).",
    "50ba3350": "The Audi RS3's five-cylinder in a carbon Dutch Seven weighing under 700 kg. The D8 line dates back to 1993, with Ford and then Audi 1.8 turbo engines.",
    "bbef2318": "680 kg and 2 g of claimed lateral acceleration — a first for a road car. Named for Joop Donkervoort's 70th birthday. The F22 that succeeds it has its own entry.",
    /* subaru-svx */
    "f8466b53": "A large coupé with futuristic styling by Giugiaro, with its famous “window within a window” (double-cut side glass, inspired by aircraft). Subaru's only flat-6 in a coupé. A bold and little-known upmarket gamble.",
    "3c15a717": "Styled by Giugiaro. Automatic only. Nearly 25,000 units.",
    /* lexus-ls400 */
    "b95014bf": "The saloon that created Lexus and made Mercedes and BMW tremble: unprecedented refinement, quietness and reliability, for much less money. An obsessive technical demonstration (engineers lived in the United States to study the market). A turning point in the history of automotive luxury. Figures for the European version (245 PS DIN, 350 Nm); the entry previously mixed a power figure with no reference and the American torque.",
    "de474290": "Project F1: a billion dollars invested to beat Mercedes. The legendary advert with champagne glasses stacked on the bonnet.",
    /* nissan-pulsar-gtir */
    "b317622a": "A compact turned into a Group A rally weapon: the SR20DET turbo and ATTESA all-wheel drive in a small body, with a huge bonnet air intake. Nicknamed “Baby Godzilla”. Rare and sought after.",
    "08de724b": "ATTESA all-wheel drive, Group A homologation.",
    /* audi-r10-tdi */
    "d842559e": "The first diesel-engined car to win the Le Mans 24 Hours (2006), a revolution. Its racing V12 turbodiesel, almost silent but with colossal torque, launched Audi's diesel dominance in endurance racing for a decade.",
    "867aafcd": "The first diesel to win the Le Mans 24 Hours, in 2006. So quiet that marshals could not hear it coming.",
    /* bmw-635csi */
    "8f3ab561": "BMW's large coupé of the 70s and 80s, with timeless lines by Paul Bracq. The M635CSi (M6) version got the M1's six-cylinder. An elegant and sporty GT, dominant in the European Touring Car Championship (ETCC). Figures for the 635 CSi (M30 3.4, 218 PS); it previously carried those of the M635CSi (286 PS).",
    "8e8fbb5c": "The “shark”, with its forward-leaning grille. The body was first assembled at Karmann.",
    "80a5ee51": "86,216 E24s in total. The 635 CSi wins the European Touring Car Championship.",
    /* smart-roadster */
    "0488efc9": "A tiny mid-engined, rear-wheel-drive roadster weighing under 800 kg. A playful toy close to the ground, go-kart style, sadly hampered by its slow automated gearbox and leaks. It has become a cult car for its unique and rare concept.",
    "3a04ff57": "Rear-wheel drive, under 800 kg.",
    "6e6240b1": "43,091 smart roadsters in total.",
    /* wiesmann-mf3 */
    "4e3d7f7b": "A hand-built German neo-retro roadster, with a gecko logo (the lizard that “sticks” to the road). The six-cylinder of the BMW M3 (E46) in a hand-made body with curves evoking the 50s. Tiny, exclusive production.",
    "469128fc": "Composite body, hand-assembled in Dülmen. The gecko logo says what the car promises: sticking to the road.",
    /* fiat-panda-4x4 */
    "9207a312": "The smallest 4x4 on the market at its launch, with simple mechanicals but astonishing off-road ability. A cult car among mountain lovers and shepherds in the Italian Alps. A minimalist and endearing off-road toy.",
    "c284c8d1": "The smallest 4x4 on the market at its launch. A cult car among mountain lovers.",
    /* fiat-127 */
    "97b80318": "Car of the Year 1972. A pioneer of transverse front-wheel drive in the popular segment, a layout that would become the worldwide standard for city cars. A huge commercial success in Europe, built under licence all over the world.",
    "2734a388": "Car of the Year 1972. A pioneer of transverse front-wheel drive in the popular segment.",
    /* fiat-128 */
    "3e475da3": "Car of the Year 1970. Its transverse front-wheel-drive layout with engine and gearbox side by side defined the pattern of almost every modern car. One of the most technically influential cars in history.",
    "7c919f62": "Car of the Year 1970. Its transverse front-wheel-drive layout inspired the whole industry.",
    /* fiat-ritmo */
    "cf49706d": "Its advertising showed it being assembled by robots (“Handbuilt by robots”), highlighting the automation of its production. The twin-carburettor Abarth 130 TC is the cult sporty model of the range. Sold as the Strada in America.",
    "6f0d396c": "Its advertising showed robots assembling it: “built by robots”. The Abarth 130 TC is the cult sporty model.",
    /* fiat-tipo */
    "c1eba64f": "Car of the Year 1989. A fully galvanised body against rust, a digital dashboard on some versions. The Sedicivalvole (16 valves) is the sporty one. The name was revived in 2015 on a low-cost compact.",
    "3da43679": "Car of the Year 1989. The name was revived in 2015 on a low-cost compact.",
    /* fiat-cinquecento */
    "a58c7b4e": "Built in Poland, it put post-communist Eastern Europe on wheels. The 54 PS Sporting, with an Abarth badge and a lowered chassis, is the sought-after version. A minimalist city car turned endearing youngtimer.",
    "5824ef73": "Built in Poland, it put post-communist Eastern Europe on wheels. The Sporting 1.1 is the sought-after version.",
    /* fiat-seicento */
    "41543262": "Replacement for the Cinquecento. The Schumacher Edition celebrated the world champion, then at Ferrari. The Sporting/Abarth version remains the liveliest. A popular entry-level city car from the turn of the 2000s.",
    "bea9de90": "Replacement for the Cinquecento. The Schumacher Edition celebrated the driver, then at Ferrari.",
    /* fiat-124-spider-2016 */
    "f61da4d8": "The resurrection of the 60s 124 roadster, based on the Mazda MX-5 (ND) but with a Fiat turbo engine and Italian styling. The more potent Abarth version is the most sought after. A successful marriage of Italian and Japanese. Figures for the 1.4 MultiAir 140; the Abarth gets 170 PS and 250 Nm from it, for 1,060 kg.",
    "94dc7e3d": "Built by Mazda in Hiroshima, based on the MX-5 ND.",
    "ebe650ba": "Limited-slip differential and revised suspension.",
    "d1463f29": "Built by Mazda in Hiroshima on the basis of the MX-5 ND, but with the Fiat turbo engine instead of the naturally aspirated 2.0.",
    "a3934342": "Limited-slip differential and revised suspension: 6.8 s from 0 to 100 km/h claimed.",
    /* fiat-ducato */
    "7bd5ca1a": "One of the best-selling vans in Europe, and above all the basis of the vast majority of the continent's camper vans. Born of the PSA-Fiat partnership (Sevel), twin of the Peugeot Boxer and Citroën Jumper. The van of freedom for millions of holidaymakers.",
    "f2bc1d9a": "One of the best-selling vans in Europe, basis of most of the continent's camper vans.",
    /* alfa-33 */
    "212b4c2b": "Heir to the Alfasud, it keeps its flat boxer engine, a guarantee of a low centre of gravity and a distinctive sound. The Permanent 4 all-wheel-drive version is sought after. Alfa's mechanical charm in an accessible compact.",
    "510b7b43": "Heir to the Alfasud, it keeps its boxer engine. The Permanent 4 4x4 version is sought after.",
    /* alfa-145 */
    "a257a19c": "Angular lines and a truncated tail by Fiat's Centro Stile. The Cloverleaf/QV uses the 2.0 Twin Spark, Alfa's characteristic twin-ignition engine. A compact with an assertive Latin character from the 90s.",
    "cc083482": "Angular lines by the Fiat Centro Stile. The Cloverleaf uses the 2.0 V6 from the 155.",
    /* alfa-164 */
    "b2552d05": "The upmarket saloon styled by Pininfarina, sharing its platform (Type 4) with the Fiat Croma, Lancia Thema and Saab 9000. The Busso 3.0 24v V6 is one of the most tuneful of its generation. The all-wheel-drive Q4 is rare.",
    "a4208634": "Styled by Pininfarina. The Busso 3.0 24v V6 is one of the most tuneful of its generation.",
    /* alfa-166 */
    "ce98ac9a": "Alfa Romeo's large flagship saloon, never directly replaced. The Busso V6, the swan song of this legendary engine, in a plush setting. An elegant and little-known cruiser, now rare and affordable.",
    "6a90a35f": "Alfa Romeo's flagship saloon, never directly replaced.",
    /* alfa-gt */
    "61e16076": "The coupé derived from the 156 platform, styled by Bertone, with taut lines and an elegant fastback tail. The Busso 3.2 V6, one of the most beautiful engines ever built, in its final application. A racy and accessible Italian coupé.",
    "f1a89a88": "Coupé derived from the 156 platform, styled by Bertone.",
    /* alfa-spider-916 */
    "25fb5d1d": "The wedge-shaped roadster by Pininfarina, sharing its platform with the GTV coupé. The last Spider to get the Busso V6, the brand's legendary engine. A passionate Italian convertible, star of the sunny roads of the 2000s.",
    "cef4e855": "Same platform as the GTV coupé. The last Spider with the Busso V6.",
    /* peugeot-203 */
    "c70caa4d": "The first post-war Peugeot, and the only one for eight years. Monocoque, aluminium hemispherical cylinder head, rock-solid robustness. More than half a million built. It relaunched Peugeot after the war and founded its reputation for reliability.",
    "b5c75ad8": "The first post-war Peugeot, a monocoque, built in more than half a million units.",
    /* peugeot-204 */
    "6d6ffffb": "The first front-wheel-drive Peugeot, with a transverse engine and front disc brakes, a modern touch for the brand. The best-selling car in France from 1969 to 1971. Offered as a saloon, estate, coupé and cabriolet.",
    "536a7e18": "The first front-wheel-drive Peugeot. The best-selling car in France from 1969 to 1971.",
    /* peugeot-304 */
    "a9095272": "Derived from the 204 with a lengthened Pininfarina design, notably at the rear. The livelier coupé and S cabriolet are the most sought after today. An elegant, well-conceived family car of the seventies.",
    "2f4a5bf5": "Derived from the 204 with a lengthened Pininfarina design.",
    /* peugeot-305 */
    "ea536207": "A mid-range family saloon, technical sister of the Talbot Solara in some markets. The more dynamic GT and GTX liven up the range. A discreet and robust 80s Peugeot, now almost forgotten.",
    "06f185a1": "Family saloon, sister of the Talbot Solara in some markets.",
    /* peugeot-605 */
    "ba8f2b30": "Peugeot's large upmarket saloon, technical twin of the Citroën XM, with which it shares its platform. The SV24 with its 24-valve V6 is the highest-performing. An elegant French flagship, styled with Pininfarina.",
    "f2e6d254": "Large saloon styled with Pininfarina, technical twin of the Citroën XM.",
    /* peugeot-607 */
    "38248d8a": "Peugeot's last large classic saloon before it left the segment. The 204 PS twin-turbo V6 HDi, smooth and torquey. A French official car, it frequented the palaces of the Republic without ever winning over the general public.",
    "c640e1f0": "Peugeot's last large classic saloon before it left the segment.",
    /* peugeot-806 */
    "72c709d1": "The MPV born of the joint PSA-Fiat project (the “Eurovans”), a quadruplet with the Citroën Evasion, Fiat Ulysse and Lancia Zeta, all built in the same factory. The versatile family car of the 90s for large tribes.",
    "9a460504": "MPV born of the joint PSA-Fiat project (Eurovans), with the Citroën Evasion, Fiat Ulysse and Lancia Zeta.",
    /* peugeot-1007 */
    "e03bf70a": "Its powered sliding side doors, unique on a city car, made access easier in town. A clever concept, but too much weight and too high a price made it a commercial failure. An endearing curiosity of Peugeot history.",
    "35bd6efd": "Powered sliding side doors, unique on a city car. A commercial failure.",
    /* peugeot-207 */
    "47391b52": "Peugeot's best-selling city car, replacement for the 206. The RC/GTi uses the turbocharged 1.6 THP developed with BMW, a lively sports car. The 207 also shone in rallying (Super 2000), carrying on the brand's sporting tradition. Figures for the 207 1.4 75; it previously carried those of the 175 PS 207 RC 1.6 THP.",
    "dde5d23b": "The RC/GTi uses the turbocharged 1.6 THP developed with BMW.",
    /* peugeot-j7 */
    "d4552142": "The van with its characteristic rounded styling, ubiquitous in 70s France: ambulances, fire engines, food trucks before their time. Its endearing face now makes it a prized vintage collector's item.",
    "1e22d727": "Van with characteristic rounded styling, ubiquitous in 70s France.",
    /* citroen-ami6 */
    "57fef736": "Its reverse-raked (Z-shaped) rear window, one of the boldest styling choices of its time, was meant to keep the glass clean in the rain. On 2CV mechanicals. For a time the best-selling car in France, a styling UFO.",
    "cdd4a8f2": "Its reverse-raked rear window is one of the boldest styling choices of its time.",
    /* citroen-dyane */
    "11fa696f": "Designed to replace the 2CV with more modern styling and a hatchback, it never really took its place in the public's heart. The Méhari derives from it. A more civilised but less charismatic version of the “Deuche”.",
    "09d1f8e2": "Derived from the 2CV, designed to succeed it — it never really replaced it in the public's heart.",
    /* citroen-visa */
    "bf513911": "From the 2CV twin to 4 cylinders, it covered a wide range. The GTI uses the 1.6 engine from the 205 GTI, and the rare Visa Chrono/Mille Pistes rally cars are highly valued. Its futuristic “PRN” control satellite made a lasting impression.",
    "ad6530e7": "The Visa GTI uses the 1.6 engine from the Peugeot 205 GTI.",
    /* citroen-xsara-picasso */
    "88cc6d32": "One of the best-selling compact MPVs of its decade in France, famous for its advertisement with painting robots. Roominess and modularity as expected. The “Picasso” name used under licence from the painter's heirs.",
    "a57111a6": "Car of the Year... it did not win, but was one of the best-selling compact MPVs of its decade in France.",
    /* citroen-c15 */
    "e1fd1961": "The indestructible van of French tradespeople and farmers, derived from the Visa, kept in production for more than twenty years almost unchanged. Its robustness and simplicity made it a legendary working companion in the countryside.",
    "e83e0f69": "Derived from the Visa, kept in production for twenty years for tradespeople.",
    /* dacia-logan */
    "42ae3b60": "The car that created the modern budget segment in Europe: designed on a tight budget with proven Renault mechanicals. A phenomenal commercial success that saved Dacia and inspired the whole industry in the entry-level market. Figures for the Logan III ECO-G 100, petrol and LPG.",
    "8c6bbb2a": "Designed on a tight budget, it created the budget segment in Europe.",
    /* nissan-cube */
    "a0a4f2e3": "Unapologetically boxy styling, with an asymmetric wraparound rear window (the rear glass extends on one side only). A cult urban design object in Japan, the opposite of conventional sleek lines.",
    "2f647bc1": "Unapologetically boxy styling, asymmetric wraparound rear window. A cult car in Japan.",
    /* mitsubishi-delica */
    "124ff640": "A four-wheel-drive van with high ground clearance, capable of off-road feats worthy of a 4x4. A cult vehicle among adventure and “van life” fans worldwide, imported en masse from Japan. The only truly off-road van.",
    "a5826934": "Off-road four-wheel-drive van, a cult vehicle among adventure and van life fans.",
    /* mercedes-unimog */
    "526c6960": "The most extreme off-road utility vehicle: able to drive on dizzying slopes and terrain inaccessible to any other truck, thanks to its portal axles and locking differentials. Firefighters, armies, expeditions: the ultimate tool.",
    "8353d779": "Extreme off-road utility vehicle, able to drive on slopes and terrain inaccessible to any other truck.",
    /* audi-a2 */
    "9b58d19e": "An all-aluminium body (ASF structure), the only one in this segment, for featherweight mass. The 3L version officially used 3 litres per 100 km, a record at the time. Ahead of its time, it was a commercial failure that became a cult car.",
    "b037eb33": "All-aluminium body. The 3L version officially used 3 litres per 100 km — a record at the time.",
    /* bmw-z1 */
    "ae3f8cdb": "Doors that slide vertically down into the sills instead of opening, allowing you to drive with the doors open. A BMW technology laboratory (the multi-link rear axle was born on it). 8,000 units, a sought-after rarity.",
    "8a5aa63d": "Doors sliding into the sills, plastic body panels. 8,000 units.",
    /* bmw-x1 */
    "e6fc52c6": "BMW's smallest SUV. The first generation (E84) was still rear-wheel drive and available with 6 cylinders. The latest (U11) is offered in a 100% electric version (iX1). The sporty M35i exceeds 300 PS. Figures for the X1 U11 sDrive18i; it previously mixed the figures of several versions.",
    "48527aa9": "The first generation, rear-wheel drive, even came with 6 cylinders in the X1 35i.",
    "0511ee33": "Switch to front-wheel drive and the UKL platform.",
    "8ab57c6f": "The first generation offered in a 100% electric version, the iX1.",
    "ebbd8791": "The B38 three-cylinder, shared with the Mini.",
    "fbdb2711": "The B47 four-cylinder diesel.",
    /* facel-vega-facel2 */
    "902e8ba4": "The last and most accomplished of the large Facel Vegas, the ultimate French post-war luxury car before the brand disappeared. A big American V8 in an elegant and racy body. The GT of celebrities and crowned heads of the time.",
    "aa4fdbef": "Successor to the HK500, lower and more angular. Pont-à-Mousson manual or Chrysler automatic gearbox. About 180 units, 26 of them right-hand drive, before Facel went bankrupt in 1964.",
    /* vw-new-beetle */
    "0fdb5d10": "The modern reinterpretation of the Beetle, based on the Golf. The bud vase on the dashboard was a brilliant nostalgic nod. The R-Line/Turbo version added a sporty touch to this object of nostalgia.",
    "5dd455f4": "Modern reinterpretation of the Beetle, with a bud vase on the dashboard as a nod to the past.",
    /* vw-golf-country */
    "48927d62": "A raised Golf Mk2 with all-wheel drive, a bull bar and a spare wheel on the tailgate: the ancestor of the crossover, thirty years before the fashion. Built in small numbers, it is now a highly valued rarity.",
    "6a4d5fed": "Golf syncros raised and converted by Steyr-Daimler-Puch in Graz. 7,735 units.",
    /* citroen-zx */
    "6eb55a17": "The compact with the self-steering rear axle, offering acclaimed roadholding. The 16V version is an underrated sports car. As for the ZX Rallye-Raid, it dominated the Paris-Dakar in the early 90s with Vatanen and Lartigue. Figures for the ZX 1.4 (1991); the ZX 16V and Volcane have their own entries.",
    "e20510c5": "The self-steering rear axle, inherited from the 306: the best chassis in the segment at its launch.",
    "2e00017d": "The ZX 16V, an underrated hot hatch with a very good chassis.",
    /* citroen-c5 */
    "61620d2a": "One of the last Citroëns with hydraulic suspension (Hydractive III), carrying on the brand's magic comfort. The quintessential French family saloon of the 2000s. The twin-turbo V6 HDi at the top of the range. Figures for the C5 II 2.0 HDi (2008).",
    "42fdb72d": "The last Citroëns with Hydractive III+ hydropneumatic suspension.",
    "6882b00f": "Suspension with progressive hydraulic cushions, an avowed heir to the hydropneumatic system.",
    /* opel-ascona */
    "299fb924": "Opel's family saloon, whose 400 rally version won the 1982 World Rally Championship with Walter Röhrl, the last rear-wheel-drive car to take that title before the era of the Group B turbo 4x4s. Figures for the Ascona B 2.0 S: the 400 (2.4 16-valve, 144 PS) was only a homologation series.",
    "c6b7584a": "The Ascona 400 won the 1982 World Rally Championship with Walter Röhrl.",
    /* opel-tigra */
    "ee0311f0": "A small coupé with taut styling (A), then a coupé-cabriolet with a retractable hard top (B), based on the Corsa. An accessible fashion item, betting on design rather than performance. The pleasure of a coupé at a low price.",
    "716d2a7b": "Small coupé (A) then a coupé-cabriolet with a hard top (B), based on the Corsa.",
    /* renault-safrane */
    "44496add": "Renault's top of the range in the 90s. The ultra-rare Biturbo, developed by the German engine specialist Hartge, with all-wheel drive and over 260 PS, was a confidential and exclusive saloon. A French official car of the time.",
    "133b1614": "The Biturbo Baccara, developed by Hartge, exceeds 260 PS — rare and confidential.",
    /* koenigsegg-one1 */
    "47f83b18": "Its name comes from its power-to-weight ratio of 1:1 (one horsepower per kilo), a world first for a road-legal car. Seven units. A giant active wing, prototype aerodynamics. The “megacar” according to Koenigsegg.",
    "06457307": "One horsepower per kilo. 6 production units and one prototype.",
    /* pegaso-z102 */
    "2f337b51": "The Spanish supercar of the 50s, built by a truck maker (ENASA). Technically advanced (four-camshaft V8, transaxle gearbox), it rivalled Ferrari. Bespoke bodies (Touring, Saoutchik). About a hundred units, extremely rare. Figures for the 2.8 L Touring; the supercharged 3.2 and 4.5 versions went much higher.",
    "7e27e6be": "Built by the Spanish truck maker ENASA, under the direction of Wifredo Ricart, a former Alfa Romeo engineer. 84 units, bodied by Touring or Saoutchik.",
    /* lada-niva */
    "aca60dc6": "One of the first monocoque 4x4s with permanent all-wheel drive, ahead of its time in 1977. Indestructible and simple, it conquered countryside all over the world, from Siberia to the Alps. Built almost unchanged for nearly 50 years.",
    "587cfc42": "The first 4x4 with a monocoque body and independent front suspension. Almost unchanged for forty-five years.",
    /* tatra-t87 */
    "eaab76de": "A revolutionary aerodynamic saloon (Cd 0.36 in 1936!), with a dorsal fin and a rear-mounted air-cooled V8. Its concepts influenced the Beetle. Reputed to be dangerous at high speed, it is said to have killed many Nazi officers.",
    "f72d3445": "Cd 0.36 in 1936. A dorsal fin for stability. Its treacherous straight-line stability killed so many German officers that it was nicknamed the Czech secret weapon.",
    /* daf-33 */
    "19c82d25": "The first production car with a continuously variable automatic transmission (CVT), the belt-driven “Variomatic”. An amusing quirk: it could go as fast in reverse as forwards, which led to reverse hill-climb races.",
    "6dceecb6": "Belt-driven Variomatic continuously variable transmission: the car goes as fast backwards as forwards. 131,621 units.",
    /* mclaren-f1-gtr */
    "5b477d9e": "The racing version of the F1, which won the 1995 Le Mans 24 Hours on its first attempt, a feat for a car designed primarily for the road. It finished 1st, 3rd, 4th, 5th and 13th. A feat that remains unique.",
    "175240f1": "Won Le Mans in 1995 on its first attempt, in the rain, against the prototypes. Four F1 GTRs in the top five.",
    "da609376": "Lengthened and lightened body for 1997. Ten units.",
    /* matra-ms670 */
    "16a1f2b4": "Three-time winner of the Le Mans 24 Hours (1972, 1973, 1974) with its screaming V12, one of the most beautiful sounds in motorsport history. The crowning achievement of the racing programme of Matra, a French maker of aircraft and missiles.",
    "207df09e": "Three consecutive Le Mans wins, 1972 to 1974. The most famous V12 scream in French motoring.",
    /* alpine-a442 */
    "63d6ebfe": "Alpine-Renault's victory at the 1978 Le Mans 24 Hours, the first for a French manufacturer since Matra. The turbo V6 that foreshadowed Renault's dominance in Formula 1. Closed “bubble” cockpit for aerodynamics.",
    "2181900b": "A Le Mans win in 1978, a national goal set by Renault. A polycarbonate bubble added for top speed.",
    /* peugeot-405-t16-pp */
    "d9721717": "The beast of the Pikes Peak hill climb, victorious with Ari Vatanen in 1988. The film “Climb Dance” showing it in action, wheels at the edge of the void, is one of the most famous in motorsport. A mid-mounted engine hidden under a 405 silhouette.",
    "a763dec5": "Ari Vatanen's victory in 1988, immortalised by the film Climb Dance. Hill record in 1989 with Robby Unser.",
    /* peugeot-205-rallye */
    "1a5aba5b": "The lightened, stripped-down version of the 205 GTI, designed for competition: under 800 kg, no frills, a lively little twin-carburettor 1.3. Considered by many to be the purest 205 to drive. A much sought-after youngtimer.",
    "719e104a": "Stripped out for competition: under 800 kg.",
    /* peugeot-106-rallye */
    "cb2d79fa": "In the line of the 205 Rallye: a stripped-out, light 106, with no power steering or superfluous equipment, for raw driving pleasure. A lively little high-revving engine. The cult entry-level sports car for starting out in competition. Figures for the phase 1 (1.3, 1993-1996); the phase 2 with the 103 PS 1.6 engine appears in the selector. The entry previously mixed the power of one with the weight of the other.",
    "ff9e1783": "Specific engine, revving to over 7,000 rpm.",
    "f8cbc9d7": "The 1.3 gives way to the range's 1.6, torquier but less peaky.",
    "fe625ff6": "Homologation version for the 1,300 cm³ rally class: no power steering, no electric windows, no central locking — 825 kg, rev limiter at 7,200 rpm.",
    "864b000b": "The 1.6 8-valve (TU5J2) replaces the 1.3: more torque, peak power reached 1,000 rpm lower.",
    /* peugeot-406-coupe */
    "e4dd0a5f": "Often cited as one of the most beautiful French coupés ever built, styled and assembled by Pininfarina in Italy. Timeless lines that have not aged a day. The V6 has a hushed sound worthy of a GT.",
    "872494a8": "Styled and assembled at Pininfarina, in Turin.",
    "d1574ac6": "The 406 coupé, styled by Pininfarina, often cited among the most beautiful French coupés.",
    "1ef3d280": "The 24-valve V6: the version collectors look for.",
    "176836e2": "The entry level — the same body styled and assembled by Pininfarina as the V6s.",
    "ade2b1d5": "Arrived with the 2003 facelift to replace the 2.0 as the top 4-cylinder.",
    "5b5fa3d1": "The ES9 V6, shared with the 607 and the Citroën C5 — 235 km/h, the fastest 406.",
    "5e31f724": "The coupé's only diesel, a late arrival — HDi common rail, 6-speed gearbox as standard.",
    /* peugeot-504-coupe */
    "664a2345": "The pinnacle of Peugeot refinement of the time, styled by Pininfarina. The 504 coupé and cabriolet are elegant classics, powered by the PRV (Peugeot-Renault-Volvo) V6 in their final versions. Grand touring, French-style. Figures for the V6 Ti with K-Jetronic injection (1977, published torque 22.2 mkgf).",
    "c2b6f28e": "Coupé and cabriolet styled by Pininfarina, the pinnacle of Peugeot refinement of the time.",
    "44a31c2b": "The engine of the coupé/cabriolet launch in 1969 — the 1.8s are now the most sought-after 4-cylinders.",
    "64edaa6f": "Replaced the 1.8 in October 1970; 3-speed automatic gearbox available as an option.",
    "6c0ff849": "The carburettor PRV V6, born of the Peugeot-Renault-Volvo alliance — only 974 cabriolets built.",
    "b3ba57ef": "Bosch K-Jetronic injection in 1977, a 5-speed gearbox exclusive to this model — fewer than 1,800 coupés built, Pininfarina body.",
    /* renault-25 */
    "698591c2": "Renault's top of the range in the 80s, with flowing lines by Gandini and Opron. The luxurious V6 Turbo Baccara was the ceremonial version, François Mitterrand's presidential car. A dashboard with speech synthesis, an incredible modernity.",
    "2787aeee": "A dashboard with speech synthesis. François Mitterrand's presidential saloon.",
    "ed310626": "The most powerful of the large Renaults of the time.",
    /* renault-19-16s */
    "b9169398": "The hot version of the R19, with a 1.8 sixteen-valve engine. Reputed to be robust and reliable, with an effective chassis. An accessible and underrated 90s GTI, now increasingly rare and appreciated by youngtimer fans.",
    "a040c8b1": "Three, four (Chamade) and five doors, and a cabriolet built by Karmann from 1991.",
    "18afd04a": "Facelift, catalytic converter now fitted across the range.",
    /* tesla-model-x */
    "f1ce5c2d": "The double-hinged “Falcon Wing” rear doors, spectacular but complex. The three-motor Plaid version does 0-100 in under 2.6 seconds despite its 2.4 tonnes: the fastest family SUV in the world at its launch.",
    "83d26707": "Double-hinged “Falcon Wing” rear doors.",
    "336784b3": "Three motors for the Plaid. A yoke-shaped steering wheel.",
    /* panoz-esperante */
    "113848a2": "A hand-built American roadster with a Ford V8 and an aluminium chassis, built in Georgia. Panoz distinguished itself in endurance racing at Le Mans. A confidential and endearing old-school GT, built in very small numbers.",
    "0cb85a4d": "Aluminium chassis, assembled in Georgia. The supercharged GTLM is the most powerful.",
    /* suzuki-alto-works */
    "7a7c59c9": "The quintessential sporty kei car: under 700 kg, a small turbo capped at 64 PS by Japanese law, but a delightful power-to-weight ratio. A miniature bombshell much prized in Japan, barely bigger than a toy.",
    "6f193482": "The first Works, with optional all-wheel drive. It single-handedly set the 64 PS ceiling that every Japanese maker would impose on itself for kei cars.",
    "f48c860c": "The most sought after. The name would return in 2015 on the Alto HA36S.",
    /* nissan-pao */
    "337aa9a9": "A city car with unapologetic retro charm, with exposed door hinges and 50s-style handles. Sold in a limited series by reservation, sold out in a few months. One of Nissan's cult “Pike cars”, along with the Figaro and the Be-1.",
    "831026ad": "Based on the K10 Micra. Orders open for only three months: 51,657 reservations.",
    /* toyota-sera */
    "8c10fad7": "A small city car with spectacular glazed butterfly doors and a huge glass area. Gordon Murray acknowledged that it inspired the McLaren F1's doors. Sold only on the Japanese market, an accessible design UFO.",
    "d495fc54": "Japan only. Glazed butterfly doors reaching into the roof.",
    /* renault-vel-satis */
    "126fff8b": "Renault's bold attempt at the top end of the market: a tall, unconventional saloon, betting on comfort and originality rather than German codes. Jacques Chirac's presidential car. A commercial failure turned cult car.",
    "a7a79d4c": "The 3.5 V6 comes from Nissan. 62,201 left-hand-drive units.",
    /* citroen-ax-gt */
    "b0ed6bb7": "About 720 kg: “it used less fuel than it weighed”, said the testers. An excellent power-to-weight ratio thanks to extreme lightness. The popular sports car of the 80s, now rare because few have survived.",
    "8bd4cb4f": "About 720 kg. Succeeded by the 100 PS fuel-injected AX GTi.",
    /* citroen-xantia-activa */
    "3ee330db": "For more than twenty years it held the record in the moose test (high-speed avoidance), at 85 km/h, ahead of every supercar: its active hydraulic anti-roll system keeps it perfectly flat in corners. A little-known French technical masterpiece.",
    "a17452b1": "Active hydraulic anti-roll bars: the body stays flat in corners.",
    "0b8010bc": "85 km/h in the moose test, a record held for more than twenty years.",
    "398763a7": "Activa suspension with active roll correction — the Xantia that never leans, even in tight corners.",
    "5640dfec": "Same Activa chassis as the V6, for a completely different running budget.",
    /* citroen-c4-cactus */
    "71158711": "The “Airbump” panels on the doors, polyurethane air cushions protecting against parking knocks, are its unique visual signature. A return to the simplicity and lightness dear to the Citroën spirit, with uninhibited styling.",
    "abf80252": "The “Airbump” panels on the doors, protective air cushions, are its visual signature.",
    /* vw-id-buzz */
    "d645c072": "The modern, electric reinterpretation of the legendary Kombi, on the MEB platform. Two-tone paint, smiling face, convivial spirit. An object of unashamed nostalgia, bringing the hippie van into the battery era. World Car of the Year 2023.",
    "03373f6a": "Electric reinterpretation of the Kombi.",
    "1f0088dd": "Seven-seat version with a longer wheelbase.",
    /* mg-cyberster */
    "452f9149": "The return of the sports roadster at MG (a British brand owned by China's SAIC), but electric. Scissor doors, two seats, over 500 PS. A bold gamble that revives the spirit of the MG roadsters of old in the modern era.",
    "0e560882": "Powered scissor doors.",
    "a48ac01a": "The first MG roadster since the TF.",
    /* genesis-gv60 */
    "baa953b6": "The first dedicated electric car from Genesis (Hyundai's premium brand), on the 800 V E-GMP platform shared with the Ioniq 5. The “Crystal Sphere”, a crystal ball that rotates to reveal the gear selector at start-up. Korean luxury in the electric era.",
    "f79e6b2f": "The first Genesis designed as an electric car from the outset. A temporary 10-second boost.",
    /* peugeot-405-mi16 */
    "e0ada2e7": "The 405 family saloon (Car of the Year 1988) woken up by a 1.9 16-valve engine. A discreet and effective sports saloon with an acclaimed chassis. As for the rally-raid T16, it won the Paris-Dakar and climbed Pikes Peak (dedicated entry).",
    "66c7a677": "The 205 GTI's engine topped with a sixteen-valve cylinder head. An all-wheel-drive version, the Mi16 x4, disappeared with phase 1.",
    "ccb504f4": "Displacement increased to 2 litres, but a catalytic converter is now mandatory: five horsepower less.",
    /* dacia-spring */
    "ba44acd3": "One of the cheapest new electric cars in Europe, applying Dacia's low-cost recipe to urban electric mobility. Light and minimalist, it makes electric cars affordable where others aim for the top end.",
    "eec200c0": "The cheapest electric car on the European market. Under 1,000 kg.",
    /* ford-fiesta-st */
    "690bd552": "One of the most acclaimed small sports cars of the decade. The last generation, with a turbocharged three-cylinder and cylinder deactivation, offered a playful chassis and a limited-slip differential. The quintessential affordable and endearing GTI.",
    "a867798e": "The first modern Fiesta ST, naturally aspirated, before the turbo three-cylinder era.",
    "0bf27ba5": "A chassis praised by all: the deliberately soft rear axle lets it lift a wheel.",
    "b255b6fe": "Limited series, matt Storm grey.",
    "7dda00bf": "One cylinder deactivated at part load. The last Fiesta: production ended in 2023.",
    /* gmc-syclone */
    "4a57609a": "A pick-up that accelerated faster than a Ferrari 348 in 1991: a magazine proved it, to general amazement. Turbo V6, all-wheel drive, on a utility base. The ultimate sleeper, built for a single year in small numbers.",
    "284b8094": "A pick-up that beat a Ferrari 348 over a standing 400 m. 2,995 units.",
    /* hennessey-venom-gt */
    "f1e1d654": "Based on a lengthened Lotus Exige, it reached 435 km/h in 2014, for a time the fastest car in the world (record not ratified for lack of a second run). The Texan tuner Hennessey in its most extreme form. 1,244 bhp for 1,244 kg, i.e. 1,261 PS.",
    "44db038c": "1,244 bhp. 435 km/h in 2014 at the Kennedy Space Center.",
    "55d8804a": "1,451 hp for the 2016 model year. A Final Edition closes the series: twelve Venom GTs built, not counting the prototype.",
    /* shelby-daytona-coupe */
    "d4db4df2": "Designed to beat Ferrari in the GT world championship, which it did in 1965, giving America its first world title. Six units. Its aerodynamic “Kamm tail” shape was defined without a wind tunnel, by intuition, by Peter Brock.",
    "b085469d": "Six units. The first GT world title won by an American manufacturer, in 1965, against Ferrari.",
    /* honda-city-turbo2 */
    "0d5ee86d": "The “Bulldog”: a stocky and playful turbocharged city car, sold with a folding scooter (the Motocompo) stowed in its boot for the last mile. A brilliant 80s concept. A turbo in a tiny car, long before it was fashionable.",
    "b9ccee2e": "Widened tracks and wings. The Motocompo folding scooter fitted in the boot.",
    /* nissan-hakosuka */
    "cca78db8": "The very first Skyline GT-R, nicknamed “Hakosuka” (box Skyline). An S20 twin-camshaft engine derived from racing. Almost unbeaten in Japanese touring-car racing, it founded the GT-R legend. Extremely highly valued today.",
    "2d8382a9": "Engine derived from the Prince R380 racing prototype. “Hakosuka”: the “box Skyline”. About 832 units.",
    "b1ab04c6": "Shortened wheelbase. More than 50 race wins in Japan. About 1,197 units.",
    /* nissan-stagea-260rs */
    "1ee70ac4": "The family estate fitted with the RB26DETT engine and drivetrain of the R33 Skyline GT-R: the only “GT-R estate” in history, developed by Autech. The quintessential JDM sleeper, able to carry the family at crazy speeds.",
    "2310da9b": "Engine, gearbox and ATTESA all-wheel drive from the R33 Skyline GT-R, fitted by Autech. 1,734 units.",
    /* toyota-soarer */
    "d7e38ca5": "The large Japanese luxury coupé, sold as the Lexus SC in the United States. The versions with the 1JZ turbo engine (cousin of the Supra's 2JZ) are prized tuning bases. A touchscreen on board as early as 1985, an incredible technological lead.",
    "47927074": "Japanese luxury coupé with pioneering electronic instrumentation.",
    "a6119016": "The rare Aerocabin with a retractable hard top, 500 units.",
    "fd402111": "Sold as the Lexus SC outside Japan. The twin-turbo 1JZ is capped at 280 PS by the Japanese manufacturers' agreement.",
    "54744b5b": "Convertible with a retractable hard top, twin of the Lexus SC 430.",
    /* isuzu-vehicross */
    "ea182dcd": "An SUV with spaceship styling, which went from concept car to production almost intact, a rarity. Built in small numbers with ceramic tooling designed for low volumes. A cult object for its radical styling and its improbability.",
    "4ae3efd4": "Went from the 1993 concept car to production almost unaltered. Raw plastic lower body panels.",
    /* bmw-m3-touring */
    "b4a02826": "The very first M3 estate in history, awaited for 35 years by fans (an E46 M3 Touring prototype had been built but never sold). The family car and track beast combination in its most accomplished form.",
    "7d8a6ca5": "The first production M3 estate, with M xDrive all-wheel drive.",
    "08292426": "Higher boost pressure.",
    /* volvo-v70r */
    "4687cb7c": "Volvo's reassuring and discreet estate, but with a 300 PS turbocharged five-cylinder and all-wheel drive. The wolf disguised as a Swedish family lamb, able to surprise many sports cars while carrying the dog and the suitcases.",
    "c3647f07": "Three-mode Four-C dampers. The Swedish estate that kept up with M3s on the motorway.",
    /* renault-21-turbo */
    "01201580": "The French family saloon turned into a missile: 227 km/h, one of the fastest front-wheel-drive cars of its time. The all-wheel-drive Quadra improves traction. An 80s French sleeper, now rare and sought after.",
    "2d187db8": "227 km/h: it hunted BMWs on the German autobahn.",
    "d0cb0f5c": "Ultra-rare, and the only one truly usable on wet roads.",
    /* renault-12-gordini */
    "f0a775f4": "The R12 family saloon woken up by Amédée Gordini: a tuned engine, a 5-speed gearbox, twin long-range headlights. French blue with white stripes. A popular sports car of the seventies, prized in rallying and now a valued youngtimer.",
    "05ce9931": "Blue livery with double white stripes, to replace the R8 Gordini in one-make cups. 5,188 units.",
    /* lancia-aurelia */
    "7f9a1d07": "The first production V6 in motoring history. A transaxle gearbox for balance. Considered the first true Gran Turismo coupé. Partly styled by a young Pininfarina. A masterpiece of post-war Italian engineering.",
    "f21d1d5f": "The world's first production V6, and one of the first “Gran Turismo” coupés.",
    "2b92c4ac": "De Dion rear axle. 3,871 B20s in total.",
    /* fiat-600 */
    "841d68f7": "The car that put post-war Italy on wheels, even before the 500. Rear engine, four real seats. The derived Multipla is the ancestor of the MPV. Built under licence all over the world (including the Seat 600 in Spain).",
    "f9b3d445": "Designed by Dante Giacosa. The 1956 Multipla seats six people in 3.5 metres.",
    "d0e9bbfd": "Nearly 2.7 million units in Turin. Built under licence in Spain by Seat, where it put the whole country on wheels.",
    /* fiat-131-abarth */
    "879cf09d": "The racing version of the sensible 131 saloon, developed by Abarth for rallying: three world manufacturers' titles (1977, 1978, 1980). Widened plastic wings, a 16-valve engine. The family saloon turned world champion.",
    "23125d04": "400 road cars to homologate the Group 4 rally car. Independent rear suspension and polyester wings on a family saloon. World Rally Champion in 1977, 1978 and 1980.",
    /* bmw-507 */
    "b1a88519": "The roadster that almost sank BMW because it was so expensive to build (only 252 units), but whose beauty saved the brand's image. Elvis Presley owned one. Its lines directly inspired the Z8 of the 2000s.",
    "7e7c4290": "Styled by Albrecht von Goertz, intended for the American market in thousands of units. Too expensive: 252 built, and losses that almost sank BMW. Elvis Presley owned one.",
    /* bmw-isetta */
    "3de2c30d": "The “bubble”: a single door at the front, with the steering wheel swinging out with the door. An Italian licence (Iso) that saved BMW from post-war bankruptcy by putting Germany on wheels at low cost. The improbable ancestor of the brand of the M cars.",
    "a4859105": "An Italian licence from Iso, with a BMW motorcycle engine. The single front door takes the steering column with it as it opens.",
    "5f9bb5f4": "161,728 BMW Isettas: the car that kept BMW afloat in the 50s.",
    /* porsche-550 */
    "da32c9b2": "The first true Porsche racing car, mid-engined. Under 600 kg. James Dean died at the wheel of his, nicknamed “Little Bastard”, in 1955, adding to its legend. The four-camshaft Fuhrmann engine.",
    "1c37005f": "Nicknamed “the giant killer” for its wins over far more powerful cars. James Dean was killed at the wheel of his in 1955. 90 units.",
    /* porsche-935 */
    "f903bb8d": "The Group 5 monster, whose long flat tail earned it the nickname “Moby Dick”. Derived from the 911, but unrecognisable. Winner at Le Mans in 1979 (customer version). The peak of the 70s turbo racing 911.",
    "de16966f": "World Championship of Makes winner four years in a row. Overall victory at Le Mans in 1979 — for a GT-class car.",
    "442c3a69": "Long tail and lowered floor, exploiting every loophole in the rules. 366 km/h on the Hunaudières straight.",
    /* vw-karmann-ghia */
    "8587f4a6": "“The Beetle in evening dress”: the Beetle's popular mechanicals under an elegant body styled by the Italian coachbuilder Ghia and assembled by Germany's Karmann. An accessible dream coupé, half German, half Italian.",
    "0cacaec2": "Italian design by Ghia, body welded and hand-finished by Karmann in Osnabrück, Beetle mechanicals.",
    "4fb8c9bd": "Based on the VW Type 3, more angular and much rarer.",
    /* vw-phaeton */
    "66c2f166": "Ferdinand Piëch's crazy attempt to establish VW in the absolute luxury segment, with an insane specification (cruising at 300 km/h at 50°C with 22°C inside). Technically a Bentley Continental. A resounding commercial failure, now a cult car. Figures for the Phaeton V6 TDI 3.0, the most common; it previously carried those of the W12, the top of the range.",
    "869276e5": "Ordered by Ferdinand Piëch to prove that VW could build a limousine: a specification of 300 km/h sustained at 50 °C outside with 22 °C inside. Assembled in Dresden's “Transparent Factory”, only 84,253 units.",
    /* opel-gt-classic */
    "4da35ce6": "“The poor man's Corvette”: a small coupé with styling inspired by the C3 Corvette, with manually rotating headlights. A surprising aesthetic success for Opel, built on Kadett mechanicals. Now a prized youngtimer. Figures for the GT 1900 to the DIN standard (90 PS, 149 Nm); the entry's 102 PS was an SAE figure without the matching torque.",
    "37a2a7d7": "“Nur fliegen ist schöner” — only flying is more beautiful. Body built in France by Brissonneau & Lotz, then Chausson.",
    "6fd68aac": "Headlights flipped up by a mechanical lever on the console. 103,463 Opel GTs in total.",
    /* opel-lotus-omega */
    "8edd4440": "An Opel family saloon turned by Lotus into a 283 km/h missile, the fastest saloon in the world in 1990. It sparked a parliamentary debate in the United Kingdom about “too fast” cars. Sold as the Vauxhall Lotus Carlton. The ultimate sleeper.",
    "1d1a8329": "283 km/h: the fastest production saloon in the world in 1990. Its existence was debated in the British Parliament, as the police could not catch it. 950 units.",
    /* ferrari-308 */
    "7338fffa": "The Ferrari from “Magnum” (Tom Selleck's red GTS), which made millions of viewers dream. The first mass-produced V8 Ferrari. The early “vetroresina” (glass-fibre body) cars are the most sought after.",
    "0f218ff1": "Glass-fibre body, the only production Ferrari built that way. 712 or 808 units depending on the source.",
    "cb6ff99a": "Steel body. The GTS with a removable roof arrived in 1977.",
    "800f1ab8": "Fuel injection cleans up emissions, at the cost of forty horsepower.",
    "e9cb505f": "The four-valve cylinder heads give back some of the lost power.",
    /* lambo-jalpa */
    "8915b2fa": "The “entry-level” Lamborghini of the 80s, with a V8 rather than a V12, and a targa top. It appears in “Rocky IV”. Built in small numbers during the brand's difficult years, it is now an affordable and rare classic Lamborghini.",
    "5d6cdf5d": "The “little” Lamborghini, with a targa top, born during the brand's takeover by the Mimran brothers. 410 units.",
    /* maserati-biturbo */
    "67098067": "The Maserati of democratisation: the world's first production car with a twin-turbo engine. Designed to sell in volume and save the brand, it sadly tarnished its reputation with temperamental reliability. A sumptuous leather and burr-walnut interior.",
    "d23c3e10": "The first engine with two turbochargers fitted to a production car. A Maserati sold at the price of a BMW 3 Series: the gamble that saved the brand, and ruined its reputation for reliability.",
    "8cd84639": "About twenty variants as coupé, saloon and spider. The Karif, 221 units, is the rarest.",
    /* alfa-alfasud */
    "b7f7f372": "A compact with a boxer engine and front-wheel drive, whose roadholding was hailed as one of the best of its generation. Built in a new factory in southern Italy (hence the name). Sadly the victim of legendary corrosion, few have survived.",
    "b3e45a18": "A new factory at Pomigliano d'Arco, near Naples: hence the name. Designed by Giugiaro, with a chassis hailed as the best in its class — ruined by rust.",
    "a28a6a9d": "A derived coupé, continued under the name Alfa Romeo Sprint. In total, more than a million Alfasuds.",
    /* alfa-gtv-916 */
    "6a3c1ced": "The coupé designed by Pininfarina, with its characteristic wedge line. The Busso 3.2 V6, one of the most beautiful engines ever built, in its most accomplished form. The Spider is its open-top version.",
    "372756b5": "The GTV coupé, styled by Pininfarina, one of the most beautiful Alfas of the 90s.",
    "91302304": "A version optimised for Italian taxation, now ultra-rare.",
    "2d526c61": "Pininfarina's wedge styling and the Busso's song: the most sought-after combination.",
    "33bfc2a3": "Twin ignition per cylinder — an Alfa signature since the 1980s.",
    "9a44998a": "The Busso V6, one of the most renowned for its sound — derived from the one in the 164.",
    /* jaguar-xk120 */
    "ac1f57f1": "“120” for its top speed in mph (193 km/h), which made it the fastest production car in the world in 1948. The twin-camshaft XK engine, which would power Jaguars for decades. The glorious ancestor of the E-Type. Figures for the standard XK120 (160 bhp, 195 lb-ft); the entry previously mixed the power of the SE (180 bhp) with the torque of the standard car.",
    "a9a87f61": "Over 190 km/h in 1949: the fastest production car in the world at its launch. The first 240 or so cars have an aluminium body on an ash frame.",
    "431f1e9c": "A fixed-head coupé in 1951, a drophead in 1953. The XK engine would be built until 1992.",
    /* ford-capri */
    "283e256f": "“The car you always promised yourself”: the popular European coupé of the 70s, the Old Continent's Mustang. Formidable in touring-car racing in RS form. The name was revived on an electric SUV in 2024.",
    "ac567d3f": "“The car you always promised yourself”: the popular European coupé of the 70s.",
    /* cadillac-eldorado-59 */
    "cc7c31cc": "The most outrageous tail fins in all of motoring history, the absolute symbol of American excess at the end of the fifties. Bullet tail lights. The motorised American dream, in its most uninhibited and most chrome-laden form.",
    "ecb0559c": "The tallest fins in Cadillac history. 1,320 Biarritz convertibles and 975 Seville coupés. Period power figures in SAE gross, not listed.",
    "7f3d40b5": "Four-door saloon hand-bodied by Pininfarina in Italy. 99 units in 1959.",
    /* cadillac-cts-v */
    "78b524ca": "The saloon that proved America could challenge the M5 and E63 on their own turf, right up to the Nürburgring. A supercharged V8 shared with the Corvette ZR1. Available as an estate and with a manual gearbox, a rare combination blessed by connoisseurs.",
    "dc402f53": "Developed at the Nürburgring: Cadillac takes the M5 head on.",
    "22f88bee": "Offered as a saloon, coupé and estate — the V estate has remained a cult car.",
    "d0236859": "322 km/h.",
    /* lincoln-continental-61 */
    "006b68f3": "Rear-hinged back doors (“suicide doors”), a clean design that became an icon. The SS-100-X presidential limousine in which John F. Kennedy was assassinated in 1963. The pinnacle of American elegance in the sixties.",
    "1197001f": "Rear-hinged back doors (“suicide doors”). Kennedy's presidential limousine in 1963.",
    /* lincoln-town-car */
    "6265cd23": "The quintessential large American luxury saloon, queen of airport limousines and funerals. A separate chassis, a smooth V8, sofa-like comfort. The car of chauffeurs and personalities, a symbol of a traditional American luxury now gone.",
    "639698b4": "The quintessential large American luxury saloon, queen of airport limousines.",
    /* pontiac-fiero */
    "1996cf33": "The only mid-engined American production car of its time, a bold move for Pontiac. Plastic body panels bolted onto a chassis. Hampered by reliability problems early on, it became a base for kit cars.",
    "9eb75c20": "Transverse mid-mounted engine, steel chassis clad in plastic panels.",
    "dd0f1d8d": "Completely revised suspension for 1988, the final year. 370,168 Fieros in total.",
    /* oldsmobile-442 */
    "6aeeb35b": "“442”: 4 carburettor barrels (originally), 4-speed gearbox, dual exhaust. A serious muscle car, whose W-30 version is much sought after. Oldsmobile, GM's century-old brand, disappeared in 2004.",
    "de2fb927": "“4-4-2”: four-barrel carburettor, four-speed gearbox, dual exhaust. Oldsmobile's answer to the Pontiac GTO.",
    "6ec4782c": "The W-30 option and the 455 of 1970 make it one of the most powerful muscle cars. Period power figures in SAE gross, not listed.",
    "1f554fdf": "A mere trim level of the Cutlass, a reflection of the post-oil-crisis era.",
    /* amc-javelin */
    "bee1904f": "The pony car from the small independent maker American Motors, against the giants Ford and GM. The short-wheelbase AMX is a rare American two-seater. Raced in Trans-Am, it held its own against Mustangs and Camaros. Figures for the 1969 AMX 390 (315 hp SAE gross, 425 lb-ft); the entry previously carried the 401 of 1971.",
    "f7076ff6": "The muscle car of the small independent maker American Motors. The two-seat AMX derives from it, with a shortened chassis.",
    "aa4d6ce3": "The 401 is the biggest engine in AMC history. An Alabama police car and Trans-Am champion.",
    /* amc-pacer */
    "46c8ae6b": "“The fishbowl”: a huge glass area and an unusual width. Asymmetric doors (the right one longer). A cult car thanks to the film “Wayne's World”. A failed design gamble at the time, now adored for its strangeness.",
    "b3de42f4": "“The fishbowl”: a huge glass area, asymmetric doors. A cult car thanks to the film Wayne's World.",
    /* duesenberg-model-j */
    "d1832857": "The height of pre-war American luxury, “It's a Duesy!” (it's a marvel) entered the language. The supercharged SJ exceeded 200 km/h in 1932, a feat. The chassis was sold bare, then custom-bodied for Hollywood stars.",
    "25c9508a": "The most expensive and most powerful American luxury car of its time, delivered as a bare chassis to be bodied. 445 units.",
    "670a8941": "Chrome exhaust pipes emerging from the bonnet, the distinctive sign of the SJ. 36 units.",
    /* cord-810 */
    "869e6aeb": "A revolution in 1936: front-wheel drive, pop-up headlights (a world first), no running boards. Its “coffin nose” styling by Gordon Buehrig is exhibited at MoMA. Twenty years ahead of its time. Figures for the naturally aspirated Lycoming V8 (125 bhp, i.e. 127 PS); the supercharged 812 rises to 172 PS.",
    "c79f360c": "Front-wheel drive and a pre-selector gearbox with electro-pneumatic control.",
    "4b38bd85": "Chrome exhaust pipes emerging from the bonnet on the supercharged versions. 2,972 Cord 810s and 812s in total before the Auburn-Cord-Duesenberg group went bankrupt.",
    /* tucker-48 */
    "e30398d5": "A third, central steering headlight (“Cyclops”), a pop-out windscreen, a safety cell: revolutionary innovations in 1948. Preston Tucker was ruined by a lawsuit (and perhaps by the big manufacturers). 51 units. A Coppola film.",
    "c4c31fe9": "Unveiled on 17 June 1947 with the in-house fuel-injected engine, which was never perfected.",
    "e3597614": "A helicopter engine converted to water cooling; Tucker ended up buying its manufacturer. 50 production cars, and 51 with the prototype.",
    /* studebaker-avanti */
    "1ebfba8d": "Styled in just 40 days by Raymond Loewy, a timeless design with no grille. Glass-fibre body. The supercharged R3 version set speed records at Bonneville. The swan song of a historic American manufacturer. Figures for the naturally aspirated Avanti R1 (240 hp SAE gross, 320 lb-ft); the entry previously carried those of the supercharged R2.",
    "caccd3d5": "Polyester body, front disc brakes as standard, an American first. 4,643 units before Studebaker stopped production in the United States, at the end of 1963. Period power figures in SAE gross, not listed.",
    "7d87e708": "Nine units, developed by the Granatelli brothers.",
    "5af150ca": "South Bend dealers bought the tooling and relaunched the car under an independent brand, which then changed hands several times.",
    /* jeep-cherokee-xj */
    "f8fd5aeb": "Often credited with inventing the modern compact monocoque SUV in 1984. The 4.0 six-cylinder is reputed to be virtually indestructible. Robust and capable off-road, it has become a cult tuning base.",
    "417c8e8b": "The first monocoque structure on a 4x4: the birth certificate of the modern SUV. The 4.0 is reputed to be unbreakable.",
    /* jeep-trackhawk */
    "7baad6fa": "The family SUV fitted with the Dodge Hellcat's supercharged V8, able to do 0-100 in under 3.7 seconds. One of the fastest SUVs in the world at its launch, hiding a beast under the look of an upmarket 4x4.",
    "e7977d69": "0 to 100 km/h in 3.5 s for 2.4 tonnes. The fastest SUV in the world at its launch.",
    /* chrysler-crossfire */
    "bc4e91d6": "Born of the DaimlerChrysler marriage: an American coupé on the mechanicals of the (first-generation) Mercedes SLK. The SRT-6 version gets AMG's supercharged V6. Divisive Art Deco styling, with a characteristic sloping tail.",
    "ee437c42": "215 hp. About 80% of parts shared with the first Mercedes SLK. Assembled by Karmann in Osnabrück.",
    "57fb3e1a": "330 hp. The engine of the SLK 32 AMG. 76,014 Crossfires in total.",
    /* chevrolet-chevelle-ss */
    "27acd7ee": "The SS 454 LS6 of 1970, with its official (understated) 450 PS, is one of the most powerful muscle cars of the golden age. The bonnet stripe and SS wheels are iconic. A much sought-after straight-line monster. Figures for the SS 454 LS6 in SAE gross, the only standard published before 1972; rounded weight of a manual SS 454.",
    "a24a9956": "The 396 became the SS's standard engine in 1966.",
    "f4d945b4": "The SS 454 LS6 of 1970 is often considered the most powerful production muscle car of the era. Period power figures in SAE gross, not listed.",
    /* chevrolet-nova-ss */
    "327afce8": "The compact that could take big V8s, the basis of a formidable “sleeper”. A persistent (and false) urban legend: its name “no va” supposedly means “doesn't go” in Spanish, explaining its failure in Latin America.",
    "6865ccf5": "Chevrolet's compact only became a muscle car in 1965, with the 327.",
    "58826864": "The Nova SS 396: a big V8 in the smallest Chevrolet, the peak of the line. Period power figures in SAE gross, not listed.",
    "011e40f1": "SS reduced to a trim package.",
    /* chevrolet-monte-carlo */
    "b61ff9ac": "Chevrolet's large “personal luxury” coupé, long the brand's standard-bearer in NASCAR. The 80s SS dominated the ovals. A pillar of American car culture and of the lowrider scene.",
    "e78e4925": "Long Chevrolet's standard-bearer in NASCAR.",
    /* chevrolet-el-camino */
    "10b8fe4d": "Half saloon, half pick-up: a coupé body with a load bed at the rear. The SS 454 version carries one of the biggest V8s ever fitted to a light utility vehicle. A typically American concept, a cult car among enthusiasts. Figures for the El Camino SS 454 LS6 of 1970, in SAE gross: the same engine as the Chevelle SS, whose A-body platform it shares.",
    "8bec7939": "Half saloon, half pick-up. The SS 454 version carries one of the biggest V8s ever fitted to a light utility vehicle.",
    /* chevrolet-c10 */
    "d8452e78": "The pick-up that became a cult base of the American custom and lowrider scene. Its clean lines from the 60s and 70s make it one of the most restored and customised classic pick-ups in the United States. Figures for the 5.7 V8 in SAE net; the much more flattering SAE gross ratings from before 1972 are not comparable.",
    "2de2b50c": "A pick-up that became a cult base of the American custom and lowrider scene.",
    /* chevrolet-k5-blazer */
    "07fa00ed": "A large 4x4 with a removable roof, ancestor of the Tahoe. Robust and simple, it has become a prized base for restorations and off-road builds. The old-school American SUV, before the era of road comfort. Figures for the 5.7 V8 of 1972 in SAE net.",
    "78a5cd9d": "Large 4x4 with a removable roof, ancestor of the Tahoe.",
    /* chevrolet-suburban */
    "35ea5c7c": "The oldest model name still in production in the world car industry (since 1935). A full-size SUV with eight to nine seats, ubiquitous in American official motorcades and films (the famous “black Suburbans”). Figures for the base Suburban 5.3 V8 (355 hp and 383 lb-ft in SAE net, converted).",
    "6e0cdf82": "The oldest model name still in production in the car industry. Full-size SUV, eight to nine seats.",
    /* chevrolet-tahoe */
    "37e7c242": "A large SUV sold almost exclusively on the North American market. The vehicle of law enforcement, government agencies and large American families. Its imposing size makes it extremely rare outside the United States. Figures for the base Tahoe 5.3 V8 (355 hp and 383 lb-ft in SAE net, converted); the entry previously carried the optional 6.2 with hp presented as PS.",
    "eac5d2e7": "Large SUV sold almost exclusively on the North American market.",
    /* chevrolet-corvette-c6 */
    "a7adf4c3": "The first Corvette with fixed headlights since 1962. The Z06 with its naturally aspirated 7.0 V8 (LS7), and above all the ZR1 with its 647 PS supercharged 6.2 V8, put the Corvette on a par with European supercars for half the price.",
    "5662699c": "Fixed headlights return, a first since 1962.",
    "9aa9c707": "Dry sump, titanium con-rods, aluminium chassis. 7,000 rpm for a big-block.",
    "b4ab6793": "A windowed bonnet showing the supercharger. 330 km/h.",
    /* dodge-charger-daytona-69 */
    "8903e2ff": "The “aero warrior”: a conical nose and a giant rear wing for NASCAR racing, where it was the first to exceed 320 km/h on an oval. Twin of the Plymouth Superbird. One of the most extreme and valuable muscle cars. Figures for the optional 426 HEMI, in SAE gross.",
    "2204c4f2": "503 units, 70 of them with the HEMI, to reach the minimum of 500 required by NASCAR. On 24 March 1970 at Talladega, Buddy Baker lapped a closed circuit above 200 mph (322 km/h) for the first time in it. Period power figures in SAE gross, not listed.",
    /* dodge-neon-srt4 */
    "5a4f8417": "An economy compact turned into a sleeper by the SRT division: a 2.4 turbo that humiliated far more expensive sports cars in a straight line, for a ridiculous price. American factory tuning in its most effective form.",
    "eea0f784": "215 hp SAE, open differential.",
    "a9c5e5ce": "230 hp SAE and a limited-slip differential.",
    /* dodge-durango-srt */
    "3065ea9b": "The most powerful seven-seat family SUV in the world at its launch, with the Hellcat's supercharged V8. Able to tow, carry the whole family and run the quarter mile faster than many sports cars. American excess embodied.",
    "bff1d58f": "Seven seats.",
    "ea5f1aa9": "710 hp SAE: the engine of the Challenger Hellcat.",
    /* plymouth-road-runner */
    "2c93c435": "The affordable, no-frills muscle car, named after the Road Runner cartoon character (Plymouth paid for the rights for its “meep meep” horn). A performance beast at a knock-down price, aimed at young buyers.",
    "ba4c5817": "A stripped-down, cheap muscle car, with the cartoon's “beep-beep” horn, for which Plymouth paid Warner Bros. for the rights. The 1970 Superbird has its own entry.",
    "d00c79c6": "The 383, Hemi and 440 Six-Pack disappeared in 1972 with emissions standards.",
    "ba6aa0bc": "A mere sporty trim on a compact: the end of the line.",
    /* plymouth-prowler */
    "d423adaa": "A 30s hot rod reinterpreted and mass-produced, with dragster-style exposed front wheels. A daring design gamble, sadly hampered by the lack of a V8 (only a V6 was available). A retro-futuristic curiosity.",
    "f53503ea": "218 hp SAE. Automatic gearbox only, exposed front wheels.",
    "7bc99bee": "253 hp SAE. Rebadged as a Chrysler after Plymouth disappeared. 11,702 units.",
    /* chrysler-pt-cruiser */
    "388dea67": "Neo-retro styling inspired by “hot rods” and saloons of the 30s and 40s, on a modern compact base. A surprise commercial success at its launch. The turbo GT exceeds 220 PS. An American Proustian madeleine. Figures for the PT Cruiser 2.0 141; it previously carried those of the GT 2.4 turbo.",
    "bb513c5c": "Neo-retro styling inspired by the 30s. The turbo GT exceeds 220 PS.",
    /* chevrolet-c4-zr1 */
    "2855c5f0": "The “King of the Hill”: its twin-overhead-camshaft LT5 V8 was designed by Lotus and built by Mercury Marine. A restrictor key limited the power when the car was lent to others. The peak of the C4 Corvette. Figures for 1993–1995: 405 hp SAE net, i.e. 411 PS.",
    "332bb27d": "Designed by Lotus, assembled by Mercury Marine in Stillwater, Oklahoma.",
    "593e7bf2": "Revised valvetrain and cylinder heads. 6,939 ZR-1s in total.",
    /* dodge-demon */
    "b661f363": "1,025 hp SAE on E85 ethanol, i.e. 1,039 PS. Its 2018 predecessor, the Demon, was certified by Guinness for the longest wheelie from a standstill by a production car. Banned from NHRA drag strips without a roll cage, it is so fast. The grand finale of the V8 muscle car era.",
    "8c219955": "840 hp SAE on ethanol, designed for the drag strip. 3,300 units.",
    "9d70ffc0": "1,025 hp SAE on E85, 945 lb-ft. 3,300 units, 3,000 for the United States and 300 for Canada.",
    /* cadillac-ct5v-bw */
    "871c7a73": "The most powerful production Cadillac in history, and one of the last large sports saloons to offer a manual gearbox. The American answer to the M5 and E63, with an old-school supercharged V8. A swan song acclaimed by the press.",
    "d66c3b44": "668 hp SAE. Six-speed Tremec manual gearbox as standard, automatic as an option.",
    /* plymouth-superbird */
    "36115b74": "The giant rear wing and pointed nose, designed for NASCAR racing where it exceeded 320 km/h. An extreme “aero car”, built to homologate its racing version and bring Richard Petty back to Plymouth. An absolute and valuable icon. Figures for the optional 426 HEMI, in SAE gross; the same engine as the Charger Daytona.",
    "9f202de1": "A single model year, for NASCAR, which then required one car per dealer. About 1,935 units in the United States, only 135 of them with the HEMI. Period power figures in SAE gross, not listed.",
    /* pontiac-gto */
    "b2f58f05": "Often credited with inventing the very concept of the muscle car in 1964: slipping a big V8 into a light intermediate. A name borrowed from the Ferrari 250 GTO, which caused a scandal. The “Judge” is the most sought-after version.",
    "23478b79": "An option that got round GM's internal rule banning big engines in intermediates: often cited as the first muscle car.",
    "9a95f743": "Body-coloured plastic “Endura” front bumper. The Judge from 1969 to 1971, with its stripes and wing. Period power figures in SAE gross, not listed.",
    "37d4a41b": "The last GTO of the era, on the compact Ventura.",
    /* vector-w8 */
    "7cc18e92": "The American hypercar of the 80s, with fighter-jet styling (its creator wanted a “space-age car”). A cockpit packed with aircraft instruments. Extremely rare and expensive, it challenged Ferrari and Lamborghini with a military approach.",
    "7a9456d0": "Aluminium chassis and composite body, fighter-jet instrumentation.",
    /* scg-004 */
    "e0912098": "The dream of one man, Jim Glickenhaus, a collector turned manufacturer. Three seats abreast like the McLaren F1. The brand also entered a Hypercar at Le Mans. Proof that an enthusiast can create his own car from A to Z.",
    "2d88d845": "Road version; a competition variant, the 004C, races in GT.",
    /* ford-thunderbird-55 */
    "df81a3f3": "Ford's answer to the Corvette: a two-seat “personal luxury car”, more comfortable than sporty. A removable hard top with a characteristic round porthole. An icon of fifties American style, a symbol of post-war carefreeness. Figures for the V8 292 (4.8) of 1955 with the manual gearbox: 193 hp and 280 lb-ft in SAE gross, converted; the entry previously carried the 312 of 1956.",
    "7b373282": "Ford's answer to the Corvette, as a “personal luxury car”. 16,155 units.",
    "5b243dd6": "Spare wheel moved out of the boot and portholes in the hard top. 15,631 units, the lowest of the three model years.",
    "845ad34d": "Redesigned rear fins and bumpers. 21,380 units, about 200 of them supercharged. Period power figures in SAE gross, not listed.",
    /* ford-galaxie-500 */
    "e23d6190": "The large full-size American saloon, queen of NASCAR racing in the early 60s. The 427 was a track beast. Its name evokes the space race, an omnipresent theme in the America of the time.",
    "b229677a": "The name was born of the space race, at the top of the Fairlane 500 range.",
    "bddca35c": "The 427 dominated NASCAR racing in the early 60s.",
    "de8da68d": "The 1966 Galaxie 500 7-Litre got the 428 as standard.",
    "28d2564c": "The name disappeared in 1974 in favour of LTD, after the oil crisis.",
    /* ford-crown-victoria */
    "a92dffbd": "THE American police car and taxi par excellence for twenty years, ubiquitous in every American film and TV series. A large rear-wheel-drive saloon with a robust separate chassis, repairable indefinitely. A monument of American popular culture. Figures for the civilian 4.6 V8 version of 2003 (224 hp, 272 lb-ft, SAE net); the entry's 250 PS were those of the Police Interceptor.",
    "6e814072": "The 4.6 V8 replaces the old pushrod 5.0.",
    "cd95085f": "Police Interceptor version, known as the P71, for North American law enforcement.",
    /* ford-taurus-sho */
    "691a739d": "“Super High Output”: an ordinary family saloon with a high-revving 24-valve Yamaha V6, manual gearbox only. The cult sleeper of the late 80s. Figures for the 1989 SHO (220 hp SAE net); sources differ on the weight (1,450 to 1,520 kg). The EcoBoost SHO of the 2010s is a different car.",
    "46fb88f6": "Four-valve-per-cylinder head and a mandatory five-speed manual gearbox: no automatic.",
    "f3d8e815": "First automatic gearbox in 1993, with a rebored engine: same power, more torque.",
    "d1256acf": "Automatic only. The camshaft sprocket timing, pressed on rather than keyed, can fail.",
    /* ford-f150-raptor */
    "5c811d1c": "The pick-up designed to be driven flat out in the desert, with long-travel Fox suspension. The Raptor R version gets the supercharged 5.2 V8 from the Shelby GT500. Inventor of the off-road performance pick-up segment.",
    "521da6db": "Long-travel Fox suspension, designed to absorb jumps in the desert.",
    "9aa2c798": "Five-link rear axle and coil springs.",
    "6db8f459": "The Shelby GT500's V8 in a pick-up.",
    /* ford-mustang-mach-e */
    "73b336f1": "Ford's controversial choice to put the Mustang name on an electric SUV. The GT Performance version rivals sports cars in acceleration. A successful commercial gamble despite the anger of Mustang purists. Figures for the rear-wheel-drive Mach-E, standard range; it previously carried those of the twin-motor GT.",
    "4db75d15": "The twin-motor GT is the most powerful.",
    /* ford-explorer */
    "1ae76fb9": "One of the SUVs that launched the trend in the United States in the 90s. The sporty ST version exceeds 400 PS. An American best-seller, it now exists in a 100% electric version for the European market. Figures for the base Explorer VI 2.3 EcoBoost (300 hp and 310 lb-ft in SAE net, converted); it previously carried those of the European plug-in hybrid. The 2024 European electric Explorer is a different car, on a Volkswagen platform.",
    "ea907498": "One of the SUVs that launched the trend in the United States in the 90s.",
    /* ford-gran-torino */
    "6703bf45": "Made famous by the series “Starsky & Hutch” (red with a white stripe), then by the Clint Eastwood film in which it plays a central role. The American intermediate of the seventies, with power falling because of emissions standards.",
    "91fc2137": "Made famous by the series Starsky & Hutch, then by the Clint Eastwood film.",
    /* wmotors-lykan */
    "438fb339": "The first hypercar from the Arab world (Lebanon). Seven units. Diamond-set headlights (a $400,000 option). Its most famous stunt: jumping between three Dubai skyscrapers in “Fast and Furious 7”.",
    "8b5a0de8": "The first hypercar from the Arab world. 7 units.",
    /* nio-ep9 */
    "878df526": "It held the Nürburgring record for an electric car in 2017, proving that China could play in the hypercar league. Batteries swappable in a few minutes. One electric motor per wheel, for total control.",
    "beeebe93": "Nürburgring record for an electric car in 2017.",
    /* aspark-owl */
    "0d0ce470": "One of the most violently accelerating cars in the world: 0 to 100 km/h claimed in under 2 seconds. An ultra-low Japanese electric hypercar (less than a metre tall), built in a handful of units.",
    "73cdfb1f": "1,985 hp. 0 to 60 mph claimed in 1.69 s. 50 units.",
    /* hispano-suiza-carmen */
    "f7e3b977": "The revival of a prestigious Spanish brand from between the wars. Art Deco styling inspired by the 1938 Dubonnet Xenia. A carbon body made entirely by hand, two motors on the rear axle. Hispano Suiza publishes no system torque. The more radical Carmen Boulogne raises power to 1,114 PS.",
    "dfa9dbcc": "Styling inspired by the 1938 H6C Dubonnet Xenia. Torque not listed: sources disagree on its definition.",
    /* praga-bohema */
    "db6320b8": "The Czech brand Praga, more than a century old (aircraft, trucks, karts), returns to cars. Under a tonne, a tuned Nissan GT-R engine, Le Mans prototype aerodynamics. 89 units, a fighter-jet-style cockpit.",
    "e2a1809c": "Under a tonne. 89 units.",
    /* mazzanti-evantra */
    "eb859f5b": "A Tuscan craftsman who hand-builds a few cars a year, customised to the extreme. Heir to the spirit of the Italian coachbuilders of old. The name “Evantra” comes from an Etruscan deity.",
    "3f7bdc9f": "Hand-built in Pontedera, Tuscany, at a few units a year.",
    /* ultima-gtr */
    "910df199": "Sold as a kit or assembled, it long held acceleration records (0-160-0) ahead of Bugatti. A tubular chassis, a big American V8, nothing superfluous. Raw performance in hand-built form. Figures for the Ultima RS-1020 (1,020 bhp, 920 Nm, supercharged 6.2 LT4 V8); the early GTR made 534 to 720 PS.",
    "42ca9752": "Sold as a kit or assembled: mid-mounted engine and Porsche or Getrag transaxle, up to 720 PS in GTR720 form.",
    "6412288e": "Complete re-engineering: the GTR and Can-Am names are dropped.",
    "d25b8875": "The chassis accepts the whole LT family, up to the supercharged V8 of the Corvette ZR1.",
    /* lotus-evora */
    "2383dec6": "The first four-seat Lotus (2+2) and the first with a V6, a bigger GT than the Elise. The supercharged Toyota-sourced V6, reliable and powerful. The lightened GT430 is the most radical of the line.",
    "c64eebf9": "The first all-new Lotus since the Elise, and the first 2+2 since the Excel.",
    "9c11c13b": "At its launch, the GT430 is the most powerful production Lotus ever built.",
    /* jaguar-xe-sv8 */
    "920ae3e4": "The most powerful production Jaguar ever built, developed by the SVO division. It broke the Nürburgring record for a saloon in 2017. 300 units, a manually adjustable wing, extreme aerodynamics on a discreet compact.",
    "a214c699": "Developed by Special Vehicle Operations. Saloon record at the Nürburgring in 2017, in 7 min 21 s. 300 units.",
    /* mclaren-12c */
    "dbfbcfa5": "The car that relaunched McLaren Automotive as a series manufacturer, 15 years after the F1. “MonoCell” carbon monocoque, interconnected hydraulic suspension without anti-roll bars. The basis of all modern McLarens.",
    "603fbb86": "The first production McLaren since the F1.",
    "1e9fddd4": "An update offered free to the first owners. The Spider with a retractable hard top arrived in 2012.",
    /* nissan-370z */
    "5303d722": "The affordable rear-wheel-drive coupé that carried on the Z line. The naturally aspirated VQ37, and the SynchroRev Match system that automatically blips the throttle on downshifts, a world first. Built for more than ten years without major change.",
    "90b426aa": "The world's first to offer automatic rev-matching on downshifts (SynchroRev Match).",
    "19761e99": "Specific exhaust and aero, firmer chassis.",
    /* nissan-180sx */
    "0b466822": "The hatchback, pop-up-headlight sister of the S13 Silvia, sold in the United States as the 240SX. The SR20DET turbo and rear-wheel drive make it a drift base loved all over the world, alongside the Silvia. Figures for the Type II SR20DET (1991).",
    "e7780a29": "Same S13 platform as the Silvia, with a hatchback and pop-up headlights.",
    "2c1f1c39": "The SR20DET replaces the CA18.",
    "f07cb100": "Redesigned rear lights. Built until 1998, alongside the S14 Silvia.",
    /* toyota-celica-gt4 */
    "cc09f6d9": "The turbocharged all-wheel-drive version of the Celica, World Rally Champion (WRC) with Carlos Sainz. The ST185 is the most successful. An aerodynamic cheating affair in 1995 earned Toyota a resounding exclusion from the WRC.",
    "ae508d64": "The first all-wheel-drive Celica, built to homologate the car for the World Rally Championship.",
    "e2ab14a7": "Drivers' title in 1992 with Carlos Sainz, drivers' and manufacturers' double in 1993 with Juha Kankkunen. Sold in Europe as the “Carlos Sainz” series, in Japan as the GT-Four RC.",
    "7b09c1ef": "The last GT-Four. The Toyota team was excluded from the 1995 championship for a rigged turbo restrictor.",
    /* porsche-911-gt3-r */
    "f2d27d43": "The customer racing 911 for the GT3 category, not road-legal. The 992 generation (2023) gets the 4.2 L flat-six from the former endurance RSR, with a rev limiter above 9,000 rpm. Porsche sought ease of driving more than raw power: in GT3, the Balance of Performance restricts every car anyway (power and weight adjusted race by race).",
    "ac8eb086": "Homologated for GT3, derived from the 911 GT3 Cup but with racing suspension and aero.",
    "6a54f204": "Displacement increased to 4.2 L, revised cooling.",
    "127b018e": "Engine moved back by 5.5 cm to improve weight distribution.",
    /* mercedes-500e */
    "f63209ab": "A Mercedes partly built by Porsche: the body was widened and assembled in Zuffenhausen, at the Rössle plant where the Audi RS2 was also built, painted in Sindelfingen, then sent back to Porsche for its mechanicals and interior. The 5.0 V8 comes from the R129 SL. The first mid-range Mercedes saloon to get an eight-cylinder.",
    "ec62607d": "Body widened and assembled at Porsche in Zuffenhausen, painted at Mercedes, then finished at Porsche.",
    "f4d90567": "Renamed with the facelift. A final E 500 Limited series. 10,479 units in all.",
    /* honda-s660 */
    "8a23ae22": "The spiritual heir to the Beat: a mid-engined kei car roadster, respecting the 660 cm³ and 64 PS cap of Japanese regulations. A soft targa top that stows under the front bonnet. Japanese market only.",
    "9efc0e94": "Heir to the Beat. The Modulo X Version Z series ended production in 2022.",
    /* radical-sr3 */
    "a889a025": "An endurance racing car made road-legal with small touches. A motorcycle-derived engine screaming beyond 10,000 rpm, ground effect, under 700 kg. The best-selling circuit barchetta in the world, terror of track days. Figures for the 2002 SR3 Supersport 1500 (252 bhp, 495 kg); torque not published for this motorcycle-derived engine — the entry's 280 Nm was impossible for a naturally aspirated 1.5.",
    "66612fb9": "Under 600 kg, rev limiter beyond 10,000 rpm. For years the holder of the Nürburgring record for a road-legal car.",
    /* ferrari-daytona-365 */
    "e594c787": "Nicknamed “Daytona” after Ferrari's one-two-three on that circuit in 1967. The last great front-engined Ferrari V12 before the mid-engine era. Star of the series “Miami Vice” (a replica). 280 km/h, the fastest car of its time.",
    "80f3fcf3": "Nicknamed “Daytona” after Ferrari's one-two-three at the 1967 Daytona 24 Hours. Pop-up headlights from 1971. 1,284 coupés.",
    "3b5cd9ff": "122 original spiders. Many coupés were later cut down to imitate them.",
    /* ferrari-512bb */
    "ec05b80e": "“BB” for Berlinetta Boxer: the flat-12 (12 horizontally opposed cylinders) mounted amidships. The first road-going Ferrari with a mid-mounted 12-cylinder engine. The engine is stacked above the gearbox to keep the package compact.",
    "3afd6dc3": "Mid-mounted flat twelve-cylinder engine, heir to the 365 GT4/BB. 929 units.",
    "b624924c": "Bosch K-Jetronic injection, imposed by emissions standards. Replaced by the Testarossa.",
    /* ferrari-348 */
    "2adcb480": "Slatted side air intakes, a tribute to the Testarossa. The last Ferrari developed in Enzo Ferrari's lifetime. Reputed to be tricky at the limit, it preceded the 355, which would correct its handling.",
    "76b74e77": "Succeeds the 328, with Testarossa-style side air intakes.",
    "6c5fa985": "Final, more powerful evolution.",
    "d4f83b72": "A soft top, where the GTS models only had a removable roof panel.",
    /* ferrari-550 */
    "73cf2013": "The return of the big front-engined V12 at Ferrari after the Daytona, with a gated manual gearbox. A racy and usable GT, now one of the most accessible modern V12 Ferraris and much sought after by purists.",
    "9aad7dfd": "Return to a front-mounted V12 for the Ferrari berlinetta. 3,083 units.",
    "76f9bc41": "No fixed roof, just an emergency soft top. 448 units. The 575M Maranello succeeds the coupé.",
    /* ferrari-f12 */
    "c6fe857a": "The big front-mounted naturally aspirated V12 pushed to 740 PS, screaming to 8,700 rpm. “Aero Bridge” active aerodynamics channelling air through the bonnet. The more radical F12tdf is the ultimate version.",
    "16615e01": "Active aerodynamics, air ducts carved into the bonnet.",
    /* ferrari-monza-sp */
    "ba461db9": "The first “Icona” models, inspired by the racing barchettas of the 50s. The SP1 is a single-seater, the SP2 a two-seater, and neither has a windscreen (just a “Virtual Wind Shield” deflecting the air). Ferrari's most powerful V12 at their launch.",
    "31e23ae4": "Barchettas with no windscreen, single-seat (SP1) or two-seat (SP2). 499 units in total.",
    /* lambo-huracan-sto */
    "a01828d8": "“Super Trofeo Omologata”: a road-legal racing car, derived from the competition Huracán. One-piece front bonnet and wings (“Cofango”). Pure rear-wheel drive, without all-wheel drive, for circuit purists.",
    "dcc3b9b5": "“Super Trofeo Omologata”. Rear-wheel drive, one-piece front bonnet.",
    /* lambo-temerario */
    "e0bb025f": "The Huracán's replacement. The naturally aspirated V10 gives way to a hybrid twin-turbo V8 screaming up to 10,000 rpm, an exceptional figure for a forced-induction engine. Three electric motors complete the package.",
    "605ad1e7": "Replaces the Huracán. Combined power, rev limiter at 10,000 rpm.",
    /* maserati-merak */
    "9dfa9ba6": "The Bora's little sister, with a V6 (derived from the Citroën SM, as Maserati then belonged to Citroën) instead of the V8. Citroën hydraulics for the brakes. Two real rear seats under a glass rear window with flying buttresses.",
    "d5b7133c": "The Citroën SM's V6, mid-mounted, in a body derived from the Bora.",
    "02a5b908": "Lightened and more powerful version, the most produced.",
    "03a1f27f": "To escape Italian taxes on engines over two litres. 200 units. In total, just over 1,800 Meraks.",
    /* italdesign-zerouno */
    "8e402dab": "The first car badged Italdesign, Giorgetto Giugiaro's famous studio. Five units, carbon body, Lamborghini Huracán/Audi R8 technical base. A design manifesto from the greatest coachbuilder of the modern era.",
    "1ff8a4d2": "The first production car under the Italdesign brand. 5 units.",
    "6798ae8b": "Roadster version, 5 units.",
    /* dallara-stradale */
    "4309aa25": "The first road car from Dallara, the racing chassis specialist (IndyCar, F2, F3). Under 900 kg, carbon monocoque, originally without doors or windscreen (configurable). Pure ground effect from an F1 manufacturer.",
    "3f586026": "Carbon monocoque; converts into a barchetta, roadster or targa.",
    /* detomaso-p72 */
    "801902c7": "The return of the De Tomaso brand, with sumptuous neo-retro styling inspired by the barchettas of the 60s and the P70 racing car. A leather and copper interior worthy of watchmaking. A gated manual gearbox, extremely rare on a modern hypercar.",
    "df2f46b7": "Exposed gated manual gearbox, no screens on board. 72 units.",
    /* alfa-147-gta */
    "26521bce": "The 250 PS Busso 3.2 V6, one of the most beautiful engines ever built, in a front-wheel-drive compact: an explosive character and traction sometimes hard to tame, but an unforgettable sound. Widened tracks, flared wings.",
    "e129b975": "The Busso V6, often cited as the most tuneful ever built, in a compact car. Traction is difficult as standard: Q2-equipped conversions are sought after.",
    /* alfa-156-gta */
    "ef2383a3": "The saloon (and Sportwagon) with the most tuneful six-cylinder of the 2000s. The Busso 3.2 V6, the swan song of this legendary engine. Sought after for its sound and its lines by Walter de'Silva.",
    "df2ede02": "The saloon with the most tuneful six-cylinder of the 2000s. Saloon and Sportwagon, both sought after.",
    /* alfa-giulietta-qv */
    "6ff9ecc7": "The 1750 TBi (1.75 L turbo), a tribute to the historic Alfas of the same name. The hot version of the Giulietta, with a Q2 electronic differential. The Launch Edition, a limited series, has become a collector's item.",
    "72504b92": "The 1750 as a tribute to the historic Alfas. The Launch Edition, a limited series, has become a collector's item.",
    /* bmw-m3-csl */
    "4afa3aa5": "“Coupé Sport Leichtbau”: carbon roof, extreme weight saving of 110 kg. A carbon intake with a cavernous sound. 1,383 units. The most sought-after E46 M3, offered only with the SMG gearbox at the time.",
    "720fd737": "Carbon roof, carbon intake. 1,383 units.",
    /* bmw-m5-cs */
    "b6a4d489": "The most powerful and lightest M5 of its time, 70 kg less than the Competition. Carbon parts, bucket seats, ceramic brakes. The super-saloon taken to its peak before the hybrid era of the next generation.",
    "891e1bf1": "The most powerful production BMW at its launch. Four bucket seats.",
    /* bmw-m6 */
    "3448ffdc": "The E63 generation with its naturally aspirated 5.0 V10 revving to 8,250 rpm, derived from F1, is now the most prized. A large GT coupé capable of sports-car performance, before the switch to a more consensual twin-turbo V8.",
    "d0ba1ddd": "The E60 M5's V10, and a carbon roof. In the United States, the 80s E24 M635CSi already carried the M6 name.",
    "1382bb95": "Coupé, cabriolet and four-door Gran Coupé. The M6 Competition reaches 600 PS.",
    /* bmw-x5m */
    "c536426d": "The M SUV taken to the extreme, over 600 PS in Competition form. A tank able to keep up with sports cars on track despite its 2.3 tonnes. The M division's show of strength. Figures for the X5 M (F95); the Competition rises to 625 PS.",
    "2d494fdb": "The first M-badged SUV, with the turbos nestled in the engine's V.",
    "c25f33ce": "Competition version as standard in Europe.",
    /* bmw-xm */
    "91d0f237": "The first stand-alone BMW M model since the 1978 M1 (not derived from a production car). A plug-in hybrid SUV of over 740 PS, with divisive styling. The most powerful production BMW ever built at its launch.",
    "ae869d22": "The first exclusive BMW M model since the M1. Combined power.",
    "e295f09f": "1,000 Nm combined.",
    /* bmw-z3m-coupe */
    "e78d2b77": "The “clown shoe” or “breadvan”, with shooting-brake styling so unusual that it divides opinion. The E46 M3's engine in an ultra-stiff, compact body. It has become a cult car, valued for its audacity.",
    "65325beb": "Shooting-brake body, nicknamed the “clown shoe”.",
    "f5c67445": "The E46 M3's engine. 6,291 Z3 M Coupés in total.",
    /* mercedes-e63 */
    "aaf8b85a": "The AMG super-saloon, from the naturally aspirated 6.2 V8 to the twin-turbo 4.0 V8. The S version exceeds 610 PS with a Drift mode (switchable pure rear-wheel drive). Often as an estate, to carry the family at indecent speeds.",
    "9af9fb64": "Saloon and estate.",
    "ba426e07": "The last naturally aspirated E63.",
    "edcc053d": "The 585 PS S 4Matic brings all-wheel drive to the line.",
    "aa3935aa": "Drift mode as standard: the drivetrain switches to pure rear-wheel drive.",
    /* mercedes-clk63-bs */
    "37fcb0d6": "The first “Black Series”, based on the CLK. Widened tracks, flared wings, an uprated naturally aspirated 6.2 V8. About 700 units. The start of a line of radical, brutal Mercedes, now highly valued.",
    "4756a9c1": "Widened tracks, flared wings. About 700 units.",
    /* porsche-911-dakar */
    "d811b520": "A 911 raised by 5 cm, with off-road tyres and a roof rack, able to cross dunes. A tribute to the 953 that won the 1984 Paris-Dakar. 2,500 units. The anti-supercar, designed for adventure off the tarmac.",
    "21abfd6f": "Raised ground clearance, off-road tyres. 2,500 units.",
    /* alpina-b5 */
    "562bcf96": "Alpina, a manufacturer in its own right (not a tuner), turns the 5 Series into a super-GT focused on comfort at very high speed rather than on the track. 20-spoke wheels and signature decorative stripes. A hushed alternative to the M5.",
    "dc6b6c35": "Alpina chooses supercharging where BMW M favours revs.",
    "893a756f": "Touring available, unlike the F10 M5.",
    "4150b070": "330 km/h. Alpina is registered as a manufacturer, not a tuner: its cars come off BMW's production lines.",
    /* opel-astra-opc */
    "df2f49a8": "OPC = Opel Performance Center, the in-house performance division. The last generation with its 280 PS, with a HiPerStrut front axle to tame the torque. Sold as the Vauxhall VXR in the United Kingdom. Opel's answer to the Golf GTI/R.",
    "7957a674": "OPC = Opel Performance Center, the in-house equivalent of the M or AMG divisions.",
    "86c16afe": "Nürburgring Edition with a reinforced chassis.",
    "f16030f3": "HiPerStrut chassis, FlexRide dampers. Opel's most accomplished front axle.",
    /* vw-polo-gti */
    "071d3d1f": "The Golf GTI's little sister, carrying on its codes (red-striped grille, tartan seats) in a more compact and affordable format. A way into the GTI world for young drivers and tight budgets.",
    "8a744da2": "The first Polo GTI, three-door only.",
    "308e79e9": "The first turbocharged Polo GTI.",
    "be5a2ff5": "The 1.4 twincharger (supercharger and turbo) gives way to the 1.8 TSI in 2015.",
    "ee5ae2ce": "The first Polo GTI with a two-litre engine, like the Golf GTI.",
    /* vw-lupo-gti */
    "94bf4210": "The smallest GTI ever built by VW, on the tiny Lupo. A lively naturally aspirated 1.6 16v in a light body, with a rare six-speed gearbox. A little-known and endearing youngtimer, sought after by enthusiasts.",
    "844efa3e": "Six-speed gearbox as standard from 2001. Assembled in Wolfsburg, then in Brussels from 2003.",
    /* vw-golf-r32 */
    "786f3290": "The naturally aspirated 3.2 VR6 with its raucous sound, 4Motion all-wheel drive. The world's first car to get the DSG dual-clutch gearbox, in 2003. The ancestor of the Golf R, more emotional than its turbocharged descendants.",
    "61c5f2c9": "The first Golf “R”. DSG gearbox as an option, a world first on a production car.",
    "4ee3853c": "The last naturally aspirated R32 before the switch to turbocharging.",
    "9070dfb2": "Becomes simply “R”, with a turbocharged four-cylinder engine.",
    /* dacia-sandero */
    "d73931f0": "The cheapest new car in Europe, and yet one of the best-selling to private buyers on the continent. Proof that well-thought-out low cost (proven Renault mechanicals, nothing superfluous) can win mass appeal.",
    "a8fb041a": "Regularly the best-selling car to private buyers in France.",
    "8f37b28c": "CMF-B platform, the same as the Clio V.",
    "3b5dd724": "Entry-level engine, without a turbo.",
    "6e2ea53b": "The H4Dt three-cylinder, shared with the Clio V and the Captur II. Its gearbox loses a gear in 2022, except on the Stepway.",
    "e089c598": "Factory petrol and LPG bi-fuel: an LPG tank sits in place of the spare wheel.",
    /* renault-megane-r26r */
    "0a0dddf1": "A Mégane R.S. stripped to the extreme: carbon bucket seats, polycarbonate windows, rear bench removed, spare wheel deleted. It set a Nürburgring record for a front-wheel-drive car in 2008. A pure road-legal circuit machine.",
    "cbd84326": "Lightened by 123 kg: polycarbonate rear windows, bench and air conditioning removed. 450 units planned, assembled in Dieppe.",
    /* renault-spider */
    "78225a40": "A radical barchetta originally without a windscreen (just a deflector), aluminium chassis, mid-mounted engine. A circuit toy built in small numbers by Renault Sport. A UFO in a mainstream manufacturer's range.",
    "7bdec775": "Aluminium chassis, scissor doors, a simple deflector in place of the windscreen.",
    "b9529061": "A version with a windscreen offered from late 1996. 1,726 units in all, including 80 Spider Trophy racing cars.",
    /* peugeot-106-gti */
    "ff85d190": "Under 950 kg and a lively 1.6 16v: the entry-level GTI of the 90s, twin of the Citroën Saxo VTS. A playful chassis that taught generations of young drivers the pleasure of driving.",
    "2772fe4f": "Born with the 1996 facelift, twin of the Citroën Saxo VTS.",
    /* peugeot-309-gti16 */
    "72f0fef6": "The 309 GTI 16 takes the mechanical heart of the 205 GTI (the 1.9 16-valve) and puts it in a more discreet, underrated body. A little-known sporty youngtimer, much appreciated by connoisseurs for its fun-for-money ratio.",
    "ee6cde37": "The 405 Mi16's engine in the body of the 309 GTI.",
    /* citroen-ds3-racing */
    "ed30771e": "A DS3 tuned by Citroën Racing, with tracks widened by 30 mm and a livery inspired by Loeb's and Ostberg's DS3 WRCs. A limited series. The 1.6 THP developed with BMW, in its most powerful version of the time.",
    "953391b0": "Developed by Citroën Racing. Launched as a numbered series of 1,000 units.",
    /* audi-rs5 */
    "6e75becf": "Audi's RS coupé. The first generation with its naturally aspirated 4.2 V8 revving to 8,250 rpm has become a sought-after youngtimer, before the switch to a more efficient but less emotional twin-turbo V6.",
    "c7732b56": "8,250 rpm, sport rear differential. The last naturally aspirated V8 in Audi's compact range.",
    "9461decb": "Coupé and Sportback. Faster than the B8 but unanimously judged less expressive.",
    /* audi-rs7 */
    "3989c99e": "The ultra-high-performance large 5-door coupé, over 600 PS capable of more than 300 km/h as an option. A family saloon disguised as a supercar: the combination of elegance, discretion and raw power dear to Audi Sport.",
    "d25e3a53": "Sportback silhouette: the RS6 dressed as a 4-door coupé.",
    "e6fc42e9": "The RS7 Sportback, a 600 PS shooting brake capable of more than 300 km/h as an option.",
    "d9c8b85b": "Lightened by 8 kg, a less muffled exhaust.",
    /* audi-rsq3 */
    "6d31f6e6": "The Audi Sport turbocharged five-cylinder, with its inimitable raucous sound (firing order 1-2-4-5-3), in a compact SUV. One of the few SUVs to offer this cult engine, also found in the RS3 and TT RS.",
    "20468464": "The Audi Sport five-cylinder in a compact SUV.",
    "58585a75": "The most powerful compact SUV on the market at its launch.",
    /* audi-rsq8 */
    "b6d5d873": "Audi's highest-performing SUV-coupé, sharing its technical base with the Lamborghini Urus and the Porsche Cayenne. For a time it held the Nürburgring record for a production SUV. 48 V mild hybrid.",
    "b4f02549": "It held the SUV record at the Nürburgring. 48 V active anti-roll.",
    /* audi-rs-etron-gt */
    "581d0709": "Audi's electric sports car, technical cousin of the Porsche Taycan, with which it shares the J1 platform. A two-speed gearbox on the rear axle. The Performance version exceeds 900 PS on overboost.",
    "284fafeb": "The 2024 Performance rises to 925 PS — the most powerful production Audi.",
    /* bmw-1m */
    "85cf4261": "Built for a single year, manual gearbox only. Widened tracks taken from the E92 M3, M3 rear axle. The N54 twin-turbo six-cylinder, renowned for taking heavy tuning. It has become a cult car, valued well above its new price.",
    "21412582": "Production limited to a single year. Widened tracks taken from the E92 M3, M3 rear axle. A cult car.",
    /* bmw-m2 */
    "dd9d0b35": "The most compact M, often cited as the most fun. Faithful to rear-wheel drive and the manual gearbox when its big sisters abandon them. A straight-six shared with the M3/M4.",
    "6ddcd176": "The M235i's N55 engine, uprated, not yet the M4's S55.",
    "ad70dd77": "Gets the real engine from the F80 M3/M4. This is the version that made the model's reputation.",
    "2537b21b": "The last M to offer a manual gearbox on a compact chassis.",
    "83bce35a": "The most radical M2, often cited as the most fun BMW M of the modern era.",
    /* bmw-i8 */
    "76520aa5": "A hybrid sports car with butterfly doors, BMW's technology showcase. The little turbocharged 1.5 three-cylinder (from the Mini) sounds surprisingly good, backed by an electric motor on the front axle.",
    "0327057a": "Butterfly doors, carbon structure. Combined power.",
    "7dc15680": "Bigger battery. 20,465 i8s in total.",
    /* mercedes-cla */
    "0693fbd4": "A compact “four-door coupé”, with one of the lowest drag coefficients on the market (0.22 at its launch). Figures for the launch CLA 200 (C117); the CLA 45 has its own entry.",
    "c8be96ed": "Compact four-door coupé, based on the A-Class. Cd 0.22 in BlueEFFICIENCY form: a record for a production car at its launch.",
    "7a12b13a": "Third generation designed primarily as an electric car, with the MB.OS operating system.",
    /* suzuki-swift-sport */
    "97dd89ea": "One of the lightest and most affordable modern hot hatches, under a tonne. A playful chassis and a lively engine that put fun before raw power. The accessible sports car purists love to recommend.",
    "1d1f77b7": "About 1,050 kg. A chassis praised far beyond its price.",
    "4be1de73": "One of the lightest and most endearing modern hot hatches, at a sensible price.",
    "1ebf29f1": "970 kg: the lightest in its class; the extra torque makes up for the modest power.",
    /* ford-model-t */
    "09ba8d7a": "The car that put the world on wheels: more than 15 million units, the first to be built on an assembly line. “Any colour so long as it is black”, said Ford (black dried faster). It made the car accessible to the general public.",
    "f69546c8": "About fifteen million units. The moving assembly line of 1913 cut its build time from twelve hours to an hour and a half.",
    /* delorean-dmc12 */
    "d54a1069": "The time machine from “Back to the Future”. An unpainted raw stainless-steel body, gullwing doors. The PRV (Peugeot-Renault-Volvo) V6 under a futuristic look. The brand's bankruptcy made it a legend.",
    "60cf857b": "Unpainted brushed stainless-steel body, gullwing doors, Lotus chassis. About 9,000 units before the bankruptcy.",
    /* buick-gnx */
    "ab730c99": "An innocuous-looking black saloon, but its turbo V6 humiliated the Ferraris and Corvettes of the time in a straight line. Nicknamed “Grand National eXperimental”. 547 units. The muscle car that dared the turbo V6 when everyone swore by the V8.",
    "02b9849f": "All black, at a time when American performance was moribund.",
    "c75e7d70": "547 units. It humiliated Corvettes and Ferraris over 400 m. Actual power exceeded 300 PS.",
    /* ram-trx */
    "b57662bb": "The most powerful pick-up of its time, with the Dodge Hellcat's supercharged V8. Designed to jump dunes at high speed like a trophy truck. A head-on answer to the Ford F-150 Raptor, with a lot more muscle.",
    "227464eb": "702 hp SAE. Long-travel suspension for the desert.",
    /* xiaomi-su7 */
    "6b77dbac": "The first car from Chinese electronics giant Xiaomi, and a thunderbolt: the Ultra version broke the Nürburgring record for a production electric saloon. Over 1500 PS, an aggressive price. Chinese tech's thunderous entry into performance motoring.",
    "862f23c4": "The smartphone maker's first vehicle, developed in three years.",
    "64d31279": "0 to 100 km/h in about 1.98 s. Record holder at the Nürburgring among electric saloons.",
    /* byd-seal */
    "6e6d7716": "BYD's sporty electric saloon, a direct rival to the Tesla Model 3. A “Blade” battery with blade cells built into the structure (Cell-to-Body) for stiffness. BYD has become the world's largest maker of electrified vehicles, ahead of Tesla.",
    "436612a5": "A battery with blade cells built into the structure: space saving and puncture resistance.",
    /* ferrari-488-challenge */
    "bf162b3f": "The racing version for the Ferrari Challenge one-make championship, reserved for the brand's customers. Lightened, with revised aerodynamics and a gearbox with shorter ratios. A circuit driving school behind the wheel of a real Ferrari racing car.",
    "1a859c0e": "Ferrari Challenge one-make car. 130 kg less than the road GTB, dedicated aero and slicks.",
    "1b0ed611": "Revised aerodynamics, much more downforce.",
    /* lambo-huracan-gt3 */
    "01c79919": "The customer racing car derived from the Huracán, a multiple winner of the Daytona and Spa 24 Hours. Its reliable and powerful naturally aspirated V10 made it one of the favourite GT3 cars of private teams all over the world.",
    "e06d88e0": "Three wins at the Daytona 24 Hours. The naturally aspirated V10 is renowned for its endurance reliability.",
    /* aston-vantage-gt3 */
    "6d11f511": "Aston Martin's customer GT3 car, based on the AMG-sourced twin-turbo 4.0 V8 of the road-going Vantage. Entered in the major GT endurance championships all over the world, in the colours of many private teams.",
    "8e702f66": "Entered in the GT World Challenge and in endurance racing. The GT4 version shares the same base.",
    /* corvette-c8r */
    "07a82452": "The racing version of the first mid-engined Corvette, a class winner at Le Mans from its debut. Its flat-plane-crank 5.5 V8, with a high-pitched sound new for a Corvette, directly inspired the road-going Z06.",
    "0218a36d": "The first factory mid-engined Corvette in racing. IMSA GTLM and GTD Pro titles.",
    /* cadillac-vseries-r */
    "6d1492d6": "Cadillac's Hypercar/LMDh prototype, marking the American brand's return to the top of endurance racing at Le Mans. Its naturally aspirated V8 offers a rare, deep sound in a field dominated by hybrid turbos.",
    "ee14b1b0": "The only naturally aspirated V8 in the Hypercar class: you can hear it coming from several corners away.",
    /* alpine-a110-cup */
    "5cf0ba4f": "The one-make racing version of the modern A110, for the Alpine Elf Europa Cup championship. Lightened to about 1050 kg, roll cage, bucket seat and sequential gearbox. A driving school true to the light spirit of the original Berlinette.",
    "6161850d": "Alpine Elf Cup one-make car. About 1,050 kg.",
    "cbb61ca0": "Homologated for the European GT4 championship.",
    /* usac-midget */
    "aceaa114": "The small single-seaters of American dirt-track racing, run on short dirt ovals. 400 PS for barely 400 kg: an insane power-to-weight ratio. A legendary training category that produced countless IndyCar and NASCAR champions.",
    "43b81315": "About 450 kg. The school of every great American driver, from Foyt to Larson.",
    /* toyota-hilux */
    "b08f3c20": "The pick-up with a reputation for being virtually indestructible: the Top Gear programme tried to destroy it (drowned, burned, crushed, placed on top of a demolished building) without ever succeeding. The vehicle of adventurers, NGOs and conflict zones all over the world.",
    "d893f017": "The pick-up reputed to be indestructible, tested to the point of absurdity by Top Gear.",
    "6379f870": "The Arctic Trucks version reached the South Pole in 2007.",
    /* mitsubishi-pajero */
    "b013f5b1": "Twelve Dakar wins, an all-time record for the event. The large 4x4 with a ladder chassis and transfer case, as at home in the dunes as on the road. A pillar of Japanese off-roading for four decades.",
    "ea7a0fd1": "Twelve Dakar wins, the all-time record for the event. Large 4x4 with a ladder chassis.",
    /* honda-beat */
    "836f1fad": "A mid-engined roadster less than 3.30 m long, complying with Japanese “kei car” rules (660 cm³, capped at 64 PS). The last car personally approved by Soichiro Honda before his death. A pure mechanical toy.",
    "17d13feb": "The kei car power ceiling, reached without a turbo, at 8,100 rpm. About 33,600 units, all for Japan.",
    /* autozam-az1 */
    "d9233206": "The craziest of kei cars: gullwing doors, mid-mounted turbo engine, plastic body, less than 3.30 m long. Sold under the Autozam (Mazda) brand. A miniature supercar respecting the 660 cm³ limit, now a rare cult car.",
    "06c708e0": "A kei car with gullwing doors, also sold as the Suzuki Cara.",
    /* suzuki-cappuccino */
    "6e96b8e4": "A rear-wheel-drive kei car roadster with ideal weight distribution (50/50). A modular roof: targa, convertible or coupé. Acclaimed driving balance, in a tiny format imposed by Japanese law.",
    "89bcaa09": "725 kg, 50/50 distribution, a roof in three removable sections. A kei car capped at 64 PS by Japanese law.",
    /* nissan-figaro */
    "fa3270ed": "A city car with unapologetic retro charm, sold by ballot because demand so far exceeded the 20,000 units built. Four pastel colours evoking the seasons. It became an icon of neo-retro design, prized as far afield as London.",
    "4de6de12": "Allocated by ballot. 20,073 units.",
    /* toyota-chaser */
    "aa93e316": "The quintessential sleeper saloon: the look of a sales rep's car, but the famous 1JZ turbocharged six-cylinder (cousin of the Supra's 2JZ) under the bonnet. A beloved drift and tuning base, rear-wheel drive and discreet.",
    "4e5094c2": "A discreet rear-wheel-drive saloon with a big turbo: the Japanese definition of a wolf in sheep's clothing.",
    /* toyota-century */
    "1465f57a": "Japan's official limousine, reserved for the emperor, leaders and top executives. Japan's only production V12 powered the previous generation. Cloth seats (considered nobler than leather in Japan), power-closing doors. Discreet Japanese luxury. Combined power of the hybrid V8; the entry previously carried the torque of the combustion engine alone, whereas no system torque exists on a Toyota hybrid (§4.4).",
    "9126d02b": "Thirty years of production with almost no change to its lines, reserved for the Japanese market.",
    "2e714bb9": "The only V12 ever fitted to a Japanese production car. Power capped by the Japanese manufacturers' gentlemen's agreement.",
    "a9553ea4": "Toyota hybrid: the combustion engine and electric motor are linked by a planetary gearset, so no system torque is published.",
    /* lambo-espada */
    "17a552bc": "A true four-seater with a front-mounted V12, styled by Marcello Gandini at Bertone. Its low, wide lines and vertical rear glass panel: a radical family GT. The best-selling Lamborghini of its decade.",
    "288e5854": "176 units. Four real seats behind a V12: the family GT according to Ferruccio Lamborghini.",
    "8dd4a8dd": "578 units, the most produced.",
    "1d97a0fc": "472 units. 1,226 Espadas in total: long the best-selling Lamborghini.",
    /* jaguar-dtype */
    "b18380a2": "Three-time winner of the Le Mans 24 Hours (1955-1957). Its aluminium monocoque structure and dorsal fin were ahead of their time. One of the most expensive racing cars ever sold at auction.",
    "51351b16": "An aluminium monocoque inspired by aviation, and the dorsal fin behind the driver. Three Le Mans wins, in 1955, 1956 and 1957. About 71 units.",
    "b3f572d3": "Unsold D-Types converted for the road. Nine destroyed in the fire at the Browns Lane factory: only sixteen units. Steve McQueen owned one.",
    /* jensen-interceptor */
    "647995aa": "A large British GT with an American V8 and an Italian body (Touring), with its spectacular bulging rear window. The FF version was the first touring car with all-wheel drive and ABS, as early as 1966. Figures for the Interceptor I with the Chrysler 6.3 V8 (329 PS, 576 Nm); it previously carried those of the 7.2.",
    "c342e04b": "Body styled by Touring, with a vast bulging rear window that serves as a tailgate.",
    "2c9703ee": "The SP gets three twin-choke carburettors. 6,408 Interceptors in total; the four-wheel-drive FF, 320 units, derives from it.",
    /* lotus-elan */
    "f11b6f85": "The roadster that defined Lotus agility: a backbone chassis, polyester body, under 700 kg. Its handling directly inspired the engineers of the Mazda MX-5. Emma Peel's car in the series “The Avengers”. Figures for the Elan S3 (105 PS); it previously carried those of the Sprint (126 PS), the rarer final version.",
    "cd19eaf5": "Steel backbone chassis and polyester body: about 700 kg. Mazda took it as its model when designing the MX-5.",
    "932d6233": "The last and most powerful of the Elans.",
    "139058a7": "Lengthened by some sixty centimetres for two occasional seats.",
    /* triumph-spitfire */
    "d4e8ebfb": "The quintessential affordable small British roadster, styled by Giovanni Michelotti. A one-piece tilting front bonnet giving total access to the engine. A direct rival of the MG Midget for two decades.",
    "eb1625d1": "Styled by Giovanni Michelotti, on a Triumph Herald chassis.",
    "274e4ba3": "Raised front bumper.",
    "69242396": "A truncated tail inspired by the Stag, and a fix for the swing-axle rear suspension that had given it a bad reputation.",
    "11cb2b06": "The same engine powered the MG Midget 1500 at the same time.",
    /* mg-midget */
    "9f3a250f": "The tiny, cheap roadster that introduced generations of Britons to the pleasure of open-top driving. Derived from the Austin-Healey Sprite (“Frogeye”). Simple, light, repairable in your own garage.",
    "22fc11b2": "Twin of the Austin-Healey Sprite, from which it differs only by its grille.",
    "f202aadd": "Wind-down windows and door locks: at last.",
    "a5bb0e36": "The Mini Cooper S engine, detuned.",
    "4c737d3c": "Black rubber bumpers and a Triumph Spitfire engine, imposed by American standards.",
    /* honda-prelude */
    "9f3e5c1c": "Honda's pioneering coupé: the first Japanese car with four-wheel steering (4WS). The high-revving VTEC of the 1997 generation. A model of mechanical refinement, revived as a hybrid in 2025.",
    "159786a9": "The world's first purely mechanical four-wheel-steering system.",
    "7d35b64f": "The H22A, one of Honda's most renowned naturally aspirated four-cylinders.",
    "bd038f81": "ATTS actively distributes torque between the front wheels: extremely rare on a front-wheel-drive car.",
    /* ford-mustang-gt */
    "f2e59f69": "The V8 heart of the Mustang range through the ages. The modern naturally aspirated Coyote 5.0 engine carries on the tradition of the V8 rumble. The current Dark Horse is the sharpest version, with a Tremec manual gearbox.",
    "57fe052e": "Light platform: the historic basis of the whole American drag scene.",
    "24e68710": "The 2011 Coyote 5.0 relaunches the line.",
    "2032a37d": "The first Mustang with an independent rear axle.",
    "30433430": "Dark Horse with 500 PS, with a Tremec manual gearbox.",
    /* ford-mustang-classic */
    "cb1e5659": "The inventor of the “pony car” in 1964: a million units in eighteen months, a record. The “Bullitt” Fastback with Steve McQueen is the most legendary. The 428 Cobra Jet and the Boss models are the muscle versions (dedicated entries).",
    "e8279f47": "The 271 PS GT 289 “K-Code” is the most sought after.",
    "2c860e95": "562 units in 1965. Homologated in the B-Production class.",
    "060f151b": "The 428 Cobra Jet was officially rated at 335 PS, well below reality, for insurance reasons.",
    "34956e2c": "Trans-Am homologation.",
    "7570f7df": "Built to homologate the engine in NASCAR. 859 units.",
    /* mercedes-clk-gtr */
    "6c87c1ab": "An FIA GT1 racing car made road-legal in just 25 units, to comply with the rules. Developed in record time. Its roadster version is listed by Guinness as one of the most expensive production cars ever sold new.",
    "4b76a7d5": "Homologation of the FIA GT1 car. 20 coupés and 5 or 6 roadsters depending on the source.",
    /* facel-vega-hk500 */
    "eb36adb5": "The grand French post-war luxury car, with a big American V8. The GT of celebrities: Ringo Starr, Ava Gardner, Stirling Moss. Albert Camus died in a Facel Vega in 1960. A prestigious French brand that has since disappeared.",
    "b51da65c": "The “French Rolls”: a French coupé with an American V8, among the fastest four-seat cars of its time. About 490 units, mostly with automatic gearboxes.",
    /* bmw-30csl */
    "9f146fe1": "“CSL” for Coupé Sport Leichtbau (lightweight construction): aluminium bonnet and doors, thin windows. Its huge rear wing earned it the nickname “Batmobile”. The glorious ancestor of the whole M line, dominant in the European Touring Car Championship.",
    "1218c2ea": "“L” for “Leicht”: aluminium panels, thin windows. The aerodynamic kit of the homologation version earned it the nickname “Batmobile”. Body assembled by Karmann, 1,265 units.",
    /* mercedes-600 */
    "bcb40c17": "The limousine of heads of state and dictators, but also of John Lennon and Elvis. A high-pressure hydraulic system operating windows, doors and seats with incredible smoothness. The height of German luxury during the post-war boom years.",
    "d71c14cc": "Suspension, seats, windows and sunroof controlled by a 200-bar hydraulic circuit. 2,677 units, including 428 Pullmans and 59 Landaulets: the car of heads of state.",
    /* trabant-601 */
    "52ba99d5": "The symbol of East Germany: a “Duroplast” body (resin and cotton fibres), a smoky two-stroke engine. You had to wait more than ten years to get one. Its columns marked the fall of the Berlin Wall in 1989.",
    "60b4c8f8": "A Duroplast body, a plastic reinforced with cotton fibres. 2,818,547 units: the most common car in East Germany.",
    "1782e910": "A Polo engine after the fall of the Wall. 39,474 units in one year, before production stopped for good.",
    /* lancia-thema-832 */
    "6f73e8a4": "A discreet family saloon... with a Ferrari V8 (derived from the 308) under the bonnet, driving the front wheels. “8.32”: 8 cylinders, 32 valves. An electrically retractable rear spoiler. The wolf in the sheepfold, the ultimate Italian refinement.",
    "4e69e43f": "The Ferrari 308's V8 in a family saloon. An electrically retractable rear spoiler.",
    /* autobianchi-a112 */
    "c43ce93c": "The little Italian bombshell, cousin of the Italian Mini. Light and lively, it trained generations of Italian rally drivers thanks to its one-make trophy. The spiritual ancestor of the modern Abarths.",
    "592a6e91": "More than 1.2 million units, assembled at Desio near Milan. It came two years before the Fiat 127, whose layout it foreshadowed.",
    "bdca004a": "The name announces the power: Abarth 58, then Abarth 70 in 1975. One of the first small European sports cars.",
    /* ferrari-f355 */
    "9dec4ae9": "Five valves per cylinder (hence the “5” in the name). Often cited as one of the most beautiful V8 Ferraris ever designed. The first to offer the “F1” paddle-shift gearbox derived from Formula 1. The gate of its manual gearbox is a cult object.",
    "f15d3148": "Five valves per cylinder. Considered one of the most beautiful V8 Ferraris ever designed.",
    /* ferrari-california */
    "ed7446fd": "The first Ferrari with a retractable hard top and the first with a front-mounted V8. Conceived as the entry-level, grand-touring convertible Ferrari. The California T (2014) marked the return of the turbo at Ferrari.",
    "069a1e7f": "The first Ferrari with a retractable hard top and the first with a front-mounted V8.",
    /* alfa-mito */
    "e92a366f": "Alfa's sporty city car, whose name merges Milan (design) and Turin (production). A front end inspired by the 8C Competizione. The Quadrifoglio Verde with its 170 PS 1.4 MultiAir turbo is the hot version, based on the Fiat Punto. Figures for the MiTo 1.4 MPI 78, the entry-level version; it previously carried those of the Quadrifoglio Verde.",
    "8c795061": "The MultiAir hydraulic valve-control system, developed by Fiat.",
    "215db9c8": "The sporty little MiTo, the only modern Alfa based on the Fiat Punto.",
    /* peugeot-504 */
    "988f8143": "Car of the Year 1969. Indestructible, it reigned in Africa and South America, where it was built for decades. The coupé and cabriolet, by Pininfarina, are the most elegant. A multiple winner of the East African Safari Rally. Figures for the 504 GL 2.0 carburettor saloon (published torque 17.1 mkgf); it previously carried those of the PRV V6, reserved for the coupé and cabriolet (504 Coupé entry).",
    "bf8e0136": "Car of the Year 1969. Built in Africa until 2005.",
    "62c8d7a7": "The diesel that built Peugeot's reputation for robustness.",
    "fa94c626": "Pininfarina body.",
    "491ea6d3": "The first PRV V6, developed with Renault and Volvo.",
    /* peugeot-405 */
    "785a221e": "Car of the Year 1988. The T16, with a turbo engine and all-wheel drive, won the Paris-Dakar and climbed Pikes Peak in record time with Ari Vatanen (immortalised by the film “Climb Dance”). The Mi16 is the sporty road version.",
    "ef7ecdc0": "Car of the Year 1988.",
    "80053d9f": "The lion brand's sports saloon, with a chassis praised by all the press of the time.",
    "9e62b8e8": "1,061 units. Its racing cousin won Pikes Peak with Ari Vatanen.",
    /* citroen-c6 */
    "592eb4c0": "Citroën's last large prestige saloon, heir to the DS and the CX. Active hydraulic suspension, concave rear window, head-up display. Jacques Chirac's official car. A commercial failure that became a collector's item. Figures for the 3.0 V6 HDi 240; the entry previously gave it the displacement of the 2.7.",
    "cf56674c": "Concave rear window, head-up display, active bonnet for pedestrians.",
    "9616c6d3": "The last great French cruiser. 23,000 units in seven years.",
    "c590169b": "The only petrol engine in the range, rarely sold against the diesels — hydropneumatic suspension and adaptive damping as standard.",
    "533a7fb8": "The C6's entry ticket — a 4-cylinder less noble than the V6s, but flexible at all revs.",
    "ac7c8690": "440 Nm from 2,000 rpm — the engine that made the C6's reputation as a cruiser.",
    "7eb71424": "Successor to the 2.7 in 2009, particulate filter as standard — 242 km/h, the fastest C6.",
    /* lexus-is */
    "49d7b54a": "Lexus's compact sports saloon, the reliable Japanese rival to the 3 Series. The first generation (Altezza) started the trend for clear LED tail lights, copied everywhere in the 2000s. Figures for the IS III 300h, combined power; Lexus publishes no system torque for its planetary-gear hybrid. It previously carried those of the IS 350 V6.",
    "6efe6dcf": "Sold in Europe as an alternative to the 3 Series.",
    "fbddd5bd": "The Supra's engine in naturally aspirated form.",
    "754a521b": "More aggressive styling, the reliable Japanese alternative to the 3 Series.",
    "dadea1a6": "Lexus's first “F” model. Exhaust with four stacked outlets.",
    "af40089d": "The hybrid version, rare on a rear-wheel-drive sports saloon.",
    /* mitsubishi-3000gt */
    "d823d687": "A Japanese technology showcase of the 90s: four-wheel steering, active aerodynamics (moving wing and splitter), all-wheel drive, variable-geometry exhaust. Sold as the Dodge Stealth in the United States. Capped at 280 PS in Japan.",
    "60e7f8d5": "Packed with technology: four-wheel steering, active aero, all-wheel drive. The VR-4 version exceeds 280 PS.",
    "32fe096e": "Active front and rear aerodynamics, variable-geometry exhaust: a 1990 technology showcase.",
    /* ford-focus-rs */
    "af77f277": "The Mk3 (2016) was the first all-wheel-drive Focus RS, with a Drift mode that sends torque to the rear. The Mk2 with its Volvo-sourced turbocharged five-cylinder, front-wheel drive only, remains a cult car.",
    "d89763a7": "4,501 units, all in Imperial blue. Widened tracks, 70% specific parts.",
    "202839a6": "RevoKnuckle front axle designed to contain the torque. The five-cylinder gives it its distinctive tone.",
    "69082b5f": "500 units, all in matt black.",
    "84804a68": "Rear twin-clutch drivetrain and an unapologetic Drift mode — a first on a production compact.",
    /* chevrolet-corvette-z06 */
    "1e883e87": "The 5.5 flat-plane-crank V8 screams up to 8,600 rpm, unheard of on a Corvette, with a sound close to a Ferrari's. Derived from the engine of the C8.R racing Corvette. The most powerful naturally aspirated production engine in the world at its launch.",
    "b200bb98": "The Z06 name returns, borrowed from a 1963 racing option: a lightened fixed-roof coupé, track-oriented.",
    "2d035aeb": "Dry sump, titanium con-rods and seven litres of displacement.",
    "47572770": "The first factory supercharger on a Z06.",
    "b9fc9086": "Mid-mounted engine, 8,600 rpm: the most powerful naturally aspirated production V8 ever built.",
    /* dodge-hellcat */
    "e7a23d93": "Delivered with two keys: the red one unlocks full power, the black one limits it to 500 PS. The ethanol-fuelled Demon 170 version exceeds 1000 PS and was banned from NHRA drag strips without a roll cage. The final firework of the V8 muscle car.",
    "0093ee42": "707 hp SAE: the first supercharged production HEMI.",
    "560c1d4a": "797 hp SAE, with parts inherited from the Demon.",
    /* ferrari-296-gt3 */
    "86874a65": "The customer racing car derived from the 296 GTB, a GT-class winner at Le Mans from its debut. The twin-turbo V6, developed for racing, powers private teams all over the world in GT3 championships.",
    "d792ff1f": "Developed with Oreca. Victory at the Spa 24 Hours in its first year.",
    /* porsche-911-rsr */
    "a4ef1844": "Unique in 911 history: its engine moved to a mid-mounted position (ahead of the rear axle) for racing, rather than hanging out at the back. A multiple class winner at Le Mans. The song of the naturally aspirated racing flat-6.",
    "027f624a": "The only 911 in history with a mid-rear engine: the gearbox moved behind the axle to free up room for the diffuser.",
    /* mercedes-amg-gt3 */
    "f640e788": "One of the most successful and widespread GT3 cars in the world, entered by countless customer teams. It keeps the SLS's glorious naturally aspirated 6.2 V8, against the turbo trend, for its reliability and sound.",
    "f15da0c8": "AMG keeps the big naturally aspirated V8 for racing while the road car has switched to the twin-turbo 4.0. The darling of customer teams.",
    /* bmw-m4-gt3 */
    "0cbed3e1": "BMW's customer GT3 car, based on the P58 straight-six derived from the road-going M4. The M4's huge vertical grille is kept and exaggerated for racing. Winner of the Daytona and Nürburgring 24 Hours.",
    "bf781e8b": "Replaces the M6 GT3. Victory at the Daytona 24 Hours and at the Nürburgring.",
    /* citroen-xsara-wrc */
    "cf00a03d": "The car of Sébastien Loeb's first titles (2004-2005), launching the greatest dynasty in rallying history: nine consecutive world titles. The start of French dominance in the WRC.",
    "84bf5116": "Three manufacturers' titles and Sébastien Loeb's first three drivers' titles.",
    /* peugeot-206-wrc */
    "d61d2e68": "Three consecutive manufacturers' titles (2000-2002) with Marcus Grönholm at the wheel. The racing 206, with its much-widened tracks, had almost nothing left in common with the little city car it derived from.",
    "996e73b7": "Longer wheelbase than the production 206. Three consecutive manufacturers' titles, from 2000 to 2002.",
    /* subaru-impreza-wrc */
    "57ae546e": "The legendary blue 555 livery and the exploits of Colin McRae, Richard Burns and Petter Solberg: three drivers' titles and the flat-4 “boxer rumble” that became a cult sound. One of the most loved rally cars of all time.",
    "e1b4dbe4": "Blue and gold 555 livery. Drivers' title for Colin McRae in 1995, then for Richard Burns in 2001.",
    "e4decf35": "Petter Solberg world champion in 2003. Subaru withdrew at the end of 2008.",
    /* toyota-gr-yaris-rally1 */
    "a3095e78": "The car of the WRC's hybrid era, dominant in the championship. The road-going GR Yaris (dedicated entry) was developed specifically to homologate this rally beast: a reverse approach that has become rare.",
    "9a3502e3": "Tubular structure, no more active centre differential. Manufacturers' and drivers' titles from the very first hybrid season.",
    /* nhra-topfuel */
    "2dd3834d": "More than 11,000 PS, running on nitromethane. 0 to 500 km/h in under 4 seconds over 300 metres: the fastest-accelerating land vehicles ever built. The engine is rebuilt after every run, so extreme are the stresses.",
    "54d6efcf": "0 to 160 km/h in under a second. Over 530 km/h at 300 metres. The engine is completely rebuilt between every run.",
    /* woo-sprintcar */
    "9f10e775": "The huge wing on the roof generates colossal downforce on the dirt ovals. 900 PS for 635 kg, with no gearbox or starter (pushed to start). The raw spectacle of American dirt-track racing.",
    "fa13d28d": "About 640 kg with the driver. Giant wings adjustable during the race, on a dirt oval.",
    /* dallara-ir18 */
    "4958d300": "The single chassis for the entire IndyCar field. On super-ovals like Indianapolis, it exceeds 380 km/h. The “Aeroscreen” protective halo was introduced on it. It runs on ethanol, on road courses as well as ovals.",
    "bd7126ef": "A single chassis for the whole field. Aeroscreen halo since 2020. Over 380 km/h on an oval.",
    /* porsche-917 */
    "eaf62892": "Porsche's first Le Mans wins (1970 and 1971). Reputed to be terrifying to drive at first. Star of Steve McQueen's film “Le Mans”, in the blue and orange Gulf livery that became iconic. The Can-Am 917/30 version exceeded 1100 PS with a turbo.",
    "4128725c": "Porsche's first overall Le Mans win, in 1970. A 42 kg tubular chassis.",
    "60ff315f": "Long-tail version: 386 km/h on the Hunaudières straight in 1971, a record that stood for twenty-seven years.",
    "507b0dc8": "The most powerful circuit racing car ever built. It killed the Can-Am championship with its dominance.",
    /* porsche-956-962 */
    "b0289c18": "The most successful racing car in Le Mans history. Porsche's first ground-effect chassis. Stefan Bellof set a lap record at the Nürburgring in it in 1983 that stood unbeaten for 35 years. Total domination of Group C.",
    "418dc724": "Porsche's first aluminium monocoque and ground-effect chassis. A clean sweep of the Le Mans podium in 1982. Bellof's Nürburgring record of 6:11, which stood for thirty-five years.",
    "3626a971": "Pedal box moved back behind the front axle line for safety. Le Mans wins in 1986 and 1987.",
    /* porsche-919 */
    "75f3726c": "Three consecutive Le Mans wins (2015-2017). Its “Evo” version, freed from the rules, broke the outright Nürburgring lap record for all categories in 2018 (5'19), smashing the F1 time.",
    "e71ec97d": "Three consecutive Le Mans wins, 2015 to 2017. An 800 V system, a first in competition.",
    "c981f8aa": "Freed from the regulations: 5:19 at the Nürburgring in 2018, the outright record for all categories.",
    /* porsche-963 */
    "36e6c6d3": "Porsche's return to the top of endurance racing in the Hypercar/LMDh class. An engine derived from the V8 of the 2006 RS Spyder. Entered at Le Mans and in IMSA to renew the brand's immense record.",
    "daa47cd5": "Multimatic chassis common to the LMDh class. Eligible for both Le Mans and IMSA.",
    /* audi-r18 */
    "f97c2ce6": "The first hybrid to win the Le Mans 24 Hours (2012). Audi dominated endurance racing with diesel for a decade, revolutionising the discipline. LED then laser headlights, developed in racing before the road.",
    "31592d0c": "Audi's first closed prototype since 1999.",
    "bd400f81": "Energy stored by a flywheel, not a battery. Le Mans wins in 2012, 2013 and 2014.",
    /* toyota-ts050 */
    "eb066065": "The car of Toyota's first Le Mans win (2018), after years of cruel disappointments, including the breakdown three minutes from the finish in 2016. A hybrid system with over 1000 PS combined.",
    "90df463c": "Toyota's first Le Mans win in 2018, after nineteen attempts. The switch from naturally aspirated to turbo dates from 2016.",
    /* toyota-gr010 */
    "cb56edc1": "The Hypercar that succeeded the LMP1 cars, extending Toyota's dominance at Le Mans into the new era. Power capped by the rules at about 680 PS to tighten the competition.",
    "29cee62f": "Le Mans wins in 2021 and 2022, extending the run begun with the TS050.",
    /* ferrari-330p4 */
    "c5606334": "Ferrari's legendary one-two-three at Daytona in 1967, in response to Ford's at Le Mans the year before, immortalised by a famous photo. Only four units. One of the most beautiful racing cars ever built.",
    "5ae40d3a": "A one-two-three at the 1967 Daytona 24 Hours, in response to Ford's one-two-three at Le Mans in 1966. Four units built.",
    /* ferrari-499p */
    "84350c67": "Ferrari's victorious return to Le Mans in 2023, for the race's centenary, half a century after its last entry at the top level. Then winner again in 2024. A perfectly scripted historic comeback.",
    "daa16a55": "A Le Mans win on its return in 2023, fifty years after the last works Ferrari prototype. A second win in 2024.",
    /* mazda-787b */
    "1b085ce2": "The only rotary-engined car to have won the Le Mans 24 Hours (1991), and the only Japanese win before Toyota. Its four-rotor engine screaming beyond 9,000 rpm produces one of the most famous sounds in motorsport. The rotary was banned the following year.",
    "352cc60b": "9,000 rpm. The only win for a rotary engine and the only Japanese win at Le Mans before 2018. The rotary was banned the very next year.",
    /* peugeot-905 */
    "08ad62bd": "Two Le Mans wins (1992, 1993) and two World Sportscar Championship titles. Peugeot's winning return to endurance racing, with a screaming naturally aspirated V10. It revived French motorsport.",
    "ed557803": "Engine derived from F1. A one-two at Le Mans in 1992, a one-two-three in 1993.",
    /* peugeot-908 */
    "2a5207a2": "Winner at Le Mans in 2009, the only car to break Audi's diesel dominance of the time. A racing V12 turbodiesel with colossal torque, almost silent. The Peugeot-Audi duel of the late 2000s was one of the most intense in history.",
    "2b9fa530": "A Le Mans win in 2009, ending Audi's run. A particulate filter required by the rules.",
    /* peugeot-9x8 */
    "907c62c6": "The Hypercar with a radical design: at first it had no rear wing, a unique aerodynamic gamble in the class, before getting one in 2024. Peugeot's return to Le Mans in the new era.",
    "18491f89": "A radical aerodynamic gamble: no rear wing, with downforce coming from the flat floor. A wing was finally added in 2024.",
    /* jaguar-xjr9 */
    "a57deaf0": "Jaguar's victory at Le Mans in 1988, ending seven years of Porsche dominance. The memorable purple and white Silk Cut livery. A naturally aspirated seven-litre V12, going against the turbos of the time.",
    "90444b19": "Prepared by Tom Walkinshaw Racing. A Le Mans win in 1988, ending seven years of Porsche rule.",
    /* alpine-a424 */
    "a40d4048": "Alpine's return to the top of endurance racing in the Hypercar class, in French racing blue. A major commitment for the brand, more than 45 years after its last exploits at Le Mans with the A442, victorious in 1978.",
    "b070416f": "Oreca chassis. Alpine's return to the top of world endurance racing.",
    /* mclaren-mp44 */
    "73231c08": "15 wins in 16 races, the most dominant season in F1 history. Driven by Senna and Prost. A revolutionary near-reclining driving position by Gordon Murray. The last season of the turbo era before turbos were banned.",
    "f28f61ea": "15 wins in 16 Grands Prix with Senna and Prost. The highest success rate in F1 history.",
    /* ferrari-f2004 */
    "7ea747b1": "Perhaps the fastest F1 car of all time: some of its lap records stood for more than 15 years. The V10 screamed to 19,000 rpm. Schumacher won 13 of the season's 18 races, a record.",
    "e26249a3": "15 wins out of 18 races. Michael Schumacher's seventh title. Several of its lap records stood for more than fifteen years.",
    /* ferrari-312t */
    "2f808e8a": "Transverse gearbox (the “T”) to centralise the masses. Niki Lauda and Jody Scheckter took Ferrari to titles. The 312T saw Lauda's crash and heroic return in 1976, immortalised by the film “Rush”.",
    "64304adf": "The transverse gearbox, hence the T. Drivers' titles for Lauda in 1975 and 1977, and Scheckter in 1979.",
    /* williams-fw14b */
    "ae6577e6": "The most technologically advanced F1 car of its time: active suspension, traction control, ABS, semi-automatic gearbox. Nigel Mansell dominated the season. These electronic aids were banned the very next year.",
    "efda7949": "Active suspension, traction control, ride-height control. Nigel Mansell: 9 wins, title secured in August.",
    /* lotus-72 */
    "48e4efab": "Radiators moved to the sidepods (wedge-shaped nose), inboard brakes, anti-dive suspension: a revolution by Colin Chapman. The legendary black and gold John Player Special livery. Three manufacturers' titles.",
    "78587c9c": "Side radiators, inboard brakes, a wedge shape: it defined the layout of the modern F1 car. Titles for Rindt in 1970 and Fittipaldi in 1972.",
    /* tyrrell-p34 */
    "27748166": "The only six-wheeled F1 car to have won a Grand Prix (Sweden 1976). Four small 10-inch front wheels to reduce aerodynamic drag while keeping grip. One of the most unusual cars in the history of the sport.",
    "966cb0eb": "Four small wheels at the front to reduce drag. A one-two at the 1976 Swedish Grand Prix: the only victorious six-wheeled F1 car.",
    /* brabham-bt46b */
    "0150a9e9": "A huge rear fan sucked the air from under the car to press it to the ground, creating colossal ground effect. It won its first and only race (Sweden 1978, Lauda), and was immediately withdrawn by Bernie Ecclestone before being banned.",
    "5c118d4f": "A fan sucked the air from under the car, officially for cooling. A crushing win in Sweden, then voluntary withdrawal by Bernie Ecclestone before a ban.",
    /* redbull-rb19 */
    "c6437895": "The most dominant F1 car of the modern era: 21 wins in 22 races in 2023, 19 of them for Max Verstappen. Designed under the aerodynamic direction of Adrian Newey, also the father of the Aston Valkyrie.",
    "31cebe11": "21 wins in 22 Grands Prix. Verstappen won 19 of them: the most dominated season in history.",
    /* mercedes-w11 */
    "10c8553d": "Considered one of the most accomplished F1 cars of the hybrid era. The DAS (Dual Axis Steering) system let the driver change the toe of the wheels by pulling on the steering wheel, an innovation immediately banned. 13 wins, title for Hamilton.",
    "8f621494": "DAS variable-geometry steering, banned the following year. Pole at Monza in 2020 at an average of 264.362 km/h: the fastest in history.",
    /* renault-r25 */
    "31bbed20": "The F1 car that gave Fernando Alonso his first world title and Renault its first constructors' title. The last world-champion V10 before the switch to V8s. The famous “mass damper” made its debut on it.",
    "657d3643": "Fernando Alonso's first world title, and Renault's first drivers' and constructors' double.",
    /* cupra-leon */
    "7e5b18b9": "The hot hatch of the Cupra brand, born when SEAT's sporting arm became independent. It shares its base and mechanicals with the Golf GTI/R, but with a more Latin and assertive character and design.",
    "a274d120": "The e-Hybrid has 245 PS combined.",
    "63b75681": "300 PS for the five-door, 333 PS for the estate, 272 PS combined for the VZ e-Hybrid.",
    /* hyundai-i20n */
    "0230415b": "The little Korean bombshell, developed by the N division headed by Albert Biermann (formerly of BMW M). Directly inspired by the i20 that won the WRC World Rally Championship. A mechanical straight-talker praised by the press.",
    "fc761f20": "1,190 kg. Road-going sister of the i20 N Rally1 entered in the world championship.",
    /* kia-stinger */
    "de70fcab": "The large sporty 4-door coupé that surprised everyone with its dynamic qualities, developed partly under the guidance of Albert Biermann and tested at the Nürburgring. Proof that Kia could take on the Germans.",
    "318622dd": "The large Korean 4-door coupé that surprised everyone with its dynamic qualities.",
    "0d54fd21": "Chassis developed at the Nürburgring by Albert Biermann's team. A rear-wheel-drive Korean saloon: a deliberate anomaly.",
    "871ae1b8": "Arrived later in France — originally reserved for the American market.",
    "5106081c": "The top of the range, all-wheel drive only in France.",
    "6d4a6f9b": "For a long time the only engine that really made sense for the French market, because of the emissions tax.",
    /* genesis-g70 */
    "7fc71ed4": "The first Genesis (Hyundai's premium brand) sold in Europe, an unashamed ambition against the 3 Series and C-Class. It shares its rear-wheel-drive platform with the Kia Stinger. Generous warranty and equipment to stand out.",
    "b93dd779": "The first Genesis sold in Europe, an unashamed premium ambition against the Germans.",
    "a3419576": "Platform shared with the Kia Stinger. The G70 Shooting Brake was designed specifically for Europe.",
    /* suzuki-jimny */
    "61b7ad43": "Tiny but a true 4x4 with a ladder chassis and transfer case, with off-road ability that humiliates much bigger and more expensive SUVs. A cult object, built without interruption since 1970, timeless.",
    "481866ee": "The miniature 4x4 that goes where the big ones get stuck.",
    "80a5c210": "Tiny but a true 4x4 with a ladder chassis and transfer case: astonishing off-road ability.",
    "d2532879": "A return to angular styling. Withdrawn from the European market in 2020 because of CO2 standards, then back as a commercial vehicle.",
    /* chevrolet-corvette-c2 */
    "77a69025": "The 1963 split rear window, dropped after a year, makes it the most sought-after Corvette. The L88 with the 427 engine is a racing beast disguised as a road car.",
    "9d94cc2d": "The first Corvette with independent rear suspension. The 1963 split-window car is the most valuable.",
    "4eb8331d": "The 1967 L88, officially 430 PS, actually produced more than 550. 20 units.",
    /* chevrolet-corvette-c3 */
    "72739653": "“Coke bottle” styling with curvaceous wings, inspired by the Mako Shark concept. The most produced of the classic Corvettes, a symbol of 70s America. Power falling with the emissions standards of the time.",
    "16b4b076": "“Coke bottle” body. The drop in power after 1972 reflects the switch to emissions standards.",
    "ac72fcd5": "The 1971 LS6 closes the big-block era.",
    /* chevrolet-camaro-classic */
    "8d1e5212": "Chevrolet's answer to the Ford Mustang. The Z/28 for Trans-Am racing, the SS 396 and above all the COPO 427s (ordered off-catalogue) are the most sought after. An absolute muscle car icon.",
    "03d9a0af": "Chevrolet's answer to the Mustang. The SS 396 and the COPO 427s are the most sought after.",
    /* chevrolet-belair */
    "1fcbf48b": "The “Tri-Five” (1955-1957) with its chrome fins is the absolute icon of fifties American car styling. A symbol of the post-war American dream, star of classic car meets.",
    "24e5bf4c": "The “Tri-Five”, the absolute icon of 50s American style.",
    /* dodge-charger-classic */
    "40c45230": "The muscle car from the film “Bullitt” (the villain's car) and the series “The Dukes of Hazzard” (the General Lee). The V8 426 HEMI is the holy grail. Its grille with hidden headlights and its sloping tail are iconic.",
    "aa0f6f6a": "The silhouette of Bullitt and Fast & Furious.",
    "d270c781": "About 1% of 1968 Chargers got one. Now the most expensive.",
    /* shelby-cobra */
    "b8afcfb7": "Carroll Shelby slipped a big Ford V8 into the light chassis of the British AC Ace: the result is a brutal bombshell. One of the most replicated cars in history, the original being worth a fortune.",
    "d7d0d342": "British AC Ace chassis, American Ford engine: Carroll Shelby's recipe.",
    "92c11aef": "About 1,070 kg for 425 PS. The “Semi-Competition” cars are the most valuable.",
    /* plymouth-barracuda */
    "dd14f8d9": "The 1971 Hemi 'Cuda is one of the most expensive muscle cars at auction, a few examples exceeding millions. The 1971 Hemi convertible is extremely rare (a handful built).",
    "8992f3d4": "The 1971 Hemi Cuda is one of the most expensive muscle cars at auction today.",
    "6576085e": "The 1971 HEMI convertible: only a few units, among the most expensive American cars at auction.",
    /* hummer-h1 */
    "a1e00cda": "The civilian version of the military Humvee, popularised by Arnold Schwarzenegger, who was the first to demand one. Nearly 2.20 m wide, with hub reduction gears (“portal axles”) for enormous ground clearance.",
    "53ba42ca": "Civilian derivative of the military Humvee. Central tyre inflation from the cabin.",
    /* tesla-roadster */
    "078e7bff": "The car that launched Tesla, on a Lotus Elise chassis. The first production electric car to exceed 320 km of range and to win people over with performance rather than ecology alone. It proved that electric cars could be desirable.",
    "7e150e9b": "Chassis derived from the Lotus Elise; final European assembly at Lotus in Hethel.",
    "d1f06974": "288 hp. About 2,450 Roadsters sold in more than thirty countries.",
    /* saleen-s7 */
    "2ea496cd": "The first all-American mid-engined supercar able to rival Europe. Ground effect so powerful that it could, in theory, drive on the ceiling of a tunnel at high speed. Scissor doors.",
    "c66e9dbe": "550 hp SAE. Tubular chassis and carbon body.",
    "efc93c63": "750 hp SAE. A few units raised to 1,000 PS by the Competition option.",
    /* hennessey-venom-f5 */
    "a764e6fa": "The “Fury” V8 of over 1800 PS aims for more than 500 km/h, a world record never officially ratified to date. Named after the F5 tornado scale, the most violent. A hand-built Texan hypercar.",
    "9e59ac64": "1,817 hp. Carbon chassis designed in-house.",
    "a1029a2a": "30 units planned.",
    "8712bc88": "Revised aerodynamics and suspension for the track. 24 coupés.",
    /* ssc-tuatara */
    "c1bd5d07": "Designed to break the speed record, with a drag coefficient of only 0.279. Its first record attempt was disputed and then invalidated, but later runs placed it among the fastest. It runs on E85 for full power: 1,750 hp, i.e. 1,774 PS (1,350 hp on petrol).",
    "48fac3c1": "1,750 hp on ethanol, 1,350 hp on petrol. 100 units planned.",
    /* czinger-21c */
    "ae642e53": "Two seats in tandem (driver in front, passenger behind), a novel layout dictated by aerodynamic constraints. Structure designed and made with artificial intelligence and 3D printing, an industrial first. Figures for the production version (1,250 hp, i.e. 1,267 PS); 1,350 hp is a paid option.",
    "06d172ec": "3D-printed parts, two seats in tandem. 80 units. Power raised with successive versions; no torque published.",
    /* lexus-lc500 */
    "c8d51feb": "A large coupé with concept-car styling that went into production almost intact, a rare thing. The naturally aspirated 5.0 V8 with a carefully tuned sound, on a ten-speed gearbox. Proof that Lexus can do emotion. Figures for the V8 LC 500; the LC 500h hybrid, with no published system torque, is not described here.",
    "1f026fc5": "The LF-LC concept built almost without modification. One of the last large naturally aspirated V8 coupés.",
    /* lexus-rcf */
    "09e250e0": "Lexus's sports coupé with its naturally aspirated 5.0 V8, going against the prevailing turbo downsizing. The Track Edition, lightened with carbon, sharpens it all for the track. Reliability and sound as expected.",
    "456b1baf": "One of the last mass-produced naturally aspirated V8s.",
    "b48a2473": "Lightened by 80 kg: carbon, Brembo carbon-ceramic brakes, titanium exhaust.",
    /* alpine-a290 */
    "938c00fd": "The first electric Alpine and the brand's first sporty city car, based on the Renault 5 E-Tech. A return to its roots: Alpine was born turning small popular Renaults into sports cars.",
    "9a0a623b": "The first electric Alpine. Based on the R5 E-Tech, with widened tracks and a limited-slip differential.",
    /* citroen-xsara */
    "5bc8757e": "The Xsara WRC gave Citroën its first World Rally Championship titles with Sébastien Loeb (2004-2005), launching the greatest dynasty in WRC history. The VTS 2.0 16v is the sporty road version.",
    "79fabd4f": "The rally Xsara VTS carried Citroën to its first WRC titles with Loeb.",
    "acd2e881": "306 GTI-6 mechanicals, without the 6-speed gearbox.",
    /* citroen-c1 */
    "fece5986": "Triplet sister of the Peugeot 107/108 and Toyota Aygo, built on the same line in the Czech Republic. The quintessential minimalist city car, designed for price and urban frugality.",
    "8d62c0d7": "Triplet sister of the Peugeot 107 and Toyota Aygo, assembled on the same line in the Czech Republic.",
    /* citroen-ami */
    "86524985": "An electric quadricycle that can be driven from age 14 in France, without a licence. Mirror-image doors (one opens at the front, the other at the rear) so the same parts fit left and right, cutting costs.",
    "36fd26e9": "A light quadricycle that can be driven from age 14 in France. 75 km/h maximum, mirror-image doors to cut costs.",
    /* ds-3 */
    "dfbd50cf": "Born as the Citroën DS3 in 2009, the champion of personalisation with its contrasting roof. It became part of the stand-alone DS brand in 2015. The 208 PS Performance version uses the 1.6 THP developed with BMW.",
    "5255c683": "Born as the Citroën DS3 in 2009, it became part of the stand-alone DS brand in 2015. The 208 PS Performance version.",
    /* matra-murena */
    "ab2cd4a7": "Three seats abreast and a mid-mounted engine, like the Bagheera it derives from. The first production car with a fully galvanised body against rust. The tuned Murena 4S is the most sought after.",
    "4a26a27a": "Three seats abreast, like the Bagheera. The first production car with a fully galvanised body.",
    "20cb7509": "Three seats abreast and a mid-mounted engine: the Murena, the last Matra sports car.",
    "e8ab94af": "480 kits sold. The fastest and rarest of the Murenas.",
    "8fc690c1": "Three seats abreast like the Bagheera that preceded it — a configuration unique on the market.",
    "df6d4a9b": "Central steel backbone chassis, polyester body — the version recommended by the press of the time.",
    /* vw-combi */
    "949662aa": "The van that symbolised the hippie movement and the counter-culture of the 60s and 70s. The “Bulli”, derived from the Beetle, adored by collectors and camper-van fans. The T1 with a split windscreen is the most valuable.",
    "5e6c3ab0": "The van that symbolised the hippie movement and the counter-culture of the 60s and 70s. The “Bulli” adored by collectors.",
    /* bmw-serie7 */
    "85df4ed4": "BMW's flagship saloon, the showcase of its technologies. The i7 offers a 100% electric version. The current generation, with its optional 31-inch cinema screen that deploys in the rear.",
    "d00efc61": "BMW's flagship saloon. The i7 is its 100% electric version.",
    /* bmw-x6 */
    "e43a8365": "The inventor of the SUV-coupé segment in 2008, a bet on style over practicality, much copied since. Figures for the X6 xDrive40i (G06, 2019); the X6 M appears on the X5 M / X6 M entry.",
    "830973c5": "The inventor of the SUV-coupé segment, much copied since. The X6 M exceeds 600 PS.",
    /* bmw-i3 */
    "8d5fe496": "A carbon-fibre passenger cell on a mass-produced car, a world first. Rear-hinged rear doors, an interior in recycled materials and natural fibres. An optional range extender using a scooter petrol engine. Figures for the i3 170 PS (60 Ah, without range extender); it previously carried those of the 184 PS i3s.",
    "5dab96ee": "A carbon passenger cell on a mass-produced car, a world first.",
    /* fiat-126 */
    "e3a28dfd": "The 500's replacement. Mass-produced in Poland (“Maluch”, the little one), where it put the whole country on wheels and remains a popular and beloved icon, like the 2CV in France.",
    "a1636eb8": "The 500's replacement. Mass-produced in Poland, where it remains a popular icon.",
    /* fiat-punto */
    "4a77a1e8": "Car of the Year 1995. The GT Turbo and later the Abarths (Grande Punto SuperSport with 180 PS) are its sought-after hot versions. A mass-market city car ubiquitous in Europe for 25 years. Figures for the Grande Punto 1.4 8v; the Punto I and the GT, HGT and Abarth have their own entries.",
    "193ac141": "The common-rail JTD diesel, a pioneering Fiat technology, powers this generation.",
    "0d92e82b": "Its European career ended in 2018.",
    /* seat-ibiza */
    "30e64c17": "The early generations were styled by Giugiaro with mechanicals developed with Porsche (“System Porsche” on the rocker covers). The Cupra and the Bocanegra are the sporty models of the line. Figures for the Ibiza V 1.0 MPI 80; the Cupra has its own entry.",
    "f485cf8a": "The early generations were styled by Giugiaro, with System Porsche mechanicals.",
    "dbd028d8": "Mass-market generations, cousins of the Polo under the skin.",
    "047cd224": "The group's first car on the MQB A0 platform.",
    "fa3b5390": "MQB A0 platform, the same as the Polo VI and the Fabia IV.",
    "66c3ba92": "The most widespread engine; the Cupra has its own entry.",
    /* seat-arona */
    "2f31bf2a": "A small urban SUV derived from the Ibiza, a SEAT best-seller. A customisable contrasting roof and a youthful spirit, on the VW group's MQB A0 platform shared with the Polo. Figures for the Arona 1.0 TSI 95.",
    "e21a14f8": "A small urban SUV derived from the Ibiza, a SEAT best-seller.",
    "fa938d72": "Same three-cylinder as the Ibiza V, on the same MQB A0 platform.",
    "bd9ab09f": "Same engine, 25 Nm more.",
    /* cupra-formentor */
    "c892ddef": "The first model designed specifically for Cupra, with no SEAT equivalent. The VZ5 uses the Audi RS3's turbocharged five-cylinder, with its inimitable sound, built in a limited series. Figures for the Formentor VZ 2.0 TSI 310; the VZ5 has its own entry.",
    "0f286503": "The first model designed specifically for Cupra, with no SEAT equivalent.",
    /* toyota-2000gt */
    "f2656f69": "The coupé that proved to the world that Japan could build a dream GT. Developed with Yamaha. Only 351 units. A custom open-top version appears in the James Bond film “You Only Live Twice”.",
    "e35b95b4": "Cylinder head developed by Yamaha. Two special convertibles made for You Only Live Twice, James Bond in Japan. 351 units.",
    /* toyota-ae86 */
    "c7feb5d3": "The “Hachi-Roku”. A light and affordable rear-wheel-drive car that became a drift legend and the hero of the manga “Initial D”. The small high-revving 4A-GE and the chassis balance make it a worldwide cult icon.",
    "25711267": "About 950 kg. The last rear-wheel-drive Corolla.",
    "ce344b11": "The silhouette of Initial D. It became the worldwide symbol of drifting.",
    /* honda-s2000 */
    "e7b1ff66": "120 PS per litre naturally aspirated, a long-standing production record. The VTEC screams up to 9,000 rpm. A pure, uncompromising rear-wheel-drive roadster, built for Honda's 50th anniversary. The manual gearbox with the most precise shift on the market.",
    "2aff5c9e": "9,000 rpm and 120 PS/L: a record specific output for a production naturally aspirated engine. A rear axle reputed to be demanding.",
    "be460b05": "Larger displacement and a rev limiter lowered to 8,200 rpm to gain torque and traction.",
    "746ad380": "Specific aero, no soft top. 699 units.",
    /* honda-crx */
    "adc50f92": "A small, light and efficient coupé, whose VTi/Si version brought VTEC to the masses. The del Sol generation (1992) adds a retractable electric targa roof. A mechanical toy adored by purists. Figures for the CR-X 1.6i-16 (ED9, 1987); the VTEC VTi is rated at 150 bhp.",
    "154008e3": "Under 850 kg. The economy coupé turned cult car.",
    "150540ea": "The first production VTEC sold in Europe. 7,800 rpm for 850 kg.",
    "38984732": "Removable targa roof, stowable in the boot.",
    /* mazda-rx7-fc */
    "add18f4c": "The second RX-7, with styling inspired by the Porsche 944. The turbocharged Wankel rotary, compact and mounted high, gives a very low centre of gravity. Balance close to 50/50, a delight on track.",
    "a14e676b": "The FC, the second RX-7, with a rotary engine, also offered in a turbo version.",
    "c444d88c": "Multi-link rear suspension and a toe-correcting rear axle system.",
    /* mazda-rx8 */
    "faf90484": "Four doors opening in opposite directions with no central pillar, a tour de force on a coupé. The world's last production rotary engine, screaming to 9,000 rpm but thirsty for oil and fuel. An endearing UFO.",
    "fd78b961": "Four doors opening in opposite directions, with no central pillar: a unique rotary saloon.",
    "0334f6b1": "9,000 rpm. Rear-hinged rear doors and four real seats: a rotary family car.",
    /* subaru-wrx-sti */
    "f162a1e3": "Subaru's rally weapon: three WRC world titles (1995-1997). The turbocharged flat-4 and its characteristic “boxer rumble” (due to its original unequal-length headers). DCCD driver-controlled centre differential.",
    "aa9ea5d3": "Saloon and estate versions. Six successive versions in Japan.",
    "12214bf9": "424 units. Widened wings, 2-door coupé. The most valuable Subaru.",
    "804d3ff9": "Very divisive round headlights (2000–2002).",
    "6e6238f0": "2003–2005. The American market gets the 2.5.",
    "73a9e512": "2006–2007. The most accomplished GD.",
    "6c4217d5": "5-door body, then the saloon returned in 2011.",
    "4e96269d": "The last STI with the EJ engine. The Final Edition series closed the line in Japan in 2019.",
    /* subaru-brz */
    "4efa6f5e": "Twin of the Toyota GR86, born of the Subaru-Toyota partnership. A rare rear-wheel-drive Subaru (the brand is known for its all-wheel drive). The naturally aspirated flat-4 and featherweight mass put fun before raw power.",
    "3072d039": "Twin of the GT86, with slightly more neutral chassis tuning.",
    "2ba8a1e7": "Twin of the Toyota GR86, born of a Subaru-Toyota partnership. Light and affordable rear-wheel drive.",
    /* mitsubishi-evo */
    "0ad92e97": "The sworn rival of the Subaru Impreza, forged in the same rally war. Tommi Mäkinen won four consecutive WRC titles (1996-1999) at its wheel. The Evo X's S-AWC system is a pinnacle of traction.",
    "9841303d": "Based on the Lancer, born to homologate Mitsubishi in the World Rally Championship.",
    "47825541": "AYC active yaw control appears on the V.",
    "fc9f9ddf": "Titanium-wheel turbo, lowered suspension. The most sought after of the whole line.",
    "52d49120": "The sworn rival of the Subaru Impreza WRX STI, forged in the same rally war.",
    "0acd5cc6": "MIVEC variable valve timing: the last and best of the 4G63s.",
    "7011f9e2": "New aluminium engine. SST dual-clutch gearbox on the MR.",
    "48db0701": "The last Evo, 2015. The end of a twenty-three-year line.",
    /* nissan-micra */
    "81bb0bfa": "Nissan's global city car, Car of the Year 1993 (K11). The rare 160 SR and above all the 100% racing Micra (Micra Cup) give it a little-known sporty side. The latest generation shares its base with the Clio.",
    "7c0500d4": "Car of the Year 1993.",
    "d7d326dc": "The 2017 K14 moves to the Renault Clio platform.",
    /* nissan-leaf */
    "533e4ccf": "The first mass-produced electric car to be a worldwide success, more than 600,000 units. It brought electric cars to the mass market before Tesla. The e-Pedal system lets you drive with a single pedal. Figures for the Leaf II 40 kWh; it previously carried those of the 62 kWh e+ (217 PS).",
    "72610444": "The world's first mass-produced electric car. More than 500,000 units.",
    "d321ed97": "e-Pedal lets you drive with one foot.",
    /* toyota-celica */
    "ccf3c33a": "An emblematic coupé over seven generations. The turbocharged all-wheel-drive GT-Four was World Rally Champion. The last generation (T230), with its angular styling and high-revving 1.8 VVTL-i, closes the line. Figures for the Celica T23 1.8 VVT-i; the GT-Fours have their own entries.",
    "ec4490d1": "The first GT-Four: born to homologate Toyota in the World Rally Championship.",
    "d57d4bec": "World Rally Champion in 1992, 1993 and 1994.",
    "d80bf78e": "2,500 homologation units. Raised wing and water-cooled turbo.",
    "b5ef47cf": "The last Celica, with a cylinder head co-developed with Yamaha, rev limiter at 8,200 rpm.",
    /* toyota-prius */
    "5876c0e7": "The world's first mass-produced hybrid (1997), which brought the technology to the masses and defined the genre. It became a byword for “hybrid” in everyday language. Star of taxi and fleet use all over the world.",
    "e563bac3": "The world's first mass-produced hybrid. The name comes from the Latin for “before”.",
    "9c4f1ee4": "The plug-in version arrived in 2012.",
    "5a2af4ff": "A complete stylistic break after twenty-five years of utilitarian design.",
    /* toyota-supra-mk4 */
    "7a2c98bf": "The legendary 2JZ-GTE engine, reputed to be virtually indestructible and able to take more than 1000 PS when tuned with its original internals. Immortalised by the first “Fast and Furious”. An absolute tuning legend.",
    "b648e706": "The naturally aspirated version, often forgotten, but a valid tuning base.",
    "77d59528": "Capped at 280 PS by the Japanese manufacturers' agreement.",
    "e03a4ddf": "A cast-iron block reputed to handle twice its power without being opened up — the origin of the myth.",
    /* koenigsegg-agera-rs */
    "c8446fda": "In 2017 it took the world speed record for a production car from the Bugatti Chiron: a 447 km/h average on a closed road in Nevada. 25 units. Active wing, extreme aerodynamics. Figures for the standard configuration (865 kW, 1,280 Nm); the entry's 1,360 PS was that of the “1MW” option on E85.",
    "3604cbea": "A removable roof that stows under the front bonnet. One-piece hollow carbon wheels.",
    "97515767": "A 447.19 km/h average on a closed road in Nevada in 2017: the world record for a production car.",
    "a7196526": "1,360 PS for 1,360 kg: the first “megacar” with one horsepower per kilo. 6 units.",
    /* koenigsegg-regera */
    "dd45ee43": "No conventional gearbox: the “Direct Drive” system connects the engine directly to the wheels, with electric power filling in at low revs. All the doors and the bonnet open automatically at the press of a button (“Autoskin”).",
    "f27e6e8a": "Direct drive with no gearbox: a single ratio, from standstill to 400 km/h. 80 units.",
    /* koenigsegg-gemera */
    "fa95fb60": "The first four-seat Koenigsegg, a family “Mega-GT”. Its camless “Tiny Friendly Giant” three-cylinder engine (individually controlled valves) is a technical revolution. Four heated and cooled cup holders. Figures for the production Gemera HV8 (1,715 kW, i.e. 2,332 PS; 2,750 Nm on E85): the 1,700 PS three-cylinder TFG version was not produced.",
    "8b3bf287": "Four seats, four doors. The V8 and the “Dark Matter” electric motor replace the three-cylinder planned at launch.",
    /* rimac-nevera */
    "5a85e891": "One of the fastest cars in the world, holder of numerous electric acceleration records. Independent torque vectoring on each wheel, 1000 times a second. The Croatian brand now controls Bugatti.",
    "4105105a": "0 to 100 km/h in 1.81 s. It holds more than twenty acceleration records, including the 400 m in 8.25 s.",
    "f0a9fb2d": "431.45 km/h in 2025: the speed record for an electric car.",
    /* spyker-c8 */
    "48db15cd": "The Dutch craftsman with aviation styling: an exposed gearshift linkage machined like a watch movement, aircraft-propeller switches. Each C8 is a work of craftsmanship, built in tiny numbers.",
    "bac03dbd": "An aircraft propeller as the steering wheel and a gear lever with exposed linkage: the heritage of the original aircraft manufacturer.",
    "24d8ad36": "Body reworked in the wind tunnel, whose name pays tribute to aircraft wings.",
    "d1102d65": "The final evolution of the C8.",
    /* zenvo-tsrs */
    "e7f7e26b": "Its “Centripetal” wing pivots in corners to act like an aircraft aileron and increase downforce on the outside, a system unique in the world. A hand-built Danish hypercar made in a few units a year. 1,177 hp claimed, i.e. 1,193 PS.",
    "cff60814": "“Centripetal” wing that tilts in corners.",
    /* datsun-240z */
    "b8bfbaac": "The coupé that brought Japan into the sports-car league, with a six-cylinder and European GT styling at a knock-down price. A huge success in the United States, it launched the Nissan Z line.",
    "860e8dcd": "The Japanese sports coupé that conquered America, the brainchild of Yutaka Katayama, head of Nissan in the United States.",
    "e6d3bc18": "A 2+2 version appears.",
    "4738dcff": "Bosch L-Jetronic injection to meet American emissions standards.",
    /* nissan-silvia-s15 */
    "20a8b03b": "The last and most accomplished Silvia, the peak of the line for drift and tuning fans. The SR20DET turbo and balanced rear-wheel drive make it a tuning base loved all over the world.",
    "6fc3b9dc": "The S15, the last Silvia, the peak of the line for drift and tuning fans.",
    "5c65de48": "The last Silvia. An absolute icon of Japanese drifting.",
    /* nissan-300zx */
    "fc90b83b": "A 90s Japanese GT with timeless styling, capped at 280 PS by the Japanese manufacturers' agreement. Four-wheel steering (Super HICAS) and cutting-edge technology for the time. Figures for the European version (283 PS ECE, 375 Nm).",
    "27bba5d4": "The 300ZX, a 90s Japanese GT with timeless styling, also offered as a twin-turbo.",
    "59898290": "Super HICAS rear-wheel steering. A design that has stayed remarkably modern.",
    "d33cac77": "Better weight balance (50:50), handling judged finer by the press of the time, for lack of power.",
    "2b290f2b": "Two Garrett T25 turbos, Super HICAS 4-wheel steering and suspension as standard.",
    /* nissan-350z */
    "f2a0dc2f": "The return of the Z line after a decade of absence, with a muscular naturally aspirated V6 and accessible rear-wheel drive. It revived interest in affordable Japanese coupés in the early 2000s.",
    "7c60f223": "The return of the Z after five years of absence. A strut brace visible in the boot.",
    "6c60315b": "A high-revving engine, with a raised bonnet to make room for it.",
    /* nissan-z */
    "cdcb8bf4": "Direct heir to the Fairlady Z / 350Z / 370Z line, with neo-retro styling quoting the 240Z and the 300ZX. A manual gearbox is still offered, a welcome rarity in a market that is abandoning it.",
    "ec28e534": "Direct heir to the Fairlady Z / 350Z / 370Z line. A manual gearbox is still offered.",
    /* maserati-grecale */
    "6b5067b9": "Maserati's mid-size SUV, rival of the Porsche Macan. The Trofeo uses the MC20's Nettuno V6 with pre-chamber ignition (F1-derived). The Folgore version is 100% electric.",
    "ee69fb5f": "Mid-size SUV. The Trofeo uses the MC20's Nettuno V6.",
    /* maserati-levante */
    "4456803d": "Maserati's first SUV, named after a warm Mediterranean wind. The Trofeo version gets the Ferrari-sourced 3.8 V8, with a magnificent sound. An SUV designed above all for driving pleasure.",
    "ed85b45d": "Maserati's first SUV. The Trofeo gets the Ferrari-sourced 3.8 V8.",
    /* lancia-ypsilon */
    "2ded6e0e": "A chic city car, for a long time the only model keeping the Lancia brand alive, on the Italian market alone. The latest, electric generation marks Lancia's return to international markets and to motorsport (HF). Figures for the Ypsilon IV (2024) Hybrid 100.",
    "50154dee": "A chic city car, for a long time the only model keeping Lancia alive on the market.",
    "8494cb94": "The same technical base as the Peugeot 208, in Lancia clothing.",
    "8c57445e": "51 kWh battery, 403 km in the WLTP combined cycle.",
    /* opel-astra */
    "1419abd4": "Opel's mass-market compact, rival of the Golf, sold as the Vauxhall in the United Kingdom. The OPC/GSi turbo versions added a sporty touch. The latest generation shares its base with the Peugeot 308. Figures for the Astra L 1.2 Turbo 130.",
    "bbfc8493": "The OPC/GSi uses an uprated 2.0 turbo. A direct rival of the Golf.",
    /* gordonmurray-t50 */
    "c6d6fa4c": "By Gordon Murray, father of the McLaren F1, whose three-seat concept it takes up. A 400 mm fan at the rear sucks air from under the car for active ground effect. A V12 revving to 12,100 rpm, an outright record. 100 units.",
    "bad65172": "Rev limiter at 12,100 rpm, rear ground-effect fan. Under a tonne. 100 units.",
    "f2fe19c3": "Track version, with a ram-air intake. 25 units.",
    /* lotus-evija */
    "8aa3d79a": "One of the most powerful production cars in the world, over 2000 PS. Spectacular air channels passing through the body (“Venturi tunnels”). 130 units. Lotus's first electric model.",
    "fe616b07": "Venturi ducts running right through the body. 130 units.",
    /* lotus-exige */
    "e5ec4071": "The closed and more radical version of the Elise, track-oriented. The last generation, with a supercharged Toyota V6, offered supercar performance for featherweight mass. Unassisted steering, raw sensations.",
    "3b5a8c82": "Closed version of the Elise, with a fixed wing. 604 units.",
    "73e31eaa": "The closed and more radical version of the Elise, circuit-oriented.",
    "d92f770f": "The supercharged V6 in under 1,200 kg.",
    "1a321ae2": "The Cup 430: 430 PS for 1,056 kg. The fastest road-going Lotus on track.",
    /* noble-m600 */
    "11b5422a": "A hand-built supercar with no electronic aids at all: no ABS, and traction control that can be switched off with a simple three-position switch. The V8 comes from a Yamaha-derived Volvo engine. Manual gearbox only.",
    "5b765598": "The Volvo XC90's V8 raised to 659 PS, with a button that limits power to 450 or 550 PS depending on the road. Hand-assembled in Leicestershire.",
    /* gtaspano-spano */
    "cb13649d": "The little-known Spanish hypercar. Its body incorporates graphene, a world first in the car industry. A leather, titanium and carbon-fibre interior. Built in very small numbers in Valencia.",
    "0329eab3": "Body incorporating graphene.",
    /* bentley-continental */
    "6c4fe6a2": "The large coupé that democratised Bentley in the Volkswagen era. The 6.0 W12 is actually two narrow-angle V6s merged together, compact and torquey. The Speed exceeds 650 PS while weighing more than two tonnes.",
    "cbe2fabf": "The Bentley that saved the brand: more than 20,000 units.",
    "5ad6647c": "110 kg less, 2 seats.",
    "d56ab6cf": "Cylinder deactivation: fuel consumption well down on the W12.",
    "0b33dda9": "331 km/h.",
    "fe8b1341": "The W12 was discontinued in 2024, after twenty-one years of service.",
    /* renault-twingo */
    "9d497d6c": "The first generation (1992), with its endearing round headlights, marked a whole era without ever changing shape in 15 years. The third, with a rear engine and rear-wheel drive (like the R8), was developed with Smart. Figures for the Twingo III SCe 65; the R.S. has its own entry.",
    "030b2efd": "A single body style and a single engine at launch: a total commercial gamble. A sliding rear bench.",
    "748dcc82": "The second Twingo loses the first one's endearing round eyes.",
    "771d3af9": "A return to a rear engine and rear-wheel drive, forty years after the R8. Developed with Smart.",
    "446f42a1": "Rear engine and rear-wheel drive, on the platform shared with the Smart ForFour.",
    "7136cc4e": "Same “everything at the back” layout; EDC gearbox as an option.",
    /* peugeot-306 */
    "920414bc": "Its chassis, derived from the 405, remained a benchmark for rigour in its decade. Offered from the economical diesel to the sporty S16/Rallye (dedicated entry). The cabriolet, by Pininfarina, was a great success. Figures for the launch 306 1.6.",
    "bbd913d9": "Its chassis, derived from the 405, remained a benchmark of its decade.",
    "7474876a": "Disc brakes on all four wheels, widened tracks.",
    "7302a0c2": "The 306's chassis, derived from the 405, remains a benchmark for rigour in its decade.",
    /* peugeot-407 */
    "e2c44bb5": "The wide gaping grille, a defining style of the decade. The spectacular coupé got a twin-turbo diesel V6, a rare thing. A very raked windscreen with outrageously long A-pillars. Figures for the 407 2.0 HDi 136 (340 Nm on temporary overboost); it previously carried those of the coupé's V6 HDi.",
    "f06686a9": "A wide gaping grille, a defining style of the decade. The coupé gets a twin-turbo diesel V6.",
    /* citroen-c4 */
    "8d8aa726": "The first generation, with a fixed-hub steering wheel and a head-up display new to this segment, also existed as a coupé. The VTS with its 180 PS 2.0 16v was the sporty one of the range. Figures for the 2004 C4 1.6 16V; the VTS has its own entry.",
    "cceacf13": "Its advertisement with a dancing transformer robot is still remembered.",
    "1cefae79": "The C4 Cactus and its Airbumps.",
    "d6ea7be4": "A raised saloon silhouette, between a compact and an SUV.",
    "a33c2b9b": "131 PS actual for 130 claimed.",
    "cb7ac80f": "The same electric drivetrain as the e-208 and the Corsa-e.",
    /* vw-coccinelle */
    "bc68b68c": "More than 21 million units on a single concept over 65 years, a record. Ferdinand Porsche's “people's car”. Its air-cooled flat engine, hanging out at the back, inspired the 911.",
    "9b51e8e5": "More than 21 million units: one of the most produced cars in history, on a single concept over 65 years.",
    /* smart-fortwo */
    "3cb18289": "2.50 m long: it can park nose-in to the kerb. A visible, coloured “Tridion” safety cell. Born of a joint project between Mercedes and the watchmaker Swatch (hence the “S” in Smart). Figures for the Fortwo 453 1.0 71; it previously carried those of the Brabus 109.",
    "b40aca51": "2.5 m long. Visible Tridion safety cell. The Brabus reaches 102 PS.",
    "f995e10b": "Developed with Renault, platform shared with the Twingo III.",
    "e4c1d3e2": "Renault-sourced rear engine, platform shared with the Twingo III.",
    "31527a99": "17 kWh battery, designed for town.",
    /* skoda-octavia-rs */
    "8a7cfc9a": "The VW group's discreet performance car: Golf GTI mechanicals in a roomy body, often as an estate. The combination of space, performance and a sensible price makes it a favourite of connoisseurs and families.",
    "61e61a3d": "The Golf GTI IV as an estate, at half the price.",
    "ad70b481": "The RS estate, family car and sports car at once, a discreet favourite of connoisseurs.",
    "78ef2e10": "The fast and frugal estate: a Czech speciality with no real equivalent.",
    "d0bae9f2": "The only version to get the VAQ limited-slip differential, inherited from the Golf GTI Performance.",
    "2f0963e5": "The only engine in the RS range available with all-wheel drive — and the overwhelming majority of French sales.",
    /* volvo-p1800 */
    "2e66c395": "The elegant coupé from the TV series “The Saint” with Roger Moore. One example holds the world mileage record: more than 5 million kilometres, proof of Volvo robustness.",
    "8e3d42be": "The Saint's car on television. One American example passed five million kilometres.",
    /* volvo-240 */
    "e21e07e7": "The quintessential indestructible estate, a symbol of Swedish robustness. Its structure served as a reference for American safety tests for years. The 240 Turbo surprised everyone in touring-car racing (ETCC).",
    "25dcdc7f": "A structure with crumple zones: it served as a safety reference in the United States for twenty years.",
    "64560bd4": "Entered in the European Touring Car Championship, nicknamed “the flying brick”.",
    /* lotus-seven */
    "e733b016": "The absolute embodiment of Colin Chapman's motto: “Simplify, then add lightness”. Under 500 kg, nothing superfluous. Its production has continued since 1973 under the Caterham name. Made famous by the series “The Prisoner”.",
    "682ff108": "Designed by Colin Chapman according to his motto “simplify, then add lightness”. The basis of every Caterham.",
    /* lotus-esprit */
    "c552fa96": "Giugiaro's sharp wedge, a masterpiece of “folded paper design”. James Bond's submarine car in “The Spy Who Loved Me”. The in-house twin-turbo V8 arrived late, in 1996.",
    "70578209": "Styled by Giugiaro. James Bond's submarine.",
    "af597d2f": "James Bond's Esprit that turns into a submarine in “The Spy Who Loved Me”.",
    "e39bf7bd": "Body restyled by Peter Stevens, future designer of the McLaren F1.",
    "97515ed3": "The only V8 ever designed by Lotus. The gearbox deliberately limited the torque so it would survive.",
    /* mini-jcw */
    "49cfd876": "The most radical MINI, a tribute to John Cooper, tuner of the original Mini that won the Monte Carlo Rally. The limited GP series (2, then 3 seats) are the most extreme and sought after. Figures for the JCW F56 (2015); the JCW GP has its own entry.",
    "553b3286": "The supercharged R53, with its characteristic whine, is the enthusiasts' favourite.",
    "4b9e6222": "Switch to the BMW 2.0 turbo, more powerful but heavier than the first JCWs.",
    "a3fa08f0": "The last combustion-engined JCW before the range was electrified.",
    /* mini-classic */
    "4b0e551d": "Alec Issigonis's revolution of 1959: a transverse engine and front-wheel drive to maximise space, a layout that inspired the whole industry. Four-time Monte Carlo winner, star of “The Italian Job”.",
    "a944e609": "A transverse engine with the gearbox in the sump: Alec Issigonis's invention that defined the modern city car.",
    "0719aaf4": "Three wins in the Monte Carlo Rally, 1964, 1965 and 1967.",
    /* landrover-defender */
    "a9c02e22": "The modern reinvention of the Defender, monocoque and high-tech, while keeping its adventurer DNA. The supercharged V8 version turns the off-roader into a surprisingly fast road machine. Figures for the Defender 110 D250; the V8 versions exceed 500 PS.",
    "a0ce51e4": "A ladder chassis and an aluminium body — the same principle for sixty-eight years.",
    "1a55ecb5": "The last engine designed specifically for the Defender.",
    "1251df45": "Production ended in January 2016, after more than two million units.",
    "594b5464": "A total break: an aluminium monocoque, no more separate chassis. A very divisive decision among purists.",
    "efc7b21e": "The V8 is supplied by Jaguar; the 2024 Defender OCTA gets BMW's 635 PS V8.",
    "5b70a916": "Direct injection, rigid axles on springs — the Defender in its rawest form.",
    "0e0b8228": "A five-cylinder with unit injectors, offered for the model's 50th anniversary in 1998 — oil changes only every 20,000 km.",
    "19c903a3": "The last engine of the historic Defender, discontinued in 2016 after 67 years of continuous production.",
    "621be52e": "A mild-hybrid straight-six diesel — the 2020 Defender has nothing in common with its ancestor except the name.",
    "be5ee544": "A mild-hybrid petrol straight-six — the version that most surprised the press with its on-road abilities.",
    "39caa2a2": "A supercharged 5.0 L V8: 0 to 100 km/h in 5.2 s and 240 km/h — for a 4x4 with a reinforced chassis.",
    /* landrover-defender-classic */
    "cf298f40": "A direct descendant of the 1948 Land Rover Series, inspired by the Jeep. Its angular aluminium silhouette barely changed in nearly 70 years. The 4x4 of explorers and farms all over the world.",
    "efab224a": "A direct descendant of the 1948 Land Rover Series. Its profile barely changed in nearly 70 years.",
    /* landrover-rr-sport */
    "469c1291": "The more dynamic and affordable version of the Range Rover. The SV, with a BMW V8, turns the big SUV into a track machine. One example held the Nürburgring record for a production SUV for a time.",
    "f182f07a": "The SV/SVR version with a supercharged V8 turns the big SUV into a track machine.",
    /* landrover-evoque */
    "6d8c8ddd": "The small urban Range Rover, born from a concept car (LRX) taken over almost unchanged, a rare case. Its design by Gerry McGovern was a commercial hit and redefined the premium compact SUV. Figures for the Evoque II P200 AWD, DIN weight from the Land Rover technical data sheet (2019).",
    "6402ad1a": "Designed after the LRX concept. The convertible remains a curiosity.",
    "138c0926": "Flush door handles that pop out as you approach, a signature styling detail.",
    /* jaguar-xjs */
    "6a8f6499": "The large GT that carried the industry's only mass-produced V12 for more than 20 years. Long unloved, as the impossible replacement for the E-Type, it is now being rediscovered and valued.",
    "7ff84349": "The 1981 May Fireball cylinder head halved fuel consumption — which saved the model.",
    "1dd4136d": "The sensible option, now the easiest to maintain.",
    "572b68da": "For a long time the XJS carried the industry's only mass-produced V12, for more than 20 years.",
    "6b6100e9": "Prepared by Tom Walkinshaw Racing, the team that won Le Mans in 1988.",
    "5a21c552": "Arrived in 1983 to offer a lighter and less thirsty XJS than the V12.",
    "26cff4e3": "Fuel-efficient “Fireball” combustion chambers, developed with Swiss Jetronic to save the V12 after the oil shock.",
    /* jaguar-xk */
    "229a65c1": "A large GT coupé with an all-aluminium body. The XKR-S, the most potent, appears in the James Bond film “Skyfall” on the villains' side. The supercharged V8 and its raucous sound are its signature.",
    "41fcf049": "The first V8 in Jaguar history.",
    "09925a71": "A large GT coupé, seen in the James Bond film “Die Another Day” on the villains' side.",
    "b7eb8c3a": "All-aluminium riveted and bonded structure.",
    "6d813977": "The 550 PS XKR-S of 2011 is the fastest production Jaguar of its era.",
    /* aston-db9 */
    "1b75e54d": "Jumping straight from the DB7 to the DB9 (no DB8, which would have suggested a V8 when it is a V12). Its lines by Henrik Fisker remained almost timeless through 12 years of production.",
    "23b9b59f": "The first Aston on the VH platform. Styled by Henrik Fisker.",
    "b65b9272": "The final evolution, 2015.",
    /* mclaren-senna */
    "e305d65c": "Named in tribute to Ayrton Senna, with his family's agreement. Everything is sacrificed to aerodynamic downforce and lightness, even at the cost of being ugly, as McLaren itself admits. Doors glazed right down to the bottom. 500 units.",
    "8b83d693": "1,198 kg. A 1,219 mm active wing generating 800 kg of downforce. 500 units.",
    "90ed631c": "Track-only, with no homologation constraints: more than 1,000 kg of downforce. 75 units.",
    /* mclaren-speedtail */
    "8ee6780f": "Direct heir to the F1: three seats with the driver in the middle. 403 km/h, the fastest McLaren ever built. The mirrors are retractable cameras for aerodynamics. 106 units.",
    "67ae20e4": "Three seats, driver in the middle. 403 km/h. 106 units, like the McLaren F1.",
    /* maserati-ghibli */
    "45f652c5": "Maserati's sports saloon, rival of the 5 Series and E-Class, whose twin-turbo V6s are assembled by Ferrari in Maranello. The name comes from the large 1967 Ghia coupé with a V8. Figures for the Ghibli 3.0 V6 350; the V8 3.8 Trofeo reaches 580 PS.",
    "266fc077": "The original Ghibli (1967) is a large Ghia coupé with a front-mounted V8 engine.",
    "09680613": "A sports saloon, rival of the 5 Series and E-Class; the V8 Trofeo reaches 580 PS.",
    /* maserati-3200gt */
    "dbe8cbab": "The boomerang-shaped LED tail lights, a world first, are its signature (later dropped for the American market). Styled by Giugiaro. Maserati's return to the spotlight after difficult years.",
    "59476929": "Boomerang LED tail lights, a world first. Styled by Giugiaro.",
    /* bmw-e30-m3 */
    "a7962ac4": "The original M3, born to homologate for Group A touring cars, which it dominated. A cylinder head derived from the M12 F1 4-cylinder. The Sport Evolution (600 units) is the most sought after of all the M3s.",
    "b572c32e": "Designed to win in touring-car racing: a body modified on almost every panel, and one of the most successful racing cars in history.",
    "b49b7ff4": "Homologation series for competition; the Evolution II reaches 220 PS.",
    "744cb555": "600 units. Adjustable wing and spoiler.",
    "764c69c1": "786 units. In total, 17,970 E30 M3s.",
    /* lambo-aventador-svj */
    "d291cdd7": "SVJ for SuperVeloce Jota. ALA active aerodynamics redirecting the airflow. It held the Nürburgring record for a production car. The swan song of the pure naturally aspirated V12 before hybridisation.",
    "accba7c6": "ALA active aerodynamics. 900 coupés, plus 63 SVJ 63s for the brand's founding year.",
    "e9ccd768": "800 units.",
    /* lambo-sian */
    "a3e10ce5": "The first hybrid Lamborghini, but without a battery: it uses a supercapacitor, lighter and with instant discharge. 63 units (+ 19 Roadsters). “Sián” means lightning in the Bolognese dialect.",
    "dd7b16d5": "The first hybrid Lamborghini. 63 coupés, echoing 1963.",
    "d27504a8": "19 units.",
    /* lambo-lm002 */
    "1aa2daa1": "“Rambo Lambo”: a military 4x4 with the Countach's V12, originally designed for the American army. The improbable ancestor of the Urus, three decades before it. Custom-developed Pirelli Scorpion tyres.",
    "bed5ad7f": "The “Rambo Lambo”: born of a military project, with Pirelli tyres designed for sand. 301 units, the last 60 of them in the LM American series.",
    /* pininfarina-battista */
    "48e5372f": "Named after the founder of the Pininfarina coachbuilder. One of the most powerful production cars in the world, almost 1900 PS. Technical base shared with the Rimac Nevera. 150 units.",
    "94d8b1ce": "Rimac battery and powertrain. 150 units planned.",
    /* ferrari-roma */
    "cb3b6735": "Clean “new dolce vita” styling, a tribute to the Ferrari GTs of the 60s. The 3.9 V8 shared with the Portofino but recalibrated. A Ferrari deliberately more understated and elegant than showy.",
    "653bd026": "Clean “new dolce vita” styling, a tribute to the Ferrari GTs of the 60s.",
    /* ferrari-portofino */
    "082fa745": "A convertible with a retractable hard top, replacement for the California T. The entry ticket to the Ferrari range, designed for everyday use and open-top grand touring.",
    "bbf2fafa": "A convertible with a retractable hard top, replacement for the California T.",
    /* alfa-giulia */
    "37d250cb": "Alfa's return to the true rear-wheel-drive sports saloon in 2016. Figures for the entry-level 2.0 Turbo 200 engine — the Quadrifoglio and its twin-turbo 2.9 V6 (derived from a Ferrari V8) have their own dedicated entry.",
    "ba0c5090": "Alfa Romeo's return to rear-wheel drive and to a true sports saloon in 2015.",
    "89b58bc9": "A rare all-aluminium diesel engine, to lighten the front end.",
    "61931082": "Self-locking rear differential.",
    "5dd0bb78": "An all-aluminium engine exclusive to the Giulia, 200-bar direct injection, MultiAir technology.",
    "1b4cf8ff": "Diesel entry level — the same all-aluminium 2.2 engine as the more powerful versions.",
    "0349d4dd": "Same torque as the 136 and the 190 — only the calibration changes.",
    "f2121cef": "The quickest diesel before the Q4 version.",
    "a8144aa3": "Self-locking rear differential, dedicated Brembo calipers.",
    "3e814972": "The most powerful diesel in the Giulia range, Quadrifoglio aside.",
    /* alfa-giulietta */
    "f2309159": "Named after the 1954 Giulietta, the first mass-market Alfa. The MultiAir variable valve-timing system. Figures for the Giulietta 1.4 TB 120; the 240 PS Quadrifoglio Verde has its own entry.",
    "5dd5373c": "The MultiAir variable valve-timing system, a Fiat innovation, equips this engine.",
    "a0e47724": "Named after the 1954 Giulietta, the first mass-market Alfa of the post-war era.",
    "0ec71d16": "Entry level — no MultiAir, fixed valve timing.",
    "b07d15af": "The same 1.4 MultiAir turbo as the 4C, in a detuned version.",
    "9d13ba6d": "The most frugal diesel in the Giulietta range.",
    /* alfa-brera */
    "be403187": "A coupé styled by Giugiaro (ItalDesign), derived from an acclaimed concept car. Its beauty long made people forget its high weight. The 3.2 JTS V6 in all-wheel-drive Q4 form is the most sought after.",
    "892565fe": "Design by Giorgetto Giugiaro, derived from the concept car of the same name.",
    /* alfa-tonale */
    "3f994256": "The first plug-in hybrid Alfa, in the hotly contested premium compact SUV segment. Named after an Italian Alpine pass, true to the brand's tradition (like the Stelvio). Figures for the Tonale 1.5 Hybrid 130 (mild hybrid); it previously carried those of the 280 PS Q4 plug-in hybrid.",
    "3a2a8719": "The first plug-in hybrid Alfa Romeo. Named after an Italian Alpine pass, as is the brand's tradition.",
    /* vw-up */
    "a9d23045": "The well-conceived minimalist city car, twin of the Škoda Citigo and SEAT Mii. The up! GTI deliberately matches the power-to-weight ratio of the Golf GTI Mk1: a successful tribute to the original spirit. Figures for the up! 1.0 75; the up! GTI has its own entry.",
    "b86e8239": "A well-conceived minimalist city car, twin of the Škoda Citigo and SEAT Mii.",
    /* audi-a1 */
    "fdb607d2": "The smallest Audi, premium right down to the city-car segment. Based on the Polo but clearly more upmarket. The S1 quattro, the only A1 with all-wheel drive, is the most prized (dedicated entry). Figures for the A1 Sportback II 30 TFSI (116 PS since 2023, 110 PS before); it previously carried those of the 40 TFSI 2.0.",
    "888f0cd7": "The first A1, the smallest Audi, based on the Polo but clearly more premium.",
    "e86f30b9": "The slots on the bonnet pay tribute to the Sport quattro.",
    /* audi-ttrs */
    "fe4fd7c5": "The Audi Sport turbocharged five-cylinder, with its inimitable raucous sound, voted engine of the year several times in a row. The 1-2-4-5-3 firing order creates that distinctive rumble inherited from the Sport Quattro.",
    "f2da8d0c": "The Audi Sport five-cylinder, identical in layout to the RS3's.",
    /* bmw-z8 */
    "3ae13538": "Neo-retro design by Henrik Fisker, inspired by the 507 of the 50s. The E39 M5's V8 in an aluminium-bodied roadster. It appeared in the James Bond film “The World Is Not Enough”, where it ends up sawn in half.",
    "87550436": "Neo-retro design inspired by the 507. It appeared in the James Bond film “The World Is Not Enough”.",
    /* bugatti-type35 */
    "7d756887": "The most successful racing car in history: more than a thousand wins. Cast aluminium wheels with integrated brake drums, a Bugatti innovation. Absolute elegance and mechanical efficiency.",
    "03d7e382": "The most successful racing car in history: more than a thousand wins. Cast aluminium wheels, a first.",
    /* bugatti-divo */
    "ccb69feb": "Derived from the Chiron but geared towards agility rather than pure speed: more downforce, 35 kg lighter. 40 units at 5 million euros, all sold before the public announcement. Named after a Bugatti racing driver.",
    "accbfd13": "Derived from the Chiron, tuned for downforce rather than top speed. 40 units.",
    /* bugatti-bolide */
    "d067de51": "The most extreme, track-oriented expression of the W16. A power-to-weight ratio exceeding that of most racing cars. 40 units. The swan song of the legendary sixteen-cylinder engine.",
    "51de1a29": "Track version of the W16. 40 units.",
    /* vw-touareg */
    "bdc2d426": "The 313 PS V10 TDI could tow 3.5 tonnes; an official demonstration showed it towing a 155-tonne Boeing 747 on the tarmac. Technical base shared with the Cayenne and the Q7.",
    "aff8f863": "The 313 PS V10 TDI could tow 3.5 tonnes; a demonstration showed it towing a Boeing 747.",
    /* vw-arteon */
    "a851d7a1": "VW's upmarket fastback, spiritual successor to the CC. The 320 PS all-wheel-drive R version makes it the most powerful five-door VW outside the commercial vehicles. Figures for the launch Arteon 2.0 TSI 190.",
    "8bafa3ff": "An elegant fastback, VW's top of the range. The 320 PS all-wheel-drive R.",
    /* mercedes-pagode */
    "8dc78424": "Its concave hard top, evoking an Asian pagoda, gave it its nickname. An icon of 60s Mercedes style, a symbol of discreet elegance. A structure with crumple zones, a safety advance.",
    "cdc89c4f": "Its concave hard top earned it the nickname “Pagoda”. An icon of 60s Mercedes style.",
    /* mercedes-190e */
    "91e806bc": "The sporty “Baby-Benz” with a Cosworth cylinder head. The 2.5-16 Evolution II, with its outsized wing, was a homologation special for the DTM, where it fought the E30 BMW M3. Ayrton Senna won a promotional race at its wheel in 1984. Figures for the 1988 2.5-16 (204 PS without catalytic converter); the Evolution I and II appear in its generations.",
    "40371257": "Cylinder head developed by Cosworth. Endurance records at Nardò in 1983.",
    "d3daf13d": "The 190E 2.5-16 Evo, born for the DTM, Cosworth cylinder head. The direct rival of the E30 M3.",
    "5cde24a1": "502 DTM homologation units.",
    "6961ae33": "A giant wing designed in the wind tunnel. 502 units. One of the most valuable modern Mercedes.",
    "dec7cf1d": "A 16-valve cylinder head designed by Cosworth on the cast-iron block of the base 190E — Mercedes' answer to the E30 BMW M3.",
    "a4ba4cd6": "Displacement increased to beef up the low-rev range — longer piston stroke, modified crankshaft and con-rods.",
    /* mercedes-classe-a */
    "d3c39bf0": "The first generation, a tall MPV, failed the “moose test” in 1997, forcing Mercedes to fit ESP as standard across the entire production. It became a true premium compact from 2012. Figures for the A 180 W177 (136 PS); it previously carried those of the A45 S, which has its own entry.",
    "79668c29": "The 1997 “moose test” led to a recall of the entire production and the addition of ESP as standard.",
    "5ff0b5ed": "The tall MPV gives way to a classic compact.",
    "d29b2324": "Voice-controlled MBUX system.",
    /* fiat-500-classic */
    "504b7e5b": "The car that put post-war Italy on wheels, more than 3.8 million units. Designed by Dante Giacosa. Its endearing face made it an Italian national symbol, like the 2CV in France.",
    "e527a965": "The car that put post-war Italy on wheels. More than 3.8 million units.",
    /* fiat-panda */
    "259306de": "Designed by Giugiaro as a “living room” on wheels, unashamedly simple. The Panda 4x4, the smallest 4x4 on the market, is a cult car in the mountains. Car of the Year 2004 for the second generation. Figures for the Panda III 1.2 69; the Panda 4x4 has its own entry.",
    "3c2289dc": "Designed by Giugiaro as a “living room” on wheels. Car of the Year 2004 for the 2nd generation.",
    "9ae4ce87": "The Fire engine, the same as in the 500.",
    "fd59600c": "Belt-driven starter-generator (BSG): start-up assistance, no electric driving.",
    /* fiat-uno */
    "1c75fb5a": "Car of the Year 1984, styled by Giugiaro. The Turbo i.e., with 118 PS for under 900 kg, was a formidable little bombshell, a rival to the GTIs of the time. A huge popular success in Europe.",
    "7cff52ec": "Car of the Year 1984. The Turbo i.e. is the sought-after hot version.",
    /* alfa-156 */
    "8181c4b4": "Car of the Year 1998. Its rear door handles hidden in the pillar gave it the look of a coupé. Figures for the 156 2.0 Twin Spark; the GTA and its Busso 3.2 V6 have their own entry.",
    "b7d898e7": "Car of the Year 1998. Rear handles hidden in the pillar.",
    "957f0ea7": "The Busso V6, often cited as one of the most beautiful engines ever built, both to look at and to listen to.",
    "7415e462": "Twin Spark — twin ignition per cylinder, Alfa's engine signature of the time.",
    "2941aafe": "The top petrol engine, before the arrival of the V6 24V.",
    "eec25ce7": "Multijet common rail — Alfa among the very first manufacturers to adopt it in Europe.",
    /* renault-5 */
    "eaee034a": "The popular best-seller of the 70s and 80s, more than 5 million sold. The Alpine (Gordini in the UK) and above all the mid-engined 5 Turbo are its cult sporty versions (dedicated entries). Figures for the 1972 5 TL (956 cm³); the 5 Turbo has its own entry.",
    "5f178e06": "Polyester bumpers, a first. Five and a half million units.",
    "17965862": "Named Gordini in the United Kingdom, as the Alpine name already belonged to Chrysler there.",
    "4ffca76d": "One of the first small production turbos in Europe.",
    "ff389947": "Styled by Marcello Gandini.",
    /* renault-super5-gt */
    "1976c181": "850 kg for a small 1.4 turbo: a formidable power-to-weight ratio. Reputed to be temperamental (engine heat and carburettor in phase 1), but now a much sought-after youngtimer.",
    "da0e2857": "850 kg. Reputed to be temperamental: engine heat and the carburettor do not get on — many have not survived.",
    "6b446449": "Revised cooling. Clearly more reliable and now more valuable.",
    /* peugeot-306-s16 */
    "f7f36803": "The first French compact with a 6-speed gearbox (1996). Its chassis, derived from the 405, remained a benchmark of its decade. The lightened, stripped-out Rallye is the most sought after of all the 306s.",
    "a03d6c15": "Five-speed gearbox.",
    "09d0eb32": "Six-speed gearbox and a more flexible engine. Sold as the GTi-6 in the United Kingdom.",
    /* peugeot-208-gti */
    "83fab22a": "The GTi by Peugeot Sport, with 208 PS (a nod to the name), tracks widened by 22 mm and a Torsen differential, revives the spirit of the 205 GTI thirty years later. A spectacular two-tone “Coupe Franche” livery.",
    "f714731f": "The GTI badge returns, thirty years after the 205.",
    "04d9f560": "Tracks widened by 22 mm, brakes from the RCZ R. Two-tone Coupe Franche livery.",
    /* citroen-saxo-vts */
    "8d777acb": "Under 950 kg and a lively 1.6 16v: the quintessential entry-level sports car of the 90s, twin of the Peugeot 106 S16. It served as a springboard for generations of young drivers in rallying and on circuits.",
    "3a938e36": "The accessible version, very common in amateur rallying.",
    "a0f0e12f": "935 kg. Together with the 106 GTI, it trained a whole generation of drivers.",
    /* citroen-xantia */
    "8f47dd49": "The Activa version, with active hydraulic anti-roll suspension, remains to this day the car that has passed the moose (avoidance) test at the highest speed ever measured, ahead of supercars. A little-known French technical record. Figures for the Xantia 2.0i 16V; the Activa has its own entry.",
    "2f162dcc": "Electronically managed Hydractive II suspension.",
    "d8ca4fd1": "The Xantia Activa and its active anti-roll system, unbeatable in the moose test.",
    "ac7a25dc": "Its moose-test record held off the supercars for twenty years. No production car beat it before 2019.",
    /* alpine-gta */
    "2831a84c": "Polyester shell, rear-mounted engine hanging out behind the axle, an exceptional Cd of 0.28. The final A610, with pop-up headlights, sold only 818 units: a commercial failure turned collector's rarity.",
    "bc49ef98": "Cd 0.28: one of the best aerodynamic figures of its time.",
    "ada57c5c": "The Mille Miles series, 100 units, is the most sought after.",
    "cb02d400": "Pop-up headlights, completely revised chassis. Only 818 units: a commercial failure turned rarity.",
    /* alpine-a110-r */
    "fc1299b7": "The circuit version of the modern A110: carbon wheels, lightened bonnet and roof, about 34 kg less than the S. Faithful to the Alpine philosophy of lightness inherited from the Berlinette.",
    "4b5e7e89": "Circuit version of the modern A110: carbon wheels, lightened bonnet, about 34 kg less than the S.",
    /* vw-polo */
    "8acf57c9": "The VW group's benchmark city car since 1975, originally derived from the Audi 50. The Polo GTI carries on the spirit of the Golf GTI in a more compact format, with the same build quality. Figures for the Polo VI 1.0 TSI 95; the Polo GTI has its own entry.",
    "c6d9cc07": "The GTI carries on the spirit of the Golf GTI in a more compact format.",
    "72997aa0": "The only naturally aspirated engine in the range.",
    "5a231243": "The most common engine of the Polo VI.",
    "ccdcc3c6": "The same three-cylinder as the 95, pushed to 110 PS. The GTI has its own entry.",
    /* vw-passat */
    "c0842696": "The benchmark family saloon since 1973. The curious W8 of 2001, with a W eight-cylinder engine and all-wheel drive, remains a fascinating and rare oddity in the range. Figures for the Passat B8 1.5 TSI; the W8 and R36 have their own entries.",
    "5d5179fd": "Platform shared with the A4 B5, longitudinal engines.",
    "63dedd23": "A return to transverse engines. The CC is the 4-door coupé version.",
    "ae5e7d7c": "The 2024 B9 now exists only as an estate.",
    /* audi-a3 */
    "580ced3a": "The first premium compact, which created the segment in 1996. Figures for the A3 Sportback 35 TFSI (8Y, 2020); the S3 and RS3 have their own entries. A technical cousin of the Golf, but with a more upmarket finish and image.",
    "e2ccdbc9": "The group's first premium compact.",
    "26b0d4e9": "The 5-door Sportback body appears.",
    "83e4b46e": "MQB platform.",
    "0b5f43c0": "The last combustion-engined A3, basis of the high-performance S3 and RS3.",
    /* audi-a7 */
    "226499fc": "Audi's large 5-door hatchback coupé, an elegant alternative to the A6 saloon. The S7 and RS7 versions (dedicated entries) make it one of the fastest family cars on the market.",
    "0706edc8": "The RS7 is its most potent version.",
    "b5ab5968": "A Sportback hatchback silhouette, with no A6 equivalent body.",
    /* audi-q7 */
    "ef93f6b7": "Audi's large 7-seat SUV, sharing its platform with the Porsche Cayenne and the VW Touareg. The SQ7 version, with its diesel V8 and 48 V electric compressor, is a feat of engineering. Figures for the Q7 II 45 TDI (5 seats).",
    "478d9d7c": "The V12 TDI with 500 PS and 1,000 Nm: a unique case among production cars.",
    "a983b3e8": "A structure lightened by more than 300 kg.",
    /* mercedes-cls */
    "a47c9c7b": "The inventor of the “four-door coupé” in 2004, a concept immediately copied by all its competitors. A coupé silhouette on a saloon base, sacrificing a little interior space for the sake of style.",
    "b02c75e0": "Inventor of the “four-door coupé”, a concept much copied since.",
    /* bmw-serie1 */
    "8be50f94": "For a long time the only rear-wheel-drive compact on the market (until 2019), a unique selling point. The switch to front-wheel drive with the F40 generation was controversial. Figures for the 118i F40 (2019); the M135i and M140i have their own entry.",
    "92a8e178": "The only rear-wheel-drive compact on the market. The 130i is the most sought after, 1M aside.",
    "335dc941": "The last rear-wheel-drive 1 Series, M140i aside.",
    "41a25e9b": "The switch to front-wheel drive, heavily criticised by the faithful.",
    /* ferrari-laferrari */
    "87ae8f8d": "The pinnacle of the “holy trinity” with the P1 and the 918. An F1-derived HY-KERS hybrid system. 499 coupés + 210 Apertas. The last naturally aspirated V12 to carry the brand's own name.",
    "61feb7bf": "499 units, sold by invitation only. The V12 revs to 9,250 rpm.",
    "654a0bc5": "210 units. Reinforced chassis to make up for the missing roof.",
    /* ferrari-sf90 */
    "77fa61d5": "The first plug-in hybrid, all-wheel-drive production Ferrari, 1000 PS. Named after the Scuderia Ferrari (SF) for its 90th anniversary. It can run on electric power alone on the front axle.",
    "9ca22dd4": "The first plug-in hybrid, four-wheel-drive production Ferrari.",
    "6ccd5a35": "799 units. Fixed wing, aero derived from the XX programme.",
    /* ferrari-296 */
    "86845d5e": "The V6 returns to Ferrari, half a century after the Dino, but this time unashamedly Ferrari-badged. A plug-in hybrid. The “little V12”: its high-pitched sound is surprising for a six-cylinder.",
    "1bf00139": "Ferrari's first road-going V6 since the Dino. Turbos nestled in the 120° V.",
    "02b0f26d": "Multimatic dampers, carbon doors, semi-slick tyres.",
    /* ferrari-599 */
    "8ef3cd59": "The Enzo-derived V12 in a front-engined GT. The more extreme 599 GTO was the fastest road Ferrari on track in its day. The gated manual gearbox, extremely rare on this car, is a holy grail.",
    "a198648e": "Magnetorheological suspension, a first at Ferrari.",
    /* ferrari-599-gto */
    "72b978f7": "The road version of the 599XX, the track-only 599. 50 PS more than the 599 GTB and about 85 kg less. 599 units. Ferrari presented it as its fastest road car. Kerb weight, to compare it with the GTB: Ferrari quotes 1,495 kg dry.",
    "ec216f32": "599 units. Road version of the 599XX circuit car.",
    /* ferrari-360-challenge-stradale */
    "7e5ced75": "The road-going 360 derived from the Ferrari Challenge one-make car: 110 kg less than the 360 Modena (dry weight), carbon-ceramic brakes as standard. Ferrari never published the volume: it is estimated at between 1,270 and 1,300 units.",
    "6301d265": "110 kg less than the 360 Modena, carbon-ceramic brakes. About 1,300 units.",
    /* ferrari-430-scuderia */
    "4649840b": "The F430 lightened by 100 kg (dry weight), developed with Michael Schumacher. “SuperFast” F1 gearbox, F1-Trac traction control. Ferrari did not publish the number of units.",
    "8750886f": "100 kg less than the F430, developed with Michael Schumacher.",
    /* ferrari-scuderia-spider-16m */
    "5db3bb12": "The open-top 430 Scuderia, for Ferrari's 16th Formula 1 constructors' world title (2008), hence “16M” (16 Mondiali). 80 kg less than the F430 Spider (dry weight). 499 units.",
    "2312874b": "499 units, for Ferrari's 16th constructors' title in F1.",
    /* ferrari-458-speciale */
    "fb3a7622": "The 458 Italia lightened by 90 kg (dry weight), 605 PS at 9,000 rpm: the highest power per litre of any naturally aspirated production V8 at its launch. Ferrari did not publish the number of units.",
    "518f1358": "A record power per litre for a naturally aspirated production V8 at its launch.",
    /* ferrari-458-speciale-a */
    "1cd6bddd": "The 458 Speciale with a retractable hard top (“A” for Aperta), reserved for 499 customers. Dry weight.",
    "da6ceafc": "Retractable hard top. 499 units.",
    /* ferrari-488-pista */
    "760ecaab": "The 488 GTB lightened by 90 kg (dry weight), with parts from the 488 Challenge and GTE racing cars. Ferrari's most powerful V8 at its launch. Ferrari did not publish the number of units.",
    "2c3b5c14": "90 kg less than the 488 GTB, parts from the 488 Challenge and GTE.",
    "2c922019": "The open-top version, same engine.",
    /* ferrari-f12tdf */
    "0fd0e622": "“tdf” for Tour de France, the race dominated by the 250 GTs in the 1950s. Rear-wheel steering. 110 kg less than the F12berlinetta. 799 units. Kerb weight, like the F12 in this catalogue: Ferrari quotes 1,415 kg dry.",
    "b4756e0b": "“Tour de France”, a tribute to the 250 GT. Rear-wheel steering. 799 units.",
    /* ferrari-812-competizione */
    "2f530ab4": "The naturally aspirated V12 pushed to 9,500 rpm: titanium con-rods, DLC-coated tappets. 38 kg less than the 812 Superfast (dry weight). 999 coupés, plus 599 Competizione A with a removable roof.",
    "0e26d231": "9,500 rpm. Titanium con-rods, DLC-coated tappet valvetrain. 999 units.",
    "4d6d608e": "A targa with a removable carbon roof. 599 units.",
    /* ferrari-daytona-sp3 */
    "6562a2e2": "The most powerful naturally aspirated V12 ever fitted to a road Ferrari, screaming to 9,500 rpm. A tribute to the sports prototypes of the 60s. 599 units, all sold before the presentation.",
    "24edacf5": "The third “Icona”, inspired by the prototypes of the 1967 Daytona one-two-three. 599 units.",
    /* lambo-aventador */
    "78466591": "Lamborghini's last great pure naturally aspirated V12, with scissor doors. Carbon monocoque chassis, F1-style pushrod suspension. The SVJ held the Nürburgring record. Named after a fighting bull.",
    "5042477b": "A 147 kg carbon monocoque. Pushrod suspension, derived from F1.",
    "b6ecdf6f": "50 kg less, active aero. 600 units.",
    "6b711025": "The Aventador and its naturally aspirated V12, one of the last of its kind, with scissor doors.",
    "2a1675a5": "ALA 2.0 active aero. Lap record at the Nürburgring for a production car in 2018.",
    "4f524325": "600 units. The end of a naturally aspirated V12 without hybridisation, after eleven years.",
    /* lambo-gallardo */
    "669eff18": "The best-selling Lamborghini in history (more than 14,000 units), the one that put the finances back in order in the Audi era. Technical base shared with the Audi R8. The lightened Superleggera is the most prized.",
    "f90fc908": "The best-selling model in Lamborghini history.",
    "e7dc226e": "70 kg less thanks to carbon.",
    "a9e8daf6": "The Gallardo is the best-selling Lamborghini in history, the one that put the finances back in order.",
    "f5ee7162": "1,340 kg dry.",
    "6cd390d4": "Rear-wheel-drive version, now the most sought after by purists.",
    /* lambo-murcielago */
    "a188a923": "Side air intakes that deploy at high temperature, scissor doors. The last Lamborghini developed before Audi took full control. The lightened SV (SuperVeloce) is the most radical.",
    "f39b775d": "Moving side air intakes, controlled by engine temperature.",
    "762e0d40": "100 kg less, Aeropack wing. 186 units. The last V12 available with a manual gearbox.",
    /* maserati-mc12 */
    "5f30575a": "Derived from the Ferrari Enzo to homologate an FIA GT racing car, which dominated for years. Only 50 road units. A removable roof but no boot: the luxury of uselessness.",
    "4dab9b52": "Derived from the Enzo to homologate the MC12 GT1 in FIA GT. 50 units.",
    "1799604b": "A non-homologated track version, without the racing restrictor. 12 units.",
    /* pagani-zonda */
    "323a0672": "The first creation of Horacio Pagani, formerly of Alfa and Lamborghini. Four central titanium exhaust outlets, a cockpit of jeweller-grade craftsmanship. Built in special series for 20 years, each car is unique.",
    "2178e6cd": "Every visible part is signed and numbered. Horacio Pagani came from carbon fibre at Lamborghini.",
    "b5850160": "A tribute to Juan Manuel Fangio. Four central titanium exhaust outlets.",
    "7c3a1ddb": "Carbo-titanium: carbon fibre woven with titanium, a material developed by Pagani.",
    "2e1eb7b8": "Track-only. It lapped the Nürburgring in 6:47 in 2010.",
    /* aston-valkyrie */
    "9638ce23": "Designed by Adrian Newey, the aerodynamic genius of F1. The naturally aspirated Cosworth V12 screams to 11,100 rpm, a record for a road engine. Extreme ground effect: it is literally sucked onto the tarmac.",
    "f197bd12": "11,100 rpm: the highest-revving road V12 ever homologated. Aero designed by Adrian Newey.",
    "129c81eb": "Track-only, without hybridisation, with a longer wheelbase. 40 units.",
    /* mclaren-720s */
    "7f6c5f4a": "“Monocage II” carbon monocoque, headlights set in cavities that also act as air intakes. Supercar power-to-weight ratio for surprisingly everyday use. The 750S is its sharpened evolution.",
    "d0b56bd3": "Monocage II carbon, dihedral doors, interconnected hydraulic suspension without anti-roll bars.",
    "7e6e413c": "80 kg less, wider track, titanium exhaust. 765 units.",
    "a38cb348": "30 kg less than the 720S, shorter ratios.",
    /* mclaren-570s */
    "183271a4": "The “Sports Series”, the entry point to the McLaren range, designed for more everyday use than the Super Series. But still a carbon monocoque and dihedral doors: no compromise on the essentials.",
    "1b2181cd": "The entry-level McLaren, but with the same carbon chassis as the higher models.",
    "507ac5c2": "Exhausts exiting through the engine cover. 100 kg less.",
    /* aston-db5 */
    "6670a055": "THE James Bond car, first seen in “Goldfinger” in 1964 with its gadgets (ejector seat, machine guns). It became the most famous film car in the world. One example from the film sold for several million.",
    "54dd89bc": "An evolution of the DB4, engine enlarged to 4 litres. The Vantage, with three Weber carburettors, is the most powerful.",
    "1b11346c": "123 units.",
    "cbfdd358": "Commissioned by David Brown himself, to carry his hunting dog. Twelve conversions by the coachbuilder Harold Radford. 1,059 DB5s in total, all body styles.",
    /* jaguar-ftype */
    "a1b425a4": "The spiritual heir to the E-Type. On the R versions, its valved exhaust crackles and pops theatrically on the overrun: one of the most spectacular sounds on the modern market. Figures for the F-Type P300; the F-Type R and SVR have their own entry.",
    "bdd95363": "The supercharged V6 and its valved exhaust: one of the most extrovert sounds on the market.",
    "689df08c": "The F-Type R's valved exhaust: one of the most theatrical sounds on the market.",
    "b9245177": "The Project 8, 300 units, held the saloon record at the Nürburgring.",
    /* porsche-918 */
    "a8a13915": "A member of the “holy trinity” of hybrid hypercars with the McLaren P1 and the LaFerrari. 918 units. The first production car under 7 minutes at the Nürburgring. The V8 derives from the RS Spyder LMP2 prototype.",
    "3ede3f35": "918 units. The first production car under 7 minutes at the Nürburgring, with the Weissach pack.",
    /* ferrari-288-gto */
    "a79bc139": "The ancestor of the F40, born to homologate for Group B, which was cancelled before it could race. The first turbocharged road Ferrari. 272 units, now among the most valuable Ferraris.",
    "d1b65e38": "Designed for Group B, which disappeared before its debut. 272 units.",
    "be143756": "Six units, including the prototype. Its development led directly to the F40.",
    /* ferrari-360 */
    "10d59ae7": "The first V8 Ferrari with an all-aluminium chassis and body. The lightened, track-oriented Challenge Stradale is the most sought after. The scream of the naturally aspirated V8 at 8,500 rpm has remained famous.",
    "d138d166": "Ferrari's first all-aluminium chassis. The gated manual gearbox is now much sought after.",
    /* ferrari-f430 */
    "4635a344": "The first “manettino” on the steering wheel, a driving-mode dial borrowed from Schumacher's F1 car. The 430 Scuderia, lightened with the help of Michael Schumacher himself, is the ultimate version.",
    "01e46d7f": "The first E-Diff electronic differential and manettino dial on the steering wheel.",
    /* ferrari-dino */
    "ea09e4a8": "Sold under the “Dino” brand, without a Ferrari badge, in tribute to Alfredino, Enzo's late son. The first mid-engined road Ferrari. Its lines by Pininfarina are considered among the purest ever drawn.",
    "572d77a5": "Sold under the Dino brand, without a Ferrari badge, in tribute to Enzo's son. Now fully recognised as a Ferrari.",
    /* alfa-8c */
    "4084ce0b": "500 coupés, 500 spiders. Carbon body, Maserati-derived V8. A return to the top for Alfa Romeo, whose lines pay tribute to the 33 Stradale and the great pre-war Alfas.",
    "2e328172": "Carbon body. 500 units.",
    "d2012705": "Production announced at 500 units.",
    /* alfa-gtv6 */
    "f756ca56": "The Busso V6 makes its debut here, one of the most tuneful engines ever built, with its characteristic raucous intake noise. A transaxle gearbox for balance. Star of the film “Le Solitaire” with Belmondo.",
    "ee5857f7": "The first Busso V6. A bonnet bulge dictated by the intake.",
    "0b60a66c": "South African homologation version, 212 units. The most sought after.",
    /* alfa-75 */
    "7f48a489": "Named for Alfa Romeo's 75th anniversary. The last Alfa entirely designed before the Fiat takeover. Weight distribution close to 50/50 thanks to the transaxle gearbox. The Turbo Evoluzione is a homologation rarity. Figures for the 75 3.0 V6 America.",
    "44a69877": "Gearbox mounted at the rear axle: weight distribution close to 50/50.",
    "3519bd00": "The last rear-wheel-drive Alfa before the 2016 Giulia.",
    "6371ee11": "500 homologation units for the World Touring Car Championship.",
    "b25132dd": "Twin ignition and overhead camshafts — the best-balanced 75 to drive according to the press of the time.",
    "54e08ece": "Built in at least 5,000 units for FIA Group A homologation — 0 to 100 km/h in 7.6 s.",
    "f1bdeeea": "The Busso V6 in its America version — gearbox and clutch at the rear (transaxle), hence an almost perfect weight distribution.",
    /* alfa-147 */
    "8579bd76": "Car of the Year 2001. Figures for the 147 1.6 TS 120; the GTA and its 250 PS Busso V6 have their own entry.",
    "23b67181": "Car of the Year 2001.",
    "4a260c2c": "The JTD: Alfa invented common-rail diesel before handing it over to Bosch.",
    "0b3cb8ed": "The song of the Busso V6 in a compact. Tracks widened by 30 mm.",
    "02b9e538": "The best-selling entry-level 147 — a Twin Spark, as on the 156.",
    "08f7e1d3": "The top petrol engine, before the GTA and its Busso 3.2 V6.",
    "fa0e61ef": "Multijet common rail — the most popular diesel in the 147 range.",
    /* alfa-stelvio */
    "80f80a05": "The SUV that shares the twin-turbo 2.9 V6 (derived from a Ferrari V8) of the Giulia Quadrifoglio. The QV version broke the Nürburgring record for an SUV at its launch. Named after the legendary Alpine pass. Figures for the Stelvio 2.2 diesel 160; it previously carried those of the Quadrifoglio twin-turbo 2.9 V6.",
    "c2bd534f": "Alfa's first SUV, sharing its base and its driving flair with the Giulia saloon.",
    "21740263": "SUV record at the Nürburgring in 2017 (7:51).",
    /* opel-manta */
    "68c66640": "A popular rear-wheel-drive coupé, formidable in rallying (the Group B 400). In Germany it became an ironic cult object, the hero of comedies and a symbol of a carefree era. Figures for the Manta B GT/E 2.0: the 400 (2.4 16-valve, 144 PS) was built in only 245 units, to homologate the rally car.",
    "67429da7": "Coupé derived from the Ascona.",
    "5aab5512": "The Manta 400, homologated for Group B, produced more than 275 PS in rally trim.",
    /* opel-kadett-gsi */
    "d645738d": "Opel's answer to the Golf GTI. The GSi 16v with its sixteen-valve engine made it one of the liveliest compacts of the late 80s. Sold as the Vauxhall Astra GTE in the United Kingdom.",
    "7160dbd6": "The 1988 2.0 16v: 156 PS and 220 km/h, one of the fastest compacts of its time.",
    /* fiat-coupe */
    "7174a893": "Its exterior design by Chris Bangle, with knife-cut wheel arches, remains one of the boldest of the 90s. The 20V turbocharged 5-cylinder made it one of the fastest front-wheel-drive cars of its time.",
    "92dc7351": "Body styled by Chris Bangle, interior by Pininfarina.",
    "7fbc6f15": "A coupé with an exterior by Pininfarina and an interior by... the same. The 20V Turbo exceeds 220 PS.",
    "70085e0d": "The fastest coupé in its class at its launch. The limited Plus series is the most sought after.",
    "850f12c7": "Entry level, inherited from the Barchetta.",
    "207a3792": "The first turbo step, before the arrival of the 5-cylinder.",
    "e023dbfc": "A 5-cylinder engine borrowed from the Lancia Delta/Fiat Bravo HGT — the cult version, praised by the press for its drivability despite a very accessible price.",
    /* lancia-fulvia */
    "2218cdab": "Its unique narrow-angle V4 and early front-wheel drive. The HF Coupé version gave Lancia its first World Rally Championship title in 1972. Typically Lancia elegance and engineering refinement.",
    "9e92f04b": "A very narrow-angle V4: a Lancia technical signature unique in the world.",
    "4d4bdb96": "Big inner headlights, hence the nickname. World Rally Champion in 1972.",
    "76c8e780": "The narrow-angle V4, a Lancia technical signature since the 1960s.",
    "9cf87c5e": "The “Fanalone”, nicknamed for its big headlights — triple World Rally Champion in 1972.",
    /* apollo-ie */
    "fad0f045": "Only 10 units. A naturally aspirated V12 screaming to 9,000 rpm, carbon monocoque, extreme aerodynamics. A manifesto against electrification and turbos, celebrating pure mechanical emotion.",
    "5dbcbe13": "Carbon monocoque. 10 units.",
    /* mercedes-300sl */
    "97a7785f": "The gullwing doors were dictated by its tall tubular chassis. The first production car with direct petrol injection. The fastest sports car of its time, now among the most valuable in the world.",
    "ce9247ab": "The gullwing doors are not a styling choice: the tubular chassis, high along the sides, ruled out conventional doors. The first production car with direct petrol injection. 1,400 units.",
    "0ee743df": "Conventional doors thanks to a reworked chassis, and disc brakes from 1961. 1,858 units.",
    /* mercedes-w124 */
    "51046d49": "The 500 E was hand-assembled by Porsche in Zuffenhausen, as Mercedes lacked the space: a V8 hidden under a discreet family saloon body. A legendary reputation for indestructibility.",
    "74fd6987": "The 500 E, assembled by Porsche in Zuffenhausen, hides a V8 under a discreet body.",
    /* mercedes-a45 */
    "596ba812": "The most powerful production four-cylinder in the world: 421 PS from 2.0 L, each engine hand-assembled by a single technician (“one man, one engine”). Drift Mode as standard.",
    "9c79f2ee": "The most powerful production 4-cylinder in the world at its launch.",
    "d6dfe34e": "The most powerful production turbocharged 4-cylinder in the world at its launch, hand-assembled.",
    "b98ec3c4": "421 PS from 2.0 L: a record still unmatched. Hand-built engine, ball-bearing turbo.",
    /* mercedes-c63 */
    "86130290": "The great leap: from the screaming naturally aspirated 6.2 V8 (2008) to the F1 hybrid 4-cylinder of over 670 PS (2023). A change of philosophy that deeply divided the brand's fans.",
    "1bad6e5a": "The last great naturally aspirated V8 designed by AMG.",
    "09338d13": "Forged crankshaft and con-rods from the SLS.",
    "43a41250": "Widened tracks, differential lock, 2 seats.",
    "3d481f6a": "Switch to twin turbos nestled in the V.",
    "6f6d543c": "Electronically controlled rear differential.",
    "b9b89bb6": "An F1-derived electrically assisted turbo. Dropping the V8 caused a revolt among long-standing customers.",
    /* mercedes-classe-s */
    "7cb4c58b": "Mercedes' technology showcase for 50 years: most safety innovations (ABS, airbags, ESP) appeared on it before spreading to the whole industry. The benchmark luxury saloon.",
    "d4e7db2d": "The first production driver's airbag in Europe, in 1981.",
    "3de06cfb": "The M120 V12: the excess of the 90s. Power-closing rear windows.",
    "8d9513a0": "Airmatic suspension, then Active Body Control.",
    "ce0a9641": "The W223 introduces rear-wheel steering and rear airbags.",
    /* mercedes-classe-g */
    "3a194c8a": "First a military vehicle, it became the icon of ostentatious luxury. Three locking differentials, off-road ability intact. The bank-vault thunk of its doors is a signature. A silhouette almost unchanged since 1979.",
    "ca9b7b7a": "Originally designed as a military vehicle at the request of the Shah of Iran.",
    "8e9e68e7": "The 280 GE won the 1983 Paris-Dakar.",
    "e6ac445e": "The three differential locks, a rarity, explain its legendary off-road ability.",
    "2a362729": "The naturally aspirated V8 and the bank-vault thunk of its doors: a G signature.",
    "f32c673a": "A supercharger in a chassis with 1979 rigid axles: an unapologetic mechanical aberration.",
    "5cadd2f5": "The 463 Edition version and its side exhausts.",
    "7533bf38": "The only G with a V12. Very limited production.",
    "7d24438d": "Switch to independent front suspension — the rear keeps a rigid axle.",
    "399144f0": "The 2018 overhaul modernises everything except the silhouette, almost unchanged since 1979.",
    "cf0b7aca": "The raised 4x4² with portal axles and twin dampers.",
    /* mercedes-sls */
    "f66a3411": "The return of gullwing doors as a tribute to the 300 SL of 1954. The last AMG designed entirely in-house, before the era of collaboration. Its naturally aspirated M159 6.2 V8 is one of the most adored.",
    "bc99bceb": "Gullwing doors as a tribute to the 300 SL. The first model designed entirely by AMG.",
    "53e309ba": "Gullwing doors as a tribute to the 300 SL Gullwing of 1954. The last AMG designed entirely in-house.",
    "e374fbdf": "8,000 rpm, lightened by 70 kg.",
    "d0ed3386": "One wheel, one motor. 1,000 Nm. The rarest SLS.",
    /* mercedes-amg-one */
    "e1589cfe": "A real Formula 1 engine (the one behind Hamilton's titles) homologated for the road, a feat never achieved before. It must be run regularly at high revs or it fouls up. 275 units.",
    "c8d386b0": "Four electric motors, including one on the turbo. Combined power; no system torque published. 275 units.",
    /* porsche-356 */
    "14b82dc7": "The very first Porsche, mechanically derived from the Beetle. The Carrera with the four-camshaft Fuhrmann engine is the most sought after. It laid the foundations for the 911's rear-mounted engine.",
    "6bf8ce0d": "The very first production Porsche. The 356 Carrera gets the four-camshaft Fuhrmann engine.",
    /* porsche-911-turbo */
    "61fe505f": "The original 930 of 1975, with its huge “whale tail” wing and brutal turbo, was nicknamed “the widowmaker” for its treacherous handling. Over the generations it has become one of the easiest and fastest sports cars in the world.",
    "7d1b8cd2": "The first forced-induction 911, and the nickname “widowmaker”: a single turbo, huge lag, and all the torque at once mid-corner.",
    "5f588eea": "The 1993 3.6 Turbo is the last rear-wheel-drive 911 Turbo.",
    "e32663d7": "The first twin-turbo and the first all-wheel drive: the Turbo becomes an everyday car. The last air-cooled one.",
    "b96f600d": "The Mezger engine derived from the Le Mans GT1, which purists prefer to the series-production engines.",
    "b6b1b178": "The first variable-geometry turbos on a production petrol engine.",
    "4b003243": "Rear-wheel steering and active aerodynamics as standard.",
    "3806f674": "The Turbo S claims 2.7 s from 0 to 100 km/h.",
    /* porsche-911-gt3 */
    "bd7d88de": "The naturally aspirated dry-sump flat-6, screaming to 9,000 rpm, derived from racing. The RS adds the giant wing and weight saving. The benchmark track-focused, road-legal 911.",
    "ed3e5eb4": "Born to homologate the GT3 racing car: a competition engine, not a tuned production 911.",
    "f94dbc8d": "The first PASM adaptive damping on a GT3. The 2011 RS 4.0 has its own entry.",
    "854c63ed": "A scandal at launch: PDK mandatory. Porsche gave in in 2017 and brought back the manual gearbox on the 991.2.",
    "ee6a9f77": "Double-wishbone front axle, taken straight from the racing car. Rev limiter at 9,000 rpm.",
    "bf59e321": "Aerodynamic and chassis kit developed by Manthey Racing with Weissach, sold by Porsche. 6 min 55.737 s at the Nürburgring with Kévin Estre; 6 min 50.863 s for the equipped 992.2.",
    /* porsche-911-gt2rs */
    "de3526a2": "The most extreme road-going 911: all the Turbo's power sent to the rear wheels alone, with no safety net. Holder of the Nürburgring record for a production car at its launch. Nicknamed the modern “widowmaker”.",
    "a83f284e": "Rear-wheel drive and manual gearbox only: the most powerful 911 of its time, with no safety net.",
    "5271b6ce": "Nürburgring record for a production car in 2017. PDK mandatory, unlike its predecessor.",
    "b5620965": "Downforce on the rear axle raised from 93 to 200 kg at 200 km/h. 6 min 43.300 s at the Nürburgring by Lars Kern, on 14 June 2021: a record announced by Porsche for a road car.",
    /* porsche-macan */
    "c95ed053": "Porsche's best-selling compact SUV, reputed to handle like a real sports car. The electric generation (2024) on the 800 V PPE platform is gradually replacing the combustion version. Figures for the Macan 2.0 (2017); the GTS and Turbo have their own entry.",
    "9362a86d": "Porsche's best-selling model.",
    "659be6e4": "PPE platform shared with Audi.",
    /* renault-espace */
    "3ce86f72": "The inventor of the modern MPV in Europe, born of a project rejected by Peugeot and then taken up by Matra and Renault. The F1, a one-off prototype with a Formula 1 V10 engine, was its crazy version that was never sold.",
    "aa35e779": "A polyester body on a galvanised chassis, assembled by Matra. The European MPV was born here.",
    "f26e4595": "Production moved from Matra to Renault in 2002.",
    "f8f2ea00": "The MPV gave way to a large SUV silhouette in 2023.",
    /* renault-scenic */
    "04846633": "The inventor of the compact MPV, Car of the Year 1997. A success that created a whole segment. The latest generation switched to 100% electric, Car of the Year 2024.",
    "00cf036e": "Car of the Year 1997. It invented the compact MPV.",
    "cfcc373f": "The four-wheel-drive RX4 version is now rare.",
    "f6bf4029": "The 2024 Scénic E-Tech is Car of the Year 2024.",
    /* renault-8-gordini */
    "9521400e": "The blue saloon with white stripes, an icon of French grassroots motorsport. Amédée Gordini, “the Sorcerer”, turned a modest R8 into a rally and circuit beast adored by a whole generation.",
    "2f8107f4": "French blue and two white stripes: the most recognisable livery in French motoring.",
    "2a7896ed": "The Coupe Gordini trained a whole generation of French drivers.",
    /* renault-19 */
    "c3141b7a": "The 16S and its 137 PS hot version. Renowned for its robustness, it long served as a driving-school car and showed rare reliability for a French car of its time.",
    "8d29c842": "Renault's first real success in terms of quality, with aerodynamics worked on with Giugiaro.",
    "5e578e67": "The F7P: the engine that would give birth to the Clio Williams.",
    "2b438af7": "Cabriolet bodied by Karmann.",
    /* citroen-2cv */
    "db4420b9": "“Four wheels under an umbrella”: designed so that a farmer could cross a ploughed field with a basket of eggs without breaking a single one. More than 5 million built, a symbol of working-class France.",
    "32cad513": "The original specification: carry two farmers and fifty kilos of potatoes across a ploughed field without breaking an egg.",
    "5954a264": "Swinging-arm suspension interconnected front to rear.",
    "5e7aee33": "A two-tone special series of 1980, so popular that it entered the catalogue.",
    /* citroen-ds-classic */
    "8a7f23bc": "The 1955 revolution: hydropneumatic suspension, power steering and brakes, steering headlights. Its lines by Bertoni seemed to come from the future. It saved General de Gaulle's life in the Petit-Clamart assassination attempt.",
    "de756058": "Hydropneumatic suspension, front disc brakes, power steering: a decade ahead in 1955.",
    "468946f8": "Swivelling steering headlights from 1967, a world first.",
    "a8abde08": "The most powerful and most sought after.",
    /* citroen-bx */
    "546fb660": "Angular design by Marcello Gandini (father of the Countach), hydropneumatics, polyester tailgate. The Group B rally BX 4TC is an absolute rarity. The GTi 16v is the sporty one of the range.",
    "a7273d0d": "Body styled by Bertone, bonnet and tailgate in composite materials.",
    "23e63cab": "The hydropneumatic chassis combined with a 16-valve engine: a unique combination.",
    "3998f120": "Group B homologation. A complete sporting failure: 86 units, many of which were bought back and destroyed by Citroën.",
    /* peugeot-106 */
    "e4f9ad01": "Peugeot's city car of the 90s, technical twin of the Citroën Saxo, with which it shares its floorpan and mechanicals. This entry describes the mass-market 106; the much rarer sporty Rallye and GTI versions each have their own entry.",
    "42218352": "The small Peugeot of the 90s, basis of the sporty Rallye and GTI versions.",
    "c932c77d": "The entry-level sports car, before the GTI 16v: light and lively.",
    "85692295": "825 kg, no equipment. The direct heir to the 205 Rallye.",
    "6c851d51": "865 kg. The eternal duellist of the Saxo VTS, with which it shares everything.",
    "9dd7a9d7": "Stripped-out version of the GTI.",
    "cf60b3ef": "The everyday 106, the one you still see most often.",
    "c160b321": "The compromise of the range, the mechanical basis of the XSi.",
    /* peugeot-309 */
    "4833672d": "Originally meant to be called the Talbot Arizona before the brand was dropped. The GTI uses the 205 GTI's 1.9, in a more discreet and underrated body. Figures for the 309 GL 1.3 (1986-1989, published torque 10.5 mkgf); it previously carried those of the GTI 1.9.",
    "46939650": "205 GTI mechanicals in a longer body: more stable, less lively.",
    "24003a5d": "The lion brand's forgotten sports car, more effective than a 205 GTI on track.",
    /* peugeot-406 */
    "c261e630": "The 406 coupé, styled by Pininfarina, remains one of the most beautiful French coupés ever built. The saloon played a central role in Luc Besson's film “Taxi”. Figures for the 406 2.0 16v; the V6 coupé has its own entry.",
    "97f75dee": "The 406 coupé, styled by Pininfarina, remains one of the most beautiful French coupés of the 90s.",
    /* vw-corrado */
    "fe8d37fd": "The sports coupé based on the Golf, with a rear spoiler that deploys automatically above 120 km/h. The compact and torquey narrow-angle VR6 is the heart of the G60 and later VR6 versions.",
    "eefc461e": "A rear spoiler that deploys automatically at 120 km/h. The VR6 is now the most valuable.",
    /* audi-80 */
    "0e79b179": "Ancestor of the A4. The S2, with a quattro turbocharged five-cylinder derived from the Sport Quattro, is a discreet but formidable saloon, much prized by fans of classic Audis. Figures for the Audi 80 B4 2.0 E, one of the most common versions.",
    "89b2c169": "The S2 (B4) uses the Sport Quattro's quattro turbocharged 5-cylinder.",
    /* audi-rs4 */
    "4fb62fcd": "The estate that is faster than many sports cars. The B7 generation with its naturally aspirated 4.2 V8 revving to 8,250 rpm is now the most sought after. Always an estate, never a saloon.",
    "34455d9a": "Avant only. 6,030 units.",
    "4e9f9789": "8,250 rpm. Saloon, Avant and Cabriolet. A 40/60 self-locking differential.",
    "9050b727": "The last naturally aspirated RS4. Avant only.",
    "fd87d2b5": "Engine shared with the Porsche Panamera. 600 Nm from 1,900 rpm.",
    /* bmw-2002 */
    "d3668d7f": "The first European production car with a turbocharger. Its “turbo” decals written backwards on the front spoiler, to be read in the mirror of the car in front, caused a scandal. The spiritual ancestor of every BMW M.",
    "8a276472": "The first European production car with a turbocharger, launched in the middle of the oil crisis. A reversed “turbo” lettering on the front bumper, for the mirror of the car ahead. 1,672 units.",
    /* bmw-m1 */
    "398d120e": "The only mid-engined BMW in history, styled by Giugiaro. Born of a chaotic collaboration with Lamborghini. The Procar championship raced F1 stars in identical M1s as a curtain-raiser to Grands Prix.",
    "9cd74602": "The first BMW M, styled by Giugiaro. Co-developed with Lamborghini, which abandoned the project: BMW had to have it built elsewhere. 453 units, racing cars included.",
    "1a595db9": "A one-make cup run as a curtain-raiser to Grands Prix, with Formula 1 drivers as the stars.",
    /* renault-laguna */
    "9ae51889": "The Laguna III GT introduced the 4Control four-wheel-steering chassis at Renault. The II was one of the first keyless cars, with a hands-free card, a landmark innovation in 2001. Figures for the Laguna III 1.5 dCi 110, the most common.",
    "15f5a70e": "Car of the Year 1994. A family saloon with a practical hatchback.",
    "e419fe53": "The first car to get five EuroNCAP stars, in 2001. A hands-free card, a novelty.",
    "bc37c9c4": "The GT coupé and its 4Control rear-wheel steering.",
    /* peugeot-508 */
    "458c6f38": "The PSE (Peugeot Sport Engineered) with its 360 PS combined makes it the most powerful production Peugeot ever built. A very elegant fastback silhouette with frameless windows. Figures for the 508 II BlueHDi 130; the PSE has its own entry.",
    "9e7f1a74": "The first 508, born of the merger of the 407 and 607 lines.",
    "56f1e435": "The world's first plug-in diesel hybrid. The rear axle is connected only electrically.",
    "3df322de": "Frameless windows, fastback silhouette.",
    /* bugatti-veyron */
    "f056a1bd": "The first production car to break 400 km/h. Ten radiators, four turbos. The Super Sport then exceeded 1200 PS and set the world speed record for a production car.",
    "34668152": "The first production car to break 400 km/h. Ten radiators, four turbos.",
    "7aa478df": "Targa version, 150 units.",
    "dcdf80bf": "431.072 km/h in 2010: the world record for a homologated production car.",
    "cd29729c": "408.84 km/h with the wind in your hair: a record for a convertible.",
    /* koenigsegg-jesko */
    "df5bfb97": "A nine-speed, seven-clutch Light Speed Transmission: direct shifts to any gear without passing through the others, a world first. It runs on E85 for its 1600 PS.",
    "f831fa58": "Light Speed Transmission: nine speeds, direct shifts to any gear without passing through the others.",
    "21f1ef86": "Wing removed, Cd 0.278. Designed for pure speed.",
    /* pagani-huayra */
    "40df06a3": "Four independent aerodynamic flaps at the four corners, constantly controlled to adjust downforce in real time. Named after an Andean wind god.",
    "37a903e9": "Four independent aerodynamic flaps at the four corners, constantly controlled.",
    "2e98d2b9": "132 kg less. Named after Benny Caiola, Pagani's first customer.",
    "0b812796": "Stiffer than the coupé, a rarely achieved feat.",
    "bda4d842": "9,000 rpm, engine designed by Pagani and HWA. Track-only.",
    /* alpine-a310 */
    "82322af0": "Six headlights at the front under a single glass panel, a polyester shell on a central steel backbone. The arrival of the PRV V6 in 1976 transformed its character, torquier than the original 4-cylinder version.",
    "c80bcdbd": "Six headlights at the front under a single glass panel. Polyester shell on a central backbone.",
    "760fd85a": "The arrival of the PRV V6 transformed the car's character.",
    "f804a267": "Widened tracks, flared wings.",
    /* citroen-cx */
    "b5bbd4f6": "The DIRAVI steering with powered self-centring brings the steering wheel back to centre on its own, a unique sensation. The GTi Turbo reached 220 km/h, one of the fastest saloons of its time.",
    "91363e54": "DIRAVI steering with powered self-centring: the steering wheel returns to centre on its own.",
    "062ec8e2": "220 km/h. One of the fastest saloons of its time.",
    "153bc824": "Plastic bumpers and a revised interior.",
    /* nissan-skyline-r32 */
    "e6a8e206": "Unbeaten in Australian Group A, hence its nickname “Godzilla”. Capped at 280 PS by the Japanese manufacturers' agreement; the real figure was much higher.",
    "4a7778c6": "Capped at 280 PS by the Japanese agreement; the real figure was higher. Unbeaten in Australian Group A, hence the nickname Godzilla.",
    "f06b422f": "Active rear differential and Brembo brakes.",
    "1347a7a6": "560 Group A homologation units, without ABS or air conditioning.",
    /* nissan-skyline-r33 */
    "10570be4": "The first production car to lap the Nürburgring in under 8 minutes, in 1996. The RB26 remains capped at 280 PS by the same agreement, capable of much more when tuned.",
    "40fdccf9": "The first production car under 8 minutes at the Nürburgring (1996).",
    "171c60be": "The legendary RB26, capped at 280 PS by the Japanese gentlemen's agreement, but capable of much more.",
    "8676dd95": "44 units. The rarest and most expensive of all the Skylines.",
    /* mclaren-p1 */
    "67577a48": "A moving wing with 300 mm of travel and a DRS mode taken straight from F1. 375 units. The track-only P1 GTR reaches 1000 PS.",
    "a263be71": "375 units. A moving wing with 300 mm of travel, DRS mode borrowed from F1.",
    "4d637793": "58 units, track-only, with a driver training programme included.",
    /* mercedes-190e-cosworth */
    "17ed1e16": "A sixteen-valve cylinder head developed by Cosworth on the 190 E block, five-speed “dogleg” gearbox. Before its launch, three cars broke endurance records at Nardò in 1983. Weight according to Auto Bild Klassik; other sources quote more.",
    "a8651e64": "In 1984, the opening race of the new Nürburgring brought together F1 champions in identical 2.3-16s: Ayrton Senna won it. The 2.5-16 succeeded it (190 E 2.5-16 entry).",
    /* peugeot-205 */
    "3fae3e1c": "The car that saved Peugeot. The 205 GTI is THE benchmark GTI of the 80s, light and lively. The mid-engined, 4-wheel-drive rally T16 dominated Group B. Figures for the 205 GL 1.1 (1983-1987, published torque 8.7 mkgf); it previously carried those of the GTI 1.9, which has its own entry, as do the Rallye and the T16.",
    "72671619": "Designed in-house, not by Pininfarina, contrary to the stubborn legend.",
    "72237593": "The XUD, one of the most indestructible diesels ever built.",
    "92eb965c": "850 kg. A trailing-arm rear axle, famous for its lift-off behaviour.",
    "b52c8d31": "The 1992 catalysed version drops back to 122 PS — a decisive price factor when buying.",
    "c7a26521": "795 kg, with no soundproofing or equipment. Now more valuable than the GTI.",
    "c70a3341": "Cabriolet version, bodied by Pininfarina.",
    /* ford-sierra-cosworth */
    "5bd5e3e8": "The “whale tail” wing is its signature. A racing beast in Group A and touring-car racing. The RS500, built in 500 units for homologation, is extremely valuable.",
    "24e82fdd": "A “whale tail” wing imposed by Group A homologation. 5,545 units.",
    "8e2c69be": "500 units, prepared by Aston Martin Tickford. In racing it exceeded 500 PS and dominated Group A.",
    "b529c14a": "A more discreet 4-door body.",
    "709159a4": "All-wheel drive paves the way for the Escort Cosworth.",
    /* opel-calibra */
    "11212e7f": "The coupé with a record Cd of 0.26, one of the most aerodynamic of its time. The sophisticated 4x4 Turbo dominated the German DTM championship against Mercedes and Alfa.",
    "27e174b8": "Cd 0.26: the lowest drag coefficient of any production car at its launch.",
    "b94b8e5f": "A 6-speed gearbox, a rarity at the time.",
    "1311fae8": "The Calibra, a coupé with a record Cd of 0.26, one of the most aerodynamic of its time.",
    "9bbbfab9": "The entry level, a world-record Cd (0.26) for a production 4-seat car.",
    "bb6c210e": "16-valve cylinder head, the best-selling compromise of the range.",
    "aeb18ab5": "The only V6 in the range, mounted transversely — an unusual piece of engineering.",
    /* alfa-155 */
    "1269e541": "The all-wheel-drive Q4 dominated the DTM in 1993 to the point of forcing a change in the rules. Its angular body is very 90s. The Busso V6 remains tuneful.",
    "12dafd27": "The all-wheel-drive Q4 (Q4 = quattroruote motrici) dominated the DTM in 1993, leading to its ban from competition the following year.",
    /* bmw-z3 */
    "53bf7174": "James Bond's roadster in “GoldenEye”. The Z3 M Coupé, with its “clown shoe” (breadvan) styling, has become a cult car for its stylistic audacity and its M3 engine. Figures for the 1996 Z3 1.9; the Z3 M Coupé has its own entry.",
    "600ed4ab": "The first BMW built in the United States. The M Coupé, nicknamed the “clown shoe”, has become a collector's item.",
    /* mazda-mx5 */
    "2577f18d": "The best-selling roadster in history (Guinness record). A rebirth of the light and affordable British-style roadster, but with Japanese reliability. “Jinba ittai”: horse and rider as one. Figures for the ND 1.5 SkyActiv-G, aligned with its first engine; the entry previously combined the power of the 2.0 184 with a weight that no version has.",
    "343aeaac": "940 kg, pop-up headlights. Inspired by the Lotus Elan.",
    "d4ba3486": "Chassis bracing and bigger brakes.",
    "d064c429": "The end of the pop-up headlights. The 2001 1.8 VVT rises to 146 PS.",
    "31a75646": "The heaviest of the line. A version with a retractable hard top.",
    "58203a68": "European and Japanese version, the lightest: about 1,000 kg.",
    "b32e828e": "The revised engine of 2018 revs to 7,500 rpm.",
    "251b5b7d": "Under a tonne unladen — a return to the original spirit, peak power at 7,000 rpm.",
    "0aadfb23": "An engine from the Mazda 6, torquier but 75 kg heavier.",
    "8036223e": "2018 overhaul: larger exhaust valves, lighter pistons and con-rods, rev limiter at 7,500 rpm.",
    /* toyota-mr2 */
    "57657e95": "“Midship Runabout 2-seater”: a miniature, affordable mid-engined supercar. The turbocharged second generation (SW20) evoked a scaled-down Ferrari, to the point of worrying novices. Figures for the SW20 Turbo (3S-GTE, Japanese market).",
    "0899e1ec": "The first mass-produced mid-engined Japanese car.",
    "87952910": "Mainly Japan and the United States.",
    "ec48c4ce": "The MR2, the only affordable mass-produced Japanese mid-engined sports car of its time.",
    "260ffa8c": "Handling reputed to be treacherous on the early series, corrected over successive revisions.",
    "c6058c30": "Under 1,000 kg, a pure roadster, with no boot.",
    "6fe8ec92": "Yamaha cylinder head, rev limiter at 7,000 rpm — the choice of chassis purists.",
    "2517e90e": "The same engine as the Celica GT-Four, nicknamed the “baby Ferrari” for its silhouette.",
    /* chevrolet-corvette-c5 */
    "79156756": "The C5 introduced the aluminium LS1 V8 and a gearbox mounted at the rear axle, for weight distribution close to 50/50. Figures for the C5 LS1; the entry previously carried those of the C7 Z06 (659 PS), which belongs to the Corvette Z06 entry.",
    "fc3add91": "A gearbox mounted at the rear axle: weight distribution close to 50/50, a first for the Corvette.",
    "701dcd26": "Dry sump, revised intake, 1,415 kg.",
    /* ford-mustang */
    "969c8b24": "The inventor of the “pony car” in 1964: a million units in eighteen months. The first Mustang officially sold in Europe came with the S550 generation of 2015. Figures for the Mustang 2.3 EcoBoost (S550, 2015); the GT, Mach 1 and Boss have their own entries.",
    "a1429136": "A Mustang with a turbocharged 4-cylinder and disc brakes on all four wheels. A commercial failure, technically ahead of its time.",
    "5aefe59a": "The first Mustang officially sold in Europe.",
    "617deb22": "A turbocharged four-cylinder in a Mustang: heresy for purists, pragmatism for Europe.",
    /* chevrolet-camaro */
    "f1b0eabe": "Chevrolet's direct answer to the Mustang. Relaunched in 2010 on the wave of popularity of the Transformers film, where it plays Bumblebee. The SS and ZL1 versions (dedicated entry) top the range.",
    "f0dfbaf1": "The first Camaro, Chevrolet's direct answer to the Mustang in 1966.",
    "86e4b951": "The Corvette-derived LT1 of 1993 relaunches the model.",
    "7665f106": "A C5 Corvette engine in a pony car.",
    "946bc2ba": "Relaunched by the popularity of the Transformers film.",
    /* dodge-challenger */
    "d632b376": "The muscle car most faithful to the retro style of the 70s. The HEMI V8 and its characteristic sound. The Hellcat and Demon versions (dedicated entries) exceed 700 PS.",
    "067cf810": "The only modern Challenger available with all-wheel drive (GT AWD).",
    "6acc9cd7": "The HEMI V8 and its characteristic sound, the heart of the range since 2008.",
    "f8f90a56": "The last great mass-market American naturally aspirated V8.",
    /* dodge-charger-moderne */
    "ed66b8fc": "The four-door muscle saloon that revived the Charger name in 2006. The only saloon to offer a HEMI V8 of over 700 PS, in Hellcat form. Figures for the Charger SXT 3.6 V6 (292 hp and 260 lb-ft, SAE net); it previously carried those of the SRT 392, and its note credited it with the “General Lee”, which is the 1969 Charger.",
    "c444352a": "The Charger name returns, but on a four-door saloon — sacrilege for purists.",
    "22d17a58": "The Hellcat Redeye makes it the most powerful production saloon in the world at its launch.",
    /* chevrolet-corvette-c7 */
    "04d7b7a3": "The last front-engined Corvette. The ZR1 with its supercharged 6.2 V8 exceeds 750 PS. The “Stingray” name revived on the base version.",
    "d458c161": "A 7-speed manual gearbox with automatic rev-matching.",
    "8144be29": "The last front-engined Corvette, before the mid-engine revolution of the C8.",
    "9bf13368": "The most powerful front-engined Corvette in history.",
    /* ford-f150 */
    "32198002": "The best-selling vehicle in the United States for more than forty years. The Lightning version is 100% electric and can power an entire house during a power cut.",
    "55a5465e": "The best-selling vehicle in the United States for more than forty years, almost absent outside North America.",
    /* ram-1500 */
    "fc16aee3": "Coil-spring rear suspension, rare on a pick-up, for saloon-like comfort. The TRX with its 702 PS supercharged V8 was the most powerful production pick-up in the world. Figures for the 5.7 HEMI V8 (395 hp SAE, 2019); weight varies with cab and bed. The TRX has its own entry.",
    "e437b5f3": "Coil-spring rear suspension, rare on a pick-up. The TRX and its 702 PS supercharged V8.",
    /* cadillac-escalade */
    "5c50b5a2": "The symbol of outsized American luxury, star of hip-hop and Hollywood. The V-Series version with a 682 PS supercharged V8 is the most powerful of the big luxury SUVs on the market.",
    "fdf2663a": "The 682 PS V-Series is the most powerful full-size SUV on the market.",
    /* lincoln-navigator */
    "629e292a": "Ford's full-size luxury SUV, the plush cousin of the Ford Expedition. A lounge-like cabin, with thirty-way massaging seats. American luxury on an outsized scale.",
    "543a8ac7": "Derived from the Ford Expedition, whose base it shares.",
    "87a64da6": "Independent rear suspension.",
    "fa55cff2": "Arrival of the long Navigator L. The V8 gives way to the EcoBoost V6 in 2015.",
    "fc5cb295": "Aluminium body.",
    /* gmc-hummer-ev */
    "99631e25": "The electric resurrection of the Hummer, weighing more than 4 tonnes. “CrabWalk” mode lets it drive diagonally like a crab, with all four wheels steering in the same direction. 1,000 hp claimed, i.e. 1,014 PS.",
    "a3a34ec0": "1,000 hp claimed. More than 4 tonnes. Four-wheel-steering “CrabWalk” mode.",
    /* ford-bronco */
    "07d5ef83": "A large off-road 4x4 relaunched in 2021 to take on the Jeep Wrangler. Removable doors and roof, unapologetically retro styling. The Bronco Raptor takes off-road ability to the extreme.",
    "1a0f9ab6": "A large off-road 4x4, relaunched in 2021 against the Jeep Wrangler.",
    /* chevrolet-silverado */
    "2a6a079d": "Chevrolet's full-size pick-up, one of the best-selling vehicles in the United States, almost absent elsewhere. Also offered as a long-range electric EV version. Figures for the Silverado 1500 5.3 V8, the most common engine in the range (355 hp and 383 lb-ft in SAE net, converted); weight varies greatly with cab, bed and drivetrain.",
    "9da3bb78": "A full-size pick-up, one of the best-selling vehicles in the United States, almost absent elsewhere.",
    /* ford-gt40 */
    "5a2f63ee": "Born of Henry Ford II's determination to beat Ferrari at Le Mans after the failed takeover. Four consecutive wins (1966-1969). The “40” comes from its height: 40 inches. Immortalised by the film Le Mans 66.",
    "500ec791": "Le Mans wins in 1968 and 1969 with chassis 1075, entered twice.",
    "9ed50258": "A one-two-three at Le Mans in 1966, the goal set by Henry Ford II after the failed takeover of Ferrari.",
    "ffaaafe6": "An American honeycomb chassis. A win in 1967 with Gurney and Foyt.",
    /* pontiac-firebird */
    "4c5f814f": "Cousin of the Camaro. The Trans Am, with its big golden eagle on the bonnet, was immortalised by the series Knight Rider (the talking Pontiac KITT) and the film Smokey and the Bandit.",
    "c11fec6c": "The firebird on the bonnet, popularised by Smokey and the Bandit.",
    "c1f5bc4c": "The 3rd generation is the Knight Rider car from the TV series.",
    "33abf33b": "Functional air intakes on the bonnet. The final chapter before the end of Pontiac.",
    /* tesla-model3 */
    "59bcc126": "The saloon that brought electric cars to the masses. The Performance version does 0-100 in under 3.3 s. A single central screen, with no instruments in front of the driver, a radical choice.",
    "ca0b7890": "The best-selling electric car in the world for several years.",
    "08d755f1": "Facelift: the stalks disappear, everything goes through the screen.",
    /* tesla-modely */
    "74d008ec": "The best-selling vehicle in the world in 2023, all energy types combined. An SUV derived from the Model 3, with which it shares 75% of its parts. The Performance version exceeds 530 PS.",
    "b3a743df": "The best-selling vehicle in the world in 2023, all energy types combined.",
    "f360d21d": "A major facelift, revised soundproofing.",
    /* tesla-models-plaid */
    "1ec894a7": "The three-motor Plaid does 0-100 in under 2.1 s, making it one of the fastest production cars in the world. The aircraft-style “yoke” steering wheel was controversial. Tesla does not publish torque: the value is an aggregator's estimate.",
    "c013fabe": "The 2015 Ludicrous mode takes a family saloon under 3 seconds.",
    "d4d771d5": "0 to 100 km/h in about 2.1 s. A yoke-shaped steering wheel, heavily criticised.",
    /* tesla-cybertruck */
    "ee9b2cde": "An unpainted, cold-rolled stainless-steel body. A 48 V electrical architecture, a first in the mainstream car industry. Its “unbreakable” window smashed live during the presentation has remained famous.",
    "e4d82013": "An unpainted, cold-rolled stainless-steel body. Its “unbreakable” window smashed during the presentation has remained famous.",
    /* hyundai-ioniq5 */
    "eb38b686": "World Car of the Year 2022. Neo-retro design with pixel lights. The 800 V system allows charging from 10 to 80% in 18 minutes, and the car can power external appliances.",
    "eded3a30": "Car of the Year 2022. Charging from 10 to 80% in 18 minutes, and power for external appliances.",
    /* kia-ev6-gt */
    "38af66cf": "European Car of the Year 2022. Technical cousin of the Ioniq 5 on the E-GMP platform. The 585 PS GT version rivals established sports cars for a much lower price.",
    "96efb653": "Drift mode, controlled rear differential. Charging from 10 to 80% in about 18 minutes.",
    /* polestar-2 */
    "d15f9356": "A brand born of Volvo, focused on clean design and performance. The 2 was one of the first credible rivals to the Tesla Model 3 in Europe, with a better finish.",
    "ca30e8b0": "A brand born of Volvo. The 2 was one of the first credible rivals to the Tesla Model 3 in Europe.",
    /* renault-5-etech */
    "6ddaaf08": "Car of the Year 2025. A modern, electric reinterpretation of the 1972 R5, on the AmpR Small platform. A nostalgic and affordable gamble to relaunch the popular electric car.",
    "224884e3": "Car of the Year 2025. A reinterpretation of the 1972 R5, on the AmpR Small platform.",
    /* renault-zoe */
    "239098eb": "The first mass-market electric car in France. For a long time the best-selling in Europe. Its battery was originally leased separately to lower the purchase price, a novel model. Figures for the Zoé II R110 52 kWh; it previously carried those of the R135.",
    "5f625199": "The first mass-market electric car in France. The battery was long leased separately.",
    /* abarth-500e */
    "1a79e1d3": "The 500 is reborn as an electric car on an all-new platform, with no combustion version; Abarth derived its first electric sports car from it. Figures for the Abarth 500e (155 PS); the entry previously carried those of the 118 PS Fiat 500e.",
    "04471a45": "The first 100% electric Abarth. A sound generator reproduces the noise of a combustion exhaust.",
    /* vw-id3 */
    "888dd792": "The first VW on the dedicated MEB electric platform, presented as the spiritual heir to the Beetle and the Golf for the electric era. The 326 PS GTX is its sporty version. Figures for the ID.3 Pro 58 kWh (204 PS); it previously carried those of the GTX. Torque depends on the model year (310 Nm at launch).",
    "2d03f926": "The first VW on the MEB platform. The 326 PS GTX in 2024.",
    /* peugeot-3008 */
    "df75777a": "Car of the Year 2017 for its transformation into an SUV. Its i-Cockpit and carefully finished interior redefined the accessible upmarket segment. The GT Hybrid4 version exceeds 300 PS combined. Figures for the 3008 II 1.2 PureTech 130; weight ranges from 1,250 to 1,400 kg depending on sources and equipment.",
    "1527d90c": "The 2011 HYbrid4: the world's first plug-in diesel hybrid.",
    "ec8259cc": "Car of the Year 2017. i-Cockpit with raised instrumentation.",
    "fcec1d7a": "SUV-coupé silhouette, STLA Medium platform.",
    "05c63d9a": "Voted European Car of the Year 2017 — a 4.45 m SUV powered by a 1.2 L three-cylinder.",
    "7ba174ab": "The 1.6 turbo co-developed with BMW, the one in the Mini Cooper S of the same period.",
    "bbb2f14c": "The top diesel, 400 Nm — 215 kg more than the PureTech 130.",
    /* renault-captur */
    "54a115d1": "The best-selling small SUV in Europe for several years. A sliding rear bench offering boot flexibility rare in the segment. Figures for the Captur II TCe 90; the E-Tech hybrids are in the engine selector.",
    "e02fc3ec": "The best-selling small SUV in Europe for several years.",
    "9394f8e9": "A sliding rear bench offering flexibility rare in the segment.",
    "c7fafad4": "The H4Dt three-cylinder from the Clio V.",
    "1d2aacec": "Combined power. Renault publishes the torque of each motor, but no system torque: none is shown.",
    "b1b4677b": "9.8 kWh battery, 50 km of claimed electric range. No system torque published.",
    /* renault-austral */
    "d15d61d6": "The Kadjar's replacement. Optional 4Control rear-wheel steering, rare in this segment, for a city-car turning circle.",
    "a9f32ec0": "Replaces the Kadjar. Optional 4Control rear-wheel steering — rare in this segment.",
    /* peugeot-2008 */
    "7189841a": "Peugeot's urban SUV, offered as the electric e-2008 from the second generation. A raised i-Cockpit and an illuminated fang grille, the brand's signature. Figures for the 2008 II PureTech 100; the e-2008 and the other engines are in the selector.",
    "ba6aa4af": "The first generation, closer to a raised estate than a real SUV.",
    "840cdcae": "Car of the Year 2020 for the electric version.",
    "2969258e": "The most common version.",
    "a7d39a53": "The same PureTech three-cylinder, with the eight-speed automatic gearbox.",
    "1f205edc": "109 PS actual for 110 claimed: Peugeot rounds up the name.",
    "f81c9723": "50 kWh battery; the same e-CMP platform as the e-208.",
    /* citroen-c5-aircross */
    "becada1a": "The comfort SUV according to Citroën: suspension with progressive hydraulic cushions and “Advanced Comfort” seats, heirs to the brand's hydropneumatic spirit. Figures for the C5 Aircross I PureTech 130; it previously carried those of the 225 PS plug-in hybrid.",
    "4b051a9c": "Suspension with progressive hydraulic cushions, heir to the hydropneumatic system.",
    "a1a79ac1": "Keeps the suspension with progressive hydraulic cushions, a Citroën trademark.",
    /* nissan-qashqai */
    "c75cee64": "The inventor of the modern compact crossover in 2007, designed and built in the United Kingdom. The e-POWER technology uses the combustion engine only as a generator, never to drive the wheels. Figures for the Qashqai J12 1.3 DIG-T 140; the e-POWER is in the selector.",
    "2888e41a": "The inventor of the European compact crossover: Nissan replaced its saloons with this model.",
    "5f7d9c99": "The car most produced in the United Kingdom for several years.",
    "2b87d1c0": "The e-Power: the combustion engine only produces electricity, never driving the wheels.",
    "2e020113": "The 1.3 turbo developed with Renault and Mercedes.",
    "af1e753e": "Same engine, 18 PS and 30 Nm more.",
    "994eb537": "Only the electric motor drives the wheels: its 330 Nm is the torque at the wheels. The 1.5 turbo only acts as a generator, hence the absence of displacement and per-litre ratios.",
    /* toyota-rav4 */
    "c89968ac": "A pioneer of the compact leisure SUV in 1994 (its name stands for “Recreational Active Vehicle 4WD”). The Plug-in hybrid version exceeds 300 PS. Figures for the RAV4 V 2.5 Hybrid 218 2WD, combined power; no system torque published (Toyota planetary-gear hybrid).",
    "4501646c": "The inventor of the compact crossover, in 1994.",
    "03d33c3f": "The RAV4 becomes the best-selling SUV in the world.",
    /* toyota-chr */
    "9e8fbe6a": "“Coupe High Rider”. Very divisive design, rear handles hidden in the pillar for a coupé look. A styling gamble that paid off in the segment. Figures for the C-HR I 1.8 Hybrid 122, combined power; no system torque published (Toyota hybrid). It previously carried those of the C-HR II plug-in hybrid.",
    "d65edbf5": "Very divisive design, hidden rear handles.",
    "50596dd2": "Even sharper styling than the first, with tail lights joined by a light bar.",
    /* kia-sportage */
    "56216c07": "A bold front design with a boomerang light signature. The first generation (1993) was a real 4x4 with a separate chassis, a world away from today's crossovers. Figures for the 5th-generation 1.6 T-GDi plug-in hybrid: 265 PS and 350 Nm combined, system values published by Kia. Figures for the Sportage V 1.6 T-GDi 150; it previously carried those of the 265 PS plug-in hybrid.",
    "37e96719": "Switch to a monocoque and the crossover format.",
    "ddc91621": "Design by Peter Schreyer, former Audi designer.",
    "ead9a318": "A very bold front design, with a boomerang light signature.",
    "ba054937": "The same 1.6 T-GDi as the Tucson IV, its technical twin at Kia.",
    "5aa6e7a5": "Combined power; system torque not listed, for lack of a consistent source.",
    /* hyundai-tucson */
    "bdba6b5c": "A “parametric” grille with integrated daytime running lights that disappear when switched off, a spectacular visual effect. The SUV that made Hyundai's image take off. Figures for the NX4 1.6 T-GDi plug-in hybrid: 265 PS and 350 Nm combined, system values published by Hyundai. Figures for the Tucson IV 1.6 T-GDi 150; it previously carried those of the 265 PS plug-in hybrid.",
    "a74dcf64": "Sold for a time as the ix35 in Europe.",
    "a939b8e1": "The 2020 NX4 and its daytime running lights built into the grille.",
    "6c0d50c1": "48 V mild hybrid, an “intelligent” manual gearbox that disengages to coast.",
    /* vw-tiguan */
    "b87986df": "VW's best-selling compact SUV, a worldwide best-seller. Figures for the Tiguan II 1.5 TSI; the 320 PS Tiguan R has its own entry.",
    "22af3b77": "The group's first compact SUV on the Golf platform.",
    "11f1c823": "VW's worldwide best-seller over the period, also offered as the 7-seat Allspace.",
    "e5fc18f1": "A backlit crystal dial on the console, new on the third generation.",
    "9de71b78": "Two cylinders deactivated at low load.",
    "af3cbdde": "340 Nm until 2020; the 2024 version claims 360.",
    /* vw-t-roc */
    "f0925eb3": "VW's urban SUV, also offered as a convertible, a rare thing. The 300 PS all-wheel-drive R version brings hot-hatch performance. Figures for the T-Roc 1.5 TSI; the T-Roc R has its own entry.",
    "128f7af5": "The 300 PS R version uses the Golf R's mechanicals.",
    "3bad573a": "Second generation, moved upmarket against premium SUVs.",
    /* audi-q3 */
    "b5db9a3a": "Audi's premium compact SUV, also offered as a Sportback with a sloping roof. The RS Q3 and its turbocharged five-cylinder have a separate entry.",
    "7aba6f98": "The first Q3, derived from the Golf/A3 platform.",
    "25b1e7eb": "Sportback version with a sloping roof.",
    /* dacia-duster */
    "05d5154b": "The SUV that made go-anywhere motoring affordable. Indestructible, no frills, and capable as a 4x4: a success that surprised the whole industry and changed Dacia's image. Figures for the Duster III ECO-G 100 (2024), petrol and LPG.",
    "54942470": "The SUV that proved a simple, cheap 4x4 could sell in Europe.",
    "5b087af8": "CMF-B platform, Y-pattern grille.",
    "a754d307": "Factory petrol and LPG bi-fuel.",
    "5be276eb": "131 PS actual; also available as a 4x4.",
    "cfe8f4f2": "The same hybrid drivetrain as the Renault E-Techs; no system torque is published.",
    /* citroen-c3 */
    "28e98f64": "Citroën's versatile city car, with protective Airbumps on some versions. The electric ë-C3 slashes prices in the segment, aiming at €23,000.",
    "a4b4b190": "The Pluriel and its five roof configurations.",
    "1b165380": "The III introduces side Airbumps.",
    "af804b72": "Designed to compete with Chinese electric city cars on price.",
    "92945c8b": "Entry level — the soft plastic side Airbumps were already standard on most trim levels.",
    "6657c5c9": "Same weight as the 68, 14 PS more — the best-selling C3.",
    "6a8cfdf5": "The only turbocharged three-cylinder in the range: almost twice the torque of the 82.",
    "e8442883": "Twice the torque of the PureTech 82 for 7 PS less.",
    "08ff2540": "The most powerful diesel in the C3 III, at the same weight as the 75.",
    /* seat-leon */
    "e9d5e123": "The VW group's hot hatch with a Spanish accent, cousin of the Golf. The Cupra R held the front-wheel-drive record at the Nürburgring in 2009. The Cupra brand was born from it. Figures for the León IV 1.5 TSI; the Cupras have their own entries.",
    "c8843e66": "The 1M shares its platform with the Golf IV and the Audi A3, styled by Giugiaro.",
    "54842e38": "Full-width rear light signature on the latest generation.",
    /* vw-golf */
    "ad1c7b0f": "The benchmark compact since 1974, more than 35 million sold. Styled by Giugiaro, originally to replace the Beetle. Each generation recalibrates the segment's standard. Figures for the Golf VIII 1.5 eTSI 150.",
    "b375f831": "The first Golf with all-wheel drive (Syncro) and a catalytic converter.",
    "b5d75f38": "The first with airbags and the VR6.",
    "2e4d8341": "A major leap in interior quality.",
    "d9ee3e95": "Multi-link rear axle.",
    "deca5438": "A deep facelift of the Mk5, with gains in perceived quality and in the efficiency of the TSI engines.",
    "104cf1fa": "Touch controls heavily criticised, partly corrected in 2024.",
    "aacd8772": "The entry-level three-cylinder, already found in the Polo.",
    "a0d3074f": "48 V starter-generator: the combustion engine switches off when coasting.",
    "fb71c81e": "Double AdBlue injection (“twin dosing”) for nitrogen oxides.",
    "fcac4f32": "Same engine as the 115, with 60 Nm more.",
    /* renault-clio */
    "8341bf23": "Twice Car of the Year (1991, 2006), one of the best-selling cars in Europe. The line has also produced extreme versions: Williams, mid-engined V6, R.S. Figures for the Clio V TCe 90 (67 kW); the entry previously mixed the power of the 1.3 TCe 140 with the displacement of the E-Tech.",
    "5c005146": "Car of the Year 1991.",
    "9172aeed": "The best-selling Clio: built until 2012 under the name Clio Campus.",
    "82cbe6df": "The Clio III is the first 5-star EuroNCAP Clio.",
    "45c0adcd": "The only naturally aspirated three-cylinder in the range — the mechanically simplest Clio.",
    "1f1a97ae": "Same displacement as the SCe 65, but the turbo raises torque from 95 to 160 Nm.",
    "383f448f": "An engine co-developed with Daimler, shared with the Mercedes A-Class — the fastest petrol Clio V, 205 km/h.",
    "541e6fb7": "A clutchless dog-ring gearbox, inspired by Formula 1 — combined power; the combustion engine alone makes 91 PS (144 Nm), the electric motor 205 Nm. Renault publishes no system torque: the field stays empty, as for the Arkana, Austral and Rafale.",
    "059025f2": "The 1.5 dCi, one of the most widespread diesels in Europe, in its most powerful version on the Clio V.",
    /* peugeot-208 */
    "29180a6d": "The i-Cockpit driving position — small steering wheel, raised instruments — is its signature. The e-208 was one of the first city cars offered as an electric version from launch. Car of the Year 2020. Figures for the 208 II PureTech 100; the entry previously carried the e-208's power with the combustion engine's displacement.",
    "97019bda": "The first 208, with the i-Cockpit driving position, small steering wheel and raised instruments.",
    "26edd5f8": "The first Peugeot offered as an electric version from launch.",
    "4f2c50cb": "Under 1,000 kg: the 208 lost up to 173 kg compared with the 207 it replaced.",
    "50ad1e12": "The turbocharged three-cylinder voted “engine of the year” in its class several years in a row.",
    "4e6414a7": "The most common diesel in the 208 — more torque than the PureTech 110 with less power.",
    "8c48b2e4": "The most powerful diesel in the 208 I, 300 Nm from 1,750 rpm.",
    "5a7b05cd": "The most common version of the 208 II, Car of the Year 2020.",
    "899e2060": "50 kWh battery; the e-CMP platform of the Corsa-e, e-2008 and ë-C4.",
    /* peugeot-308 */
    "35a0473a": "Car of the Year 2014. The current generation introduces Peugeot's new stylised lion. Offered as a hatchback, an SW estate and plug-in hybrid versions (up to 225 PS combined). Figures for the 308 III 1.2 PureTech 130; the 308 GTi has its own entry.",
    "72dd8246": "The first 308, more sedate than its assertively styled replacement.",
    "8c121bda": "The rebirth of the GTi badge at Peugeot, with the 1.6 THP co-developed with BMW.",
    "1055409b": "Car of the Year 2014.",
    "facc5872": "380 mm Alcon brakes on the 270.",
    "21328f46": "The new Peugeot logo made its debut on it.",
    "8d36f23b": "EMP2 platform: up to 140 kg less than the 308 I.",
    "da32f18f": "Voted European Car of the Year 2014 — the best-selling petrol 308 II.",
    "9e7adf9c": "Arriving in 2017, it replaced the 1.6 BlueHDi — same power as the PureTech 130, 70 Nm more.",
    "330898c4": "The top diesel of the 308 II before the 180 automatic version.",
    "3157a33a": "Same engine as the 308 II, but 200 kg more with the third generation.",
    "fce6d308": "The last diesel in the 308 range.",
    "4cf9678d": "A plug-in hybrid, 12.4 kWh battery — combined power and torque.",
    "f4bfc8c7": "Same weight and combined torque as the 180, 45 PS more — 235 km/h.",
    /* renault-megane */
    "ad0518e6": "Renault's compact family car, from which the formidable R.S. derives. Generation 2 and its bulging rear end (“Mégan'bum”) made an impression with its stylistic audacity. Figures for the Mégane IV TCe 140; the R.S. models have their own entries.",
    "c644a0dd": "Offered as a hatchback, coupé, cabriolet, estate and the Scénic MPV.",
    "29d91b65": "The F7R engine, shared with the Clio Williams, in the coupé body.",
    "7145c6c1": "Car of the Year 2003. A very divisive rear end.",
    "dc597f6d": "The line from which the R.S. derives, the benchmark front-wheel-drive sports car (see dedicated entry).",
    "70f8be97": "The K4M engine, indestructible and widespread — the most common petrol Mégane of the third generation.",
    "c43d06cf": "Direct-injection downsizing arriving with the facelift — more torque than the naturally aspirated 1.6 with half a litre less.",
    "35032f02": "The best-selling engine in the range — the 1.5 dCi also powers Nissans, Dacias and the Mercedes A-Class.",
    "527f114f": "The top diesel, 380 Nm from 2,000 rpm — 217 km/h.",
    /* ford-fiesta */
    "892d29fc": "For a long time the best-selling car in the United Kingdom. The Fiesta ST, a three-cylinder with cylinder deactivation, is one of the most acclaimed small sports cars of the decade. Figures for the Fiesta VII 1.0 EcoBoost 100; the ST has its own entry.",
    "f7248340": "Ford's first front-wheel-drive car, developed under the code name “Bobcat” overseen by Henry Ford II.",
    "ff58e6a6": "For a long time the best-selling car in the United Kingdom, all models combined.",
    "df607498": "The 1.0 EcoBoost was voted International Engine of the Year three times in a row.",
    /* opel-corsa */
    "a0eba045": "Opel's mass-market city car, sold as the Vauxhall in the United Kingdom. The latest generation shares its base with the Peugeot 208 after Opel was bought by PSA. Figures for the Corsa F 1.2 75; the other engines, including the electric one, are in the selector.",
    "4b698acc": "Mass-market generations, ubiquitous on European roads.",
    "8d7a901b": "The F generation moves to a Stellantis platform, twin of the Peugeot 208.",
    "68036de2": "The non-turbo PureTech three-cylinder, shared with the 208.",
    "054ff872": "50 kWh battery; the same e-CMP platform as the e-208 and the e-2008.",
    /* toyota-corolla */
    "9ca4f91f": "The best-selling car in automotive history: more than 50 million units since 1966. A worldwide symbol of Toyota reliability and pragmatism. Figures for the E210 1.8 Hybrid 122, combined power and no torque (Toyota hybrid); the entry previously carried 196 PS and the torque of the 2.0 combustion engine alone.",
    "74e056fc": "The E80 and E90 are among the last rear-wheel-drive cars of the line.",
    "8d0dd8b7": "The best-selling model in automotive history, all generations combined.",
    "1af4a9c4": "TNGA platform.",
    "ded664a7": "The return of the Corolla name to Europe in 2019, after twelve years of “Auris” — a non-plug-in hybrid; no system torque published, as the combustion engine and electric motor are linked by a planetary gearset (§4.4).",
    "9c5a6110": "A Dynamic Force engine with a 14:1 compression ratio — a record for a production petrol engine at its launch.",
    /* toyota-yaris */
    "41d23738": "Car of the Year 2021. A champion of reliability and frugality thanks to Toyota's hybrid system. Not to be confused with the GR Yaris, its souped-up rally cousin (dedicated entry). Figures for the Yaris 130h (2024); no torque shown: in Toyota's hybrid, the combustion engine and electric motor are linked by a planetary gearset, and no system torque is published.",
    "01b3fd64": "Car of the Year 2000.",
    "08b92667": "The first mass-market hybrid city car in Europe.",
    "404e2a86": "Car of the Year 2021. The technical base of the GR Yaris, but a different platform.",
    "fc52c3d5": "System power; no system torque, which Toyota does not publish (planetary gearset). The lowest unladen weight in the range.",
    "d7542ed9": "2024 facelift: system power raised to 130 PS, same 1.5 three-cylinder.",
    /* honda-civic */
    "3e12862a": "A reliable and innovative compact since 1972. The line peaks with the Type R, the benchmark front-wheel-drive sports car. The 8th generation, with its “spaceship” styling, made its mark on the 2000s. Figures for the Civic XI e:HEV: power and torque are those of the electric traction motor, which alone drives the wheels except when the combustion engine is in direct drive (same motor, hence the same standard). The Type R has its own entry.",
    "4a7adea1": "The 8th generation and its spaceship styling.",
    "84f99108": "A return to more sober lines on the 11th.",
    /* mazda-3 */
    "6d3bd636": "The SkyActiv-X is the first production petrol engine with compression ignition (like a diesel), a feat of engineering. Carefully crafted “Kodo” styling, a carefully finished interior.",
    "efc7c683": "A compact with acclaimed handling, the basis of the sporty MPS version (dedicated entry).",
    "925bce13": "The SkyActiv-X: compression ignition on a petrol engine, a world first in series production.",
    /* hyundai-i30n */
    "213e91e3": "The i30 N, the first sports car from Hyundai's N division, developed by Albert Biermann (former head of BMW M). A masterstroke that immediately put the brand on the GTI map.",
    "e976b074": "Developed by Albert Biermann, former head of BMW M. Valved exhaust and automatic rev-matching.",
    "a7a2cb8c": "Developed under the guidance of Albert Biermann, former head of BMW M. A masterful first attempt.",
    /* fiat-500 */
    "cd950e2c": "A modern reinterpretation of the 1957 icon, it plays the retro-charm and personalisation card to the full. The little TwinAir twin-cylinder is a direct nod to the original 500. Figures for the 500 1.2 69, the most common; the TwinAir is in the selector.",
    "7e54b90d": "Car of the Year 2008. The TwinAir twin-cylinder is a direct nod to the original 500.",
    "f5727552": "An all-new platform, with no combustion version.",
    "6ea4bfdb": "The Fire engine, the most common in the range.",
    "8132be61": "A turbocharged twin-cylinder: a nod to the twin-cylinder of the 500 of 1957.",
    "659a362a": "Belt-driven starter-generator (BSG): it assists starting, it cannot drive the car on its own.",
    /* mini-cooper */
    "fb28e733": "The rebirth under BMW in 2001, a modern tribute to Alec Issigonis's 1959 original. The “go-kart feeling” — direct steering, a chassis glued to the road — is its trademark. Figures for the Cooper F56 1.5 136; it previously carried those of the Cooper S, which has its own entry.",
    "5ea83af9": "The rebirth of the Mini under BMW in 2001, a modern tribute to the 1959 original.",
    "9510f0d5": "The positive-displacement supercharger: a characteristic whine, the enthusiasts' favourite.",
    "77963c2d": "A kit originally sold as an accessory, then added to the range.",
    "356be382": "Switch from supercharger to turbo.",
    "3d0f26ab": "The GP2, 2 seats and 2,000 units.",
    "a54018de": "Switch to BMW turbo engines; the Mini grows with each generation.",
    "c9bde81a": "The GP3, 306 PS, 2 seats, carbon wheel arches. 3,000 units.",
    "779ba5b1": "Same three-cylinder as the Cooper, in a lower state of tune.",
    "36dd5db1": "The BMW B38 engine. The Cooper S has its own entry.",
    /* bmw-serie3 */
    "815575c6": "The benchmark sports saloon since 1975, the yardstick of its class. The M340i and its hybridised inline 6 are the peak outside the M3. Six generations sold in more than 16 million units. Figures for the 320i G20; it previously carried those of the M340i, which has its own entry.",
    "5d4d7b67": "The founder of the line.",
    "21f3a2ec": "The first 3 Series as an estate (Touring), a convertible and a 4x4 (325iX). The M3 of this generation has its own entry.",
    "2085af34": "The first to switch to a multi-link rear axle.",
    "e0d57d98": "Often considered the best-balanced 3 Series; the E46 M3 became a benchmark.",
    "8742b7da": "Arrival of the N54 turbocharged 6-cylinder, the basis of the whole tuning scene.",
    "cd60a097": "The inline 6 becomes rarer in favour of 4-cylinders.",
    "8b7bc99f": "A return to a much stiffer chassis. The M340i is the peak outside the M3.",
    /* bmw-serie5 */
    "8934201d": "The quintessential premium executive saloon. The i5 now offers a 100% electric version. The first “M”-badged model in history was the 1979 M535i. Figures for the 520i G60 (2023); it previously carried those of the M5 CS, which has its own entry.",
    "f2cb250d": "The first 5 Series.",
    "c82c068a": "The E28 M5 (286 PS) starts the line of ultra-high-performance M saloons.",
    "d10f612a": "The first 5 Series Touring estate.",
    "9d6c53ee": "Often named the best saloon of its decade.",
    "0d139b91": "Very divisive Bangle styling, groundbreaking technology (iDrive, active steering).",
    "a8401098": "The straight-six loses ground to turbocharged four-cylinders, even for the top diesels.",
    "7ec511fb": "Arrival of the 530e plug-in hybrid versions, and the 625 PS M5 Competition.",
    /* audi-a4 */
    "43abe804": "Heir to the 80, a direct rival of the 3 Series and the C-Class. The RS4 Avant with its naturally aspirated 4.2 V8 (B7) is now a much sought-after youngtimer. Figures for the A4 B9 35 TFSI; it previously carried those of the RS4, which has its own entry.",
    "465e7cd3": "The first Audi to be called A4. The S4 B5 and its twin-turbo V6 launched the sporty line.",
    "58cdcbbb": "The cabriolet replaces the coupé.",
    "6bc5fce2": "The RS4 B8 and its screaming naturally aspirated 4.2 V8, now sought after.",
    "ccdb61d8": "An all-digital “Virtual Cockpit”, a benchmark of its generation.",
    /* audi-a6 */
    "78e2cd92": "The RS6 Avant has become a legend: a 600 PS family estate able to keep up with supercars, without drawing attention. The twin-turbo V10 of the C6 generation was derived from the Lamborghini Gallardo. Figures for the A6 C8 40 TDI; it previously carried those of the RS6, which has its own entry.",
    "e248bf98": "Formerly the Audi 100. The S6 Plus with the 4.2 V8 closes the generation.",
    "ae999b6b": "A fastback line that drew attention at its launch.",
    "0a5c8ca6": "The RS6 C6 and its Lamborghini-derived twin-turbo V10: 580 PS in a family estate.",
    "b262e3ba": "The RS6 Avant finally becomes available in the United States, an unexpected success.",
    /* mercedes-classe-c */
    "d6e114ff": "The C 63 AMG went from the screaming naturally aspirated 6.2 V8 to the twin-turbo 4.0 V8, then, to everyone's surprise, to an F1 hybrid 4-cylinder of over 670 PS — a choice that divided fans. Figures for the C 200 W206; it previously carried those of the C 63 S E Performance.",
    "5d418304": "Premium compact saloon. The C 63 AMG versions range from a naturally aspirated V8 to a twin-turbo V8 and then a hybrid 4-cyl.",
    /* mercedes-classe-e */
    "8fe481c0": "The backbone of Mercedes for 70 years, the benchmark for taxis and long-distance saloons. The 500 E of 1990, assembled by Porsche, hid a V8 under a discreet body. Figures for the E 200 W214; it previously carried those of the E 63 AMG.",
    "8df5b2a6": "The 500 E, assembled by Porsche in Zuffenhausen.",
    "60ad3b67": "The four-eyed headlights of the W210.",
    "6c9e12b3": "The E63 AMG S and its twin-turbo V8, one of the fastest saloons of its time.",
    "2ce2a737": "A dedicated passenger screen and advanced on-board intelligence, Mercedes' tech showcase.",
    /* audi-q5 */
    "db90d0f3": "Audi's best-selling premium SUV. The diesel SQ5 introduced a 48 V electric compressor to eliminate turbo lag, a cutting-edge technology. Figures for the Q5 II 40 TDI quattro; it previously carried those of the SQ5, which has its own entry.",
    "a5989438": "The brand's best-selling SUV.",
    "bc0d72e9": "The sporty SQ5 and its diesel version with a 48 V electric compressor.",
    /* bmw-x5 */
    "59f8ba91": "The SUV that invented the “Sports Activity Vehicle” concept in 1999, putting handling first. Figures for the X5 xDrive40i (G05, 2018); the X5 Ms have their own entries.",
    "6b0b117f": "The first BMW SUV, called a “Sports Activity Vehicle”.",
    "2fa47e88": "The first M version.",
    "053ab40a": "The first plug-in hybrid X5 (xDrive40e).",
    "c89406b9": "The X5 M Competition and its 625 PS rival pure sports cars.",
    /* mercedes-gle */
    "df7c530a": "Called the M-Class until 2015. The 48 V E-Active Body Control suspension can make the car bounce to free itself from sand, or lean into corners like a motorcyclist. Figures for the GLE 300 d 4MATIC (W167); it previously carried those of the GLE 63 S AMG.",
    "177ef7e6": "Called the M-Class until 2015. The ML 63 AMG and its naturally aspirated 6.2 V8.",
    "7786930f": "Renamed GLE in 2015.",
    "65fca171": "48 V E-Active Body Control suspension, able to make the car bounce to free itself from sand.",
    /* volvo-xc90 */
    "aaf0142b": "A showcase of Volvo safety: no occupant died in an XC90 in the United Kingdom for more than 16 years, according to a study. The T8 hybrid combines a turbo, a supercharger and an electric motor. Figures for the XC90 II B5 AWD (facelifted); it previously carried those of the T8 plug-in hybrid.",
    "1404a7db": "Volvo's first SUV. The 4.4 V8 is supplied by Yamaha.",
    "ec6e2568": "All engines are 2.0 L 4-cylinders, a radical decision for an SUV of this size.",
    /* landrover-rangerover */
    "745322bb": "The inventor of the luxury SUV in 1970. One example was exhibited at the Louvre as a work of industrial design. The SV Autobiography is the height of off-road refinement. Figures for the Range Rover P400 (L460); the V8s exceed 500 PS.",
    "dcd3e57d": "The first 4x4 to combine off-road ability and road comfort. Exhibited at the Louvre in 1971 as a work of industrial design.",
    "6e5d4148": "Air suspension, reputed to be fragile but revolutionary at the time.",
    "d897aed9": "Developed in the BMW era: German-sourced electronics and chassis.",
    "6d92b037": "The first all-aluminium monocoque structure in the segment: 420 kg less than the L322.",
    /* jeep-wrangler */
    "69454f12": "A direct descendant of the 1941 military Jeep. Removable doors and windscreen, removable roof. The Rubicon 392 version, with a 6.4 V8, puts a muscle-car engine in a pure off-roader.",
    "00d31309": "Rectangular headlights — the unloved exception of the line.",
    "830b188e": "Round headlights return, along with coil-spring suspension.",
    "4464583b": "The first 4-door Unlimited version.",
    "e12f7ee4": "The Rubicon 392 and its 470 PS V8.",
    /* toyota-landcruiser */
    "43d88775": "A legendary reputation for indestructibility: the 4x4 of NGOs, explorers and armies all over the world. Where the road ends, the Land Cruiser keeps going. More than 11 million sold.",
    "04264244": "Rigid axles, ladder chassis. The benchmark 4x4 in the most hostile places in the world.",
    "93dae7f0": "The 80 with three differential locks remains the benchmark for expeditions.",
    "5e22fe67": "The 300 drops the V8 for a twin-turbo V6, to the dismay of regulars.",
    /* porsche-cayenne */
    "63fb3002": "The SUV that saved Porsche financially in the early 2000s, funding the 911 and Boxster. The Turbo E-Hybrid now exceeds 730 PS. Figures for the 2017 E3 Cayenne; the Turbos have their own entry.",
    "4da64a95": "The SUV that funded Porsche's return to competition.",
    "92f2d4d7": "Significant weight saving and the arrival of the hybrid, a first for a Porsche.",
    "1147f40e": "Offered as a Coupé with a sloping roof from 2019.",
    /* porsche-panamera */
    "64f24218": "Porsche's four-door sports saloon. Figures for the base Panamera (971, 2017); the Panamera Turbo has its own entry, and the Turbo S E-Hybrid exceeds 780 PS.",
    "16a264ea": "The first Porsche saloon since the abandoned 989.",
    "d49cc186": "A lower and slimmer roofline, correcting the heavily criticised silhouette of the first generation.",
    "52944045": "Novel hydraulic active suspension, able to counter body roll in corners.",
    "38c8bcbb": "The entry-level Panamera, arriving in 2010, a year after the V8-only launch.",
    "44994e4c": "Porsche's first diesel in Europe, with an Audi-sourced V6.",
    "b7ac5cd1": "The launch engine in 2009, a naturally aspirated V8 derived from the Cayenne's.",
    "e00cf116": "850 Nm from 1,000 rpm — the fastest production diesel saloon in the world at its launch, 285 km/h.",
    "cf8c5377": "Optional hydraulic active suspension, able to counter body roll in corners.",
    "332397e2": "The only non-hybrid V8 of the third generation — 302 km/h, rev limiter at 6,800 rpm.",
    /* toyota-gr86 */
    "5b77cadf": "Born of the Toyota-Subaru partnership (twin of the BRZ). Light, naturally aspirated and affordable rear-wheel drive: a deliberate counterpoint to the era of turbos and electrification. The flat-4 grew to 2.4 L in 2021.",
    "43847e4c": "Co-developed with Subaru. One of the lowest centres of gravity on the market.",
    "c5ae5125": "Larger displacement to fill the torque dip, the main criticism levelled at the ZN6.",
    /* toyota-gr-supra */
    "06bad281": "The Supra reborn after 17 years, born of a partnership with BMW: it shares its base with the Z4. The return of the manual gearbox in 2022 delighted purists.",
    "50821b64": "About 100 kg less than the 3.0: some testers' favourite on twisty roads.",
    "344817ed": "Developed with BMW, platform shared with the G29 Z4.",
    "8577a486": "The arrival of the manual gearbox in 2022 answers insistent customer demand.",
    "e1b16f21": "100 kg less than the 3.0, engine moved back towards the centre for 50:50 balance.",
    "62ecf56e": "The BMW-sourced B58 straight-six, shared with the Z4 born of the same partnership.",
    /* honda-civic-type-r */
    "db84bbb6": "Holder several times of the Nürburgring record for a front-wheel-drive car. The red “R” badge and the turbo VTEC: Honda sportiness at its peak, with an unmissable wing.",
    "d28f48bd": "116 PS/L: a record for a production naturally aspirated engine. Japan only.",
    "c0e9a693": "Assembled in the United Kingdom, with a dashboard-mounted gear lever.",
    "6f24cb9f": "A much more extreme Japanese version: reworked cylinder head, limited-slip differential as standard.",
    "9141f6f9": "4-door saloon, the stiffest chassis of the line.",
    "6b10db72": "A rigid rear axle: the least well-conceived generation.",
    "76b1766e": "The first turbocharged Type R. Torsion-beam rear suspension.",
    "1e09f3f2": "The multi-link rear returns. Lap record at the Nürburgring for a front-wheel-drive car in 2017.",
    "3d77d271": "Lightened by 47 kg, BBS wheels, 100 units for Europe.",
    "3d140e39": "Record retaken at the Nürburgring in 2023. Lightened flywheel.",
    /* renault-megane-rs */
    "2b3eb492": "The French benchmark front-wheel-drive sports car, a multiple Nürburgring record holder. The lightened Trophy-R, with four-wheel steering, set a time that long remained unbeaten.",
    "6c0d96e7": "The first Mégane R.S. Cup chassis optional.",
    "47a42feb": "The first mechanical limited-slip differential on a production Renault.",
    "2cd26374": "Lightened by 123 kg: no rear bench, roll cage, polycarbonate windows. Front-wheel-drive record at the Nürburgring in 2008.",
    "616028dd": "PerfoHub double-axis front axle: the benchmark front-wheel-drive sports car.",
    "0c819d2e": "Lightened, Öhlins and Akrapovič. A Nürburgring record in 2014. 250 units in France.",
    "6351b2a6": "4Control rear-wheel steering.",
    "ebce7274": "Optional carbon-ceramic brakes and carbon wheels. Front-wheel-drive record at the Nürburgring in 2019.",
    /* renault-megane-trophy-r */
    "7be201a0": "Lap record at the Nürburgring for a front-wheel-drive car in 2019.",
    "69122214": "Front-wheel-drive record at the Nürburgring in 7 min 40 s. 500 units.",
    /* peugeot-306-gti6 */
    "aae3aaa7": "The SIX-speed gearbox is what sets it apart from all its rivals of the time, and what its name announces. A chassis considered one of the best ever fitted to a front-wheel-drive car — Peugeot has never really matched it since.",
    "6be47b6b": "A 6-speed gearbox on a compact in 1996: a first in Europe. A self-steering rear axle.",
    "66132b76": "A lightened, stripped-down version of the GTI-6, with steel wheels. The most sought after of all the 306s.",
    /* peugeot-306-rallye */
    "43da3265": "The GTI-6 stripped bare: the same mechanicals, 50 kg less, steel wheels and equipment cut to the bare minimum. Sold only in white or blue. The version purists prefer, precisely because everything was taken away from it.",
    "20640c7b": "The same mechanicals as the GTI-6, stripped of everything superfluous: no air conditioning, no leather, painted steel wheels. The most sought after of the 306s.",
    /* citroen-ax-sport */
    "0c6709fd": "Only 715 kg: the AX was so light that its 95 PS was enough to keep up with much more powerful cars. Two twin-choke carburettors, a thin steel body, no soundproofing. Power-to-weight as the only strategy.",
    "67789aca": "Rally homologation, 3,000 units. The rarest of the AXs.",
    /* renault-clio-16s */
    "3a841e58": "The sixteen-valve that launched the Clio sports line, and the base on which the Williams was later built. Under a tonne for 137 PS: the 90s GTI recipe, applied without compromise.",
    "618ccf02": "The engine of the 19 16S. The 2-litre Clio Williams has its own entry.",
    /* renault-alpine-a610 */
    "172dff28": "The last Alpine from Dieppe before twenty years of silence. Engine overhanging the rear like a 911, pop-up headlights, 265 km/h — and a complete commercial failure, lacking the image to take on Porsche. Rediscovered today.",
    "c89dc671": "An evolution of the GTA: pop-up headlights, five-speed gearbox. The last Alpine built in Dieppe before the rebirth of 2017.",
    /* porsche-911-gt3-touring */
    "f5d0f1de": "Exactly the GT3, minus the wing. The same naturally aspirated flat-6 revving to 9,000 rpm, the same chassis, but a smooth body and a leather interior: the car for those who want the engine without the display. Long reserved for the manual gearbox.",
    "d738e859": "Fixed wing replaced by a retractable spoiler. Manual gearbox only.",
    "ad3b66b9": "Manual or PDK gearbox.",
    "56525d5b": "Third generation.",
    /* porsche-911-speedster */
    "7e823f1d": "1,948 units, in reference to the year Porsche was founded. GT3 mechanicals, manual soft top, double rear hump and a shortened windscreen. The last 991, and the final farewell to the naturally aspirated flat-6 in a convertible.",
    "443fe04e": "About 2,100 units, with a narrow body or “Turbo look”.",
    "3009ff54": "936 units. Carrera RS seats, no air conditioning, no electric windows.",
    "1b5acf4f": "356 units, in homage to the number of the first Porsche.",
    "c78e6e1c": "1,948 units, for the founding year. GT3 engine and manual gearbox.",
    /* porsche-911-sport-classic */
    "bf9dc039": "The most powerful manual 911 ever produced: the Turbo's engine, detuned to 550 PS, sent to the rear wheels alone and paired with a seven-speed manual gearbox. Double hump, Fuchs-style wheels, double-bubble roof. 1,250 units. Weight not published by Porsche.",
    "911ce6ca": "250 units: “ducktail” spoiler and Fuchs-style wheels, in homage to the Carrera RS 2.7 of 1972.",
    "27c1debb": "1,250 units. The Turbo's engine, with rear-wheel drive and a manual gearbox.",
    /* porsche-cayman-gts */
    "b0b58df4": "The return of the naturally aspirated six-cylinder to the 718, after customers rebelled against the turbocharged flat-4. Four litres, 400 PS, and the mid-engined chassis that many consider superior to the 911's. Porsche's answer to its own mistake.",
    "02770ce9": "The naturally aspirated six-cylinder returns, after the turbocharged four-cylinder 718s.",
    /* vw-tiguan-r */
    "e452ae70": "The first sporty Tiguan: the Golf R's EA888 engine in a family SUV, with the torque-vectoring rear differential able to send all the traction to a single wheel. 250 km/h with child seats in the back.",
    "cf13b254": "Puts the Golf R's engine into a compact SUV.",
    "98203bcb": "New generation of the R SUV, mechanicals shared with the Golf R.",
    /* vw-passat-r36 */
    "203057df": "The most powerful Passat ever produced, and the last to receive a naturally aspirated six-cylinder. A 250 km/h family estate without the slightest ostentatious outward sign — the archetype of the everyman's car that is anything but.",
    "82a03c4c": "Naturally aspirated V6",
    "450bbdd3": "The last big naturally aspirated Passat engine before the all-turbo era.",
    /* ford-mustang-shelby */
    "eb365e8b": "The most power-dense supercharged V8 ever fitted to a production car, according to Ford. Cross-plane crankshaft, unlike the GT350's naturally aspirated Voodoo, and a mandatory dual-clutch gearbox — no manual. SAE net figures.",
    "5b816380": "Supercharged V8",
    "5505d2bb": "The Shelbys turn the pony car into a homologated race car.",
    "495ce4cf": "662 PS in 2013: the most powerful production Mustang at the time.",
    "27d2d672": "8,250 rpm: an American V8 that screams like a Ferrari V8.",
    "8edca101": "The most powerful production Mustang in history, with an Eaton supercharger nestled in the vee.",
    "1d183378": "Road-legal, pushrod suspension, aiming for the Nürburgring record.",
    /* ford-mustang-boss */
    "403159c3": "The revival of a name from 1969, with a side exhaust whose valves are adjusted by screws — supplied with the washers to open it on track. A Laguna Seca version without a rear bench. SAE net figures; the Boss 429 that shares the entry is a different car.",
    "02cdae66": "Naturally aspirated V8",
    "9a058e3f": "Trans-Am and NASCAR homologation. The Boss 429 is one of the most valuable Mustangs.",
    "19851f31": "Side exhaust with key-adjustable flaps.",
    /* honda-civic-vti */
    "f2682f7f": "100 PS per litre without forced induction as early as 1991, and only 150 Nm of torque at 7,000 rpm: it is all at the top. The VTEC switchover around 5,500 rpm is the sound that defined a generation of tuners.",
    "7030353b": "VTEC as it kicks in",
    "c0cdfd4c": "Over 100 PS per litre without forced induction, on a mass-produced compact.",
    /* mazda-3-mps */
    "97bb40e8": "260 PS sent to the front wheels alone, without a limited-slip differential as standard: the torque steer through the wheel became famous. A 250 km/h compact with an almost ordinary body, which was its whole charm.",
    "3634ae46": "Limited-slip differential, one of the most powerful front-wheel-drive cars of its time.",
    "9f9570de": "Functional bonnet scoop. The last MPS before the line was dropped.",
    /* nissan-juke-nismo */
    "a412b844": "Nissan's racing division applied to a crossover with divisive styling: limited-slip differential, stiffened body, uprated brakes. An improbable object — an urban SUV tuned by the people who make the GT-R.",
    "048bf2dc": "The most extreme version of the Juke, rarely seen outside the Japanese market.",
    /* ford-puma-st */
    "da202b9c": "Only three cylinders for 200 PS, with the Fiesta ST's mechanical limited-slip differential and a chassis tuned by the same team. Proof that a small SUV can still be a driver's car.",
    "6340f3a2": "The Fiesta ST's engine in a crossover body.",
    /* skoda-fabia-rs */
    "f36c290f": "The VW group's “twincharger” engine: a positive-displacement supercharger for the low revs, a turbo for the top end. 180 PS from 1.4 litres, with no lag on acceleration — a technical feat that VW eventually abandoned for its complexity. Figures for the RS II (5J, 2010-2014); the first RS (6Y, 2003-2007) was a 1.9 TDI diesel of 131 PS, in the selector.",
    "59461952": "A diesel sports car: 310 Nm from 1,900 rpm.",
    "5ba39c00": "Combines a turbo and a supercharger on 1.4 L.",
    "e9abccf8": "Unit injectors and 310 Nm from 1,900 rpm: the first-generation RS was a diesel.",
    "745b8840": "The “twincharger”: positive-displacement supercharger low in the rev range, turbo at the top.",
    /* cupra-formentor-vz5 */
    "d8f04380": "The five-cylinder from the Audi RS3 grafted into a Spanish SUV coupé, with the torque-vectoring rear differential and a titanium Akrapovič exhaust as standard. Its 1-2-4-5-3 firing order produces a voice nothing else makes — that is the car's whole argument. A limited series of 7,000 units for this first VZ5.",
    "55a1ec77": "five-cylinder with a 1-2-4-5-3 firing order",
    "492b0906": "7,000 units worldwide. The Audi five-cylinder in a Spanish crossover.",
    /* opel-corsa-opc */
    "937391e2": "Opel Performance Center's answer to the Clio R.S. and the 207 RC: 192 PS in a 1.2-tonne city car, with torque available from 1,980 rpm. A Nürburgring Edition with a limited-slip differential later came to correct its traction, the weak point of the base version.",
    "3813ff59": "The first Corsa OPC, Nürburgring chassis.",
    "39ce82bc": "The Nürburgring Edition reaches 210 PS — the most sought after.",
    /* vw-golf-16s */
    "d8ac0643": "“16S” is the French name for 16 valves: the twin-camshaft cylinder head that takes the GTI from 112 to 139 PS, without a gram of forced induction. Under a tonne, 204 km/h, and a reputation for reliability that has survived forty years of tuning.",
    "2a36931c": "Twin-cam cylinder head, without forced induction.",
    /* citroen-c4-vts */
    "cdcd0dbb": "The naturally aspirated engine shared by the PSA duo, pushed to 180 PS at 7,000 rpm — the same as the 206 RC. A sports car that delivers nothing below 4,000 rpm and everything above: the exact opposite of the turbo fashion that was to follow. A three-door coupé with a curved windscreen and a fixed-hub steering wheel.",
    "c20a7283": "The sporty version of the first generation, which remained relatively low-key.",
    /* fiat-punto-gt */
    "d36385d5": "One tonne, 136 PS and a Garrett turbo that comes in all at once: the little Italian bombshell of the 90s, direct heir of the Uno Turbo. The HGT and Abarth that share the entry are later Puntos, naturally aspirated then turbocharged, and different cars. Weight to DIN standard.",
    "e6a05d5c": "The sought-after version of the first Punto.",
    "9609a628": "Lowered suspension, 17-inch wheels as standard.",
    "fe41b3a2": "The 180 PS SuperSport is the most extreme.",
    /* seat-ibiza-cupra */
    "e4d44377": "“Bocanegra” — black mouth — revives the painted front of the 1977 Ibiza. Under the bonnet, the 1.4 TSI twincharger with 180 PS and its DSG gearbox: 225 km/h for 1,172 kg. The supercharger blows low down, the turbo takes over up top, and there is never a gap.",
    "08e156de": "The VW group's entry-level sports car at the time, at a contained price.",
    "d7ed945c": "The Bocanegra adds a spoiler and a matt black band on the bonnet.",
    /* seat-leon-cupra */
    "6d047693": "Cupra became a brand in its own right in 2018; the León is its founding model. 300 PS and 400 Nm through the front wheels alone, kept in check by an electronically controlled limited-slip differential. The line goes back to the 1999 León Cupra 1M, which this entry also covers.",
    "9e2d26e0": "4-piston Brembo brakes. The first real SEAT sports car.",
    "43c1cbf8": "It held the front-wheel-drive record at the Nürburgring in 2009.",
    "9c10647b": "The ST 300 4Drive: the house's all-wheel-drive sports estate.",
    /* renault-rafale */
    "f431d5a0": "The name comes from the Caudron Rafale, a 1930s racing aircraft bought by Renault — not the fighter jet. The multimode gearbox has neither clutch nor converter: it engages dog gears, four ratios for the combustion engine and two for the electric motor. No system torque is published, because the 205 Nm of the combustion engine and the 205 Nm of the electric motor never act on the same shaft at the same ratio.",
    "12b8e463": "An SUV coupé named after the Caudron Rafale, a record-setting aircraft of the 1930s. The 300 PS version introduces all-wheel drive via a rear electric motor.",
    /* renault-arkana */
    "e6060145": "An SUV coupé for the price of a compact saloon, first sold in Russia before arriving in Europe. E-Tech architecture derived from Formula 1: 94 PS combustion engine, 49 PS electric motor, 20 PS starter-generator, 145 PS system. System torque not published by Renault, for the same reason as the Rafale.",
    "598e4f29": "An SUV coupé produced in Korea and Russia before its European production.",
    /* renault-4-etech */
    "9263c6d5": "The 4L reinterpreted on the AmpR Small platform, that of the R5 E-Tech, whose exact mechanicals it shares. The wound-rotor motor avoids the rare earths of permanent magnets — an engineering choice that costs a little efficiency and removes a strategic dependency.",
    "d3c62018": "Same platform as the R5, with a longer wheelbase.",
    /* renault-master */
    "67daf2be": "Forty-five years as a utility van, and the basis of half of Europe's motorhomes and ambulances. The 2.3 dCi with two turbos in series produces 360 Nm from 1,500 rpm: it is not power that matters here but low-rev torque, to pull away loaded to 3.5 tonnes. Figures for the third generation.",
    "efb65754": "Large van, one of the best-selling vans in Europe.",
    /* dacia-jogger */
    "cb179bb3": "Seven seats for the price of a city car, and 1,261 kg where rival MPVs weigh 400 more. One litre of displacement, three cylinders, and a raised estate body that refuses to be an SUV. Weight of the 7-seat version.",
    "dfcca970": "Seven seats for the price of a compact: a positioning with no direct competitor.",
    /* peugeot-408 */
    "b0f1844c": "Neither saloon nor SUV: a raised fastback silhouette, betting on a category that did not exist. The 408 name had already been used in China and South America since 2010 on a completely different car — this is the first European 408.",
    "d20faa5f": "A raised saloon silhouette, between estate and SUV coupé.",
    /* jeep-avenger */
    "845b6cf1": "Car of the Year 2023, and the first Jeep designed for Europe: built in Poland on Stellantis's e-CMP platform, 4.08 m long, and initially sold without all-wheel drive — a complete reversal for the brand that invented the 4×4.",
    "99f59610": "Car of the Year 2023. The first Jeep designed for Europe.",
    /* mini-countryman */
    "ec57ace3": "The first five-door Mini and the first longer than four metres: the point where the name “Mini” became frankly ironic. Commercially, though, it is what saved the brand — the Countryman became its biggest seller.",
    "6950e7f7": "The first Mini with four-wheel drive and five doors.",
    "a8992f8b": "Second Countryman, significantly larger, the first to offer a plug-in hybrid.",
    "12dfccc3": "Produced in Germany, a first for a Countryman.",
    /* mini-countryman-jcw */
    "b379f438": "306 PS in a Countryman: the BMW M135i engine, ALL4 drive and a top speed of 250 km/h. John Cooper tuned Minis of 55 PS for Monte Carlo in the 60s — today his name sells an SUV six times more powerful.",
    "d198c1d7": "The first Countryman JCW. The basis of the Mini entered in the Dakar rally-raid.",
    "f1ee7b23": "The move to 306 PS in 2020 made it the most powerful production Mini of its time.",
    "086005c8": "New generation, much larger. A separate electric JCW version.",
    /* alfa-33-stradale */
    "84804549": "Thirty-three units, all sold before the unveiling, each one designed with its owner — the “Bottega” process. 333 km/h recorded at Nardò. Alfa publishes neither official torque nor weight: the 1,500 kg figure comes from technical databases, not the manufacturer. A 750 PS electric version was offered in the same catalogue.",
    "34137862": "33 units, all sold before the unveiling. A tribute to the 33 Stradale of 1967. Also offered in an electric version.",
    /* tvr-cerbera */
    "6b2c8420": "The first engine designed by TVR itself, a 4.5-litre flat-plane-crank V8 in a 1,100 kg shell — no ABS, no traction control, no airbag, a deliberate choice by the manufacturer. 420 bhp claimed (British standard), i.e. 426 PS. The six-cylinder Cerbera Speed Six share the name but not the engine.",
    "3809868c": "Flat-plane-crank V8",
    "5cc99a79": "The first engine designed by TVR. Flat-plane crank, an inimitable sound.",
    "7bb355f5": "The straight-six designed by TVR, a more flexible alternative to the in-house V8.",
    "b6645756": "In-house engine, dry sump, softer tuning than the V8 — the most powerful naturally aspirated 6-cylinder ever mass-produced at the time.",
    "ae090376": "A flat-plane crankshaft like a Ferrari, Hydratrak differential as standard — one of the best-performing naturally aspirated V8s per litre of its generation.",
    /* tvr-speed12 */
    "4ce15a3c": "Two Speed Six engines welded end to end: 7.7 litres, and a test bench that gave up the ghost before it could read the maximum power. TVR gave up on selling it, its boss having judged it undriveable on the open road after trying it himself. The power was never certified — hence the ≈.",
    "9c6f9643": "An abandoned project: TVR's boss judged it too dangerous for the road. A single example sold — the rarest car in this catalogue.",
    /* morgan-plusfour */
    "a25d86f7": "A modern CX aluminium chassis beneath a body whose style has not changed since 1936 — and still an ash body frame, assembled by hand in Malvern. The BMW four-cylinder delivers 400 Nm from 1,000 rpm for barely a tonne. Dry weight claimed by Morgan.",
    "3ae1a68b": "Replaces the Ford engine with a BMW unit. Bonded aluminium structure, body still on ash.",
    /* morgan-44 */
    "80593684": "The car that stayed in production the longest without interruption in history: 1936 to 2019, eighty-three years. “4/4” means four wheels and four cylinders, as opposed to the three-wheelers that preceded it. Figures for the last series, with a 1.6-litre Ford engine.",
    "046f75d9": "The Morgan model produced without interruption for the longest time in the world. Solid ash frame, as always.",
    /* holden-commodore-hsv */
    "c6e97130": "The most powerful Australian saloon ever built: the Camaro ZL1's supercharged V8 in a four-door Commodore, with magnetorheological damping. Holden's closure in 2017 ended a century of car production in Australia. Weight not found in a reliable source.",
    "670c4a5a": "The most powerful Australian saloon ever produced. Australian car production stopped for good in 2017: there will never be another one.",
    /* porsche-cayenne-turbo */
    "fd3a44b7": "The peak of a line that began in 2002, when the Cayenne scandalised purists before saving the brand financially and paying for the 918. The Turbo GT sits 17 mm lower, brakes on 440 mm ceramic discs and exceeds 300 km/h with 2.2 tonnes. Figures for the Turbo GT; the earlier Cayenne Turbos sharing the entry range from 450 to 550 PS.",
    "e940c09d": "The Turbo S of 2006 was one of the most powerful SUVs in the world when it came out.",
    "e11d865f": "Carbon-ceramic brakes as standard, rare on an SUV.",
    "98cfcf68": "The fastest Cayenne ever produced, on a circuit.",
    /* porsche-911-gt2rs-clubsport */
    "743e2480": "The GT2 RS stripped for the track: welded roll cage, six-point bucket seat, steering wheel and display taken from the factory 911 GT3 R. 200 units, reserved for clubs and private events — it is homologated for no championship, which explains why it keeps the road car's 700 PS without a restrictor.",
    "d0464a15": "200 units worldwide. Not road-legal: steel brakes instead of the road model's ceramics, to comply with the sporting regulations. Roll cage, Recaro bucket seat, 6-point harness. Steering wheel and screen taken from the 911 GT3 R.",
    /* bmw-m5-touring */
    "b535426f": "A naturally aspirated V10 of 507 PS in a family estate, derived from BMW's Formula 1 experience — the only V10 ever fitted to a production BMW. The line begins with the E34 M5 Touring of 1992 and resumes with the G99 in 2025; the figures are those of the E61, the only one with ten cylinders.",
    "1dedd70b": "Naturally aspirated V10 revving to 8,250 rpm",
    "62ae40cc": "The first M estate: 891 units. A six-cylinder derived from the M1's.",
    "275d9d14": "Only 1,009 units, with the seven-speed SMG automated gearbox.",
    "7f8891ff": "The estate returns after fourteen years of absence, this time as a hybrid: nearly 2.5 tonnes.",
    /* renault-clio-rs16 */
    "6d70c29f": "Unveiled at the Monaco Grand Prix for Renault's return to Formula 1 as a constructor: the engine, suspension, brakes and gearbox of the Mégane R.S. Trophy-R grafted into a widened Clio body. A series of 500 units was announced then abandoned. Renault published neither torque nor weight for this concept.",
    "9639617c": "Built in six weeks by Renault Sport for the Formula 1 team's fortieth anniversary. Tracks widened by 60 mm. It went no further despite an enthusiastic reception.",
    /* citroen-c3-pluriel */
    "92106c4a": "Five bodies in one: saloon, open-top, cabriolet, spider and even pick-up, by removing the side roof arches. The problem was that once removed they did not fit in the car — you had to leave them in the garage and pray it did not rain. A brilliant idea ruined by a detail.",
    "a0126f06": "A roof that turns it into a cabriolet and then an open pick-up, with no equivalent on the market.",
    /* dacia-1300 */
    "bb25154a": "A Renault 12 made under licence in Pitești for thirty-five years, long after the original was discontinued in France. It put all of Romania on wheels under Ceaușescu, then funded Renault's takeover of Dacia in 1999 — and that is where the Logan comes from.",
    "bb7409d2": "A licensed copy of the Renault 12. The line (1300 then 1310/1410) lasted more than thirty years in Romania.",
    /* renault-rodeo */
    "faf0dfcc": "Renault's answer to the Méhari: a polyester body on a Renault 4 van chassis, assembled by ACL in the Puy-de-Dôme. 670 kg, no doors, no heating — a beach and camping vehicle of which almost nothing remains, polyester having aged badly.",
    "18831258": "A plastic-bodied all-terrain leisure vehicle, based on the 4L then the 6.",
    /* nissan-micra-k10 */
    "72b4b125": "The first Micra, sold as the March in Japan, drawn with soft angles at a time when everyone was making boxes. Its light-alloy MA10 engine, reputed to be indestructible, remained the category's reliability benchmark for ten years. 660 kg unladen.",
    "e8bcfd1d": "The first Micra, now uncommon in Europe.",
    /* opel-corsa-a */
    "773a0dba": "Opel's first city car, arriving ten years behind the Fiesta and the 104 — General Motors doubted the segment. Sold as the Vauxhall Nova in the United Kingdom, it became the most popular car for tuning there in the 90s, to the point that few original ones remain.",
    "c0223e76": "The first Corsa. The GSi 1.6 is its only sporty version.",
    /* opel-corsa-b */
    "bac9a3ab": "The rounded shapes that replaced the Corsa A's angles, and Opel's first major European success in the segment. Also produced in Brazil, India and China under other names — it is the best-selling Opel of all time.",
    "1853769c": "Platform shared with the first-generation Fiat Punto.",
    /* fiat-punto-classique */
    "91afacc2": "Car of the Year 1995, designed by Giugiaro with its characteristic vertical rear lights. Three million units in six years. The 55 version with a 1.1-litre engine is the entry level — the GT turbo, which has its own entry, is its exact opposite.",
    "dbf68d6a": "Car of the Year 1995.",
    /* hyundai-pony */
    "6c419063": "The first Korean car of in-house design: Giugiaro styling, Mitsubishi mechanicals under licence, a chassis developed by former British Leyland engineers. It made South Korea a car-exporting country within ten years. Figures for the 1.2-litre version.",
    "019ce231": "The first Korean car of in-house design. Styled by Giugiaro, it launched the country's car industry.",
    /* honda-civic-classique */
    "67c0a08e": "The 1972 Civic saved Honda: its stratified-charge CVCC engine passed the 1975 American emissions standards without a catalytic converter, where Detroit swore it was impossible. Figures for the third generation (1983-1987), the one that established the name in Europe.",
    "3ad86f7c": "The first Civics, now few in number on the road.",
    /* kia-sportage-classique */
    "956a524c": "The first vehicle entirely designed by Kia, with a ladder chassis and mechanicals derived from Mazda — its technical partner at the time. A real 4×4 with a transfer case, at a time when the word “SUV” was not yet in use. Weight not found in a reliable source.",
    "073cf279": "A real 4x4 with a separate chassis, a world away from today's crossovers.",
    /* vw-passat-classique */
    "d1836789": "The first front-wheel-drive, water-cooled Volkswagen, launched in 1973 to replace the air-cooled Type 3: it was the car that took VW out of the Beetle era. Derived from the Audi 80, styled by Giugiaro. Figures for the 1.6-litre B2; torque is not published by the sources consulted.",
    "a40ef096": "Derived from the Audi 80 for the first two generations. Increasingly rare on the road.",
    /* nissan-primera */
    "4ce6c7b0": "Designed in Europe, built in Sunderland, and fitted with multi-link front suspension where all its rivals made do with MacPherson struts. The press of the time considered it better to drive than a Mondeo — an argument Nissan never managed to sell. Figures for the P10 2.0.",
    "f1d5d28d": "The P10 made its mark in the British Touring Car Championship (BTCC).",
    /* citroen-zx-16v */
    "7c3b11b4": "1,150 kg and a self-steering rear axle — the rear wheels steer slightly under load, with no actuator at all, purely through the geometry of the bushes. This mechanical trick gave the ZX a balance its rivals lacked. The Volcane that shares the entry is the 8-valve version.",
    "42b40efd": "The first sporty ZX, before the sixteen-valve.",
    "17010915": "Announced at 155 PS, homologated at 150 PS a few months later.",
    "a73e9e0e": "The engine of the 306 S16 phase 2.",
    /* fiat-topolino-500a */
    "4929264b": "The smallest production car in the world when it came out, designed by Dante Giacosa with the radiator behind the engine to shorten the bonnet. “Topolino” is the Italian name for Mickey Mouse. The sources consulted give weights that vary by a factor of 1.4: none is used here.",
    "d51190d1": "One of the smallest production cars in the world when it came out. “Topolino” = Mickey Mouse in Italian.",
    /* ford-f150-shelby */
    "05101a29": "A production pick-up transformed at Shelby: supercharger, Ridetech suspension with adjustable FOX coilovers, and a serial number in the Shelby registry. 785 hp claimed to SAE standard for the 2024 model year, i.e. 796 PS — the figure has risen year after year. Shelby publishes neither torque nor weight for its conversions.",
    "ddd86704": "An official Shelby American conversion based on a production F-150, not a Raptor. Shelby supercharger kit, brakes and suspension.",
    /* porsche-911-carrera-rs-27 */
    "ce6e739c": "Porsche expected to sell 500 for homologation: 1,580 found buyers. Its “ducktail” spoiler (Entenbürzel), which marketing considered unacceptable, pins the rear down at high speed — one of the first openly aerodynamic appendages on a production car. The collectors' benchmark 911.",
    "9639d7e1": "naturally aspirated air-cooled flat-6",
    "578eb358": "Road trim: seats and upholstery from the 911 S. 1,308 units, the vast majority of the series.",
    "03c586f4": "The “Leichtbau”: thinner steel panels and glass, no rear bench and no soundproofing. 200 units.",
    "7227ee15": "Racing version, 55 units. 1,580 Carrera RS 2.7 in total, homologation cars included.",
    /* porsche-911-gt3-rs-40 */
    "08b5afdd": "600 units to close the 997 generation and, with it, the career of the Mezger engine. Its 4.0 litres rest on a crankshaft borrowed from the 911 GT3 RSR racing car, with titanium connecting rods and forged pistons. The last flat-six of this line, and the most powerful naturally aspirated engine ever fitted to a road-going Porsche when it came out.",
    "081940e9": "naturally aspirated flat-6, RSR crankshaft",
    "af1522ac": "The last 911 with the race-derived Mezger engine. 600 units.",
    /* lambo-countach-qv */
    "9910fd6b": "The poster on every teenager's bedroom wall in the 80s. Scissor doors, impossible angles by Gandini. Its name comes from an exclamation of amazement in Piedmontese dialect.",
    "27605cf3": "The most powerful Countach: four-valve cylinder heads and six Weber carburettors mounted above the engine. Bosch injection on the American versions. A little over 600 units, sources differing.",
    /* vw-golf-gti-mk1 */
    "d4d951cd": "The founding act of the hot hatch.",
    "b7118b2e": "A project run almost on the fringes of Volkswagen's Development department.",
    "805ad91d": "Five-speed gearbox. The Pirelli special edition ends its career. Around 462,000 first-generation Golf GTIs.",
    /* renault-clio-rs */
    "38cbe0a4": "Built by Renault Sport in Dieppe. The naturally aspirated III revving to 8,000 rpm remains a peak of driving pleasure; the turbocharged IV caused controversy by switching to a dual-clutch gearbox only.",
    "8f849d86": "Optional Cup chassis: shortened springs, lighter wheels.",
    "537b6333": "Twin central exhaust outlets. Trophy version with Sachs dampers, 550 units.",
    "f16b6d0a": "The Clio III R.S., the last naturally aspirated engine of the line before the switch to turbo.",
    "dd61810c": "The last naturally aspirated Clio R.S. with a manual gearbox.",
    "25e2df55": "Switch to turbo and to automatic only: a decision very badly received by loyal fans.",
    "0861d1a5": "Öhlins hydraulic dampers, shorter ratios.",
    /* mini-cooper-s */
    "71165c98": "The supercharged R53 and its whine, the purists' favourite, before the switch to turbo. The go-kart feeling characteristic of the modern Mini relaunched by BMW.",
    "7f20d763": "The whine of the supercharger: the enthusiasts' favourite.",
    "d2a75ef6": "Switch to turbo (co-developed with PSA, then BMW), with more torque than the original supercharger.",
    /* abarth-595 */
    "6b4bc5c2": "The 500 stung by the Abarth scorpion. Its Record Monza exhaust crackles out of all proportion to its size. The 695 Biposto is the most radical, almost a race car.",
    "b8ca77dd": "Record Monza exhaust on the Turismo.",
    "9704112e": "Brembo brakes, Sabelt seats, optional mechanical differential.",
    "fb741d34": "2 seats, roll cage, Perspex windows. The most radical of the modern Abarths.",
    /* vw-scirocco */
    "7b89be3d": "The coupé based on the Golf, originally styled by Giugiaro. The 280 PS R closed the line in 2017. Its name comes from a hot wind from the Sahara, like several VW models.",
    "ed46aa57": "Styled by Giugiaro, released before the Golf whose base it shares.",
    "75cd27db": "The 16S of 1985 is the sought-after version.",
    "650e0a72": "The 265–280 PS R takes the mechanicals of the Golf R.",
    /* peugeot-rcz */
    "c1cb6e0b": "The double-bubble roof and the polished aluminium arches: a true designer coupé at Peugeot. The 270 PS R, developed with the most extreme 1.6 THP, is the most sought after.",
    "95ab9176": "The RCZ coupé, with its double-bubble roof arches, the only true modern Peugeot coupé.",
    "6d1dcc88": "170 PS/L: a specific-output record for a production engine when it came out. Built by Peugeot Sport.",
    /* ferrari-testarossa */
    "b3892e50": "The giant side strakes (“cheese grater”) cool the radiators moved to the rear. A star of Miami Vice, it is the absolute automotive icon of the 80s. A flat-12, with 12 horizontally opposed cylinders.",
    "34e940d6": "The side strakes, made necessary by the relocated radiators, became its emblem.",
    "26251bbe": "A deep overhaul of the chassis and gearbox.",
    "6b06c955": "Fixed headlights, 501 units. The rarest and the most valuable.",
    /* ferrari-458 */
    "b4e8bc95": "The last naturally aspirated Ferrari V8, screaming up to 9,000 rpm, before the 488 switched to turbo. Considered one of the most dynamically accomplished. The Speciale is the most sought after.",
    "6b81b198": "9,000 rpm. The last mid-engined naturally aspirated Ferrari V8.",
    /* ferrari-488 */
    "4fdc0f29": "The turbo returns at Ferrari, 30 years after the F40. The lightened Pista adopts racing technologies. The 3.9 V8 was voted International Engine of the Year several years in a row.",
    "57541bd9": "The turbo returns to a V8 Ferrari, thirty years after the F40.",
    /* ferrari-f8 */
    "96cadc08": "A tribute to the most awarded V8 in Ferrari history. Louvred rear window, a nod to the F40. The last Ferrari with a pure V8 engine before hybridisation.",
    "2b12f979": "Louvred rear window, in homage to the F40.",
    /* ferrari-812 */
    "7ff6be0a": "One of the last great naturally aspirated production V12s, screaming at 8,900 rpm. Electric power steering and four-wheel steering to tame 800 PS sent to the rear wheels alone.",
    "940b117c": "8,900 rpm. The most powerful naturally aspirated V12 ever mounted at the front.",
    /* lambo-huracan */
    "d40b2505": "The naturally aspirated V10 shared with the Audi R8. The STO (Super Trofeo Omologata) is a road-legal race car. The best-selling Lamborghini in history along with the Gallardo.",
    "311de82a": "Replaces the Gallardo, the brand's best-selling model.",
    "924af381": "Rear-wheel steering, LDVI predictive control system.",
    "b7611c3c": "The STO derives from the Super Trofeo; the Sterrato is raised for dirt roads.",
    /* lambo-urus */
    "efc502eb": "The SUV that sent Lamborghini's sales soaring. Not the brand's first SUV: the LM002 of the 80s, nicknamed the “Rambo Lambo”, preceded it with a Countach V12.",
    "80150139": "The SUV that doubled Lamborghini's production volume.",
    "693c3ec6": "47 kg lighter, lowered ground clearance, Rally mode for gravel.",
    "aa8a6e84": "The first production plug-in hybrid Lamborghini.",
    /* aston-db11 */
    "6f8491d2": "The first fruit of the technical agreement with Mercedes-AMG, which supplies the V8. The “AeroBlade” aerodynamic system blows air through slots rather than using a visible wing.",
    "7d3684dc": "Aston Martin's first turbocharged V12. AeroBlade aero with no visible wing.",
    "882c0b5f": "115 kg less over the front: more agile than the V12 according to most testers.",
    /* aston-vantage */
    "88b7834d": "The most compact and sportiest of the range, a Porsche 911 hunter. The twin-turbo 4.0 V8 comes from AMG but is recalibrated in-house for a more brutal character.",
    "487e2b13": "Gearbox mounted on the rear axle, distribution close to 50/50.",
    "e08db379": "The rumble of the naturally aspirated Aston V8, before the switch to the AMG twin-turbo.",
    "d7076406": "The biggest in-house engine in the smallest body: an assumed exercise in excess.",
    "7af97907": "The biggest in-house engine in the smallest body: excess, fully assumed.",
    "908002c1": "Engine supplied by Mercedes-AMG, electronic rear differential.",
    "88d2637d": "The 2024 version, with 665 PS, is the most powerful Vantage ever produced.",
    "e4207ed5": "The original Vantage, unveiled in Geneva in 2005 — the model that took Aston Martin into large-scale production.",
    "b5b35106": "2008 overhaul: displacement increased to 4.7 L, 288 km/h — without any weight loss, the only real criticism from the press of the time.",
    "1cbcf24a": "The DBS's V12 slipped into the smallest body in the range — an engineering exercise at the limit of reason.",
    "fc3687a8": "S version, 7-speed automated manual gearbox — the culmination of the naturally aspirated V12 line.",
    "4ac7138e": "2018 generation, AMG-sourced engine — 100 kg less than the 4.7 for 90 PS more, 314 km/h.",
    /* maserati-mc20 */
    "efbe8325": "The “Nettuno” V6 and its F1-derived pre-chamber ignition technology is the first engine designed by Maserati in 20 years. Butterfly doors, carbon monocoque. Also offered in an electric Folgore version.",
    "edf7883e": "Dallara carbon monocoque. The Nettuno is the first engine designed by Maserati in twenty years.",
    /* maserati-granturismo */
    "ecac04b1": "The first generation carried a Ferrari-built V8 with a legendary sound. The second switches to the Nettuno V6 and offers a 100% electric version, the Folgore.",
    "cfd370e7": "Engine assembled in Maranello. One of the most celebrated sounds of the 2000s.",
    "8d3534e3": "110 kg lighter, 2 then 4 seats.",
    "16b2b546": "F1-derived pre-chamber ignition.",
    "ea3a5df9": "The first 100% electric production Maserati.",
    /* alfa-4c */
    "d177d788": "A carbon-fibre monocoque on a car weighing under 900 kg and costing €40,000: unheard of. Unassisted steering for pure sensations. An unusual concentration of engineering for a production car.",
    "8fb4ceef": "A 65 kg carbon-fibre tub, 895 kg dry. Unassisted steering — a radical, deliberate choice.",
    "2863fdb6": "Removable fabric or carbon roof.",
    /* alfa-giulia-qv */
    "69ac060b": "The 2.9 twin-turbo V6 is a Ferrari V8 with two cylinders removed, developed by former Maranello engineers. It broke the Nürburgring record for a saloon when it came out.",
    "619d7c03": "Ferrari-inspired architecture. Carbon propshaft, carbon bonnet and roof.",
    "3eb48b60": "Controlled rear differential and revised electronics.",
    "c4c9de1b": "Lightened by 100 kg, tracks widened by 50 mm. The GTAm is a 2-seater with a roll cage. 500 units.",
    /* nissan-gtr */
    "9732b93c": "The modern “Godzilla”. Each engine is assembled by hand by a single master craftsman, a “Takumi”, whose signed plate appears on the block. Supercar performance at a bargain price.",
    "a3919f24": "Each engine is assembled by hand by a single takumi, whose name is affixed on a plate.",
    "4b63e580": "“Godzilla”: each engine is assembled by hand by a single craftsman, whose plate is fixed to it.",
    "e1744238": "Turbos from the GT3, carbon aerodynamics.",
    "5be89cc7": "Interior completely revised after ten years on sale.",
    "3188a2ed": "Carbon bonnet, wings and roof.",
    /* bmw-m4 */
    "a04a28fc": "The M3 coupé became the M4 in 2014. The huge vertical grille of the G82 generation divided fans, but the chassis is unanimously praised.",
    "ccf61eea": "The first M4: the M3 coupé became the M4 in 2014. A twin-turbo straight-six after the previous generation's V8.",
    "cfc8c6ae": "Stiffer running gear and a freer sound compared with the standard M4.",
    "c97459e7": "700 units. The first production car with water injection.",
    "9aa0b9f0": "A lightened special series, with a carbon bonnet and parts. The ideal compromise between the M4 and the GTS for many.",
    "58678b51": "The new S58 engine and the huge vertical grille that divided fans.",
    "32231502": "The M4 Competition of the G82 generation, automatic gearbox only.",
    "b3c8a974": "The first all-wheel-drive M4, which can be switched to pure rear-wheel drive for drifting.",
    "e59f078e": "Lightened by 100 kg, 2 seats, 1,000 units.",
    /* audi-rs6 */
    "34d7ee3a": "The estate that goes faster than most supercars. Still offered only as an Avant (estate) in Europe, it embodies the ultimate family sleeper.",
    "384a8144": "Saloon and Avant. Plus version with 480 PS, 999 units.",
    "37624a25": "A V10 derived from the Lamborghini Gallardo engine. The only V10 of the line.",
    "e5f33336": "Avant only from here on. Cylinder deactivation.",
    "a03eb21e": "Top speed raised to 305 km/h with the dynamic package.",
    "9f87a634": "Only the roof, tailgate and front doors are shared with the A6.",
    "ae29ac38": "The GT, 660 units, takes styling cues from the RS6 GTO.",
    "9be87c23": "Rear-wheel steering as standard — only the roof, front doors and tailgate are shared with an A6.",
    "7055f980": "Bigger turbos, 280 km/h — the same weight as the base version.",
    /* audi-rs3 */
    "ebaec55f": "The only turbocharged five-cylinder on the market, direct heir of the rally Audi Quattro. Its very distinctive sound has earned it the engine of the year title time and again. Drift mode since 2021.",
    "a51830d2": "Sportback only, a very short run.",
    "defcec19": "Cast-iron block, 1-2-4-5-3 firing order: the sound signature of the 5-cylinder.",
    "1e593919": "A new block, 26 kg lighter. A saloon added to the range.",
    "69e30f5f": "Active torque-splitting rear differential and an openly assumed drift mode.",
    /* porsche-taycan */
    "5d4d830d": "The first electric Porsche. Unique among electric cars: a two-speed gearbox on the rear axle to reconcile acceleration and top speed. An 800-volt architecture for ultra-fast charging.",
    "23047d42": "The first electric Porsche. A two-speed gearbox on the rear axle, unique among electric cars.",
    "c41915bb": "A deep facelift that gains range and charging power.",
    /* audi-etron-gt */
    "490b2cc5": "A technical cousin of the Taycan (shared J1 platform). The RS e-tron GT Performance of 2024 reaches 925 PS, making it the most powerful production Audi in history.",
    "cbcd84cd": "J1 platform shared with the Porsche Taycan. The RS e-tron GT Performance reaches 925 PS in 2024.",
    /* mercedes-sl */
    "45dd28ed": "The line born with the 300 SL Gullwing of 1954 and its gullwing doors. After decades of comfortable grand touring, the 2022 generation is once again developed by AMG, and sportier.",
    "e1f41df2": "Gullwing doors. The first production car with direct petrol injection.",
    "a07628b1": "The accessible version, half the price.",
    "89ce640f": "The concave hardtop, known as the “pagoda”, gives the model its nickname.",
    "22a69c9b": "Eighteen years on sale: the longest career of the line.",
    "59a67609": "A roll bar that deploys automatically in the event of a rollover.",
    "e26cbf1f": "The V12 that would go on to power the Pagani Zonda.",
    "73154212": "Retractable hardtop as standard.",
    "93cd6f26": "Mercedes' big GT roadster, whose AMG versions exceed 650 PS with a V12.",
    "15753fd3": "The return of the fabric hood and occasional rear seats. Developed by AMG.",
    /* porsche-boxster-spyder */
    "262baf03": "The roadster twin of the Cayman GT4: the same naturally aspirated 4.0 flat-6 with 420 PS, retractable wing. The return of the six-cylinder after the poorly received turbo flat-4 episode.",
    "7e4f6493": "80 kg lighter, a rudimentary manual hood, door handles replaced by straps.",
    "43298a91": "911 Carrera S engine, manual gearbox mandatory.",
    "18648715": "GT4 mechanicals, retractable wing.",
    /* audi-tt */
    "a66f993c": "A cult design object with Bauhaus styling, exhibited at MoMA. The first generation had to be recalled to add a spoiler, as its sloping lines made it unstable at high speed. Figures for the TT 2.0 TFSI 230 (8S, 2014); the TT RS and its five-cylinder have their own entry.",
    "c3e8b364": "Bauhaus design. A spoiler added in a hurry after high-speed accidents.",
    "d862f45c": "The first car in the world delivered with a dual-clutch gearbox (2003).",
    "4da7fdcd": "The second TT, more mature, the basis of the TTS and TT RS versions.",
    "e9a0df52": "The turbocharged TTS gradually replaces the heavier naturally aspirated VR6.",
    "fb3d6b01": "The return of Audi's 5-cylinder after twenty years of absence.",
    "57517e72": "Virtual Cockpit instrumentation, a world first.",
    "742a7fbc": "0 to 100 km/h in 3.7 s. The last TT RS before the model was discontinued.",
    "7cc46a03": "The most widespread 1.8T engine in the Volkswagen group, from the Polo GTI to the Audi A6.",
    "6d340042": "A bigger K04 turbo, derived from the Audi S3 8L engine.",
    "1ad3bc4d": "The top of the range, considered by many to be the best engine ever fitted to a TT.",
    /* bmw-z4 */
    "8af1530f": "BMW's roadster, technical twin of the current Toyota Supra (joint development). The M40i keeps the turbocharged straight-six and, rare today, an optional manual gearbox.",
    "50f36b64": "The “clown shoe” M Coupé version has become a collector's item.",
    "4323a61d": "Retractable hardtop.",
    "26c9f6a3": "Developed with Toyota — platform shared with the GR Supra.",
    /* mercedes-slk */
    "83631e9a": "A pioneer of the electric retractable hardtop on a small roadster in 1996. The SLK 55 AMG and its naturally aspirated V8 remain the most desirable version of the line.",
    "5b6125fb": "The first production retractable hardtop on a modern roadster.",
    "a4b1d916": "Hand-assembled by AMG, 263 km/h.",
    "d2b3393f": "A roadster with a retractable hardtop, optional “Airscarf” neck-level heating.",
    "ea1e2c65": "A naturally aspirated V8 in a small roadster: an improbable and delightful recipe.",
    "246962c3": "Renamed SLC in 2016.",
    "6927b49a": "The last naturally aspirated V8 of the line.",
    /* audi-s3 */
    "7242da61": "The ultra-effective premium compact, with quattro all-wheel drive as standard. Discreet but formidable on wet roads, it shares its base with the Golf R.",
    "46bfaea0": "The first S3. The 1.8T engine, the basis of all the tuning of the time.",
    "d75b5d66": "2001 facelift: K04 turbo and a larger intercooler.",
    "02579078": "The Sportback body appeared in 2008.",
    "bbfa2e8f": "The S3 8V, a discreet compact but formidably effective thanks to quattro. The first S3 offered as a three-box saloon.",
    "1b85c0c6": "Facelift: particulate filter and revised power.",
    "05f72fae": "Particulate filter and more power on the facelifted S3.",
    "3d2e9d0c": "Receives the active torque-splitting differential of the RS3.",
    "3a527f34": "The 2.0 TFSI was voted “engine of the year” five years in a row between 2005 and 2009.",
    "a57a4018": "A completely redeveloped engine — it keeps only its displacement from its predecessor — and 60 kg less than the 8P.",
    /* vw-golf-r */
    "14efa2ba": "The top of the Golf range, above the GTI: all-wheel drive, deliberate discretion, the anti-flashy sports car. The first R32s had a melodious naturally aspirated VR6.",
    "09b0d485": "The sound of the VR6: the reason R32s resell better than modern Golf Rs.",
    "eddca238": "The 4-cylinder replaces the VR6: more efficient, less moving.",
    "e5bcac4a": "The top of the Golf range: all-wheel drive and discretion, the anti-flashy GTI.",
    "cb5baba2": "An openly assumed drift mode, a first at Volkswagen.",
    "10f92971": "The most powerful production Golf in history.",
    /* bmw-m3 */
    "40977029": "The absolute benchmark of the sports saloon since the E30 of 1986. Each generation changed architecture: 4-cylinder, straight-6, V8, then back to a twin-turbo straight-6.",
    "70c944b0": "Group A homologation. A cylinder head derived from the M12 4-cylinder F1 engine.",
    "7012873e": "600 units. The most sought after of all M3s.",
    "53894e68": "The first six-cylinder M3.",
    "61928172": "Double Vanos. The American version, restricted to 240 PS, has nothing in common with it.",
    "16eeb2d1": "8,000 rpm, six individual throttle bodies.",
    "662f4b0e": "Carbon roof, an intake with a legendary sound, 1,383 units.",
    "40d5ad5d": "The only V8 M3, derived from the V10 of the E60 M5. Rev limiter at 8,400 rpm.",
    "2b9f83f7": "135 units, Fire Orange, roll cage as standard.",
    "b720ec38": "Saloon only: the coupé becomes the M4.",
    "92381a8a": "Stiffer running gear, recalibrated active differential, a freer sound.",
    "03778b7f": "1,200 units.",
    "aa918b1d": "The only one to keep the manual gearbox.",
    "805154ad": "The best-selling version, automatic gearbox only.",
    "f2080306": "The first all-wheel-drive M3, and the first M3 Touring in history.",
    "d70c2e4a": "The M3 CS, lightened and tuned, between the Competition and the track-focused CSL.",
    "b56a8b58": "Rev limiter at 8,000 rpm, more than 85,000 units — BMW's best-selling M at the time.",
    "0d108a31": "The base version with a manual gearbox — a rare survivor among the sports cars of 2020, reserved for rear-wheel drive.",
    /* bmw-m5 */
    "7b4c75e2": "The inventor of the super-saloon in 1984. The original E28 was hand-assembled. The G90 generation of 2024 switches to plug-in hybrid and passes 700 PS.",
    "fc31b630": "The M1's engine in a family saloon, hand-assembled.",
    "ca9ea807": "The E34 M5, the last to be partly hand-assembled, available as a Touring estate.",
    "a254ba91": "The last hand-built M5. Touring version available.",
    "bc4ee0bc": "Often cited as the most balanced M5 ever produced.",
    "8d99d3d4": "The only production saloon with a naturally aspirated V10. 8,250 rpm. Touring version in Europe.",
    "010ce3e6": "Switch to turbo, manual gearbox still offered in the United States.",
    "6c8f737a": "The 30 Jahre, 300 units, with 600 PS.",
    "6801adec": "The first all-wheel-drive M5 — with a pure rear-wheel-drive mode.",
    "f44ddbc3": "The 2WD mode turns the all-wheel-drive M5 into a pure rear-wheel-drive car for drift fans.",
    "89904f93": "Lightened by 70 kg, 4 seats. The most accomplished M5 of the generation.",
    "a4ffbb7b": "Over 2.4 tonnes: the most powerful and heaviest M5 in history.",
    "16c8758a": "The only production saloon with a naturally aspirated V10, rev limiter at 8,250 rpm — BMW compared it to its Formula 1 V10 at Williams.",
    "fb0e682a": "Two cylinders fewer, two turbos more: +160 Nm compared with the V10.",
    "946c8a9b": "The first all-wheel-drive M5, with a selectable pure rear-wheel-drive mode.",
    /* porsche-911 */
    "f0c2bffe": "The icon born in 1963, faithful to its rear-overhung engine for more than 60 years. Air-cooled until 1998, it remains the benchmark sports car, usable every day. Figures for the 911 Carrera (992, 2019); the S, GTS, GT3 and later versions have their own entries.",
    "de65ae9b": "The 2.7 RS of 1973, 210 PS for 960 kg, are the peak of the period.",
    "360cd7b2": "The most reliable 911 of the G series.",
    "5bad9e49": "The G50 gearbox of 1987 is a decisive price criterion when buying.",
    "eb39fa59": "85% new parts. The first 911 with power steering and ABS.",
    "b86dac17": "Lightened by 155 kg, with no power steering or soundproofing.",
    "79675904": "The last air-cooled single-turbo Turbo.",
    "6b1d693f": "A new multi-link rear axle: the end of the treacherous handling.",
    "ba5cab2c": "The last air-cooled RS, now a highly valued collector's item.",
    "7066c107": "The first twin-turbo, all-wheel-drive 911 Turbo. The last air-cooled one.",
    "afeec346": "Riveted wings, pure rear-wheel drive: the most sought after of all the 993s.",
    "64c5e0a6": "Switch to water cooling. “Fried egg” headlights, long criticised.",
    "7d7c6ac8": "A Mezger engine derived from the GT1 racing car, reputed to be indestructible.",
    "108a06f6": "A crankshaft from the Le Mans 962.",
    "af25a4f9": "The first water-cooled GT2, known for its brutal character.",
    "9a4ed9cf": "Facelift: Turbo headlights, larger engine.",
    "04a74805": "The race-derived Mezger engine of the 996 Turbo is one of the most reliable in Porsche history.",
    "6aadb995": "The RS, 682 units, in white with red or blue stripes.",
    "62a29569": "Pure rear-wheel drive and nearly 500 PS: an openly assumed reputation as a treacherous car.",
    "a1938c0f": "The return of round headlights.",
    "02511999": "PASM adaptive damping as standard.",
    "56a9fed9": "The first variable-geometry turbine on a production petrol engine.",
    "3f71261a": "The dry-sump Mezger engine, inseparable from the most sought-after GT3s.",
    "1ac18327": "The last GT2 before the arrival of the GT2 RS name.",
    "1399f060": "New DFI engines: the 996's intermediate-shaft defects disappear. Arrival of the PDK.",
    "fec79f66": "Direct injection and PDK: the Turbo becomes a weapon of disconcerting ease.",
    "92c131fa": "The last GT3s with a Mezger engine and a manual gearbox, highly prized for that.",
    "575005ea": "600 units. The last Mezger engine. Today the most valuable 997.",
    "7c50a64f": "500 units, 1,370 kg. Nicknamed “the modern widowmaker”.",
    "69491b0e": "Wheelbase lengthened by 10 cm. The first 7-speed manual gearbox.",
    "198552f4": "Rear-wheel steering as standard.",
    "3601278b": "9,000 rpm. The absence of a manual gearbox caused an outcry.",
    "1c456f45": "Magnesium roof, vented wings.",
    "2e49e9b4": "The turbo spreads to the entire Carrera range: the most contested break in the model's history.",
    "914725d2": "Active aerodynamics: deployable front spoiler and rear wing.",
    "771244e4": "The return of the manual gearbox. The Touring drops the wing.",
    "55fd08ee": "NACA ducts on the bonnet to cool the brakes without harming the aero.",
    "b71fc626": "991 units, no wing, manual gearbox only. Values became unreasonable from the very first year.",
    "bd422867": "The most powerful road-going 911 ever produced.",
    "5aabed08": "Wide body as standard across the range.",
    "849ee64c": "The Turbo S knocks off 0 to 100 km/h in 2.7 s.",
    "7b57a6c8": "Race-derived double-wishbone front suspension. 9,000 rpm.",
    "48c84485": "Active aerodynamics. More downforce than some race cars.",
    "c6546315": "1,963 units for the model's 60th anniversary. Lightened flywheel.",
    "d6713dd4": "The entry-level model arriving 7 months after the S — the same twin-turbo 3.0 flat-six, detuned to 385 PS.",
    "65441f5f": "The same power as the previous Carrera GTS — 308 km/h, the Nürburgring in 7 min 25 s.",
    /* vw-golf-gti */
    "fe656f33": "The inventor of the hot hatch in 1976: the Mk1 weighed under 840 kg for 110 PS. Half a century later, the recipe — practical, fast, affordable — remains the benchmark of the genre.",
    "0d89834c": "810 kg. The founding act of the hot hatch.",
    "f5dc1565": "More torque, more usable every day.",
    "dd386fb0": "The Mk2 grows and gains comfort while keeping the GTI spirit.",
    "0c6040a1": "The 16S, the most sought-after Mk2.",
    "5a2f200a": "The Rallye G60, 5,000 units, flared wings and square headlights.",
    "b8955f8a": "Often considered the low point of the line: heavier, less lively.",
    "9603681d": "The 25th Anniversary of 2001, with 180 PS, revives the momentum.",
    "57f47c38": "A return to grace, unanimously acclaimed. Multi-link rear axle.",
    "e47fc740": "Special editions celebrating the GTI's 30th anniversary, with specific wheels and decals.",
    "e63917f7": "The new EA888 engine, more efficient, the basis of the group's entire sports range.",
    "08786b90": "XDS electronic limited-slip differential.",
    "d1f5429f": "The Performance gets a VAQ mechanical limited-slip differential.",
    "e805a1fa": "The Clubsport S, 2 seats and 400 units, retook the front-wheel-drive record at the Nürburgring in 2016.",
    "0e165e42": "A road version inspired by the racing Golf GTI from the TCR championship.",
    /* nissan-skyline-r34 */
    "947e4341": "“Godzilla”. Officially limited to 280 PS by the Japanese gentlemen's agreement, but capable of much more. Its actively managed ATTESA all-wheel drive dominated racing. Immortalised by Fast and Furious.",
    "f0c809ae": "An on-board multifunction display: a first in 1999.",
    "e549e55c": "Carbon rear diffuser, firmer chassis.",
    "39a96d4b": "A strengthened, competition-derived engine. 750 units.",
    "38e1e18b": "19 units built on selected used R34s. The ultimate GT-R.",
    /* audi-r8 */
    "50084b83": "The everyday supercar, sharing its naturally aspirated V10 and its chassis with the Lamborghini Huracán. One of the last to keep a big naturally aspirated engine to the very end.",
    "037e1727": "The open-gate manual gearbox makes it the most sought after today.",
    "173e8276": "V10 shared with the Lamborghini Gallardo.",
    "b6163a76": "333 units, lightened by 100 kg.",
    "c1729d85": "The V8 disappears: the R8 becomes V10 only.",
    "cd7948d0": "The naturally aspirated V10 shared with the Lamborghini Huracán, one of the last of its kind.",
    "e307aeb8": "Rear-wheel-drive version, produced as a limited series and then added to the range.",
    "cb78041e": "The Lamborghini Gallardo's V10, detuned by 35 PS — rev limiter at 8,000 rpm, 316 km/h.",
    "f7663888": "Platform shared with the Huracán — one of the last supercars with a naturally aspirated V10.",
    "74749890": "40 kg less than the base V10 thanks to carbon-fibre parts, 330 km/h.",
    /* mercedes-amg-gt */
    "f8fbae85": "The long bonnet houses a “hot-V” twin-turbo 4.0 V8 (turbos nestled in the vee). A spiritual descendant of the SLS, without the gullwing doors but with the same transaxle balance.",
    "0bb12bbe": "Front-mid-mounted engine, gearbox on the rear axle.",
    "9a072179": "Wider rear tracks and rear-wheel steering.",
    "6cf9d5a7": "Active underbody aerodynamics. Nicknamed “the Beast of the Green Hell”.",
    "8dd5d673": "A flat-plane crankshaft, a first at AMG. Nürburgring record for a production car in 2020.",
    "219adb83": "The first four-seat, all-wheel-drive AMG GT.",
    /* jaguar-etype */
    "cbdc1d88": "Enzo Ferrari reportedly called it “the most beautiful car ever made”. At its launch in 1961, its top speed of 240 km/h was phenomenal for the price. Exhibited at MoMA in New York.",
    "b2889b58": "Faired-in headlights, disc brakes on all four wheels. Enzo Ferrari reportedly called it the most beautiful car in the world.",
    "ee138f49": "Uncovered headlights and larger bumpers, required by American regulations.",
    "4c52425f": "Long wheelbase only. The first mass-produced V12 of the post-war era.",
    /* ford-gt */
    "fbf78acc": "A modern tribute to the GT40 that beat Ferrari at Le Mans. The 2016 version, with a twin-turbo V6 and carbon body, went back to win its class at Le Mans 50 years later, in 2016.",
    "2a5e8096": "A tribute to the GT40 for Ford's centenary. 4,038 units.",
    "fb9af6c7": "Carbon monocoque, titanium exhaust. A class win at Le Mans in GTE from 2016, fifty years after the GT40.",
    /* dodge-viper */
    "b201a244": "A V10 derived from a truck engine, without compromise: no ABS or driver aids at first, scorching side exhausts. Brutal and endearing, the anti-electronic supercar par excellence.",
    "802d139a": "No electric windows, no exterior door handles, no ABS. A deliberately primitive roadster.",
    "cf88c155": "A coupé with a double-bubble roof. Its GTS-R version wins its GT class at the Le Mans 24 Hours.",
    "9a833abd": "A truck V10 in a raw roadster: no ABS and no driver aids originally. Wild.",
    "b3659a56": "Extreme aero: more than 800 kg of downforce. It held thirteen American circuit records.",
    /* chevrolet-corvette-c8 */
    "23cd37fc": "The revolution: after 67 years of front engines, the Corvette switches to a mid-mounted engine. The Z06 and its flat-plane-crank 5.5 V8 scream up to 8,600 rpm, unheard of on a Corvette.",
    "e92b28af": "The first mid-engined Corvette in sixty-seven years of history.",
    "d1dbe0b5": "8,600 rpm. The most powerful naturally aspirated production V8 in the world.",
    "83b8d925": "The first hybrid, four-wheel-drive Corvette.",
    "1a5dcc6f": "The most powerful American production car ever built.",
    /* mg-4 */
    "f1f53e7c": "A rear-wheel-drive electric compact, rare at this price. The twin-motor XPower with 435 PS does 0-100 km/h in 3.8 s, defying far more expensive sports cars. Figures for the MG4 Standard 51 kWh; it previously carried those of the twin-motor XPower (435 PS).",
    "1d2f1a47": "The twin-motor XPower with 435 PS makes it one of the most powerful electric compacts at a contained price.",
    /* suzuki-vitara */
    "3d05c3a2": "The little 4x4 that democratised accessible off-road leisure in the 90s. The early generations with a separate chassis are sought after by off-road enthusiasts. Figures for the Vitara IV 1.4 Boosterjet Hybrid 129; AllGrip all-wheel drive optional.",
    "4a4a7335": "A real 4x4 with a separate chassis and a transfer case.",
    "485bf2f3": "Switch to the crossover format, four-mode AllGrip drive.",
    "435e436e": "48 V mild hybrid; AllGrip all-wheel drive optional.",
    "d7b1cc93": "System power; Suzuki does not publish a system torque (138 Nm for the combustion engine alone).",
    /* mg-zs */
    "ff9a4e79": "An affordable urban SUV from MG, now owned by the Chinese group SAIC. The electric ZS EV was one of the first to make the affordable electric SUV mainstream in Europe.",
    "4df6689c": "MG's first major European success under SAIC.",
    /* byd-atto3 */
    "0013cdb8": "The spearhead of BYD's arrival in Europe. Its “Blade” battery, with blade-shaped cells, very safe and compact, is the speciality of the world's leading maker of electrified vehicles.",
    "bda78a3a": "Lithium iron phosphate “Blade” battery.",
    /* audi-s6 */
    "64268248": "The S6 line had the legendary V10 (derived from the Lamborghini V8) on the C6 generation. Saloon and Avant, the discreet anti-M5 par excellence.",
    "a0781c25": "The turbocharged five-cylinder inherited from the Ur-quattro opens the line; the V8 S6 plus with 326 PS closes it.",
    "355048ad": "Five-valves-per-cylinder engine.",
    "3b8dd0b7": "The Lamborghini Gallardo's V10, recalibrated for a saloon.",
    "7055cf71": "Four cylinders deactivated at part load.",
    "5bc93683": "A scandal among purists: in Europe, the S6 becomes a diesel.",
    /* audi-s8 */
    "ac07f6c3": "The D2 S8 (V8) was made famous by the film “Ronin” and its car chases through Paris. A limousine capable of supercar acceleration, with complete discretion.",
    "4e282838": "“Audi Space Frame” aluminium body. Made famous by the chase in the film Ronin.",
    "c58bec3a": "The Gallardo's V10, detuned by 50 PS.",
    "a07c721a": "The S8 plus of 2016 reaches 605 PS.",
    "1804668f": "Predictive active suspension that reads the road with a camera.",
    /* audi-sq5 */
    "7ae1a93c": "A sporty V6 SUV. The TDI version introduced an electric compressor powered by a 48-volt network to eliminate turbo lag.",
    "68de389f": "Audi's first S model with a diesel engine.",
    "578e0a18": "The diesel returns in 2019, with an electric compressor against turbo lag.",
    "f176f34b": "On the PPC platform, with a “MHEV plus” 48 V hybrid system.",
    /* bmw-m135i */
    "858ffff8": "The last BMW compact with a straight-6 and rear-wheel drive (F20/F21). Sought after today because the following generation switched to front-wheel drive and 4 cylinders.",
    "7fe55165": "Rear-wheel drive and a straight-six in a compact: an anomaly that only BMW offered.",
    "1ff96f8c": "The last rear-wheel-drive, six-cylinder BMW compact.",
    "5cc35a5c": "Switch to front-wheel drive as standard and all-wheel drive: loyal fans never forgave it.",
    /* bmw-m235i */
    "b4346b0d": "A compact coupé with a turbocharged 6-cylinder. A compact format, rear-wheel drive available: the spirit of the BMW 2002 of the 70s brought up to date.",
    "9595bf5f": "A rear-wheel-drive coupé with a turbocharged six-cylinder.",
    "abf9a61c": "All-wheel drive as standard in Europe.",
    /* bmw-335i */
    "810668e3": "The N54 was BMW's first turbocharged 6-cylinder of the modern era, renowned for its huge tuning potential: over 400 PS with a simple remap. 306 PS across all generations, from the N54 to the N55; the weight varies with body and drivetrain.",
    "a20427a1": "Saloon, estate, coupé and convertible.",
    "53cf3646": "A single twin-scroll turbo replaces the two.",
    "de4228bf": "Replaced by the 340i.",
    /* bmw-m340i */
    "03e297ab": "The peak of the 3 Series outside the M3. The mild-hybrid B58 straight-six is considered one of the best engines of today, reliable and flexible.",
    "d1e90381": "Saloon and Touring; mild hybridisation with the 2022 facelift.",
    /* bmw-130i */
    "e8166358": "A compact with a naturally aspirated 6-cylinder and rear-wheel drive: a rare and vanished recipe. The N52 is one of BMW's last great naturally aspirated engines.",
    "74304eec": "Five doors, then three doors from 2007. Rear-wheel drive and a six-cylinder in a compact, with no equivalent among its rivals.",
    /* vw-golf-gtd */
    "376f7942": "The diesel GTI: the performance of a sports car with the frugality of a TDI. Born in 1982, it created the sporty diesel compact niche.",
    "2e813745": "The first mass-produced “sporty” diesel: the GTI principle applied to diesel fuel.",
    "a90626c6": "An intercooler adds 10 PS in 1990.",
    "f07a4722": "The name returns after eighteen years of absence, with the body and chassis of the GTI.",
    "a7793977": "Available as a Variant estate, something the GTI never had.",
    "45cc71e8": "Double AdBlue injection to meet Euro 6d standards.",
    /* vw-golf-g60 */
    "ef831f1a": "The spiral “G-Lader” supercharger, unique to VW. The Rallye G60, with syncro all-wheel drive and flared wings, was a rally homologation special. Rare and valuable.",
    "c6922434": "A homologation series for Group A, flared wings, 5,000 units.",
    "35c6f22d": "Front-wheel drive.",
    "7e9dc14b": "Prepared by Volkswagen Motorsport. 71 units.",
    /* honda-integra-dc5 */
    "4404fde2": "The K20A screams up to 8,400 rpm. A manual gearbox with one of the most precise throws ever fitted. Often cited as the best front-wheel-drive sports car of the 2000s.",
    "bbdf7442": "Close-ratio six-speed gearbox and helical limited-slip differential.",
    "4d59f58c": "Revised headlights, lights and settings.",
    /* renault-kadjar */
    "8c2c693d": "A compact SUV, cousin of the Nissan Qashqai, with which it shares its platform. A great commercial success for Renault in the most hotly contested segment of the market.",
    "a65af089": "CMF-C/D platform shared with the Nissan Qashqai. Replaced by the Austral.",
    /* dacia-bigster */
    "c74db596": "The biggest Dacia ever produced: a spacious family SUV at the brand's characteristic price. The low-cost strategy applied to the C segment. Figures for the Bigster Hybrid 155 (E-Tech): a 1.8 combustion engine with 170 Nm and an electric motor with 205 Nm, with no system torque published.",
    "a0402f2f": "The biggest Dacia, derived from the Duster.",
    /* peugeot-boxer */
    "c7f93c70": "A large van born of the PSA-Fiat partnership (Sevel), twin of the Citroën Jumper and the Fiat Ducato. A common base for motorhomes.",
    "a54cf47f": "Produced by the Sevel joint venture with Fiat: a triplet of the Ducato and the Citroën Jumper.",
    "894af136": "Still a triplet of the Ducato and the Jumper, and the base of most European motorhomes.",
    /* citroen-c3-aircross */
    "4e8b28c3": "A versatile small SUV, with many colourful personalisation touches. The 2nd generation grows and offers seven seats, rare in this segment.",
    "0bb87ea1": "Successor of the C3 Picasso.",
    "970763e1": "Seven seats available.",
    /* ds-4-moderne */
    "80d6b7ac": "A premium compact with careful presentation and a camera-driven suspension that scans the road. The DS brand claims a “French-style” luxury. Figures for the DS 4 II PureTech 130; it previously carried those of the E-Tense 225 plug-in hybrid.",
    "36fc6af5": "A raised compact with fixed rear windows that do not wind down.",
    "de93e204": "The Citroën badge disappears with the creation of the DS brand.",
    "6f0f8bfe": "Renamed DS N°4 in 2025.",
    /* opel-mokka */
    "543bbc06": "An urban SUV. The 2nd generation introduces Opel's new “Vizor” face, a front end with a unified black band, rolled out across the whole range. Figures for the Mokka B 1.2 Turbo 100; the Mokka-e is in the selector.",
    "97494f87": "Co-developed with General Motors, twin of the Chevrolet Trax. Renamed Mokka X with the 2016 facelift.",
    "a2986256": "On the PSA group's CMP platform, and the first Opel to wear the “Vizor” front end. The X disappears from the name.",
    "129aa2fd": "The Stellantis group's PureTech three-cylinder.",
    "cfef69e4": "The same engine, with the eight-speed automatic gearbox.",
    "b2a849e2": "50 kWh battery, e-CMP platform.",
    /* opel-grandland */
    "50279f0a": "A family SUV sharing its base with the Peugeot 3008. The Hybrid4 plug-in hybrid version exceeds 300 PS combined. Figures for the Grandland X 1.2 Turbo 130; the weight varies between sources.",
    "0d21c4dc": "Based on the Peugeot 3008. Hybrid4: combined power.",
    /* mini-clubman */
    "47b0b309": "The estate of the Mini range, recognisable by its van-style split rear doors. Figures for the Cooper Clubman (F54); the JCW ALL4 exceeds 300 PS.",
    "406e9004": "A short estate with split rear doors and a single side door, on the right — even in countries that drive on the left.",
    "12d86df6": "Five doors, and rear doors still split. The last Clubman left the Oxford plant in early 2024.",
    /* bmw-i4 */
    "337aacd5": "An electric saloon derived from the 4 Series Gran Coupé. The M50 version is the first fully electric M-badged car in history.",
    "faf12334": "The first electric BMW M model.",
    /* bmw-ix */
    "99f2a517": "BMW's technology-showcase electric SUV: carbon-aluminium structure, a closed grille housing the sensors, sustainable materials on board. The M60 exceeds 600 PS.",
    "3b7e837d": "A mixed carbon and aluminium structure.",
    "00cae24c": "Range and power revised upwards.",
    /* audi-q8 */
    "68122ecf": "Audi's top-of-the-range SUV coupé, on the Q7's MLB platform. Figures for the V6 55 TFSI; the RS Q8, which shares its base with the Lamborghini Urus, has its own entry.",
    "06eaee18": "An SUV coupé on the Q7 platform. The RS Q8 has its own entry.",
    /* vw-id4 */
    "f749b762": "VW's mass-market electric SUV, voted World Car of the Year 2021. A cornerstone of the group's electric strategy on the MEB platform. Figures for the ID.4 Pro Performance; the twin-motor GTX goes up to 340 PS.",
    "22124ed0": "World Car of the Year 2021.",
    "db00036d": "Coupé version.",
    /* vw-transporter */
    "8527694d": "Direct heir of the Kombi, the modern T range (T5/T6/T7). The California, a factory-built camper version, is a benchmark leisure van. Figures for the T6.1 2.0 TDI 150; the T4 has its own entry.",
    "a82d3c60": "The split-windscreen “Kombi”, drawn from a sketch by Ben Pon on a Beetle platform.",
    "9e806856": "A one-piece windscreen. Produced in Brazil until 2013, long after it disappeared in Europe.",
    "65a94658": "The last rear engine. The four-wheel-drive Syncro version became a cult vehicle.",
    "8aa61e01": "The first Transporter with a front engine and front-wheel drive: a complete break with forty years of architecture.",
    "52a66171": "The California becomes the benchmark production camper van.",
    "6ce369f1": "A direct evolution of the T5. Its 2024 van successor is built by Ford Otosan, twin of the Transit Custom.",
    "ef35455e": "On the MQB platform, and no longer a van: the Multivan T7 exists only as a passenger version.",
    /* vw-touran */
    "a8666ae3": "A seven-seat compact MPV based on the Golf. Carefully designed modularity, a discreet but enduring family best-seller in the VW range. Figures for the Touran III 1.5 TSI EVO 150; it previously carried those of the 2.0 TDI 190, the top diesel.",
    "5d938bcf": "Volkswagen's first compact MPV, based on the Golf V. Twelve years on sale.",
    "0c1e4c21": "On the MQB platform, longer and lighter.",
    /* cupra-terramar */
    "a4ffb00f": "Cupra's compact SUV, named after the former Spanish circuit of Terramar. Sporty positioning against the German premium SUVs.",
    "2e46a610": "Named after the Terramar circuit, near Barcelona.",
    /* toyota-bz4x */
    "e13e8773": "Toyota's first dedicated 100% electric SUV. “bZ” for “beyond Zero”. Developed with Subaru, which offers a twin version, the Solterra. Figures for the front-wheel-drive bZ4X 71.4 kWh; the twin-motor all-wheel-drive version goes up to 218 PS.",
    "99b882f2": "Developed with Subaru, twin of the Solterra.",
    /* toyota-proace */
    "2ef57578": "A Toyota van born of the partnership with Stellantis: twin of the Peugeot Expert, Citroën Jumpy and Opel Vivaro. The Verso version carries up to nine people.",
    "39c1c290": "A rebadged Peugeot Expert and Citroën Jumpy, built by Sevel: Toyota enters the European mid-size van market through an agreement with PSA.",
    "220bea24": "Co-developed with PSA on the EMP2 platform. Proace Verso passenger version.",
    /* nissan-ariya */
    "6a449cba": "An electric SUV coupé with a clean, Japanese-inspired interior design (“ma”, empty space). The e-4ORCE all-wheel drive finely manages the torque of both axles.",
    "285a56ab": "CMF-EV platform shared with the Renault Mégane E-Tech.",
    /* mazda-cx5 */
    "e428e6de": "Mazda's worldwide best-seller. The “Kodo” design language (soul of motion) and the SkyActiv philosophy of mechanical optimisation are fully expressed in it. Figures for the CX-5 II 2.0 Skyactiv-G 165; it previously mixed the power of the 2.5 petrol and the torque of the 2.2 diesel.",
    "347c3461": "The first model designed entirely according to the Skyactiv philosophy and the “Kodo” style.",
    "0dfe4d0a": "Mazda's best-selling model worldwide.",
    "f9fcc9a7": "A longer wheelbase and a giant central screen.",
    "c6a0a07d": "Naturally aspirated with a high compression ratio, no turbo: a choice against the tide.",
    "0a127ed7": "A diesel with a low compression ratio (14:1), unusual for a diesel.",
    /* mazda-cx60 */
    "c4a717e5": "Against the tide, Mazda launches a straight-six and premium rear-wheel drive in the era of all-electric and downsizing. The 3.3 diesel aims for record efficiency. Figures for the e-Skyactiv D 254 AWD; the 327 PS belong to the 2.5 four-cylinder plug-in hybrid.",
    "384a520a": "Combined power.",
    "ce88420f": "Rear-wheel or all-wheel drive.",
    /* kia-niro */
    "a3d23232": "Offered as a hybrid, a plug-in hybrid and 100% electric on the same body, a rare case. A Swiss army knife of electrification for every use. Figures for the Niro II HEV 141, combined power and torque (parallel hybrid, published by Kia).",
    "6f44837f": "Three powertrains on the same body.",
    /* jeep-compass */
    "c3e18092": "A compact SUV wearing Jeep's codes (seven-slot grille) on a mass-market base. The 4xe plug-in hybrid version keeps its off-road capabilities. Figures for the Compass II 1.3 T4 130; it previously carried those of the 4xe with 240 PS.",
    "cf58bc38": "The first front-wheel-drive Jeep, twin of the Patriot.",
    "bc099eb4": "Also produced in Melfi, Italy, for Europe.",
    "6ea86472": "On Stellantis's STLA Medium platform.",
    /* ford-kuga */
    "291e44f7": "The European equivalent of the American Escape. Its plug-in hybrid version was long one of the best-selling in Europe in its segment. Figures for the Kuga III 1.5 EcoBoost 150; it previously carried those of the 2.5 plug-in hybrid with 225 PS.",
    "cbfa09d3": "Ford Europe's first compact SUV. The five-cylinder 2.5 comes from the Focus ST.",
    "04fd8e6b": "The European twin of the American Ford Escape.",
    "e88713b4": "The plug-in hybrid Kuga becomes, for a time, the best-selling plug-in hybrid in Europe.",
    /* ford-ranger */
    "eff8ee6c": "The best-selling pick-up in Europe. The Raptor version, with a twin-turbo petrol V6 and racing suspension, turns the workhorse into a fast off-road machine.",
    "0be2c99f": "Co-developed with Mazda and produced in Thailand, twin of the Mazda B-Series.",
    "b6233262": "Still a twin of a Mazda, the BT-50.",
    "850d094a": "Designed by Ford Australia. The Raptor of 2018 gets a 2.0 twin-turbo diesel with 213 PS.",
    "6ba77392": "The Raptor switches to petrol with a twin-turbo V6.",
    /* ds-7 */
    "f19c5204": "The first model of DS as a standalone brand. The E-Tense 4x4 300 was President Macron's official car for his inauguration in 2017. Figures for the DS 7 BlueHDi 130; it previously carried those of the E-Tense 4x4 300.",
    "3ec8615a": "The first model designed for DS as a standalone brand. E-Tense 4x4 300: combined power.",
    "5a467093": "The “Crossback” name disappears.",
    /* porsche-911-cup */
    "c247431a": "The most-produced production race car in the world. The basis of the Carrera Cup and Supercup one-make championships since 1990. Not road-legal.",
    "b26a2e08": "One-make car of the Carrera Cup and the Supercup.",
    "a14ae3e7": "The 992 Cup runs on synthetic fuels. The most-produced race car in the world: more than 5,000 units.",
    /* citroen-berlingo */
    "d299bba5": "A pioneer of the “leisure activity vehicle” with the Renault Kangoo: the van turned family car. Twice voted Van of the Year. A huge European commercial success.",
    "23d97039": "The Multispace version popularises the leisure activity vehicle: a utility vehicle sold as a family car.",
    "aae561af": "An electric version joins the range.",
    "dd005adc": "Platform shared with the Opel Combo and the Toyota ProAce City.",
    /* renault-kangoo */
    "3a83fb06": "Co-inventor of the leisure activity vehicle. The Kangoo Z.E. was one of the very first mass-produced electric vans (2011).",
    "2e3dd97f": "A sliding side door and a tailgate: the Kangoo popularises the leisure activity vehicle at Renault.",
    "6c027e97": "The Kangoo Z.E. of 2011 is one of the first mass-produced electric vans. Resold by Mercedes under the name Citan.",
    "b2e15f21": "Platform shared with the Nissan Townstar, joint production with the Mercedes Citan.",
    /* ford-transit */
    "7fec82ea": "“Transit” almost became a generic word for a van. For a long time so popular with criminals that the British police called it the robbers' favourite getaway vehicle.",
    "66940fae": "Designed for the whole of Europe from the outset, with a forward cab that maximises load volume.",
    "90e5b60d": "A cab redesigned for driver comfort, which becomes a selling point.",
    "534c9125": "A plunging “fast front” nose: aerodynamics come to the utility vehicle.",
    "7e5cddbf": "Front-wheel drive offered for the first time, alongside the traditional rear-wheel drive.",
    "beb28c6d": "“Kinetic Design” styling borrowed from Ford's passenger cars.",
    "f96ee522": "A global platform shared by Europe and North America. The electric E-Transit joins in 2022.",
    /* peugeot-partner */
    "50ebf86d": "Twin of the Citroën Berlingo, offered as the Rifter for the leisure version. The backbone of French tradespeople's van fleets.",
    "4064ee3b": "Twin of the Berlingo, also produced in Argentina.",
    "8a926c65": "The passenger version takes the name Tepee.",
    "4e2052a0": "The Partner becomes a pure utility vehicle again; passengers move to the Rifter.",
    /* citroen-type-h */
    "c87d541f": "The corrugated sheet metal of its body, inspired by Junkers aircraft, provides rigidity and lightness. The van of food trucks and shopkeepers, now a vintage icon.",
    "613805dc": "Corrugated sheet metal inspired by the Junkers Ju 52 aircraft: rigid and cheap to press. 473,279 units.",
    /* renault-trafic */
    "903a83ce": "A versatile van, shared for a time with Opel (Vivaro) and Nissan (Primastar/NV300). The base of many converted vans.",
    "72579291": "Twenty-one years on sale, as a van, minibus and flatbed.",
    "7ea707ef": "Co-developed with General Motors: twin of the Opel Vivaro and the Nissan Primastar.",
    "2a075868": "Shared with Fiat (Talento) and Nissan (NV300) before the arrival of electric versions.",
    /* simca-aronde */
    "34c43508": "The first car designed entirely by Simca. “Aronde” means swallow in Old French, hence the logo. A pillar of French motoring in the 50s.",
    "87575ffd": "The first Simca designed entirely in-house, after years of licence-built Fiats.",
    "4a934dd8": "Around 1.4 million Arondes in total: it made Simca the second-largest French manufacturer at the end of the 50s.",
    /* talbot-samba */
    "2263a4d0": "The last Talbot-badged car. The Samba Rallye, homologated for competition, is today the most sought after. The cabriolet was by Pininfarina.",
    "980aade9": "Derived from the Peugeot 104.",
    "db587038": "Body built by Pininfarina, 13,062 units.",
    "4c9c5516": "White or red, with a scoop on the bonnet.",
    /* panhard-24 */
    "a759ed67": "The swan song of Panhard, the oldest car brand in the world. An avant-garde coupé, powered by a simple air-cooled twin-cylinder, surprisingly quick.",
    "2e4f519a": "The last Panhard: Citroën, owner of the brand, ended car production in 1967. The “Tigre” version of the twin-cylinder puts out 60 PS.",
    "a8f0a83b": "A longer wheelbase for four real seats. 28,651 Panhard 24s in total.",
    /* mercedes-vito */
    "0e11fac6": "A mid-size van, offered as the V-Class for upmarket passenger transport. The electric eVito targets urban fleets. Figures for the Vito III 114 CDI (2.0, 136 PS); the weight varies by several hundred kilos depending on length and fit-out. It previously carried those of the top diesel.",
    "8b164630": "The only front-wheel-drive Vito, built in Vitoria in Spain — hence its name.",
    "dcbb2138": "A return to rear-wheel drive.",
    "4085d94e": "Three architectures to choose from: front-wheel, rear-wheel or four-wheel drive.",
    /* mercedes-sprinter */
    "3b3cb95b": "The benchmark large van, the favourite base for motorhomes and “vanlife” conversions all over the world. The first to get ESP as standard.",
    "aaac7fc0": "The first Sprinter: it gave its name to a whole category of vans.",
    "1edabf56": "Also sold under the Dodge, Freightliner and Volkswagen (Crafter) brands.",
    "290ac5d2": "The first production electric version, and front-wheel drive available alongside rear-wheel drive.",
    /* morgan-plus-8 */
    "c10d086a": "A V8 in a chassis with an ash frame, as on day one. Fifty years of production. Raw sensations and an inimitable sound, light years away from modern comfort.",
    "75914b23": "The Buick-derived aluminium V8 in a ladder chassis with an ash frame. Displacement grew from 3,528 to 4,555 cc over thirty-six years.",
    "35860001": "The name returns on the aluminium chassis of the Aero 8.",
    /* rover-75 */
    "720ca413": "A carefully crafted British neo-retro style, developed in the BMW era. The MG ZT 260, with a Mustang V8 and rear-wheel drive, is its improbable sporty variant.",
    "9a38c1d0": "Developed in the BMW era. Offered as the sporty MG ZT.",
    "7b0fc725": "A front-wheel-drive platform converted to rear-wheel drive. Very few units before MG Rover went bankrupt in 2005.",
    /* isuzu-117 */
    "90df44e5": "An elegant coupé styled by Giugiaro, one of the first Japanese cars with a twin-overhead-cam engine and fuel injection. The first examples were assembled by hand.",
    "12f5e805": "Designed by Giugiaro at Ghia — one of the first Japanese cars penned by an Italian stylist — with a hand-formed body.",
    "2ac032d2": "Production becomes industrialised.",
    "0b6e4620": "One of the first sports cars offered with a diesel. 86,192 units in total; the Piazza, again by Giugiaro, succeeded it.",
    /* hindustan-ambassador */
    "2bd67e22": "A copy of the British Morris Oxford, produced almost unchanged for 56 years. “The king of Indian roads”: official car, Calcutta taxi, a national symbol of India.",
    "dd154774": "The British Morris Oxford Series III, produced under licence near Calcutta.",
    "d93e2730": "Three decades of cosmetic changes: the official car of the Indian administration and the Calcutta taxi.",
    "1f93e8a8": "The 1800 ISZ of 1992 finally gets a modern engine, from Isuzu.",
    "285ae607": "Production ended in 2014, after fifty-six years.",
    /* holden-monaro */
    "bf63cdfc": "A muscular Australian coupé, exported to the United States as the Pontiac GTO and to the United Kingdom as the Vauxhall Monaro. The muscle car from Down Under.",
    "06b97606": "The GTS 327 and then the 350 won Bathurst in 1968 and 1969.",
    "ab43c8b2": "The imported Chevrolet V8 disappears, replaced by Holden V8s.",
    "2989c205": "Exported as the Pontiac GTO in the United States and the Vauxhall Monaro in the United Kingdom.",
    /* lada-2101 */
    "013e4462": "Derived from the Fiat 124 under licence, but strengthened for Soviet roads and climate (thicker steel, raised ground clearance). Millions of units put the Eastern Bloc on wheels.",
    "9d2c2869": "The Fiat 124 built under licence in Togliatti, with more than 800 modifications for Soviet winters and roads. Nicknamed “Kopeyka”, the small coin.",
    /* uaz-452 */
    "f0d2683a": "“Bukhanka” means “loaf of bread” in Russian, for its shape. A 4x4 van almost unchanged since 1965, indestructible, still produced today. The ambulance and military vehicle par excellence.",
    "8e0a92c0": "Nicknamed “Bukhanka”, the loaf of bread, for its silhouette. Four-wheel drive and mechanicals that can be repaired by the side of the track.",
    "4b1832df": "ABS, power steering and seat belts as standard in 2011 — without changing anything on a body designed in 1965.",
    /* rwb-911 */
    "b42ff3c3": "Akira Nakai's cult conversions: hand-riveted flared wings, with a single person building each car on site, wherever it is in the world. Each RWB is unique and named.",
    "b96b8b2f": "Akira Nakai's conversions of older 911s (930, 964, 993), each one carried out by him on site.",
    /* aston-db12 */
    "2cb90884": "Presented as the first “Super Tourer”. The 4.0 V8 comes from AMG but is reworked by Aston. A direct heir of the DB line, named after David Brown.",
    "1ff66ffe": "Successor of the DB11, presented as a “Super Tourer”.",
    /* aston-dbx */
    "309d98d3": "Aston Martin's first SUV, vital to the brand's financial survival. The 707 version was the most powerful production SUV in the world when it came out.",
    "a4108cf1": "Aston Martin's first SUV, assembled at St Athan in Wales.",
    "ebe4afbd": "900 Nm.",
    /* bmw-serie2 */
    "23caf1b6": "The 2 Series coupé stays faithful to rear-wheel drive and the 6-cylinder, against the tide. The M2 is hailed as one of the most endearing BMW Ms of the modern era.",
    "e8a17845": "The 1 Series coupé takes the name 2 Series. The M235i and M240i have their own entry.",
    "3616b369": "Stays faithful to rear-wheel drive, unlike the front-wheel-drive 2 Series Gran Coupé and Active Tourer.",
    /* bmw-x3 */
    "34c37a80": "A premium compact SUV. The X3 M version and its S58 6-cylinder bring sports-car performance to a family body. Figures for the X3 xDrive20d (G01); the X3 M has its own entry.",
    "2b576e1e": "Produced by Magna Steyr in Austria.",
    "4883beda": "The second X3, the first truly accomplished one and sold in large numbers.",
    "4d9d0e4a": "The X3 M Competition with 510 PS.",
    /* mercedes-glc */
    "bc1a345f": "Mercedes' best-selling compact SUV, successor of the GLK. Figures for the launch GLC 250 4MATIC; the AMG versions have their own entry.",
    "039e3e11": "Successor of the GLK. Coupé version from 2016.",
    "c7f1c6da": "All engines are electrified.",
    /* mg-mgb */
    "3b3afca5": "One of the most-produced roadsters in history, more than half a million units. A symbol of affordable British driving pleasure. The MGB GT V8 is the rarest.",
    "0cb7be54": "A monocoque body, a first at MG. The 1965 GT hatchback was designed with help from Pininfarina.",
    "a005bff4": "About 2,600 units, as a coupé only.",
    "675952b3": "Raised ride height and big black bumpers, required by American standards. In total, more than 520,000 MGBs, MGCs and V8s.",
    /* cupra-born */
    "8fa89a8d": "Cupra's sporty electric compact, cousin of the VW ID.3 but with a sharpened chassis. The VZ pushes power beyond 320 PS.",
    "57945a90": "Cousin of the Volkswagen ID.3.",
    "a8d191c6": "79 kWh battery and a stiffer chassis.",
    /* skoda-kodiaq */
    "f7fda25b": "A large seven-seat SUV with a formidable price-to-space ratio. The RS version once held the record for seven-seat SUVs at the Nürburgring. Figures for the Kodiaq I 1.5 TSI 150 (5 seats); it previously carried those of the RS 2.0 TSI 245.",
    "1bb464b2": "Five or seven seats. The Kodiaq RS switches from a twin-turbo diesel to the 2.0 TSI petrol with 245 PS.",
    /* skoda-enyaq */
    "0bb8b6e7": "Škoda's first dedicated electric SUV, on the MEB platform. The backlit “Crystal Face” grille is a signature option. Figures for the Enyaq iV 80, technical twin of the ID.4 Pro; the twin-motor RS versions go up to 340 PS.",
    "f1337053": "Škoda's first electric SUV. A Coupé version and RS versions.",
    /* volvo-amazon */
    "1f292dee": "The first car in the world to offer the three-point seat belt as standard (1959), a Volvo invention given free of charge to the whole industry. One example has passed 5 million km.",
    "eb3e4d78": "667,791 units, as a four-door saloon, a two-door and an estate. In 1959, together with the PV544, it received the world's first standard three-point seat belts.",
    "0e9e812f": "The sporty version, with an overdrive gearbox and reclining seats.",
    /* saab-93 */
    "ee1e3d17": "Heir to the Saab turbo tradition born of aviation. The ignition switch between the seats, as on every Saab. The Viggen is named after a Swedish fighter jet. Figures for the 9-3 II 1.9 TiD 150; it previously carried those of the Aero / Turbo X with the 2.8 V6.",
    "2361b055": "An evolution of the 900: hatchback, ignition key between the seats and the Viggen with 230 PS.",
    "39bd5b51": "On the GM Epsilon platform. The last Saab produced in Trollhättan, in 2014, under NEVS ownership.",
    /* polestar-1 */
    "6879af58": "A large plug-in hybrid coupé with a carbon body, produced in only 1500 units. A technology showcase launching Polestar as a brand in its own right.",
    "c40fa009": "Carbon body. 1,500 units. Combined power and torque.",
    /* honda-jazz */
    "941a32cf": "Renowned for its record interior space thanks to the “Magic Seats”: a fuel tank under the front seats lets the rear seat cushions fold up like cinema seats. Figures for the Jazz IV e:HEV 122: torque of the electric traction motor (253 Nm); the 1.5 combustion engine alone gives 131 Nm. The entry carried 145 Nm, a value with no referent.",
    "ff4aac0a": "The fuel tank under the front seats: that is what frees up the folding and lifting “Magic Seats”.",
    "76141879": "Hybrid only in Europe, with Honda's two-electric-motor system.",
    /* daihatsu-copen */
    "cd95d242": "A tiny “kei car” roadster with an electric retractable hardtop. Despite its displacement limited to 660 cc by Japanese law, a real little convertible full of charm.",
    "5a3b9057": "An electric retractable hardtop on a 3.40 m car. Europe received a version with a 1.3 engine from 2005 to 2011.",
    "0cc52ec8": "Interchangeable resin body panels. GR Sport version tuned by Toyota Gazoo Racing.",
    /* hyundai-kona */
    "f189bc3f": "An urban SUV offered as an N version with nearly 280 PS, one of the few to play the sporty card in this segment. The electric version offers remarkable range. Figures for the Kona II Hybrid 141, combined power and torque. It previously carried those of the Kona N (280 PS), a different car.",
    "e9d164ce": "The Kona N takes the 2.0 turbo from the i30 N.",
    "c80d244c": "A parallel hybrid with a clutch: Hyundai publishes a system torque, used as is (§4.4).",
    "8f07710f": "A 65.4 kWh battery, up to 514 km in the WLTP combined cycle.",
    /* chrysler-300c */
    "612a7407": "A large saloon with a deliberately “gangster” style and an imposing grille. Many share their technical base with the Mercedes E-Class, a legacy of the DaimlerChrysler era. Figures for the 5.7 HEMI V8 of the 300C itself, to SAE net standard; the 300 SRT8 and its 6.4 HEMI is a different car.",
    "81ce7f12": "Born of the Daimler-Chrysler alliance, on Mercedes E-Class components.",
    "3e38b6af": "The 300C of 2023 closes the line with the 6.4 of 485 hp SAE: Chrysler's last HEMI saloon.",
    /* mercury-cougar-67 */
    "b21eb213": "A plush, stretched version of the Mustang, with pop-up headlights hidden behind a full-width grille. The XR-7 GT is the enthusiasts' most sought-after version.",
    "40d2686c": "The Mustang's chic cousin, on a longer wheelbase, with hidden headlights behind an “electric shaver” grille. Motor Trend Car of the Year 1967.",
    "6ef731a1": "The Eliminator answers GM's muscle cars. Period power figures in SAE gross, not used here.",
    /* ligier-js2 */
    "319ac286": "Ligier's only true road GT, before the brand turned to F1 and then to microcars. A Maserati V6 engine, 2nd at the 1975 Le Mans 24 Hours.",
    "82b1ae73": "The V6 of the Citroën SM in a mid-engined coupé. “JS” for Jo Schlesser, a friend of Guy Ligier killed in a race. Second at the 1975 Le Mans 24 Hours. Production estimated at a few hundred units, sources differing.",
    /* ligier-js50 */
    "0ae1c627": "A licence-free microcar, which can be driven from the age of 14 in France. Its style is directly inspired by saloons: the F1 brand turned queen of the light quadricycle.",
    "61b6532c": "A licence-free microcar, limited to 45 km/h, which can be driven from the age of 14 with the AM licence.",
    "fb267e53": "The first LED ambient lighting on a licence-free car.",
    /* donkervoort-f22 */
    "d02a198e": "A Dutch open-top two-seater in the spirit of the Lotus Seven, but extreme: the Audi five-cylinder in under 750 kg. It pulls more than 2 g in corners, a record for a road car.",
    "c28be36a": "Under 750 kg for 500 PS.",
    /* wiesmann-gt */
    "e70ee650": "A German craftsman with a lizard-shaped logo (the gecko that “sticks” to the road). The V10 of the BMW M5 E60 in a hand-made neo-retro body.",
    "5619d0ba": "The V10 of the BMW M5 E60, hand-assembled in Dülmen.",
    /* puma-gte */
    "7cc6f3e9": "A small Brazilian glass-fibre coupé on Volkswagen mechanicals (Beetle/Karmann). A national pride, exported all over the world from São Paulo.",
    "684e4a59": "A glass-fibre body on a Brazilian Volkswagen floorpan. 8,705 GTEs: Puma's biggest success, which produced around 22,000 cars until 1995.",
    /* opel-speedster */
    "a045f1ee": "A light open two-seater built by Lotus on an Elise base, badged Opel (and Vauxhall VX220 in the United Kingdom). A formidable power-to-weight ratio for a contained price.",
    "6a162eca": "Built by Lotus at Hethel, on the basis of the Elise S2. Vauxhall VX220 in the United Kingdom.",
    "8e71b20b": "7,207 Speedsters in total, all versions.",
    /* fiat-barchetta */
    "a23ee21c": "A front-wheel-drive roadster, a rare case. Produced only in left-hand drive, which deprived it of the British market. Flush door handles, a carefully crafted styling detail.",
    "48ffb3d5": "Body assembled by Maggiora, left-hand drive only.",
    "20166698": "Production resumed at Mirafiori after Maggiora went bankrupt, with a light facelift.",
    /* fiat-x19 */
    "c0a30293": "A small mid-engined targa designed by Bertone, accessible to the many. A removable hardtop that stows in the front boot. A miniature supercar concept.",
    "2c508c9c": "Designed by Marcello Gandini at Bertone: a small mid-engined sports car with a targa roof, for the price of a saloon. About 140,500 units under the Fiat brand.",
    "6ff4e263": "Fiat hands over production and the name to Bertone. About 19,500 units, all with a five-speed gearbox.",
    /* renault-fuego */
    "0a6fcd7a": "The first vehicle in the world to get a remote central-locking key (1982). A coupé with a characteristic side band, very popular in South America.",
    "d4a9370c": "The first diesel coupé sold in Europe in 1982, the Turbo D.",
    "686f1ebd": "265,367 Fuegos produced, mostly in Maubeuge; production continued in Argentina after the European end.",
    /* renault-avantime */
    "2c9dbd6c": "A coupé-MPV, a category invented and then immediately extinct. Double-hinged doors, a huge glass roof. A commercial failure turned cult object for its audacity.",
    "d5edc732": "The only engine at launch.",
    "d551de12": "8,557 units, assembled by Matra in Romorantin — Matra's last car.",
    /* renault-4 */
    "1f51724c": "More than 8 million units in 33 years. Renault's first mass-produced front-wheel-drive car, with a hatchback and torsion-bar suspension giving a different wheelbase on the left and right.",
    "098273d4": "Renault's first front-wheel-drive passenger car — the Estafette had preceded it among the vans. Dashboard-mounted gear lever.",
    "af2a5dfd": "More than eight million units in total. Production ended in Slovenia in 1994.",
    /* renault-twizy */
    "a5627559": "An urban electric quadricycle with two seats in tandem. Optional wing-like doors and no windows as standard. A UFO of mobility, adopted by urban fleets.",
    "40995513": "A light quadricycle, limited to 45 km/h, which can be driven without a licence in France.",
    "a2eb91e2": "Two seats in tandem. Succeeded by the Mobilize Duo.",
    /* renault-estafette */
    "e7460d02": "Renault's first front-wheel-drive van, for a flat, low floor. The emblematic van of French shopkeepers, firefighters and gendarmes during the post-war boom years.",
    "736d5a9d": "Renault's first front-wheel-drive van, and more than 500,000 units. The van of the gendarmes and the postmen.",
    /* citroen-traction */
    "bf23f6ab": "Revolutionary: front-wheel drive, a monocoque and hydraulic brakes as early as 1934, a combination twenty years ahead of its time. The 15-Six and its 6-cylinder. An icon of the Resistance and of French cinema.",
    "a69d8274": "The first mass-produced car to combine front-wheel drive and a welded monocoque body. Its development cost ruined André Citroën.",
    "78163e7a": "The “Traction” of the Resistance and the Gestapo, in films as in history.",
    "6da97ea6": "The “Queen of the road”. The 15-Six H of 1954 debuted the rear hydropneumatic suspension before the DS.",
    /* citroen-mehari */
    "205f6b60": "A body in mass-coloured ABS plastic, impervious to scratches and rust. Leisure, beach, army: total versatility on a 2CV/Dyane base. The 4x4 is very rare.",
    "09d930f1": "A body in mass-coloured ABS plastic, on a Dyane chassis. About 145,000 units.",
    "15811fc6": "Four-wheel drive and reduction gearing: only 1,313 units.",
    /* citroen-gs */
    "eb030b62": "Car of the Year 1971. Hydropneumatic suspension on a mid-range saloon, a technological luxury unheard of at this price. The GS Birotor, with a Wankel engine, is an absolute rarity.",
    "e1d07703": "Hydropneumatic suspension on a mid-size family car: Car of the Year 1971. The GS Birotor with a Wankel rotary engine, bought back and destroyed by Citroën, was built in 847 units.",
    "5e328194": "A rear hatch, a five-speed gearbox and “satellite” controls around the steering wheel.",
    /* subaru-impreza-gc8 */
    "10c91e86": "The basis of Subaru's three consecutive WRC world titles (1995-1997) with McRae, Burns and Solberg. The turbocharged flat-4 and its “boxer rumble” sound became cult. The 22B is the holy grail.",
    "a14d3e7c": "Saloon, estate and then coupé. Power raised almost every year in Japan.",
    "8e1571ac": "Prepared by Subaru Tecnica International. The 280 PS arrived with the Version III in 1996.",
    /* subaru-impreza-blob */
    "e51398aa": "The generation with “bug-eye” and then “blob-eye” round headlights. The driver-controlled centre differential (DCCD) allows the torque split to be adjusted. The sworn rival of the Lancer Evo.",
    "fbdc13ab": "Round headlights, heavily criticised at launch.",
    "651b60ba": "The 2.5 is reserved for export markets.",
    "061cc883": "A slimmer grille and headlights.",
    /* subaru-legacy */
    "9bfd3ec1": "In 1989, a Legacy covered 100,000 km at an average of more than 223 km/h, an FIA endurance record. Symmetrical all-wheel drive is the brand's signature.",
    "f61b8e00": "A production Legacy broke the world endurance record at an average of 223 km/h over 100,000 km in 1989.",
    "f658624e": "The Japanese twin-turbo GT-B estate reaches 250 PS.",
    "601ebf8f": "The first flat-six in a Legacy.",
    "ce636b90": "The Legacy most appreciated by enthusiasts, in turbo form.",
    "4fa0b1b9": "Considerably enlarged for the American market.",
    "caa1c1a1": "No more estate: the Legacy steps aside for the Outback and, in Japan, the Levorg.",
    "fdd8b506": "Saloon only, on the Subaru Global Platform.",
    /* subaru-forester */
    "8c2b8ff1": "A raised estate ahead of its time. The discreet 2.0 XT turbo version offered sports-car performance in a rugged family body. Figures for the Forester V 2.0 e-Boxer 150: power and torque of the combustion engine, as Subaru does not publish a system value. It previously carried those of the XT.",
    "2db9e18d": "A raised estate rather than a real SUV, based on the Impreza.",
    "cafa89eb": "The Japanese Forester STi of 2004 gets the engine of the Impreza WRX STI.",
    "3cc4ec37": "Gets Subaru's flat diesel, the first production boxer diesel engine.",
    "09f204a0": "Subaru Global Platform.",
    /* mitsubishi-eclipse */
    "60a1659a": "Made famous by the first “Fast and Furious” film (Brian's green Eclipse). The first two turbocharged all-wheel-drive generations are the most sought after.",
    "bfe18e5c": "Built in Illinois by Diamond-Star Motors, a joint venture with Chrysler. The turbocharged four-wheel-drive GSX is the cult version.",
    "dae69593": "The one from the first Fast and Furious.",
    "b0b0951f": "The turbo and all-wheel drive are dropped.",
    "bc5a541d": "The last one: the name would be revived in 2017 by an SUV.",
    /* lancia-beta-montecarlo */
    "7b854339": "A small mid-engined coupé designed by Pininfarina. Its racing version, the 037, would become the last rear-wheel-drive car to win the World Rally Championship title, in 1983.",
    "9d80203b": "Coupé and Spider with a fabric roof, designed by Pininfarina.",
    "2d923560": "Renamed to avoid confusion with the Chevrolet Monte Carlo. 1,805 units.",
    "ee67671b": "The “Beta” name disappears. 1,940 units.",
    /* lancia-flaminia */
    "112ca42f": "The pinnacle of Lancia luxury. The Italian presidential versions are still used at official ceremonies. Bodies by Pininfarina, Touring and Zagato.",
    "8d396f4f": "The only factory-produced body. Four “Presidenziale” limousines still serve the Italian presidency.",
    "4928ba90": "5,236 units: the most common of the Flaminias.",
    "6d4bc751": "“Superleggera” bodies by Touring.",
    "6f368b7a": "A double-bubble roof by Zagato, and the most powerful. 12,633 Flaminias in total.",
    /* rr-phantom */
    "7e3d5948": "The flagship. Rear-hinged rear doors, a fibre-optic starlight headliner, wheel caps that keep the RR logo always upright. The silence on board is an absolute benchmark.",
    "310aa43a": "The first model of the BMW era, built in the new Goodwood factory.",
    "95346c09": "Introduces the “Architecture of Luxury”, the aluminium structure shared by subsequent Rolls-Royces.",
    /* rr-ghost */
    "9834de0b": "The “entry-level” Rolls, more discreet, often driven by its owner. “Planar” suspension that scans the road to anticipate imperfections before even reaching them.",
    "51b7771a": "The “small” Rolls-Royce, derived from the BMW 7 Series of the time.",
    "5eab03a5": "An aluminium structure specific to Rolls-Royce and all-wheel drive. The Black Badge reaches 600 PS.",
    /* rr-cullinan */
    "73cbf972": "Rolls-Royce's first SUV, named after the largest rough diamond ever found. Figures for the Cullinan; the Black Badge goes up to 600 PS and 900 Nm. “Viewing Suite” tailgate: two leather seats deploy from the open boot.",
    "6de0c2be": "The Black Badge goes up to 600 PS.",
    "61b6d9c3": "An illuminated grille, a first for the brand.",
    /* rr-spectre */
    "b1180fe8": "The first 100% electric Rolls-Royce. Electric silence finally matches the ideal the brand had always pursued. The heaviest coupé ever produced by the company.",
    "165f8196": "The first production electric Rolls-Royce.",
    /* rr-silvershadow */
    "a6b5b057": "The first Rolls with a monocoque structure and disc brakes (under Citroën licence). Power never officially disclosed, described as “adequate” by the brand: the 203 PS and 540 Nm are readings from specialised databases for the European 6.75 L, not manufacturer figures — hence the ≈.",
    "aa12ddfe": "The first Rolls-Royce with a monocoque body, with Citroën's self-levelling hydraulic suspension under licence. Power never published: “adequate”, according to the company.",
    "d0ea30ff": "Rack-and-pinion steering and two-zone automatic climate control. More than 30,000 Silver Shadows in total: the most-produced Rolls-Royce.",
    /* jaguar-mk2 */
    "e7ab7eba": "The sports saloon of the 60s, as popular with gangsters as with the British police — hence its reputation on both sides of the law. The 3.8 was the fastest 4-door car of its time.",
    "731d2ebb": "The sports saloon of the 60s, and the favourite car of London bank robbers — and therefore of the police too. 83,976 units.",
    "dcf0fa7d": "A simplified late-career version, with slimmer bumpers.",
    /* jaguar-xj */
    "bf57309d": "Jaguar's large saloon over five decades. The XJ220, which takes up its name, was the fastest production car in the world in 1992. Aluminium structure on the last generations.",
    "7081ce83": "The last Jaguar supervised by William Lyons. The Series III V12 survived until 1992.",
    "b32cc37d": "The first all-new XJ in eighteen years.",
    "c679fa6c": "The supercharged XJR introduces the modern Jaguar sports saloon.",
    "8a06f22a": "The V8 replaces both the six-cylinder and the V12.",
    "eb004b5b": "An all-aluminium body, riveted and bonded.",
    "622680e8": "A clean-break style by Ian Callum. The last combustion-engined XJ.",
    /* gumpert-apollo */
    "9c0b6249": "Designed to be able to drive upside down in a tunnel at high speed, so great is its aerodynamic downforce. Holder of a lap record on the Top Gear test track.",
    "aa1fee68": "Power steps by version: 650 PS for the base, 750 PS for the S, 800 PS for the R.",
    /* porsche-914 */
    "e4da8dd3": "Developed with Volkswagen, long snubbed as “not a real Porsche”. Yet its mid-engine layout makes it one of the best-balanced Porsches. The 914/6 is highly sought after.",
    "8ee8478e": "Developed with Volkswagen, sold in Europe under the VW-Porsche brand.",
    "5722db87": "Only 3,332 units: too close to the price of a 911.",
    "32f6c2cd": "The most powerful four-cylinder in the range.",
    "7ceef693": "Replaces the 1.7. 115,646 914/4s in total.",
    /* porsche-924 */
    "7e50ab98": "The first front-engined, water-cooled Porsche. Originally designed for Volkswagen. Ideal weight distribution thanks to the gearbox mounted on the rear axle (transaxle).",
    "32b52c18": "Designed for Volkswagen, which abandoned it along the way: Porsche took it over and built it at Audi in Neckarsulm. A rear transaxle for weight balance.",
    "c5731dbc": "The Carrera GT of 1980, 406 units, served as the base for the Le Mans 924s.",
    "4b7ac57b": "The 944's engine in the 924's body.",
    /* porsche-928 */
    "76c2a8a3": "Designed to replace the 911… which it never managed to do. The only front-V8 Porsche. Car of the Year 1978, the only sports car ever to win that title. Transaxle architecture.",
    "ddfacebe": "Car of the Year 1978 — the only sports car ever to have won it. Porsche intended it to replace the 911.",
    "dd99748e": "The S4 exceeds 270 km/h.",
    "a76f1c12": "The last and most powerful, and the most sought after today.",
    /* porsche-944 */
    "fe77942e": "An evolution of the 924 with an in-house 4-cylinder, in reality half of the 928's V8. Figures for the 944 2.5 of 1982; the Turbo is formidable. For a long time the best-selling Porsche in history before the modern 911.",
    "d944a5c4": "An in-house engine with balance shafts (Mitsubishi patent), rear transaxle inherited from the 924.",
    "0854ac3f": "Smooth front bumper and intercooler.",
    "29970576": "The model's first four-valves-per-cylinder head.",
    "b5064f3f": "Displacement increased to 3 litres, and the Turbo's body. This engine, revised, then powered the 968.",
    /* porsche-968 */
    "d6344fa5": "The final evolution of the 924/944 transaxle line. The lightened Club Sport is the most valuable today. Its 3.0 is one of the biggest production 4-cylinders of its time. The Turbo S, with 305 PS, was built in only 14 units.",
    "cb7fce9a": "Variable valve timing and a six-speed gearbox. 12,776 units of the 968, all versions.",
    "9d01a497": "Lightened: bucket seats, no rear bench and no electric windows. 1,923 units according to Porsche; the club registry counts fewer.",
    "f4843e02": "Homologated for GT racing. 14 units.",
    /* porsche-911-r */
    "35c36aa9": "The engine of the GT3 RS, but with a manual gearbox and no wing: a purist's 911. 991 units (a nod to the internal code 991). Its value exploded from the moment it came out, reselling for twice the price.",
    "c57a0748": "The engine of the GT3 RS, six-speed manual gearbox, no wing. 991 units.",
    /* mazda-rx7-fb */
    "ea5c889c": "The first generation of the RX-7. Pop-up headlights, a compact rotary engine allowing a very low centre of gravity. It made the sporty rotary popular all over the world.",
    "0e6d5489": "The first RX-7: the rotary engine placed behind the front axle, for an almost perfect weight balance.",
    "eb50d165": "Plastic bumpers, rear disc brakes and a limited-slip differential on the GSL.",
    "43e27dcb": "About 471,000 first-generation RX-7s in total.",
    /* nissan-silvia-s13 */
    "d629b011": "An absolute drift icon. The SR20DET engine and rear-wheel drive made it the most popular base in the discipline. Also known as the 180SX and 240SX depending on the market. Figures for the K's SR20DET (1991).",
    "79ff6f02": "J's, Q's and K's versions: only the K's gets the turbo.",
    "31dff462": "Optional Super HICAS rear-wheel steering.",
    /* nissan-silvia-s14 */
    "eb0c6591": "A wider, refined version of the S13. The SR20DET gains a ball-bearing turbo. Queen of the Japanese drift circuits of the 90s, still sought after today.",
    "bf652f46": "A wider body, which moves it up a tax bracket in Japan.",
    "19bc71d3": "More aggressive projector headlights.",
    /* mclaren-765lt */
    "6f261152": "“LT” for Longtail: lengthened overhang, extreme weight saving (80 kg less than the 720S), quadruple titanium exhaust. 765 units, all sold before the unveiling.",
    "9fcc557d": "“Longtail”: 80 kg less than the 720S. 765 units.",
    "395976ff": "Also limited to 765 units.",
    /* mclaren-gt */
    "88816c95": "The “grand touring” McLaren: a rear boot above the engine, heated but usable, a rare thing on a mid-engined supercar. Softer suspension for comfort.",
    "74fb496b": "Luggage space above the engine.",
    "bf67fa33": "Ten kilos less, faster nose lift.",
    /* mclaren-w1 */
    "471c6dd7": "The heir of the F1 and the P1. Extreme F1-inspired active aerodynamics, with a “race” mode that radically lowers and stiffens the car. 399 units.",
    "05301fe7": "Succeeds the P1. Combined power. 399 units.",
    /* koenigsegg-cc8s */
    "0b245aba": "The very first production Koenigsegg. Entered in the Guinness Book as the most powerful production car of its time. Synchronised dihedral doors, the brand's signature. 6 units.",
    "f27e0f62": "The first production Koenigsegg. 6 units.",
    /* koenigsegg-cc850 */
    "f7ec99e9": "A tribute to the CC8S for the brand's 20th anniversary. Its “Engage Shift System” gearbox switches from a 6-speed manual to an automatic at the touch of a selector: an unprecedented mechanical tour de force.",
    "276b9b11": "For the founder's 50th birthday and the CC8S's 20th anniversary. “Engage Shift System” gearbox, manual or automatic. Production raised from 50 to 70 units.",
    /* pagani-utopia */
    "30f2c63f": "Horacio Pagani's third creation, after the Zonda and the Huayra. Against the tide, it offers a real manual gearbox with an exposed linkage, a piece of goldsmith's work. A bespoke AMG V12.",
    "57693b76": "A manual gearbox available, no hybridisation. 99 units.",
    "d9f87d80": "130 units.",
    /* lambo-diablo */
    "072e3a22": "The last Lamborghini developed in the Chrysler era, designed by Gandini and then softened. The GT and the VT 6.0 close the line. A top speed above 325 km/h, a record when it came out.",
    "2338faf1": "Designed by Marcello Gandini, retouched by Chrysler, then owner of Lamborghini.",
    "1d9ced49": "The first four-wheel-drive Lamborghini supercar — the LM002 off-roader had preceded it.",
    "5cedb70c": "Rear-wheel drive only, lighter, and the big rear wing.",
    "cc2f725d": "80 units, carbon body.",
    "612d701d": "The final evolution, reworked under Audi. 2,903 Diablos in total.",
    /* lambo-revuelto */
    "23551c80": "The first plug-in hybrid V12 Lamborghini. Three electric motors support the naturally aspirated V12. Named after a famous fighting bull, in keeping with the brand's tradition.",
    "92d8d394": "Succeeds the Aventador. Combined power.",
    /* maserati-bora */
    "7ec61eb7": "The first mid-engined Maserati. Designed by Giugiaro. Citroën hydraulics (Maserati then belonged to Citroën) for the seat, the pedals and the pop-up headlights.",
    "b9e7fe24": "The first mid-engined road-going Maserati, designed by Giugiaro. Brakes, adjustable pedal box and pop-up headlights operated by Citroën hydraulics.",
    "fba1a586": "For the American market first. 564 Boras in total, 275 of them 4.9s.",
    /* maserati-quattroporte */
    "cf9690b9": "“Four doors” in Italian: the sports saloon par excellence. The V8s are built by Ferrari in Maranello. A sound reputed to be among the most beautiful in the segment.",
    "6d92db2a": "The fastest four-door saloon in the world when it came out: Maserati invents the great sporting saloon.",
    "3ea030ed": "Front-wheel drive and Citroën hydropneumatic suspension. The oil crisis killed it: thirteen units.",
    "c0122950": "Designed by Giugiaro, and official car of the President of the Italian Republic.",
    "28c4deb1": "The 2.0 twin-turbo V6 existed to get around the Italian tax on engines of more than two litres.",
    "a2b499ea": "Designed by Pininfarina, with a Ferrari-sourced V8.",
    "caff8dbb": "Bigger and longer: it now targets the S-Class and the 7 Series.",
    /* matra-530 */
    "e19716e2": "A rare mid-engined road car of the 60s, with a removable T-top and pop-up headlights. Named after a Matra missile.",
    "2217c3f5": "A two-panel targa roof and pop-up headlights, on a mid-engined sports car sold for the price of a saloon.",
    "7eb1306a": "A redesigned front end and simplified equipment. 9,609 units in total, all left-hand drive.",
    /* matra-bagheera */
    "fe4c3fa4": "A French curiosity: three seats abreast, a mid-mounted engine, a polyester body. The Courrèges is a special edition with a very 70s futuristic look.",
    "5912d09f": "Three seats abreast, polyester body. The Courrèges special edition dates from this first series.",
    "07d22ee0": "Facelift. Built in Romorantin, like all Matras.",
    /* matra-rancho */
    "44c0f67d": "A spiritual ancestor of the crossover: the look of a rugged 4x4… but only two-wheel drive. A plastic rear body on a Simca 1100 pick-up base.",
    "29ad3c1f": "Two-wheel drive only, on the basis of the Simca 1100. Offered as the Grand Raid. A little under 56,700 units.",
    /* mazda-cosmo */
    "7dfc501f": "One of the very first production cars with a Wankel rotary engine. Mazda's technology showcase, hand-built in a very small series. Extremely rare today.",
    "68bd71b6": "The first production car with a twin-rotor rotary engine. Hand-assembled, about one a day. 343 units.",
    "afd38430": "A longer wheelbase, a five-speed gearbox. 833 units.",
    /* mazda-rx3 */
    "892dcb18": "A light rotary sports car, formidable in racing: it ended the winning streak of the Nissan Skyline GT-Rs in Japan in the 70s.",
    "00094a3c": "A rotary-engined saloon, coupé and estate. In Japan, the Savanna ended the racing winning streak of the Nissan Skyline GT-Rs.",
    /* mercedes-slr */
    "dff6d640": "The fruit of the Mercedes-McLaren collaboration in the midst of their shared F1 era. Gullwing doors, a very long Silver Arrow-style nose, side exhausts. Carbon-ceramic brakes.",
    "cc555434": "Wing-like doors, side exhausts.",
    "0d55e3a4": "Named after Stirling Moss's starting number in the 1955 Mille Miglia.",
    "1bca64ac": "A three-layer soft top.",
    "298ada87": "A speedster with no windscreen or roof, 75 units. 2,157 SLRs in total.",
    /* mercedes-amg-gtbs */
    "c0f0dbf6": "The first AMG V8 with a flat-plane crankshaft, to rev higher. A massive adjustable rear wing. It held the Nürburgring lap record for a production car.",
    "12d2c679": "Nürburgring record for a production car in 2020.",
    /* honda-nsx-nc1 */
    "97f64e23": "The second NSX: a hybrid with three electric motors, two of them at the front for torque vectoring. Hand-built in a dedicated factory in Ohio.",
    "52c731fd": "Two electric motors at the front, one at the rear. Combined power, 573 hp in the United States.",
    "09ac8484": "350 units to close production, at the end of 2022.",
    /* honda-integra-type-r */
    "91bbddfb": "Often cited by the specialist press as the best front-wheel-drive car of all time. A VTEC engine screaming up to 8,400 rpm, a limited-slip differential, drastic weight saving. Figures for the Japanese DC2; 190 PS in Europe. The DC5 has its own entry.",
    "fb339947": "Hand-polished cylinder head, balanced crankshaft. Often cited as the best front-wheel-drive car ever produced.",
    "16ac8f84": "Brembo brakes, Recaro seats.",
    "8a14514f": "European version without limited-slip differential or Brembos.",
    /* lotus-emira */
    "6531ba32": "The last 100% combustion-engined Lotus: a farewell to the combustion engine before going all-electric. The V6 is the supercharged Toyota unit, the 4-cylinder comes from AMG.",
    "43310cae": "Manual or automatic gearbox. The last combustion-engined Lotus.",
    "b039d036": "The engine of the Mercedes-AMG A 45 S, with a dual-clutch gearbox.",
    /* lotus-europa */
    "444db1bf": "One of the first mid-engined production road cars. Faithful to Colin Chapman's motto: extreme lightness. The thick rear pillar gives it… unusual visibility.",
    "25b105f6": "A Renault 16 engine turned around and mounted in the middle. At first reserved for export to Europe, hence the name.",
    "3d01c114": "Finally sold in the United Kingdom and the United States.",
    "68e62829": "The Elan's engine replaces the Renault unit. About 9,200 Europas in total.",
    /* mclaren-artura */
    "66b9dc28": "The first production McLaren with a plug-in hybrid V6, on an all-new carbon architecture. It can drive a few kilometres in pure electric mode, silently.",
    "c41e5e9c": "A new carbon architecture, an electric motor in the gearbox. Combined power.",
    "a98ca2fa": "Twenty more horsepower, also offered to the first customers via an update.",
    /* audi-a5 */
    "789c4035": "The original A5 coupé, designed by Walter de'Silva, is regularly cited by its own designers as one of the most beautiful modern Audis.",
    "6051d20f": "Audi's first mid-size coupé since the Audi Coupé of the 90s. Designed by Walter de Silva. The S5 and RS5 have their own entry.",
    "8d93fe40": "Coupé, convertible and five-door Sportback.",
    "eede0262": "The A5 name replaces that of the A4: it now also designates the saloon and the estate.",
    /* bentley-bentayga */
    "12f3c052": "Bentley's first SUV. At its launch, the W12 version was the fastest production SUV in the world. An optional self-winding Breitling dashboard clock costing more than €150,000.",
    "f67a6e87": "Bentley's first SUV.",
    "8acb0a71": "Replaces the Speed W12, withdrawn along with the engine in 2024.",
    /* bentley-flying-spur */
    "105008ce": "The range's saloon, derived from the Continental. The W12 6.0 is in fact two V6s merged at a narrow angle, an architecture unique to the Volkswagen group.",
    "b07f3d07": "The saloon version of the Continental GT, based on the Volkswagen Phaeton.",
    "05dca83e": "The Continental name disappears from the saloon.",
    "ba6eced2": "Rear-wheel steering. The 782 PS Speed hybrid is the most powerful Flying Spur ever built.",
    /* bentley-mulsanne */
    "57fc48bc": "Named after the straight at the Le Mans 24 Hours. Its 6¾-litre V8 descends from an engine of 1959, kept alive and modernised for more than 60 years.",
    "08607501": "An engine whose lineage goes back to 1959.",
    "f1ba56be": "1,100 Nm.",
    "aa56833f": "30 units for the engine's sixtieth anniversary, which retires along with the car.",
    /* bugatti-tourbillon */
    "11e206d9": "The Chiron's replacement. A naturally aspirated 8.3 L V16 by Cosworth, supported by three electric motors. A dashboard made of genuine mechanical watchmaking, built by Swiss master watchmakers.",
    "df04c67d": "Succeeds the Chiron. Combined power. 250 units.",
    /* chevrolet-corvette-c1 */
    "e65785d2": "The very first Corvette. The first mass-produced American car with a glass-fibre body. The V8 arrived in 1955 and sealed the legend.",
    "f65a8d40": "A glass-fibre body, and only 300 units in the first year, all white.",
    "6450ab95": "The arrival of the small-block V8 saved the Corvette. In 1957, the fuel-injected 283 claimed one horsepower per cubic inch.",
    /* detomaso-mangusta */
    "9f12185f": "“Mongoose” in Italian: the animal that kills the cobra, an allusion to De Tomaso's split with Carroll Shelby. A spectacular two-piece glazed engine cover. Designed by Giugiaro.",
    "6d73c8ee": "Body by Giugiaro at Ghia, a two-piece “butterfly” engine cover. About 150 units for Europe, the rest for the United States: 401 in total.",
    /* delahaye-135 */
    "9a8f407f": "The pinnacle of pre-war French automotive elegance. Bodied by Figoni & Falaschi, Chapron or Saoutchik, each example is unique. Figures for the 135 M road car with three carburettors (137 PS, 235 Nm, 1,557 kg): the power remains approximate because it varied from 95 to 145 PS depending on the year and the carburation. It was the 135 Compétition Spéciale, lightened and raised to 160 PS, that won at Le Mans in 1938.",
    "771e12aa": "A low chassis and an engine derived from a truck engine, made sporty by three carburettors.",
    "4dc5f3f9": "The most widespread road version, bodied by Figoni, Chapron or Saoutchik.",
    "369a1a5f": "The top of the range before and after the war. Period power figures vary with carburation and are not used here.",
    /* ferrari-400 */
    "6e49f849": "The first Ferrari to offer an automatic gearbox (a three-speed General Motors unit). A large four-seat GT long unloved, now rediscovered.",
    "b2555b9c": "The first Ferrari offered with an automatic gearbox, borrowed from General Motors.",
    "a088a22b": "Bosch injection costs power in the name of emissions standards. 1,305 units.",
    "e4ff6b6b": "The first ABS on a Ferrari. 576 units.",
    /* ferrari-ff */
    "eeb5d4ec": "The first all-wheel-drive Ferrari, via a patented system with two separate gearboxes. A shooting brake body, four real seats.",
    "52713812": "The first four-wheel-drive Ferrari, via a second gearbox driving the front wheels.",
    "f8e07c36": "Four-wheel steering.",
    "6b4b6807": "V8 version, without all-wheel drive.",
    /* ferrari-purosangue */
    "287761de": "Ferrari's first “SUV” — which the brand refuses to call one. Rear-hinged rear doors. A naturally aspirated V12 against the tide of the downsizing era.",
    "380b5e60": "Four doors, the rear ones rear-hinged. All-wheel drive inherited from the FF.",
    /* iso-grifo */
    "9a64e9e6": "An Italian GT with an American V8 engine: Bertone's refinement (Giugiaro design) with the reliability and power of a Corvette big-block. The 7-litre exceeded 280 km/h.",
    "8bca27dc": "Designed by Giugiaro at Bertone, Corvette mechanicals: the alliance of Italian style and the American V8.",
    "637f2a44": "The bonnet gains a bulge to house the big V8.",
    "ce521bbe": "GM stops supplying Iso: Ford takes over. 412 Grifos in total before the brand went bankrupt.",
    /* alfa-33-stradale-og */
    "6df7c19a": "Derived from the Tipo 33 racing barchetta. Only 18 road examples, designed by Franco Scaglione. One of the most beautiful cars ever built, and one of the most expensive at auction.",
    "aee682c0": "V8 screaming up to 10,000 rpm",
    "bfc10eea": "The Tipo 33 race car adapted for the road, designed by Franco Scaglione. Butterfly doors and an aluminium body. 18 units, several of which became concept cars.",
    /* alfa-montreal */
    "58b528b1": "Unveiled at Expo 67 in Montreal, hence its name. Its 2.6 V8 is derived from that of the Tipo 33 racing car. The movable louvres over the headlights are its signature.",
    "e49f41b9": "Born of a Bertone concept for the Montreal World's Fair of 1967. The V8 derives from that of the Tipo 33 race car. 3,925 units.",
    /* alfa-sz */
    "ec582eba": "Nicknamed “the Monster” for its radically angular style, designed by Zagato on computer. A body made of Modar composite. Exceptional handling despite its looks.",
    "0207542a": "Nicknamed “Il Mostro”, the monster. A composite body assembled by Zagato, designed by Centro Stile Alfa Romeo and Fiat. 1,036 coupés; the RZ roadster followed in 1992-1993, with 278 units.",
    /* alfa-duetto */
    "3ab4c8e3": "Immortalised by the film “The Graduate” with Dustin Hoffman in 1967. Its “round” tail (osso di seppia) is the most sought after. Produced for nearly 30 years.",
    "5fe7ac8e": "The last design supervised by Battista Pininfarina. Made famous by Dustin Hoffman in The Graduate.",
    "712193e1": "A cut-off Kamm tail, more aerodynamic and roomier.",
    "0ffca852": "Spoiler and rubber bumpers, for the American market.",
    "5677b434": "A return to clean lines. Twenty-seven years on sale for the same body.",
    /* aston-db7 */
    "4863fa63": "The DB7 saved Aston Martin from bankruptcy: more were produced than all previous Astons combined. The Vantage introduced the 6.0 V12. Designed by Ian Callum.",
    "437fe643": "Coupé then Volante. A platform derived from the Jaguar XJS.",
    "10589b78": "Aston Martin's first production V12.",
    "b969b507": "The final, more powerful evolution. A Zagato series of 99 units accompanies it. 7,000 DB7s in total, more than all previous Astons combined.",
    /* aston-dbs */
    "ab480fa8": "Takes up the name of James Bond's DBS (“Casino Royale”, 2006), whose barrel roll remains a certified stunt record. 900 Nm from 1,800 rpm. Dry weight claimed by Aston Martin, hence the approximation.",
    "d95993ee": "900 Nm from 1,800 rpm. Coupé and Volante.",
    "977758e0": "The most powerful DBS, 499 units, coupé and Volante combined.",
    /* aston-vanquish */
    "fddfec02": "The first Vanquish (2001) is James Bond's Aston in “Die Another Day”. An aluminium and carbon-fibre chassis, a major advance for the brand.",
    "a7512f23": "An automated manual gearbox with paddles and an aluminium and carbon structure. James Bond's car in Die Another Day.",
    "5c6e5dac": "An all-carbon-fibre body.",
    "4cbcbf81": "The most powerful flagship in the brand's history when it came out.",
    /* aston-one77 */
    "bb65a8d1": "77 units, as its name indicates. The biggest naturally aspirated V12 ever fitted to a road car (7.3 L). A carbon monocoque, a hand-formed aluminium body.",
    "bd9be678": "A carbon monocoque chassis. 77 units.",
    /* austin-healey-3000 */
    "6403ec7d": "Nicknamed “the Big Healey”. Formidable in rallying in the 60s despite almost non-existent ground clearance. An icon of the muscular British roadster.",
    "185a28ed": "Front disc brakes as standard.",
    "9c1e9807": "The BJ7 convertible of 1962 finally gets wind-up windows.",
    "f67e37d2": "The most powerful and luxurious of the “Big Healeys”.",
    /* bmw-850csi */
    "4e273db6": "The E31 was the first production car in the world with a V12 mated to a six-speed manual gearbox. Frameless doors and pop-up headlights. The CSi is the sports version sharpened by BMW M.",
    "36e79f97": "The 850i's V12 increased to 5.6 litres by BMW M. 1,510 units.",
    /* bmw-m8 */
    "0939d962": "The top of the BMW range. Derived from the M8 GTE that raced at Le Mans. A selectable 2WD mode turns all-wheel drive into pure rear-wheel drive.",
    "462b2738": "Convertible, coupé and four-door Gran Coupé.",
    "c29d4509": "The same bodies, a more powerful engine.",
    /* bentley-blower */
    "b1148640": "The supercharger mounted in front of the grille is its signature. Against the advice of W.O. Bentley himself, who hated forced induction. An icon of the Le Mans 24 Hours, now reissued identically. The 240 PS are those of the racing configuration at 4,200 rpm; the road-going Blowers produced 175.",
    "8573c1cc": "Four race cars entered by Sir Tim Birkin, against the advice of W.O. Bentley, who was hostile to forced induction.",
    "d6463c78": "Fifty road examples, required for homologation at Le Mans.",
    "64fb4686": "Twelve new examples built by Bentley Mulliner from the original drawings and jigs, modelled on Birkin's team car.",
    /* audi-s1-e2 */
    "68f7b18e": "Power officially “not disclosed” by Audi. 500 PS is the common estimate.",
    "69f0eaa3": "turbocharged five-cylinder, characteristic off-beat",
    "2e46c489": "Audi never disclosed the real power. Outsized wings at the front as well as the rear.",
    "168d1e91": "Walter Röhrl's victory at Pikes Peak in 1987, on a road still unpaved.",
    /* audi-quattro */
    "98f22d59": "It made all-wheel drive compulsory in rallying.",
    "0c157f64": "turbocharged five-cylinder",
    "ea69bea5": "The “Ur-quattro”: permanent all-wheel drive and a turbo on a production coupé, the recipe that turned rallying upside down.",
    "20072072": "Displacement increased to 2.2 litres, same power.",
    "445a3eca": "A four-valves-per-cylinder head for the final year. 11,452 quattros in total.",
    "eedfecca": "Wheelbase shortened by 32 cm for Group B, a Kevlar and aluminium body. 214 homologation units. The rally S1 E2 has its own entry.",
    /* audi-r8-v12-tdi */
    "d23f3050": "The only V12 diesel ever installed in a sports car: the engine derived from the R10 TDI, four-time winner at Le Mans, transplanted into the chassis of an R8. Its 1,000 Nm required a specific transmission, and its cooling a NACA duct in the roof. Project stopped in 2009: the engine, too long, would have required a redesign of the entire rear structure.",
    "371f69a6": "The V12 diesel of the Le Mans-winning R10 prototype, transplanted into the chassis of a production R8. Two running examples shown in Detroit and then in Geneva in 2008. The project was stopped: the engine, too long, required a complete redesign of the rear structure, and the crisis of 2008 finished the case off.",
    /* peugeot-205-t16 */
    "7e279530": "A handful of units built for racing, and two consecutive world doubles: Timo Salonen champion in 1985, Juha Kankkunen in 1986, with the manufacturers' title both times. Beneath a city-car body hide a transverse mid-mounted engine and four-wheel drive — the silhouette of a 205 placed on a real race car. The peak of Group B, a discipline banned at the end of 1986.",
    "1f1e866b": "high-pitched turbocharged four-cylinder",
    "f936c062": "World title in 1985 with Timo Salonen.",
    "3fb0f938": "A giant biplane wing. A second title in 1986 with Juha Kankkunen, before Group B was banned.",
    "36c7aebc": "Wins in the Paris-Dakar in 1987 and 1988, then at Pikes Peak in 1988 with Ari Vatanen.",
    /* lancia-delta-s4 */
    "2462fa8e": "Combined forced induction: a positive-displacement supercharger at low revs, a turbo beyond. Extremely rare.",
    "4da9d5a3": "twin forced induction, revving without a dip",
    "8334c6ca": "Combined forced induction: the supercharger works at low revs, the turbo takes over. No lag at all, at a time when that was the major flaw.",
    /* lancia-037 */
    "e881c567": "The last rear-wheel-drive car to win the World Rally Championship (1983).",
    "289bf724": "positive-displacement supercharger, continuous whine",
    "940c8438": "A homologation series for Group B: 207 units, Pininfarina body, Dallara chassis. Derived from the Beta Montecarlo.",
    "773322e1": "Manufacturers' title in 1983 against the Audi quattros: the last rear-wheel-drive world rally champion.",
    /* ford-rs200 */
    "df395424": "Group B rally version. About 444 bhp in rally configuration; the homologation road car had 250 PS.",
    "35a6207e": "A composite body designed by Ghia. The programme stopped after the accident in Portugal in 1986.",
    /* mg-metro-6r4 */
    "e7189765": "The only naturally aspirated Group B car. Its V6 gave birth to the engine of the Jaguar XJ220. Figures for the rally 6R4 International (410 bhp, 1,030 kg); the road-going Clubman had 250 PS.",
    "435a231f": "naturally aspirated V6 — the exception of Group B",
    "f362fc28": "The only naturally aspirated Group B car: instant response, but less peak power. Its V6 later gave birth to the engine of the Jaguar XJ220.",
    /* renault-5-turbo */
    "486043ae": "An R5 turned into a wild beast: a mid-rear engine in place of the rear bench, enormous wings. Born for Group B rallying, it won the 1981 Monte Carlo. An absolute icon of the madness of the 80s.",
    "e1c7573f": "An R5 whose rear bench makes way for the engine, to homologate the Group 4 rally car. Aluminium panels.",
    "74b45f42": "The same performance, more steel parts and an R5 Alpine interior to bring the price down. About 5,000 R5 Turbos in total.",
    /* lancia-stratos */
    "6628e2f7": "492 units, the minimum required to homologate the first car designed from the outset for rallying — rather than adapted from a saloon. Its V6 is borrowed from the Ferrari Dino, its wedge shape from Bertone, and its ultra-short wheelbase gives it handling as lively as it is feared. Three consecutive manufacturers' world titles: 1974, 1975, 1976.",
    "5ebc151f": "Dino V6",
    "c34701e1": "Designed from the outset for rallying, on a very short wheelbase. About 492 road examples to homologate the car that won three world championships in a row, from 1974 to 1976.",
    /* lancia-delta */
    "38722948": "Six consecutive world rally titles (1987-1992), an all-time record for a manufacturer. The most successful rally car in the history of the discipline. The Evoluzione is the holy grail.",
    "8ee1fc6b": "The road-going Delta, from which the legendary Integrale derives, six-time world rally champion.",
    "000ee36e": "The starting point: it won the World Rally Championship as early as 1987.",
    "ecaf38eb": "Flared wings, wider tracks.",
    "87fad1b0": "A bulge on the bonnet to house the 16-valve cylinder head.",
    "77f0727b": "Even wider wings, adjustable spoiler. The definitive silhouette.",
    "52f75bb5": "The Blu Lagos, Giallo Ginestra and Dealers Collection special editions: the most valuable today.",
    /* ford-escort-cosworth */
    "b00d8908": "Its biplane wing, reluctantly approved by the marketing department, has gone down in 90s legend. Designed for rallying around the Cosworth YB engine and permanent all-wheel drive, it remains one of Ford's most desirable youngtimers.",
    "b766863a": "Beneath the Escort body hides a shortened Sierra Cosworth 4x4 chassis.",
    "a9d90393": "A smaller turbo: less lag, more usable on the road. 7,145 units in total.",
    /* subaru-22b */
    "f8c0e401": "280 PS claimed: the ceiling of the agreement between Japanese manufacturers. The real figure was higher.",
    "879f312a": "flat-4 with unequal-length headers — the Subaru burble",
    "dc34b6e1": "A widened coupé in homage to the Impreza WRC of 1997, for Subaru's 40th anniversary and its third consecutive manufacturers' title. 400 units for Japan, sold in a few days, and a handful for export: 424 in total.",
    /* porsche-959 */
    "02c7d979": "Sequential turbos and controlled all-wheel drive: twenty years ahead of its time.",
    "bb686f30": "Controlled all-wheel drive, height-adjustable suspension, tyres with pressure sensors: a rolling laboratory, winner of the 1986 Paris-Dakar.",
    "940552d3": "Lightened by about a hundred kilos. Eight extra examples assembled in 1992-1993 from spare parts.",
    /* porsche-911-gt1 */
    "386ac1be": "Road homologation of a Le Mans car. Mid engine, not rear.",
    "14ae45ed": "A single road example to homologate the race car.",
    "55fb7307": "About twenty units, 996 dashboard.",
    "822faa57": "One road example. The racing version won the 1998 Le Mans 24 Hours.",
    /* porsche-carrera-gt */
    "6f045c22": "Ceramic clutch, carbon chassis, no electronic stability aids.",
    "e990463c": "naturally aspirated V10 from the Le Mans programme",
    "ff0110f5": "An engine born of an abandoned Le Mans project, ceramic clutch, manual gearbox. 1,270 units.",
    /* porsche-911-gt3rs */
    "18e1f086": "Active aerodynamics. More aerodynamic downforce than some race cars.",
    "aa4395c4": "naturally aspirated flat-6 at 9,000 rpm",
    "5d858b5b": "Carbon bonnet and wing, polycarbonate rear window. Built to homologate the GT3 RSR.",
    "fe9d6c83": "The orange or green livery with black lettering makes it the most recognisable. The RS 4.0 of 2011 has its own entry.",
    "8137b2ab": "Louvres on the front wings, inspired by the 918 Spyder, to extract air from the wheel arches.",
    "ea2bd2df": "An active wing with DRS, a claimed 860 kg of downforce at 285 km/h.",
    "bf2a5195": "Carbon appendages, track suspension. 6 min 54.340 s at the Nürburgring with Kévin Estre in 2021.",
    "6f1896aa": "More than 1,000 kg of downforce at 285 km/h, a two-element DRS wing and “aerodisc” covered wheels.",
    /* porsche-cayman-gt4 */
    "0f5f1b11": "The naturally aspirated 4.0 flat-six of the 911 GT3 and the GT3 Cup, this time mid-mounted, and let loose up to 9,000 rpm. The air intakes cut just behind the side windows feed the engine a few centimetres from the occupants' ears: the intake becomes the main instrument. More than 23 seconds faster than the GT4 around the Nürburgring.",
    "25cc9c08": "intake located behind the driver's ears",
    "fc951948": "The first GT4: 911 GT3 brakes and suspension, manual gearbox only.",
    "7e8d33a6": "A rear diffuser taken from the 911 RSR.",
    "93a4a008": "Intakes behind the driver's ears. 9,000 rpm.",
    /* ruf-ctr */
    "74717b01": "The fastest production car in the world in 1987. RUF is a manufacturer, not a tuner.",
    "e4e8504d": "342 km/h: the fastest production car in the world in 1987, ahead of the Testarossa and the Countach. 29 units.",
    "31b7dd39": "A carbon monocoque designed by RUF: no longer a modified Porsche, but an entirely in-house car.",
    /* ferrari-250-gto */
    "2c501d98": "Thirty-six units. The most expensive car in the world at auction.",
    "a9352e31": "Colombo V12, six Weber carburettors",
    "1bed7a31": "Homologated as a GT by making the FIA believe it was merely an evolution of the 250 GT SWB. Three consecutive world GT titles. 33 units.",
    "017da788": "A body inspired by the 250 LM: three units, and four Series I cars rebodied. 36 250 GTOs in total, the most expensive cars ever sold at auction.",
    /* ferrari-f40 */
    "e441e2de": "The last Ferrari approved by Enzo Ferrari. No assistance at all: no ABS, no power steering.",
    "a678da07": "twin-turbo V8, wastegate chatter",
    "4c1ff457": "The last Ferrari approved by Enzo Ferrari, for the brand's 40th anniversary. The first production car to exceed 320 km/h, with no power steering, no ABS, and sliding plastic windows.",
    "30bda95f": "Racing versions. 1,311 F40s in total, all versions combined.",
    /* ferrari-f50 */
    "59581ed3": "An engine bolted directly to the carbon chassis: no rubber mounts, every vibration comes through.",
    "08caae30": "V12 derived from the Formula 1 car of 1990",
    "90ff2de4": "349 units. The V12 is bolted directly to the carbon chassis, as on a single-seater — vibrations included.",
    /* ferrari-enzo */
    "db415ae4": "399 units planned, all allocated by invitation from Maranello. A 400th was built and given to John Paul II, then auctioned for the victims of the 2004 tsunami. A carbon tub, an F1 paddle-shift gearbox and ceramic brakes: Formula 1 transposed to the road, without the slightest concession to comfort.",
    "a57815df": "naturally aspirated V12",
    "3e535692": "399 units by invitation, and a 400th given to the Vatican. The basis of the Maserati MC12 and the FXX.",
    /* lambo-miura */
    "d2232936": "The first mid-engined supercar in history, unveiled in 1966 when Ferrari was still refusing to build one. Its V12, mounted transversely behind the driver, is the birth certificate of the genre. Figures for the original P400 (350 PS, published torque 38.5 mkg, dry weight); it previously carried those of the P400 SV.",
    "0fccda03": "transverse V12, audible timing chain",
    "9f85a412": "Chassis designed by Gian Paolo Dallara, body by Marcello Gandini at Bertone: the first mid-engined production supercar.",
    "e80cc6da": "338 units.",
    "8c0cccf0": "150 units. Wider rear tracks, and the “eyelashes” around the headlights disappear.",
    /* lambo-countach */
    "db069b47": "The first production Countach, designed by Marcello Gandini at Bertone. Nicknamed “periscopio” for the channel cut into the roof, which led to a central rear-view mirror — rear visibility being almost non-existent. The purest of the line: no wheel-arch extensions, no wing, the raw wedge silhouette.",
    "f231f1ac": "150 units. The recessed roof houses a periscope mirror: without it, you cannot see anything behind.",
    "b5827648": "Flared wings and an optional wing: the poster Countach.",
    "2cc0239d": "323 units. The 5000 Quattrovalvole that succeeded it has its own entry.",
    "08c5eba8": "650 units, restyled by a young Horacio Pagani: the most-produced Countach.",
    /* mclaren-f1 */
    "38a2493b": "Three seats, driver in the centre. The engine bay lined with gold to dissipate heat.",
    "0a9f7e75": "naturally aspirated BMW V12",
    "d9e10dc1": "A central driving position, an engine bay lined with gold leaf. 386 km/h in 1998, the record for the fastest production car for seven years. 64 road examples.",
    "887c1c90": "Five units, in homage to the five F1 GTRs that finished at Le Mans in 1995, which McLaren won.",
    "d3d86c80": "Three units with a lengthened body, built to homologate the “longtail” GTR. 106 McLaren F1s in total, racing cars included.",
    /* jaguar-xj220 */
    "ec194c55": "Announced with a V12 and all-wheel drive, produced with a twin-turbo V6 and rear-wheel drive. Lawsuits followed. 542 bhp claimed (British standard), i.e. 550 PS.",
    "73d6d35c": "Presented with a V12 and four-wheel drive, delivered with a twin-turbo V6 and rear-wheel drive: customers took Jaguar to court. An aluminium honeycomb chassis, 349 km/h, the fastest production car in the world in 1992.",
    /* bugatti-eb110 */
    "e64a6ec2": "Four turbos, sixty valves, carbon chassis. Bugatti of the Campogalliano era. Figures for the EB110 GT (560 PS, 611 Nm); it previously carried those of the Super Sport (611 PS).",
    "9c1bc9b2": "Romano Artioli's Bugatti, built in the new Campogalliano factory, near Modena. Sixty valves, four turbos and four-wheel drive, on a carbon chassis.",
    "a8a9293f": "A lighter and more powerful version. 139 EB110s in total before the bankruptcy of 1995.",
    /* bugatti-chiron */
    "ce4db351": "Sequential turbos in pairs to eliminate lag. The cooling system circulates 800 litres of water per minute at full load. Since replaced by the Tourbillon.",
    "2f73fc75": "Sequential turbos in pairs. The cooling system circulates 800 litres of water per minute at full load.",
    "4734958b": "490.484 km/h in 2019 at Ehra-Lessien: the first car to exceed 300 mph.",
    "7512f55f": "Shorter ratios, 50 kg less, a fixed wing. Geared towards agility rather than top speed.",
    /* lexus-lfa */
    "265d7c6f": "500 units, a decade of development. Its V10 revs so fast that an analogue rev counter could not keep up: a digital display was needed. Its exhaust was tuned by Yamaha like a musical instrument.",
    "5a55d35a": "A carbon-fibre-reinforced polymer tub, a digital rev counter dictated by how fast the engine revs. 500 units.",
    "3e1c6a4c": "Fixed wing, track suspension, gear changes in 0.15 s. 50 of the 500 LFAs.",
    /* honda-nsx-na1 */
    "716154e4": "Ayrton Senna took part in fine-tuning its chassis at the Suzuka circuit. The first supercar usable every day, reliable and free of whims, which forced Ferrari back to the drawing board. An all-aluminium body, a world first.",
    "c7e0c6a3": "An all-aluminium chassis, a world first in mass production. Developed with the help of Ayrton Senna.",
    "4b3feeb0": "Lightened by 120 kg, hand-balanced engine. 483 units.",
    "f3c900e6": "A 6-speed gearbox and a reinforced clutch.",
    "9afce426": "140 kg less, revised aero. 140 units. One of the most valuable Japanese cars.",
    /* mazda-rx7 */
    "3a76d313": "A twin-rotor Wankel rotary engine, boosted by two sequential turbos: the second takes over at mid-range. The compact engine, set back behind the front axle, gives an almost perfect weight distribution. Power rose to 280 PS at the end of its career in Japan (the voluntary ceiling of Japanese manufacturers at the time).",
    "6a1e0fd7": "The first application of sequential turbocharging on a rotary. About 1,250 kg.",
    "239468d9": "Larger brakes, Bilstein suspension on the RS.",
    "5c28a0e8": "The Spirit R, 1,500 units, closed the line in 2002. The most valuable FD.",
    /* toyota-gr-yaris */
    "3fb30646": "Designed first for rallying, then homologated for the road (the reverse of the usual logic). Carbon roof, three doors, all-wheel drive: a mini production WRC car.",
    "375171ba": "The most powerful turbocharged three-cylinder on the market when it came out. Carbon roof, aluminium doors and tailgate.",
    "8c144c4a": "Dampers and BBS forged wheels.",
    "d4bb0f07": "A lowered driving position and an automatic gearbox developed for rallying.",
    /* audi-rs2 */
    "6601a752": "The estate that launched the RS line, developed with Porsche and assembled in Zuffenhausen: brakes, wheels and even the mirrors come from the 911 Turbo. A turbocharged five-cylinder and quattro drive for Audi's first super-estate, now highly valued.",
    "01aa6358": "Assembled by Porsche in Zuffenhausen. 2,891 units.",
    /* alpine-a110-og */
    "56f0b6d4": "World rally champion in 1973. A polyester shell on a central backbone.",
    "9386686c": "Queen of rallying: manufacturers' world champion in 1973. A polyester shell on a backbone chassis.",
    /* alpine-a110 */
    "c093f531": "Aluminium structure. Low weight as the main specification.",
    "67235e43": "Aluminium structure, a little over a tonne.",
    "890d06e2": "Firmer chassis; 300 PS from 2022, like the A110 GT.",
    "83d5a50a": "Lightened, with track aerodynamics. The R Ultime reaches 345 PS on 102-octane fuel.",
    /* renault-clio-williams */
    "a2856b04": "Wider tracks, reinforced wishbones, short-ratio gearbox.",
    "a2c39be6": "Wider tracks, lowered chassis. The affordable sports car of the 90s.",
    "7220b59e": "Even wider tracks, reinforced wishbones, short-ratio gearbox. Three series, about 12,100 units in total.",
    /* renault-clio-v6 */
    "45fefa50": "A mid-mounted engine in a city car. Two seats, zero boot space.",
    "d238927e": "Two seats, zero boot space. Assembled by TWR in the United Kingdom.",
    "eceebd52": "Revised chassis, assembled by Renault Sport in Dieppe.",
    /* peugeot-205-gti */
    "d682905b": "A trailing-arm rear axle, known for its lift-off oversteer.",
    "c65f7708": "Disc brakes at the front only.",
    "a3442c40": "Revised cylinder head, same displacement.",
    "97783eac": "Four disc brakes. The benchmark version; power dropped once a catalytic converter was fitted.",
    "6fab9fe0": "4-disc brakes, specific rear axle — considered by many to be the best GTI ever produced.",
    "5cd3378e": "The first GTI, the one that launched the legend — disc brakes at the front only.",
    /* citroen-sm */
    "a7c16fdc": "Maserati V6, hydropneumatic suspension, self-centring powered steering.",
    "cdf83f30": "The DS turned grand tourer, with a V6 designed by Maserati, then owned by Citroën. DIRAVI self-centring powered steering and directional headlights.",
    "ce09cc3d": "Automatic gearbox only. 12,920 SMs in total, killed by the oil crisis and Citroën's bankruptcy.",
    /* venturi-400gt */
    "e810713e": "The first French road car with carbon brakes.",
    "a19739d4": "The road version of the 400 Trophy one-make race car. Carbon brakes.",
    /* alfa-giulia-gtam */
    "bbe8a894": "100 kg lighter than the Quadrifoglio. Carbon and titanium.",
    "151bc4e2": "Lightened by 100 kg compared with the Quadrifoglio. The GTAm has only two seats. 500 units, GTA and GTAm combined.",
    /* lotus-elise */
    "b5102089": "A chassis of bonded aluminium extrusions. Seven hundred and twenty-five kilos.",
    "5aa76266": "725 kg. A chassis of bonded aluminium extrusions, a world first.",
    "291ce4cf": "The VVC variable valve timing of the Rover engine boosts power without a turbo.",
    "e8d12202": "The switch to Toyota engines: a clear gain in reliability, a loss of character according to purists.",
    "6a34ae44": "A supercharger added to the Toyota engine: the ideal power/reliability compromise of the S2.",
    "6b94f339": "The final generation, produced until 2021 before Lotus went electric.",
    "b64140e6": "The Sprint 220 drops below 800 kg.",
    /* caterham-seven */
    "a4560c3a": "The best power-to-weight ratio of this batch. No doors, no roof, no driver aids.",
    "3327f9be": "Still derived from the original Lotus Seven of 1957. No electronic aids.",
    "4aadac57": "The supercharged 620R remains one of the production cars with the most extreme power-to-weight ratio on the market.",
    /* tvr-sagaris */
    "62a3958f": "No ABS, no traction control, no airbag. A deliberate decision by the manufacturer.",
    "f488430a": "No ABS, no traction control. 211 units, among the last TVRs from Blackpool.",
    /* detomaso-pantera */
    "32f2c554": "A mid-engined Italian berlinetta powered by a Ford 351 Cleveland V8 — of which De Tomaso kept a stock after its American production ended in 1974. The GT5 can be recognised by its bonded and riveted glass-fibre wheel-arch extensions, its wing and its side skirts. Only a few hundred units, all GT5 series combined.",
    "a64ee492": "Ford Cleveland V8",
    "9f53d14d": "Lines by Tom Tjaarda at Ghia. Sold for a time through Lincoln-Mercury dealers in the United States.",
    /* saab-900turbo */
    "e2813d65": "A pioneer in making the turbo mainstream, a legacy of Saab's aeronautical background: a wraparound windscreen like an aircraft cockpit, an ignition switch on the floor. A cult car among architects and intellectuals. The brand disappeared in 2012.",
    "dd790655": "The APC system adapts boost pressure to fuel quality — a considerable advance in 1982.",
    "59569595": "A curved windscreen born of the brand's aeronautical culture.",
    "90d202ca": "The convertible, designed for the American market, saved the model at the end of its career.",
    /* volvo-850r */
    "f2cbe740": "The estate that transformed Volvo's image: entered in the British Touring Car Championship, it showed up on two wheels in the corners. A wolf disguised as a family car.",
    "11501054": "Cream Yellow or black, developed with Porsche. The family estate entered in the British Touring Car Championship.",
    "805b2f63": "Definitive version, firmer chassis.",
  };
  global.GMContenuEN = Object.freeze({ textes: Object.freeze(TEXTES), n: 3579 });
})(typeof window !== 'undefined' ? window : globalThis);
