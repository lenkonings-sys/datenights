"use client";
import { useState, useEffect, useRef } from "react";
import {
  Heart, X, Clock, MessageCircle, FileText, Camera, User, AlertTriangle,
  ChevronRight, ChevronLeft, ArrowLeft, Lock, CheckCircle, XCircle,
  HelpCircle, Trophy, Lightbulb, MoreVertical, Wifi, Battery, Maximize2, Minimize2,
} from "lucide-react";
import Navbar from "../../../components/navbar";

// ─── TYPES ───────────────────────────────────────────────────────────────────
interface Verdachte { id: string; naam: string; leeftijd: number; app: string; status: string; status_emoji: string; bio: string; interesses: string[]; fotos: string[]; }
interface ChatBericht { van: string; tekst: string; tijd: string; }
interface Aanwijzing { type: "chat"|"notitie"|"bonnetje"|"tijdlijn"|"foto"; titel: string; verdachte: string|null; belangrijk: boolean; foto?: string; inhoud: any; }
interface PuzzelOptie { id: string; label: string; foto?: string; }
interface DeelVraag { label: string; zoekwoorden: string[]; hint: string; uitleg: string; }
interface Puzzel { vraag: string; beschrijving: string; type: "koppel"|"meerkeuze"|"volgorde"|"eliminatie"|"open"; zoekwoorden?: string[][]; deelVragen?: DeelVraag[]; foto?: string; opties: PuzzelOptie[]; correctAntwoord: string[]|string; hints: string[]; uitleg: string; }
interface Ronde { nummer: number; titel: string; emoji: string; intro: string; outro: string; aanwijzingen: Aanwijzing[]; puzzel: Puzzel; }

// ─── DATA ────────────────────────────────────────────────────────────────────
const verdachten: Verdachte[] = [
  { id: "sanne", naam: "Sanne", leeftijd: 27, app: "Hinge", status: "3 dates gehad", status_emoji: "🟢", bio: "Fotografe met een zwak voor spontane avonturen. Zoekt iemand die net zo gek is als zij. Geen hookups 🙅‍♀️", interesses: ["fotografie", "wijn", "reizen", "vintage markten"], fotos: ["/spel/sanne-profiel.png","/spel/sanne-markt.png","/spel/sanne-wijn.png","/spel/sanne-park.png"] },
  { id: "mila", naam: "Mila", leeftijd: 26, app: "Tinder", status: "1 date, ghosted", status_emoji: "🔴", bio: "Advocate in opleiding. Overdag rechtbank, 's avonds rooftop bars. Swipe alleen rechts als je een goed gesprek kunt voeren.", interesses: ["recht", "cocktails", "podcasts", "hardlopen"], fotos: ["/spel/mila-profiel.png","/spel/mila-joggen.png","/spel/mila-cocktail.png","/spel/mila-boekwinkel.png"] },
  { id: "noor", naam: "Noor", leeftijd: 29, app: "Bumble", status: "2 dates, casual", status_emoji: "🟡", bio: "Freelance journaliste. Altijd op zoek naar het volgende verhaal. Koffie addict ☕ Geen sarcastische humor? Swipe links.", interesses: ["schrijven", "koffie", "documentaires", "yoga"], fotos: ["/spel/noor-profiel.png","/spel/noor-laptop.png","/spel/noor-event.png","/spel/noor-fiets.png"] },
  { id: "fleur", naam: "Fleur", leeftijd: 25, app: "Hinge", status: "Date gepland, nooit geweest", status_emoji: "📅", bio: "Studente psychologie. Gelooft in sterrenbeelden (sorry not sorry). Lange wandelingen en diepe gesprekken 🌙", interesses: ["psychologie", "astrologie", "wandelen", "true crime"], fotos: ["/spel/fleur-profiel.png","/spel/fleur-bos.png","/spel/fleur-thee.png","/spel/fleur-feest.png"] },
  { id: "roos", naam: "Roos", leeftijd: 30, app: "Tinder", status: "Ex, opnieuw gematcht", status_emoji: "💔", bio: "Barista bij dag, muzikant bij nacht. Eindelijk weer klaar om te daten. Tweede kansen bestaan ☕🎸", interesses: ["koffie", "gitaar", "concerten", "koken"], fotos: ["/spel/roos-profiel.png","/spel/roos-gitaar.png","/spel/roos-koken.png","/spel/roos-platen.png"] },
];

const rondes: Ronde[] = [
  {
    nummer: 1, titel: "De Chats", emoji: "💬",
    intro: "De rechercheur schuift Alex' telefoon over tafel. \"Drie dating apps. Vijf recente matches.\" Open de apps en lees de chatgeschiedenissen. Alex was een vlotte prater, maar ook een leugenaar. Zoek de tegenstrijdigheden.",
    outro: "Mila stuurde 47 berichten na een date. Iedereen zou denken: stalker. Maar lees ze nog eens. Dit zijn geen liefdesberichten. Dit zijn waarschuwingen.",
    aanwijzingen: [
      { type: "chat", titel: "Chat met Sanne (Hinge)", verdachte: "sanne", belangrijk: true, inhoud: { berichten: [
        { van: "Sanne", tekst: "Alex ik moet je iets vragen. Zijn wij exclusief?", tijd: "28 maart, 22:15" },
        { van: "Alex", tekst: "Natuurlijk schat. Alleen jij", tijd: "28 maart, 22:18" },
        { van: "Sanne", tekst: "Echt? Want een vriendin van me zag je op Tinder...", tijd: "28 maart, 22:20" },
        { van: "Alex", tekst: "Dat is een oud profiel! Vergeten te verwijderen.", tijd: "28 maart, 22:21" },
        { van: "Sanne", tekst: "ALEX. Ik zag je net in Cafe Zurich. Met een ander meisje. Je zei dat je ziek was.", tijd: "4 april, 21:45" },
        { van: "Sanne", tekst: "We moeten praten. Vanavond.", tijd: "5 april, 18:00" },
        { van: "Alex", tekst: "Sanne het is niet wat je denkt. Kan ik morgen uitleggen?", tijd: "5 april, 18:45" },
        { van: "Sanne", tekst: "Nee. Vanavond. Ik kom naar je toe.", tijd: "5 april, 19:00" },
      ]}},
      { type: "chat", titel: "Chat met Mila - 47 berichten (Tinder)", verdachte: "mila", belangrijk: true, foto: "/spel/date-rooftop.png", inhoud: { berichten: [
        { van: "Mila", tekst: "Hey, ik had een leuke avond! Zullen we nog eens afspreken?", tijd: "20 maart, 23:10" },
        { van: "Mila", tekst: "Oke je ghost me. Maar ik moet je iets vertellen.", tijd: "22 maart, 09:30" },
        { van: "Mila", tekst: "Ik weet wat je deed met je telefoon tijdens onze date.", tijd: "23 maart, 10:00" },
        { van: "Mila", tekst: "Die telefoon op de plank stond niet gewoon te laden he?", tijd: "23 maart, 10:02" },
        { van: "Mila", tekst: "Ik ben advocate Alex. Ik herken een camera-hoek als ik er een zie.", tijd: "23 maart, 10:05" },
        { van: "Mila", tekst: "Artikel 139f Wetboek van Strafrecht. Stiekem filmen. Tot 2 jaar cel.", tijd: "23 maart, 10:10" },
        { van: "Mila", tekst: "Je hebt 48 uur om alles te verwijderen.", tijd: "23 maart, 10:15" },
        { van: "Mila", tekst: "48 uur zijn voorbij. Ik ga je andere matches waarschuwen.", tijd: "25 maart, 10:22" },
        { van: "Alex", tekst: "Mila please. We kunnen praten.", tijd: "25 maart, 11:00" },
        { van: "Mila", tekst: "Te laat.", tijd: "25 maart, 11:01" },
      ]}},
      { type: "chat", titel: "Chat met Noor (Bumble)", verdachte: "noor", belangrijk: true, inhoud: { berichten: [
        { van: "Noor", tekst: "Hey! Jij bent ook journalist? Wat schrijf je?", tijd: "18 maart, 20:00" },
        { van: "Alex", tekst: "Freelance, vooral lifestyle en tech. Jij?", tijd: "18 maart, 20:15" },
        { van: "Noor", tekst: "Onderzoeksjournalistiek. Momenteel een stuk over dating cultuur", tijd: "18 maart, 20:20" },
        { van: "Noor", tekst: "Hoeveel vrouwen date je tegelijk? Eerlijk.", tijd: "1 april, 21:06" },
        { van: "Alex", tekst: "Wacht. Schrijf je over MIJ?", tijd: "1 april, 21:15" },
        { van: "Alex", tekst: "IK WIL NIET IN JE ARTIKEL. Dit is voorbij.", tijd: "1 april, 21:25" },
      ]}},
      { type: "chat", titel: "Chat met Fleur (Hinge)", verdachte: "fleur", belangrijk: false, inhoud: { berichten: [
        { van: "Fleur", tekst: "Hey! Zullen we vrijdag wandelen in het Vondelpark?", tijd: "2 april, 19:00" },
        { van: "Alex", tekst: "Klinkt perfect! Vrijdag 15:00?", tijd: "2 april, 19:25" },
        { van: "Fleur", tekst: "Waarom zijn sommige mensen niet eerlijk op dating apps?", tijd: "3 april, 14:36" },
        { van: "Alex", tekst: "Haha diep. Ik denk dat iedereen een beetje liegt op dating apps", tijd: "3 april, 14:40" },
        { van: "Fleur", tekst: "Een beetje liegen of een compleet ander leven verzinnen? Groot verschil", tijd: "3 april, 14:42" },
      ]}},
      { type: "chat", titel: "Chat met Roos (Tinder)", verdachte: "roos", belangrijk: true, inhoud: { berichten: [
        { van: "Alex", tekst: "Roos?!", tijd: "30 maart, 23:00" },
        { van: "Roos", tekst: "Haha ja. Surprise. Ik miste je.", tijd: "30 maart, 23:15" },
        { van: "Alex", tekst: "Ik ben klaar met het gedoe. Ik wil iets echts.", tijd: "30 maart, 23:25" },
        { van: "Roos", tekst: "Dat zei je 2 jaar geleden ook Alex.", tijd: "30 maart, 23:26" },
        { van: "Roos", tekst: "Het was fijn je te zien. Maar als je me weer pijn doet...", tijd: "2 april, 16:00" },
        { van: "Alex", tekst: "Nooit meer. Ik beloof het.", tijd: "2 april, 16:05" },
      ]}},
    ],
    puzzel: {
      vraag: "Bekijk de date-foto van Mila. Wat deed Alex stiekem tijdens hun date?",
      beschrijving: "Mila stuurde 47 berichten. Ze had iets ontdekt. Bekijk de foto van hun date op de rooftop bar en lees haar berichten. Beschrijf in eigen woorden wat Alex deed.",
      type: "open", foto: "/spel/date-rooftop.png",
      zoekwoorden: [["film","opname","opnemen","video","camera"],["telefoon","phone","mobiel"],["plank","kast","schap","gericht"],["stiekem","heimelijk","zonder toestemming"]],
      opties: [], correctAntwoord: "Alex filmde stiekem zijn dates met zijn telefoon op de plank",
      hints: ["Kijk goed naar de foto. Waar staat Alex' telefoon? Dat is niet een normale plek.","Mila zegt: 'Die telefoon op de plank stond niet gewoon te laden.' Wat deed die telefoon dan wel?","Mila is advocate. Ze herkende een camera-hoek. Wat filmde Alex?"],
      uitleg: "Op de foto staat Alex' telefoon op een plank achter hem, gericht op de tafel. Mila, advocate in opleiding, herkende de camera-hoek. Alex filmde stiekem zijn dates.",
    },
  },
  {
    nummer: 2, titel: "De Telefoon", emoji: "📱",
    intro: "Nu jullie de chats hebben gelezen, is het tijd om de foto's te bekijken. Alex maakte foto's op al zijn dates. De details verraden met wie hij was.",
    outro: "Vijf vrouwen. Vijf verhalen. Maar waarom heeft Alex bij elke match een ander verhaal over zichzelf verteld? Wat probeerde hij te verbergen?",
    aanwijzingen: [
      { type: "notitie", titel: "Alex' telefoon notities", verdachte: null, belangrijk: true, inhoud: { tekst: "Sanne - Hinge - ❤️❤️❤️\nMila - Tinder - ❌ (te slim)\nNoor - Bumble - 🤔 (leuk maar vaag)\nFleur - Hinge - 📅 vrijdag!\nRoos - Tinder - 💔→❤️?\n\nOnderaan: \"Niet door elkaar halen. NIET door elkaar halen.\"" }},
      { type: "foto", titel: "Date foto A - Wijnbar", verdachte: null, belangrijk: false, foto: "/spel/date-wijnbar.png", inhoud: { tekst: "Alex in een wijnbar. Twee glazen rode wijn op tafel. Een vintage camera ligt naast hem." }},
      { type: "foto", titel: "Date foto B - Rooftop", verdachte: null, belangrijk: true, foto: "/spel/date-rooftop.png", inhoud: { tekst: "Alex op een rooftop bar. Twee espresso martini's op tafel. Zijn telefoon staat op een plank achter hem, gericht op de tafel." }},
      { type: "foto", titel: "Date foto C - Restaurant", verdachte: null, belangrijk: false, foto: "/spel/date-restaurant.png", inhoud: { tekst: "Alex in een restaurant. Een notitieboekje en pen liggen naast zijn bord." }},
      { type: "foto", titel: "Date foto D - Vondelpark", verdachte: null, belangrijk: false, foto: "/spel/date-vondelpark.png", inhoud: { tekst: "Een leeg bankje in het Vondelpark. Een koffiebekertje en een telefoon liggen achtergelaten." }},
      { type: "foto", titel: "Date foto E - Koffiezaak", verdachte: null, belangrijk: false, foto: "/spel/date-koffiezaak.png", inhoud: { tekst: "Alex in een koffiezaak. Twee cappuccino's op tafel. Een gitaar pick sleutelhanger en een platenwinkel tas zijn zichtbaar." }},
    ],
    puzzel: {
      vraag: "Koppel elke date-foto aan de juiste verdachte",
      beschrijving: "Gebruik wat jullie weten over de verdachten: hun interesses, de chats en Alex' notities. Klik de foto's aan in volgorde: Sanne, Mila, Noor, Fleur, Roos.",
      type: "koppel",
      opties: [
        { id: "wijnbar", label: "Wijnbar date", foto: "/spel/date-wijnbar.png" },
        { id: "rooftop", label: "Rooftop date", foto: "/spel/date-rooftop.png" },
        { id: "restaurant", label: "Restaurant date", foto: "/spel/date-restaurant.png" },
        { id: "vondelpark", label: "Park foto", foto: "/spel/date-vondelpark.png" },
        { id: "koffiezaak", label: "Koffiezaak date", foto: "/spel/date-koffiezaak.png" },
      ],
      correctAntwoord: ["wijnbar","rooftop","restaurant","vondelpark","koffiezaak"],
      hints: ["Sanne houdt van fotografie en wijn. Zie je ergens een camera en wijnglazen?","Fleur wilde wandelen in het Vondelpark, maar de date ging nooit door. Welke foto laat een lege plek zien?","Roos is barista en muzikant. Zoek koffie en muziek-gerelateerde details."],
      uitleg: "Foto A (wijnbar + vintage camera) = Sanne (fotografe + wijn). Foto B (rooftop + espresso martini's) = Mila (cocktails + rooftop bars). Foto C (restaurant + notitieboekje) = Noor (Alex deed alsof hij journalist was). Foto D (leeg bankje Vondelpark) = Fleur (date ging nooit door). Foto E (koffiezaak + gitaar pick) = Roos (barista + muzikant).",
      zoekwoorden: [],
    },
  },
  {
    nummer: 3, titel: "De Dates", emoji: "📍",
    intro: "Tijd om de dates te reconstrueren. Waar ging Alex heen met wie? Bekijk bonnetjes, reserveringen en de Maps-tijdlijn.",
    outro: "Twee van de verdachten waren op dezelfde avond in hetzelfde café. Maar niet met Alex. Met elkaar. Hoe kennen zij elkaar?",
    aanwijzingen: [
      { type: "bonnetje", titel: "Restaurant Elkaar - Date met Sanne", verdachte: "sanne", belangrijk: false, foto: "/spel/bewijs-bonnetje-nl.png", inhoud: { restaurant: "Restaurant Elkaar", adres: "Alexanderplein 6, Amsterdam", datum: "16 maart", items: ["2x huiswijn rood","1x carpaccio","1x burrata","2x pasta","2x tiramisu"], totaal: "87,50", betaald_door: "Alex (pin)", notitie: "Op de achterkant staat: Ze is echt leuk. Niet verpesten." }},
      { type: "bonnetje", titel: "Rooftop Bar - Date met Mila", verdachte: "mila", belangrijk: true, inhoud: { restaurant: "Rooftop Bar TwentySeven", adres: "Dam 27, Amsterdam", datum: "20 maart", items: ["2x espresso martini","1x old fashioned","1x nachos"], totaal: "62,00", betaald_door: "Gesplitst", notitie: "Telefoon op plank - hoek checken" }},
      { type: "notitie", titel: "Google Maps tijdlijn - vrijdag 4 april", verdachte: null, belangrijk: true, foto: "/spel/bewijs-maps.svg", inhoud: { tekst: "Vrijdag 4 april:\nThuis → Kantoor → Restaurant Elkaar (20:00-22:15) → Thuis (22:45)\nThuis → ??? (23:30 - geen locatie meer)\n\nHij was om 22:45 thuis. Om 23:30 stopte zijn locatie. Wat gebeurde er in die 45 minuten?" }},
      { type: "notitie", titel: "Buurman getuigenis", verdachte: null, belangrijk: true, inhoud: { tekst: "Ik woon naast Alex. Vrijdagavond hoorde ik hem thuiskomen rond kwart voor elf. Even later ging de deurbel. Ik hoorde een vrouwenstem. Ze klonk boos. Daarna werd er geschreeuwd. Rond half twaalf werd het stil.\n\n- Hr. Bakker, buurman links" }},
      { type: "foto", titel: "Instagram story Cafe Zurich", verdachte: null, belangrijk: true, foto: "/spel/bewijs-cafe-zurich.png", inhoud: { tekst: "Instagram story van Cafe Zurich, 3 april. Op de achtergrond: een tafeltje met twee stoelen dicht bij elkaar. Op de ene stoel hangt een leren jas, naast de andere staat een professionele aktetas. Wie zaten hier?" }},
    ],
    puzzel: {
      vraag: "Wat klopt er niet aan de avond van 4 april?",
      beschrijving: "Er zijn vier dingen die niet kloppen. Beantwoord elk aspect apart.",
      type: "open",
      deelVragen: [
        {
          label: "Wat zag Sanne die avond in Cafe Zurich?",
          zoekwoorden: ["alex","cafe zurich","cafe","ander meisje","iemand anders","met hem","zag hem"],
          hint: "Sanne stuurde een boos bericht op 4 april om 21:45. Wat stond er in haar DM aan haar vriendin?",
          uitleg: "Sanne zag Alex in Cafe Zurich — met een ander meisje.",
        },
        {
          label: "Waarmee hield Alex Sanne die avond af?",
          zoekwoorden: ["ziek","loog","leugen","gelogen","niet ziek","smoesje","excuus"],
          hint: "Bekijk Sanne's chat — welke reden gaf Alex voor het niet afspreken die avond?",
          uitleg: "Alex zei dat hij ziek was, maar dat was een leugen.",
        },
        {
          label: "Met wie was Alex in Restaurant Elkaar (20:00–22:15)?",
          zoekwoorden: ["noor","fleur","bumble","restaurant","date","restaurant elkaar"],
          hint: "Bekijk de Maps tijdlijn en de bonnetjes. Welke match had hij die avond?",
          uitleg: "Alex was op date met Noor (Bumble-match) in Restaurant Elkaar.",
        },
        {
          label: "Wat hoorde buurman Bakker na 23:00?",
          zoekwoorden: ["vrouwenstem","geschreeuw","ruzie","deurbel","schreeuw","boos","stem","lawaai"],
          hint: "Lees de getuigenis van Hr. Bakker. Wat beschreef hij rondom half twaalf?",
          uitleg: "Hr. Bakker hoorde een vrouwenstem, ruzie en geschreeuw — rond half twaalf werd het stil.",
        },
      ],
      opties: [], correctAntwoord: "",
      hints: [],
      uitleg: "Alex loog dat hij ziek was, maar Sanne zag hem in Cafe Zurich. Hij had daarna een date met Noor in Restaurant Elkaar. De buurman hoorde later een boze vrouwenstem en geschreeuw.",
    },
  },
  {
    nummer: 4, titel: "De Geheimen", emoji: "🔓",
    intro: "Jullie graven dieper. Verwijderde berichten, een verborgen map op Alex' telefoon, een nep Instagram account. Wat jullie vinden verandert alles.",
    outro: "De verborgen map. Videos. Stiekem gefilmd. Intieme momenten met zijn dates, zonder dat zij het wisten. En iemand anders heeft dit ook ontdekt.",
    aanwijzingen: [
      { type: "foto", titel: "De verborgen map op Alex' telefoon", verdachte: null, belangrijk: true, foto: "/spel/bewijs-verborgen-map.png", inhoud: { tekst: "In Alex' telefoon: een verborgen map genaamd 'Backup'. Beveiligd met een code.\n\nInhoud:\n- 12 videos\n- Gefilmd met telefoon op een plank/kast\n- Intieme momenten met verschillende vrouwen\n- Geen van hen wist dat ze gefilmd werden\n- Herkenbaar: Sanne (2 videos), Roos (3 videos van 2 jaar geleden)\n\nMila had gelijk." }},
      { type: "chat", titel: "Mila's berichten aan Roos (WhatsApp)", verdachte: "mila", belangrijk: true, inhoud: { berichten: [
        { van: "Mila", tekst: "Hoi, je kent me niet. Ik ben Mila. Ik heb ook met Alex gedate.", tijd: "26 maart, 14:00" },
        { van: "Roos", tekst: "Oke...? Waarom stuur je mij dit?", tijd: "26 maart, 14:30" },
        { van: "Mila", tekst: "Het gaat over videos. Alex filmt zijn dates stiekem. Ik kan het bewijzen.", tijd: "26 maart, 14:47" },
        { van: "Roos", tekst: "WAT", tijd: "26 maart, 14:47" },
        { van: "Roos", tekst: "Waar en wanneer?", tijd: "26 maart, 14:48" },
      ]}},
      { type: "chat", titel: "Mila's berichten aan Fleur (WhatsApp)", verdachte: "mila", belangrijk: true, inhoud: { berichten: [
        { van: "Mila", tekst: "Hoi Fleur. Ken je een Alex Vermeer op Hinge?", tijd: "1 april, 10:00" },
        { van: "Fleur", tekst: "Ja! We hebben vrijdag een date. Hoezo?", tijd: "1 april, 10:15" },
        { van: "Mila", tekst: "Ga op die date. Maar let op zijn telefoon. Kijk of hij hem ergens neerzet gericht naar jullie.", tijd: "1 april, 10:20" },
        { van: "Mila", tekst: "Hij filmt zijn dates stiekem. Ik heb bewijs nodig.", tijd: "1 april, 10:25" },
        { van: "Fleur", tekst: "Jezus. Oke ik doe het.", tijd: "1 april, 10:30" },
      ]}},
      { type: "notitie", titel: "Noor's concept artikel", verdachte: "noor", belangrijk: true, foto: "/spel/bewijs-artikel.png", inhoud: { tekst: "Concept op Noor's laptop:\n\nTitel: 'De Seriedater: Hoe een man 5 vrouwen tegelijk bespeelde'\n\n'Hij noemt zichzelf een romanticus. Maar achter de charme schuilt een systeem. Meerdere dating apps, meerdere vrouwen, meerdere leugens. En het ergste? Hij filmde ze zonder dat ze het wisten.'\n\nPublicatiedatum: volgende week. Alex wist ervan en dreigde met een advocaat." }},
      { type: "chat", titel: "Sanne's DM aan vriendin", verdachte: "sanne", belangrijk: true, inhoud: { berichten: [
        { van: "Sanne", tekst: "Ik zag hem. In Cafe Zurich. Met een ander meisje.", tijd: "4 april, 21:50" },
        { van: "Vriendin", tekst: "NEE. Wat een klootzak. Wat ga je doen?", tijd: "4 april, 21:52" },
        { van: "Sanne", tekst: "Ik ga vanavond naar hem toe.", tijd: "4 april, 21:55" },
        { van: "Sanne", tekst: "...", tijd: "5 april, 00:30" },
        { van: "Sanne", tekst: "Hij is dood.", tijd: "5 april, 08:15" },
      ]}},
      { type: "notitie", titel: "Roos' Google zoekopdrachten", verdachte: "roos", belangrijk: true, inhoud: { tekst: "3 april, 15:00 - stiekem filmen strafbaar nederland\n3 april, 15:05 - artikel 139f wetboek van strafrecht\n3 april, 15:12 - aangifte doen stiekem gefilmd\n3 april, 22:00 - confrontatie ex vriend tips\n3 april, 23:15 - wat te doen als je ex niet luistert\n\nDit was de dag NA haar ontmoeting met Mila." }},
    ],
    puzzel: {
      vraag: "Van wie zijn de spullen bij Cafe Zurich en waarom spraken ze af?",
      beschrijving: "Op de Instagram story van Cafe Zurich zien jullie twee stoelen met persoonlijke spullen. Combineer dit met de chats die jullie net gelezen hebben. Van wie zijn die spullen en wat was de reden van hun ontmoeting?",
      type: "open", foto: "/spel/bewijs-cafe-zurich.png",
      zoekwoorden: [["roos","leren jas","jas"],["mila","aktetas","advocate"],["video","film","gefilmd","opnames"],["waarschuwen","vertellen","ontdekt"]],
      opties: [], correctAntwoord: "De leren jas is van Roos en de aktetas van Mila. Mila waarschuwde Roos dat Alex stiekem video opnames maakte",
      hints: ["Welke verdachte draagt een leren jas? En wie zou een professionele aktetas bij zich hebben?","Bekijk de chat tussen Mila en Roos. Waarover ging hun eerste contact?","Mila is advocate en had bewijs dat Alex zijn dates filmde. Roos was een van de slachtoffers."],
      uitleg: "De leren jas is van Roos. De aktetas is van Mila, de advocate. Ze spraken af omdat Mila had ontdekt dat Alex stiekem video-opnames maakte. Mila waarschuwde Roos dat zij ook gefilmd was, 2 jaar geleden tijdens hun relatie.",
    },
  },
  {
    nummer: 5, titel: "De Laatste Avond", emoji: "🕐",
    intro: "Het is tijd om de puzzelstukken samen te leggen. Wat gebeurde er op de avond van de moord?",
    outro: "Jullie hebben alle aanwijzingen. Het is tijd voor jullie verdict.",
    aanwijzingen: [
      { type: "tijdlijn", titel: "Tijdlijn vrijdag 5 april", verdachte: null, belangrijk: true, inhoud: { events: [
        { tijd: "18:00", wat: "Alex stuurt Sanne: Kan ik morgen uitleggen?" },
        { tijd: "19:00", wat: "Sanne stuurt: Nee. Vanavond. Ik kom naar je toe." },
        { tijd: "20:00", wat: "Alex arriveert bij Restaurant Elkaar. Reservering voor 2." },
        { tijd: "20:15", wat: "Noor arriveert. Zij was de date." },
        { tijd: "21:30", wat: "Noor en Alex verlaten het restaurant. Ruzie over het artikel." },
        { tijd: "22:15", wat: "Noor gaat naar huis (OV-chipkaart bevestigt)" },
        { tijd: "22:45", wat: "Alex komt thuis" },
        { tijd: "23:10", wat: "Deurbel gaat. Buurman hoort vrouwenstem. Boos." },
        { tijd: "23:15", wat: "Geschreeuw in Alex' appartement" },
        { tijd: "23:30", wat: "Stilte. Alex' telefoon locatie stopt." },
        { tijd: "23:47", wat: "Camera: vrouw verlaat gebouw. Donker haar, tattoo op pols, leren jas." },
        { tijd: "08:15", wat: "Alex wordt gevonden door de schoonmaker." },
      ]}},
      { type: "notitie", titel: "Alibi Sanne", verdachte: "sanne", belangrijk: false, inhoud: { tekst: "Sanne: Ik wilde naar hem toe. Maar in de tram kreeg ik een berichtje van mijn vriendin. Ik ben uitgestapt bij Waterlooplein.\n\nOV-chipkaart: check-in tram 22:50, check-uit Waterlooplein 23:02." }},
      { type: "notitie", titel: "Alibi Noor", verdachte: "noor", belangrijk: false, inhoud: { tekst: "Noor: Ik ben om half elf naar huis gegaan.\n\nOV-chipkaart: metro 22:18, thuis rond 23:00. Huisgenoot bevestigt." }},
      { type: "notitie", titel: "Verklaring Roos", verdachte: "roos", belangrijk: true, inhoud: { tekst: "Roos: Ik was die avond thuis. Gitaar gespeeld en Netflix gekeken. Ik was alleen.\n\nRechercheur: Kan iemand dat bevestigen?\nRoos: Nee. Ik woon alleen.\n\nRechercheur: Heb je een leren jas?\nRoos: ... ja.\n\nRechercheur: En een tattoo op je linkerpols?\n\nRoos zegt niets meer." }},
      { type: "foto", titel: "CCTV beelden hal", verdachte: null, belangrijk: true, foto: "/spel/bewijs-cctv-nieuw.png", inhoud: { tekst: "Beveiligingscamera van de hal, 23:47. Een vrouw verlaat het gebouw. Donker lang haar, leren jas, tattoo zichtbaar op linkerpols." }},
      { type: "notitie", titel: "Het laatste bericht op Alex' telefoon", verdachte: null, belangrijk: true, foto: "/spel/bewijs-telefoon.png", inhoud: { tekst: "Een onverstuurd concept in WhatsApp, gericht aan Roos:\n\n'Roos, ik moet je iets vertellen. Ik heb videos gemaakt. Van ons. Van vroeger. Zonder dat je het wist. Het spijt me. Ik ga alles verwijderen. Ik wil opnieuw beginnen.'\n\nGetypt om 23:05. Nooit verstuurd." }},
    ],
    puzzel: {
      vraag: "Elimineer de verdachten. Wie kan het NIET gedaan hebben?",
      beschrijving: "Bekijk de CCTV beelden, de alibi's en het bewijs. Elimineer de verdachten tot je de dader overhoudt. Selecteer de drie die het NIET gedaan kunnen hebben.",
      type: "eliminatie", foto: "/spel/bewijs-cctv-nieuw.png",
      opties: [
        { id: "sanne", label: "Sanne: OV-chipkaart bewijst uitstap Waterlooplein 23:02" },
        { id: "mila", label: "Mila: Was die avond bij een vriendin, vriendin bevestigt" },
        { id: "noor", label: "Noor: OV-chipkaart + huisgenoot bevestigen thuis 23:00" },
        { id: "fleur", label: "Fleur: Verjaardag zus, 15 getuigen. Heeft Alex nooit ontmoet" },
        { id: "roos", label: "Roos: Geen alibi, leren jas, tattoo op pols" },
      ],
      correctAntwoord: ["sanne","noor","fleur"],
      hints: ["Drie verdachten hebben een stevig alibi met getuigen of bewijs. Wie zijn dat?","Bekijk de CCTV foto. Welke kenmerken zie je aan de vrouw die het gebouw verlaat?","Wie heeft geen alibi, past bij de CCTV beschrijving, en had net ontdekt dat ze gefilmd was?"],
      uitleg: "Sanne (OV 23:02 Waterlooplein), Noor (OV + huisgenoot thuis 23:00) en Fleur (verjaardag, 15 getuigen) kunnen het niet gedaan hebben. Mila was bij een vriendin. Roos blijft over: geen alibi, leren jas, tattoo.",
    },
  },
];

const oplossing = {
  dader: "roos",
  motief: "Roos ontdekte via Mila dat Alex haar stiekem had gefilmd tijdens hun relatie 2 jaar geleden. De man die ze een tweede kans wilde geven had haar op de ergst mogelijke manier verraden.",
  watErGebeurdde: "Roos belde aan om 23:08. Ze vroeg: Heb je me gefilmd? Alex zei ja. Het spijt me.\n\nRoos pakte zijn telefoon. Alex probeerde hem terug te pakken. Er ontstond een worsteling. Alex viel achterover, met zijn hoofd tegen de rand van de salontafel.\n\nHet was geen moord met voorbedachten rade. Een confrontatie die uit de hand liep.",
  epiloog: "ROOS werd twee dagen later gearresteerd. Aangeklaagd voor doodslag.\n\nMILA startte een stichting voor slachtoffers van stiekem filmen.\n\nSANNE ontdekte pas na Alex' dood van de videos. Haar fotoserie 'Unseen' won een prijs.\n\nNOOR publiceerde een viraal artikel over stiekem filmen.\n\nFLEUR ging criminologie studeren.\n\nSoms is de dader ook een slachtoffer. En de grootste les is niet wie het deed, maar waarom niemand het eerder stopte.",
};

const PUNTEN = { maxPerRonde: 100, aftrekPerMinuut: 2, aftrekPerHint: 15, minimaal: 0 };

// ─── STATUS BAR ──────────────────────────────────────────────────────────────
function StatusBar() {
  const [tijd, setTijd] = useState("23:30");
  useEffect(() => {
    const update = () => { const n = new Date(); setTijd(`${n.getHours()}:${n.getMinutes().toString().padStart(2,"0")}`); };
    update();
    const i = setInterval(update, 30000);
    return () => clearInterval(i);
  }, []);
  return (
    <div className="relative flex items-center justify-between px-5 pt-3 pb-1 text-white text-xs font-semibold z-10">
      <span>{tijd}</span>
      <div className="absolute left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-b-2xl" />
      <div className="flex items-center gap-1.5">
        <span className="text-[10px] tracking-tight">●●●</span>
        <Wifi className="w-3.5 h-3.5" />
        <Battery className="w-4 h-4" />
      </div>
    </div>
  );
}

// ─── PHONE FRAME ─────────────────────────────────────────────────────────────
function TelefoonFrame({ children, fullscreen, toastBericht }: { children: React.ReactNode; fullscreen: boolean; toastBericht?: string }) {
  if (fullscreen) return <div className="mx-auto max-w-lg">{children}</div>;
  return (
    <div className="mx-auto max-w-[390px]">
      <div className="bg-gray-800 rounded-[3rem] p-2.5 shadow-2xl ring-1 ring-white/10">
        <div className="bg-black rounded-[2.5rem] overflow-hidden relative">
          <div className="h-[780px] overflow-hidden bg-gray-950 flex flex-col">
            {children}
          </div>
          {toastBericht && (
            <div className="absolute top-14 left-3 right-3 z-50 pointer-events-none">
              <div className="bg-gray-900/95 text-white text-xs py-3 px-4 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-2.5">
                <span>🔔</span>
                <span className="font-medium">{toastBericht}</span>
              </div>
            </div>
          )}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

// ─── CHAT BERICHTEN ──────────────────────────────────────────────────────────
function ChatBerichten({ berichten }: { berichten: ChatBericht[] }) {
  return (
    <div className="space-y-2 p-4">
      {berichten.map((b, i) => (
        <div key={i} className={`flex ${b.van === "Alex" ? "justify-end" : "justify-start"}`}>
          <div className={`max-w-[80%] rounded-2xl px-3.5 py-2 ${b.van === "Alex" ? "bg-blue-600 text-white rounded-br-sm" : "bg-gray-800 text-white rounded-bl-sm"}`}>
            {b.van !== "Alex" && <p className="text-[11px] font-semibold text-white/60 mb-0.5">{b.van}</p>}
            <p className="text-sm leading-snug">{b.tekst}</p>
            <p className="text-[10px] mt-0.5 text-white/40 text-right">{b.tijd}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── APP HEADER ──────────────────────────────────────────────────────────────
function AppHeader({ titel, onTerug, sub }: { titel: string; onTerug: () => void; sub?: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-black/30 backdrop-blur-sm">
      <button onClick={onTerug} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 active:bg-white/20">
        <ArrowLeft className="w-4 h-4 text-white" />
      </button>
      <div className="flex-1">
        <h1 className="text-white font-semibold text-base">{titel}</h1>
        {sub && <p className="text-white/40 text-xs">{sub}</p>}
      </div>
    </div>
  );
}

// ─── LOCKSCREEN ──────────────────────────────────────────────────────────────
function LockScreen({ onOntgrendel }: { onOntgrendel: () => void }) {
  const CORRECTE_PIN = "0504";
  const [pin, setPin] = useState("");
  const [fout, setFout] = useState(false);
  const [pogingen, setPogingen] = useState(0);

  const drukCijfer = (cijfer: string) => {
    if (pin.length >= 4) return;
    const nieuw = pin + cijfer;
    setPin(nieuw);
    setFout(false);
    if (nieuw.length === 4) {
      if (nieuw === CORRECTE_PIN) {
        setTimeout(onOntgrendel, 300);
      } else {
        setFout(true);
        setPogingen(p => p + 1);
        setTimeout(() => { setPin(""); setFout(false); }, 900);
      }
    }
  };

  const verwijder = () => { if (!fout) setPin(pin.slice(0, -1)); };

  return (
    <div className="flex-1 flex flex-col items-center px-6 py-4" style={{ backgroundImage: "url(/spel/wallpaper.svg)", backgroundSize: "cover", backgroundPosition: "center" }}>
      <StatusBar />
      <div className="flex-1 flex flex-col items-center justify-center gap-4 w-full">
        <div className="text-center">
          <p className="text-white/50 text-sm">Vrijdag 5 april</p>
          <p className="text-white text-6xl font-thin mt-1 tracking-tight">23:30</p>
        </div>

        <div className="w-full space-y-2">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 flex items-start gap-3">
            <div className="w-8 h-8 bg-gradient-to-b from-red-500 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0"><span className="text-sm">🔥</span></div>
            <div><p className="text-white/50 text-xs">Tinder · nu</p><p className="text-white text-sm font-medium">Roos: We moeten praten.</p></div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 flex items-start gap-3">
            <div className="w-8 h-8 bg-gradient-to-b from-purple-800 to-black rounded-lg flex items-center justify-center flex-shrink-0"><span className="text-sm">⚡</span></div>
            <div><p className="text-white/50 text-xs">Hinge · 19:00</p><p className="text-white text-sm font-medium">Sanne: Ik kom naar je toe.</p></div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 flex items-start gap-3">
            <div className="w-8 h-8 bg-amber-700/80 rounded-lg flex items-center justify-center flex-shrink-0"><span className="text-sm">📌</span></div>
            <div>
              <p className="text-white/50 text-xs">Herinnering</p>
              <p className="text-white text-sm font-medium">PIN formaat: DDMM van vandaag</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 w-full mt-2">
          <p className="text-white/50 text-xs tracking-widest uppercase">Voer pincode in</p>
          <div className="flex gap-5">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className={`w-3 h-3 rounded-full border-2 transition-all duration-150 ${
                i < pin.length
                  ? fout ? "bg-red-500 border-red-500" : "bg-white border-white"
                  : "bg-transparent border-white/40"
              }`} />
            ))}
          </div>
          {fout && <p className="text-red-400 text-xs animate-pulse">Verkeerde code</p>}
          {!fout && pogingen >= 2 && <p className="text-white/30 text-xs">Hint: 5 april → DDMM</p>}
        </div>

        <div className="grid grid-cols-3 gap-2.5 w-full max-w-[260px]">
          {["1","2","3","4","5","6","7","8","9","","0","⌫"].map((k, i) => (
            k === "" ? <div key={i} /> :
            k === "⌫" ? (
              <button key={i} onClick={verwijder}
                className="h-14 rounded-full bg-white/10 flex items-center justify-center text-white text-lg active:bg-white/25 transition-colors">
                ⌫
              </button>
            ) : (
              <button key={i} onClick={() => drukCijfer(k)}
                className="h-14 rounded-full bg-white/10 flex items-center justify-center text-white text-2xl font-light active:bg-white/25 transition-colors">
                {k}
              </button>
            )
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── WELKOM SCHERM ───────────────────────────────────────────────────────────
function WelkomScherm({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <StatusBar />
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain flex flex-col items-center p-5 gap-4">
        <div className="w-16 h-16 bg-blue-900/60 border border-blue-500/40 rounded-full flex items-center justify-center mt-2 flex-shrink-0">
          <span className="text-3xl">🔍</span>
        </div>

        <div className="bg-blue-950/60 border border-blue-500/20 rounded-2xl p-5 w-full">
          <p className="text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-0.5">Politie Amsterdam · Forensisch Onderzoek</p>
          <p className="text-blue-300/60 text-[10px] mb-3">Vertrouwelijk — Intern gebruik</p>
          <div className="border-t border-blue-500/20 mb-3" />
          <p className="text-white font-semibold text-sm mb-2">Alex Vermeer (28) — Dood aangetroffen</p>
          <p className="text-white/65 text-xs leading-relaxed">
            Vrijdagnacht 5 april werd Alex dood aangetroffen in zijn appartement aan de Herengracht, Amsterdam. Zijn telefoon is veiliggesteld. De pincode is gekraakt door ons forensisch lab-team.
          </p>
        </div>

        <div className="bg-gray-900 rounded-2xl p-4 border border-gray-800 w-full">
          <p className="text-white/80 text-xs font-semibold mb-2 flex items-center gap-1.5">
            <span>📋</span> Taakomschrijving
          </p>
          <ul className="space-y-1.5 text-xs text-white/55">
            <li className="flex gap-2"><span>1.</span><span>Doorzoek de apps op Alex&apos; telefoon</span></li>
            <li className="flex gap-2"><span>2.</span><span>Open de <span className="text-blue-300 font-medium">Recherche-app</span> voor de vragen van De Vries</span></li>
            <li className="flex gap-2"><span>3.</span><span>Beantwoord elke ronde — nieuwe apps worden ontgrendeld</span></li>
            <li className="flex gap-2"><span>4.</span><span>Wijs aan het eind de dader aan</span></li>
          </ul>
        </div>

        <div className="bg-amber-950/40 border border-amber-600/20 rounded-2xl p-3.5 w-full">
          <p className="text-amber-400/80 text-xs flex items-center gap-1.5">
            <span>⚠️</span>
            <span>Bewaar alle aanwijzingen in het Notities-blok rechtsboven.</span>
          </p>
        </div>
      </div>

      <div className="p-4 flex-shrink-0">
        <button onClick={onStart}
          className="w-full bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white py-4 rounded-xl font-semibold text-sm transition-colors">
          Start het onderzoek
        </button>
      </div>
    </div>
  );
}

// ─── HOME SCREEN ─────────────────────────────────────────────────────────────
type AppId = "tinder"|"hinge"|"bumble"|"whatsapp"|"fotos"|"notities"|"maps"|"instagram"|"bestanden"|"recherche";

function HomeScreen({ onOpenApp, huidigeRonde, scores }: { onOpenApp: (id: AppId) => void; huidigeRonde: number; scores: number[] }) {
  const apps: { id: AppId; naam: string; emoji: string; kleur: string; badge?: number; vergrendeld?: boolean }[] = [
    { id: "tinder",    naam: "Tinder",    emoji: "🔥", kleur: "from-red-500 to-orange-500",   badge: huidigeRonde === 0 ? 2 : 0 },
    { id: "hinge",     naam: "Hinge",     emoji: "⚡", kleur: "from-purple-800 to-gray-900",  badge: huidigeRonde === 0 ? 2 : 0 },
    { id: "bumble",    naam: "Bumble",    emoji: "🐝", kleur: "from-yellow-400 to-amber-500",  badge: huidigeRonde === 0 ? 1 : 0 },
    { id: "whatsapp",  naam: "WhatsApp",  emoji: "💬", kleur: "from-green-500 to-green-700",  badge: huidigeRonde === 0 ? 1 : huidigeRonde === 3 ? 3 : 0 },
    { id: "fotos",     naam: "Foto's",    emoji: "📸", kleur: "from-blue-400 to-purple-600",  badge: huidigeRonde === 1 ? 5 : 0, vergrendeld: huidigeRonde < 1 },
    { id: "notities",  naam: "Notities",  emoji: "📝", kleur: "from-yellow-400 to-yellow-500", badge: huidigeRonde === 1 ? 1 : 0, vergrendeld: huidigeRonde < 1 },
    { id: "maps",      naam: "Maps",      emoji: "🗺️", kleur: "from-green-400 to-blue-500",   badge: huidigeRonde === 2 ? 1 : 0, vergrendeld: huidigeRonde < 2 },
    { id: "instagram", naam: "Instagram", emoji: "📷", kleur: "from-pink-500 to-yellow-400",  badge: huidigeRonde === 2 ? 1 : 0, vergrendeld: huidigeRonde < 2 },
    { id: "bestanden", naam: "Bestanden", emoji: "📁", kleur: "from-blue-500 to-blue-700",    badge: huidigeRonde === 3 ? 1 : 0, vergrendeld: huidigeRonde < 3 },
    { id: "recherche", naam: "Recherche", emoji: "🔍", kleur: "from-gray-600 to-gray-900",    badge: huidigeRonde < 5 ? 1 : 0 },
  ];
  const totaalPunten = scores.reduce((s, a) => s + a, 0);
  return (
    <div className="flex-1 flex flex-col" style={{ backgroundImage: "url(/spel/wallpaper.svg)", backgroundSize: "cover", backgroundPosition: "center bottom" }}>
      <StatusBar />
      <div className="px-4 pt-2 pb-1">
        <p className="text-white/30 text-xs text-center">Alex Vermeer — Telefoon</p>
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain grid grid-cols-4 gap-4 p-5 content-start">
        {apps.map((app) => (
          <button key={app.id} onClick={() => !app.vergrendeld && onOpenApp(app.id)}
            className={`flex flex-col items-center gap-1.5 group ${app.vergrendeld ? "opacity-40" : ""}`}>
            <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-b ${app.kleur} flex items-center justify-center shadow-lg group-active:scale-95 transition-transform`}>
              <span className="text-2xl">{app.emoji}</span>
              {app.vergrendeld && <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl"><Lock className="w-5 h-5 text-white/70" /></div>}
              {(app.badge ?? 0) > 0 && !app.vergrendeld && (
                <div className="absolute -top-1 -right-1">
                  {app.id === "recherche" && <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-60" />}
                  <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center relative">
                    <span className="text-white text-[10px] font-bold">{app.badge}</span>
                  </div>
                </div>
              )}
            </div>
            <span className="text-white/80 text-[11px] text-center leading-tight">{app.naam}</span>
          </button>
        ))}
      </div>
      {totaalPunten > 0 && (
        <div className="px-5 pb-3 flex items-center justify-center gap-1">
          <Trophy className="w-3.5 h-3.5 text-yellow-400" />
          <span className="text-yellow-400 text-xs font-bold">{totaalPunten} punten</span>
        </div>
      )}
      <div className="h-16 bg-white/5 border-t border-white/10 flex items-center justify-around px-6">
        <button className="flex flex-col items-center gap-1"><span className="text-xl">📞</span><span className="text-white/40 text-[10px]">Bellen</span></button>
        <button className="flex flex-col items-center gap-1"><span className="text-xl">🌐</span><span className="text-white/40 text-[10px]">Safari</span></button>
        <button className="flex flex-col items-center gap-1"><span className="text-xl">🎵</span><span className="text-white/40 text-[10px]">Muziek</span></button>
        <button className="flex flex-col items-center gap-1"><span className="text-xl">⚙️</span><span className="text-white/40 text-[10px]">Instellingen</span></button>
      </div>
    </div>
  );
}

// ─── TINDER APP ──────────────────────────────────────────────────────────────
function TinderApp({ onTerug, huidigeRonde }: { onTerug: () => void; huidigeRonde: number }) {
  const matches = [
    { verdachte: verdachten.find(v => v.id === "mila")!, chat: rondes[0].aanwijzingen.find(a => a.verdachte === "mila")! },
    { verdachte: verdachten.find(v => v.id === "roos")!, chat: rondes[0].aanwijzingen.find(a => a.verdachte === "roos")! },
  ];
  const [openChat, setOpenChat] = useState<string|null>(null);
  const [tab, setTab] = useState<"matches"|"berichten">("matches");
  const match = openChat ? matches.find(m => m.verdachte.id === openChat) : null;
  if (match) return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="bg-gradient-to-b from-red-600 to-orange-600 pb-3">
        <StatusBar />
        <AppHeader titel={match.verdachte.naam} onTerug={() => setOpenChat(null)} sub="Tinder match" />
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain"><ChatBerichten berichten={match.chat.inhoud.berichten} /></div>
    </div>
  );
  return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="bg-gradient-to-b from-red-600 to-orange-600 pb-3">
        <StatusBar />
        <AppHeader titel="Tinder" onTerug={onTerug} />
        <div className="flex border-b border-white/20 mx-4">
          {(["matches","berichten"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} className={`flex-1 py-2 text-sm font-semibold capitalize transition-colors ${tab === t ? "text-white border-b-2 border-white" : "text-white/50"}`}>
              {t === "matches" ? "Matches" : "Berichten"}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain p-4 space-y-3">
        {tab === "matches" ? (
          <>
            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-2">Nieuwe matches</p>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {matches.map(m => (
                <button key={m.verdachte.id} onClick={() => setOpenChat(m.verdachte.id)} className="flex-shrink-0 flex flex-col items-center gap-1">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-red-500">
                    <img src={m.verdachte.fotos[0]} alt={m.verdachte.naam} className="w-full h-full object-cover object-top" onError={e => { (e.target as HTMLImageElement).style.display="none"; }} />
                  </div>
                  <span className="text-white/70 text-xs">{m.verdachte.naam}</span>
                </button>
              ))}
            </div>
            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mt-4 mb-2">Profielen</p>
            {matches.map(m => (
              <div key={m.verdachte.id} className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">
                <div className="h-48 relative">
                  <img src={m.verdachte.fotos[0]} alt={m.verdachte.naam} className="w-full h-full object-cover object-top" onError={e => { (e.target as HTMLImageElement).parentElement!.style.background = "linear-gradient(135deg,#991b1b,#ea580c)"; }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-3 left-4"><h3 className="text-white text-xl font-bold">{m.verdachte.naam}, {m.verdachte.leeftijd}</h3><p className="text-white/60 text-xs">{m.verdachte.status_emoji} {m.verdachte.status}</p></div>
                </div>
                <div className="p-4">
                  <p className="text-white/70 text-sm mb-3">{m.verdachte.bio}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">{m.verdachte.interesses.map(i => <span key={i} className="bg-white/10 text-white/60 px-2.5 py-1 rounded-full text-xs">{i}</span>)}</div>
                  <button onClick={() => setOpenChat(m.verdachte.id)} className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
                    <MessageCircle className="w-4 h-4" /> Gesprek openen
                  </button>
                </div>
              </div>
            ))}
          </>
        ) : (
          matches.map(m => (
            <button key={m.verdachte.id} onClick={() => setOpenChat(m.verdachte.id)} className="w-full flex items-center gap-3 p-3 bg-gray-900 rounded-xl border border-gray-800 hover:border-red-500/30 transition-colors">
              <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-gray-800">
                <img src={m.verdachte.fotos[0]} alt={m.verdachte.naam} className="w-full h-full object-cover object-top" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-white font-medium text-sm">{m.verdachte.naam}</p>
                <p className="text-white/40 text-xs truncate">{m.chat.inhoud.berichten[m.chat.inhoud.berichten.length-1].tekst}</p>
              </div>
              <p className="text-white/30 text-xs">{m.chat.inhoud.berichten[m.chat.inhoud.berichten.length-1].tijd.split(",")[0]}</p>
            </button>
          ))
        )}
      </div>
    </div>
  );
}

// ─── HINGE APP ───────────────────────────────────────────────────────────────
function HingeApp({ onTerug }: { onTerug: () => void }) {
  const matches = [
    { verdachte: verdachten.find(v => v.id === "sanne")!, chat: rondes[0].aanwijzingen.find(a => a.verdachte === "sanne")! },
    { verdachte: verdachten.find(v => v.id === "fleur")!, chat: rondes[0].aanwijzingen.find(a => a.verdachte === "fleur")! },
  ];
  const [openChat, setOpenChat] = useState<string|null>(null);
  const match = openChat ? matches.find(m => m.verdachte.id === openChat) : null;
  if (match) return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="bg-gradient-to-b from-purple-900 to-black pb-3">
        <StatusBar />
        <AppHeader titel={match.verdachte.naam} onTerug={() => setOpenChat(null)} sub="Hinge match" />
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain"><ChatBerichten berichten={match.chat.inhoud.berichten} /></div>
    </div>
  );
  return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="bg-gradient-to-b from-purple-900 to-black pb-3">
        <StatusBar />
        <AppHeader titel="Hinge" onTerug={onTerug} sub="Designed to be deleted" />
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain p-4 space-y-4">
        <p className="text-white/40 text-xs font-semibold uppercase tracking-wider">Jouw matches</p>
        {matches.map(m => (
          <div key={m.verdachte.id} className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">
            <div className="h-52 relative">
              <img src={m.verdachte.fotos[0]} alt={m.verdachte.naam} className="w-full h-full object-cover object-top" onError={e => { (e.target as HTMLImageElement).parentElement!.style.background = "linear-gradient(135deg,#4c1d95,#111827)"; }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              {m.verdachte.id === "sanne" && (
                <div className="absolute top-2.5 left-3 bg-purple-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span>⚡</span> Most Compatible
                </div>
              )}
              <div className="absolute bottom-3 left-4"><h3 className="text-white text-xl font-bold">{m.verdachte.naam}, {m.verdachte.leeftijd}</h3><p className="text-purple-300 text-xs">{m.verdachte.status_emoji} {m.verdachte.status}</p></div>
            </div>
            <div className="p-4">
              {m.verdachte.id === "sanne" && (
                <div className="bg-purple-900/30 border border-purple-500/20 rounded-xl p-3 mb-3">
                  <p className="text-purple-400 text-[10px] font-semibold uppercase tracking-wide mb-1">Mijn perfecte dag</p>
                  <p className="text-white/70 text-sm italic">&ldquo;Ontbijt in bed, museum, goede wijn. Niet persé in die volgorde.&rdquo;</p>
                </div>
              )}
              <p className="text-white/70 text-sm mb-3">{m.verdachte.bio}</p>
              <div className="flex flex-wrap gap-1.5 mb-3">{m.verdachte.interesses.map(i => <span key={i} className="bg-purple-500/20 text-purple-300 px-2.5 py-1 rounded-full text-xs">{i}</span>)}</div>
              <button onClick={() => setOpenChat(m.verdachte.id)} className="w-full bg-gradient-to-r from-purple-600 to-purple-800 text-white py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4" /> Gesprek openen
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── BUMBLE APP ──────────────────────────────────────────────────────────────
function BumbleApp({ onTerug }: { onTerug: () => void }) {
  const noor = verdachten.find(v => v.id === "noor")!;
  const chat = rondes[0].aanwijzingen.find(a => a.verdachte === "noor")!;
  const [openChat, setOpenChat] = useState(false);
  if (openChat) return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="bg-gradient-to-b from-amber-500 to-yellow-600 pb-3">
        <StatusBar />
        <AppHeader titel={noor.naam} onTerug={() => setOpenChat(false)} sub="Bumble match" />
      </div>
      <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 flex items-center gap-2 flex-shrink-0">
        <span className="text-amber-400 text-xs">⏱</span>
        <span className="text-amber-400 text-xs">Match verloopt over <span className="font-bold">23:47</span> — zij berichtte als eerste</span>
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain"><ChatBerichten berichten={chat.inhoud.berichten} /></div>
    </div>
  );
  return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="bg-gradient-to-b from-amber-500 to-yellow-600 pb-3">
        <StatusBar />
        <AppHeader titel="Bumble" onTerug={onTerug} sub="Make the first move" />
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain p-4 space-y-3">
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 flex items-start gap-2.5">
          <span className="text-amber-400 text-sm flex-shrink-0">🐝</span>
          <p className="text-amber-300 text-xs leading-relaxed">Op Bumble berichtten vrouwen als eerste. Fleur nam het initiatief — een nieuw bericht wacht op je reactie.</p>
        </div>
        <div className="bg-gray-900 rounded-2xl overflow-hidden border border-amber-500/30">
          <div className="h-52 relative">
            <img src={noor.fotos[0]} alt={noor.naam} className="w-full h-full object-cover object-top" onError={e => { (e.target as HTMLImageElement).parentElement!.style.background = "linear-gradient(135deg,#d97706,#b45309)"; }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-3 left-4"><h3 className="text-white text-xl font-bold">{noor.naam}, {noor.leeftijd}</h3><p className="text-amber-300 text-xs">{noor.status_emoji} {noor.status}</p></div>
          </div>
          <div className="p-4">
            <p className="text-white/70 text-sm mb-3">{noor.bio}</p>
            <div className="flex flex-wrap gap-1.5 mb-3">{noor.interesses.map(i => <span key={i} className="bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-full text-xs">{i}</span>)}</div>
            <button onClick={() => setOpenChat(true)} className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-black py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
              <MessageCircle className="w-4 h-4" /> Gesprek openen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── WHATSAPP APP ────────────────────────────────────────────────────────────
const waChatsRoos: ChatBericht[] = [
  { van: "Roos", tekst: "We moeten praten. Vanavond.", tijd: "5 april, 22:00" },
  { van: "Alex", tekst: "Oke. Waarover?", tijd: "5 april, 22:15" },
  { van: "Roos", tekst: "Je weet heel goed waarover.", tijd: "5 april, 22:16" },
  { van: "Alex", tekst: "Kom dan maar. Ik ben thuis.", tijd: "5 april, 22:30" },
  { van: "Roos", tekst: "Ik ben onderweg.", tijd: "5 april, 23:05" },
];

function WhatsAppApp({ onTerug, huidigeRonde }: { onTerug: () => void; huidigeRonde: number }) {
  const investigatief = huidigeRonde >= 3 ? [
    { id: "mila-roos",      naam: "Mila → Roos",        sub: "Gevonden op Mila's telefoon",    berichten: rondes[3].aanwijzingen.find(a => a.titel.includes("Roos"))!.inhoud.berichten as ChatBericht[], nieuw: true },
    { id: "mila-fleur",     naam: "Mila → Fleur",       sub: "Gevonden op Mila's telefoon",    berichten: rondes[3].aanwijzingen.find(a => a.titel.includes("Fleur"))!.inhoud.berichten as ChatBericht[], nieuw: true },
    { id: "sanne-vriendin", naam: "Sanne → vriendin",   sub: "Gevonden op Sanne's telefoon",   berichten: rondes[3].aanwijzingen.find(a => a.titel.includes("DM"))!.inhoud.berichten as ChatBericht[], nieuw: true },
  ] : [];
  const chats = [
    { id: "roos", naam: "Roos 💔", sub: "Opgeslagen contact — ex-vriendin", berichten: waChatsRoos, nieuw: false },
    ...investigatief,
  ];

  const [openChat, setOpenChat] = useState<string|null>(null);
  const chat = openChat ? chats.find(c => c.id === openChat) : null;

  if (chat) return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="bg-green-700 pb-3">
        <StatusBar />
        <AppHeader titel={chat.naam} onTerug={() => setOpenChat(null)} sub={chat.sub} />
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain bg-[#0a1014]">
        <ChatBerichten berichten={chat.berichten} />
      </div>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="bg-green-700 pb-3">
        <StatusBar />
        <AppHeader titel="WhatsApp" onTerug={onTerug} />
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain">
        {investigatief.length > 0 && (
          <div className="px-4 py-2 bg-green-900/20 border-b border-green-500/20">
            <p className="text-green-400 text-xs font-semibold">🔍 Politie heeft toegang verkregen tot andere telefoons</p>
          </div>
        )}
        {chats.map((c) => {
          const laatste = c.berichten[c.berichten.length - 1];
          return (
            <button key={c.id} onClick={() => setOpenChat(c.id)} className="w-full flex items-center gap-3 p-4 border-b border-gray-800 hover:bg-gray-900 transition-colors">
              <div className="w-12 h-12 rounded-full bg-green-700 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-lg">{c.naam[0]}</span>
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center justify-between">
                  <p className="text-white font-medium text-sm">{c.naam}</p>
                  <p className="text-white/30 text-xs">{laatste.tijd.split(",")[0]}</p>
                </div>
                <p className="text-white/40 text-xs truncate mt-0.5">{laatste.van === "Alex" ? "Jij: " : `${laatste.van}: `}{laatste.tekst}</p>
              </div>
              {c.nieuw && <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0"><span className="text-white text-[10px] font-bold">!</span></div>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── FOTO'S APP ──────────────────────────────────────────────────────────────
function FotosApp({ onTerug, huidigeRonde }: { onTerug: () => void; huidigeRonde: number }) {
  const fotos = [
    ...rondes[1].aanwijzingen.filter(a => a.type === "foto" && a.foto),
    ...(huidigeRonde >= 4 ? rondes[4].aanwijzingen.filter(a => a.type === "foto" && a.foto) : []),
  ];
  const [open, setOpen] = useState<Aanwijzing|null>(null);
  if (open) return (
    <div className="flex-1 flex flex-col bg-black">
      <StatusBar />
      <AppHeader titel={open.titel} onTerug={() => setOpen(null)} />
      <div className="flex-1 flex flex-col items-center justify-center p-4 gap-4">
        <img src={open.foto!} alt={open.titel} className="w-full rounded-xl" />
        <div className="bg-gray-900 rounded-xl p-4 w-full"><p className="text-white/70 text-sm">{open.inhoud.tekst}</p></div>
      </div>
    </div>
  );
  return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="bg-gray-900 pb-3">
        <StatusBar />
        <AppHeader titel="Foto's" onTerug={onTerug} sub={`${fotos.length} foto's`} />
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain p-1">
        <div className="grid grid-cols-3 gap-0.5">
          {fotos.map((f, i) => (
            <button key={i} onClick={() => setOpen(f)} className="aspect-square overflow-hidden bg-gray-800 relative group">
              <img src={f.foto} alt={f.titel} className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display="none"; }} />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── NOTITIES APP ────────────────────────────────────────────────────────────
function NotitiesApp({ onTerug, huidigeRonde }: { onTerug: () => void; huidigeRonde: number }) {
  const notities = [
    rondes[1].aanwijzingen.find(a => a.type === "notitie")!,
    ...(huidigeRonde >= 2 ? [rondes[2].aanwijzingen.find(a => a.titel.includes("bonnetje") || a.titel.includes("Bonnetje") || a.type === "bonnetje")].filter(Boolean) as Aanwijzing[] : []),
  ];
  const [open, setOpen] = useState<Aanwijzing|null>(null);
  if (open) return (
    <div className="flex-1 flex flex-col bg-yellow-50">
      <div className="bg-yellow-400 pb-3">
        <StatusBar />
        <AppHeader titel={open.titel} onTerug={() => setOpen(null)} />
      </div>
      <div className="flex-1 p-5">
        <p className="text-gray-800 text-sm leading-relaxed whitespace-pre-line font-mono">{open.inhoud.tekst || JSON.stringify(open.inhoud, null, 2)}</p>
        {open.foto && <img src={open.foto} alt="" className="w-full rounded-xl mt-4" />}
      </div>
    </div>
  );
  return (
    <div className="flex-1 flex flex-col" style={{ background: "#fefce8" }}>
      <div className="bg-yellow-400 pb-3">
        <StatusBar />
        <AppHeader titel="Notities" onTerug={onTerug} />
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain p-3 space-y-2">
        {notities.map((n, i) => (
          <button key={i} onClick={() => setOpen(n)} className="w-full text-left bg-yellow-100 rounded-xl p-4 border border-yellow-200 hover:bg-yellow-200 transition-colors">
            <p className="text-gray-800 font-semibold text-sm mb-1">{n.titel}</p>
            <p className="text-gray-600 text-xs truncate">{n.inhoud.tekst?.slice(0, 60)}...</p>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── MAPS APP ────────────────────────────────────────────────────────────────
function MapsApp({ onTerug }: { onTerug: () => void }) {
  const mapsAanwijzing = rondes[2].aanwijzingen.find(a => a.titel.includes("Maps"))!;
  return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="bg-blue-700 pb-3">
        <StatusBar />
        <AppHeader titel="Google Maps Tijdlijn" onTerug={onTerug} sub="Vrijdag 4 april" />
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain p-4">
        {mapsAanwijzing.foto && <img src={mapsAanwijzing.foto} alt="Maps tijdlijn" className="w-full rounded-xl mb-4" />}
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <h3 className="text-blue-400 font-semibold text-sm mb-3">📍 Tijdlijn vrijdag 4 april</h3>
          <p className="text-white/70 text-sm leading-relaxed whitespace-pre-line">{mapsAanwijzing.inhoud.tekst}</p>
        </div>
        <div className="mt-4 bg-gray-900 rounded-xl overflow-hidden border border-gray-800">
          {[
            { van: "Thuis", naar: "Kantoor", tijd: "09:00", kleur: "blue" },
            { van: "Kantoor", naar: "Restaurant Elkaar", tijd: "19:45", kleur: "green" },
            { van: "Restaurant Elkaar", naar: "Thuis", tijd: "22:15", kleur: "orange" },
            { van: "Thuis", naar: "???", tijd: "23:30", kleur: "red" },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-3 p-3 border-b border-gray-800 last:border-0">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${s.kleur === "blue" ? "bg-blue-500" : s.kleur === "green" ? "bg-green-500" : s.kleur === "orange" ? "bg-orange-500" : "bg-red-500"}`} />
              <div className="flex-1">
                <p className="text-white text-sm">{s.van} → {s.naar}</p>
                <p className="text-white/40 text-xs">{s.tijd}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── INSTAGRAM APP ───────────────────────────────────────────────────────────
function InstagramApp({ onTerug }: { onTerug: () => void }) {
  const instaAanwijzing = rondes[2].aanwijzingen.find(a => a.titel.includes("Instagram"))!;
  return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="pb-3" style={{ background: "linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)" }}>
        <StatusBar />
        <AppHeader titel="Instagram" onTerug={onTerug} />
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain p-4 space-y-4">
        <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800">
          <div className="flex items-center gap-3 p-3 border-b border-gray-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-yellow-400 flex items-center justify-center"><span className="text-white text-xs font-bold">CZ</span></div>
            <div><p className="text-white text-sm font-semibold">cafezurich_ams</p><p className="text-white/40 text-xs">3 april · Story</p></div>
          </div>
          {instaAanwijzing.foto && <img src={instaAanwijzing.foto} alt="Cafe Zurich" className="w-full" />}
          <div className="p-4">
            <p className="text-white text-sm font-semibold mb-1">cafezurich_ams</p>
            <p className="text-white/70 text-sm">{instaAanwijzing.inhoud.tekst}</p>
          </div>
        </div>
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
          <p className="text-yellow-400 text-xs font-semibold mb-1">⚠️ Aanwijzing</p>
          <p className="text-white/70 text-sm">Kijk goed op de achtergrond van deze story. Wie herken je daar?</p>
        </div>
      </div>
    </div>
  );
}

// ─── BESTANDEN APP ───────────────────────────────────────────────────────────
const BANKAFSCHRIFT = `ABN AMRO — Betaalrekening
Alex Vermeer · NL42ABNA0123456789

Recente transacties (maart – april 2026):

29 mrt   Restaurant Elkaar          -€  87,50
30 mrt   Bloemen.nl                 -€  34,90
01 apr   Rituals.com                -€  28,50
02 apr   Filmhuis Cavia             -€  16,00
03 apr   Hotel V Amsterdam          -€ 189,00
04 apr   Albert Heijn               -€  23,40

Opmerking: Hotel V (3 april) — één nacht, boekingsref. HV-39142`;

function BestandenApp({ onTerug }: { onTerug: () => void }) {
  const [open, setOpen] = useState<"backup"|"bank"|null>(null);
  const bestandenAanwijzing = rondes[3].aanwijzingen.find(a => a.titel.includes("verborgen"))!;

  if (open === "bank") return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="bg-blue-700 pb-3">
        <StatusBar />
        <AppHeader titel="Bankafschrift_apr.pdf" onTerug={() => setOpen(null)} />
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain p-4">
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <p className="text-green-400 text-[10px] font-bold uppercase tracking-widest mb-3">ABN AMRO</p>
          <p className="text-white/80 text-xs leading-relaxed font-mono whitespace-pre-line">{BANKAFSCHRIFT}</p>
        </div>
        <div className="mt-3 bg-amber-500/10 border border-amber-500/30 rounded-xl p-3">
          <p className="text-amber-400 text-xs font-semibold mb-1">⚠️ Aanwijzing</p>
          <p className="text-white/60 text-xs">Wie was er op 3 april bij hem in het hotel?</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="bg-blue-700 pb-3">
        <StatusBar />
        <AppHeader titel="Bestanden" onTerug={onTerug} />
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain p-4 space-y-2">
        <button onClick={() => setOpen("bank")} className="w-full flex items-center gap-3 p-3 bg-gray-900 rounded-xl border border-gray-800 hover:border-gray-600 transition-colors">
          <span className="text-2xl">📄</span>
          <div className="flex-1 text-left">
            <p className="text-white text-sm">Bankafschrift_apr.pdf</p>
            <p className="text-white/40 text-xs">Documenten · 4 apr, 08:12</p>
          </div>
        </button>
        {["Afbeeldingen","Downloads","iCloud Drive"].map(naam => (
          <div key={naam} className="flex items-center gap-3 p-3 bg-gray-900 rounded-xl border border-gray-800 opacity-50">
            <span className="text-2xl">📁</span>
            <span className="text-white/60 text-sm">{naam}</span>
          </div>
        ))}
        <button onClick={() => setOpen("backup")} className="w-full flex items-center gap-3 p-3 bg-gray-900 rounded-xl border border-red-500/40 hover:border-red-500 transition-colors">
          <span className="text-2xl">🔒</span>
          <div className="flex-1 text-left">
            <p className="text-white text-sm">Backup</p>
            <p className="text-red-400 text-xs">Vergrendelde map · 12 bestanden</p>
          </div>
          <AlertTriangle className="w-4 h-4 text-red-400" />
        </button>
        {open === "backup" && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
            {bestandenAanwijzing.foto && <img src={bestandenAanwijzing.foto} alt="Backup" className="w-full rounded-lg mb-3" />}
            <p className="text-white/80 text-sm whitespace-pre-line">{bestandenAanwijzing.inhoud.tekst}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PUZZEL COMPONENT ────────────────────────────────────────────────────────
function Puzzel({ puzzel, onVoltooid }: { puzzel: Puzzel; onVoltooid: (punten: number) => void }) {
  const [antwoorden, setAntwoorden] = useState<string[]>([]);
  const [openAntwoord, setOpenAntwoord] = useState("");
  const [hintsGebruikt, setHintsGebruikt] = useState(0);
  const [isCorrect, setIsCorrect] = useState<boolean|null>(null);
  const [toonUitleg, setToonUitleg] = useState(false);
  const [opgegeven, setOpgegeven] = useState(false);
  const [deelAntwoorden, setDeelAntwoorden] = useState<string[]>(() => puzzel.deelVragen ? puzzel.deelVragen.map(() => "") : []);
  const [deelStatus, setDeelStatus] = useState<(boolean|null)[]>(() => puzzel.deelVragen ? puzzel.deelVragen.map(() => null) : []);
  const startRef = useRef(Date.now());
  const [verstreken, setVerstreken] = useState(0);
  const [shuffled] = useState(() => [...puzzel.opties].sort(() => Math.random() - 0.5));

  useEffect(() => {
    if (toonUitleg) return;
    const i = setInterval(() => setVerstreken(Math.floor((Date.now() - startRef.current) / 1000)), 1000);
    return () => clearInterval(i);
  }, [toonUitleg]);

  const minuten = Math.floor(verstreken / 60);
  const seconden = verstreken % 60;
  const berekenPunten = () => {
    if (opgegeven) return 0;
    return Math.max(PUNTEN.maxPerRonde - minuten * PUNTEN.aftrekPerMinuut - hintsGebruikt * PUNTEN.aftrekPerHint, PUNTEN.minimaal);
  };

  const controleer = () => {
    let correct = false;
    if (puzzel.type === "meerkeuze") correct = antwoorden[0] === puzzel.correctAntwoord;
    else if (puzzel.type === "koppel" || puzzel.type === "volgorde") correct = JSON.stringify(antwoorden) === JSON.stringify(puzzel.correctAntwoord);
    else if (puzzel.type === "eliminatie") {
      const cs = new Set(puzzel.correctAntwoord as string[]);
      const as = new Set(antwoorden);
      correct = cs.size === as.size && [...cs].every(a => as.has(a));
    } else if (puzzel.type === "open" && puzzel.zoekwoorden) {
      const inp = openAntwoord.toLowerCase();
      let matches = 0;
      for (const groep of puzzel.zoekwoorden) { if (groep.some(w => inp.includes(w))) matches++; }
      correct = matches >= Math.ceil(puzzel.zoekwoorden.length * 0.6);
    }
    setIsCorrect(correct);
    if (correct) setToonUitleg(true);
  };

  const controleerDeel = (i: number) => {
    if (!puzzel.deelVragen) return;
    const inp = deelAntwoorden[i].toLowerCase();
    const correct = puzzel.deelVragen[i].zoekwoorden.some(w => inp.includes(w));
    const nieuweStatus = [...deelStatus];
    nieuweStatus[i] = correct;
    setDeelStatus(nieuweStatus);
    if (nieuweStatus.every(s => s === true)) { setIsCorrect(true); setToonUitleg(true); }
  };

  const geefOpDeelVragen = () => {
    setOpgegeven(true);
    setDeelStatus(prev => prev.map(s => (s === true ? true : false)));
    setIsCorrect(false);
    setToonUitleg(true);
  };

  const toggle = (id: string) => {
    if (toonUitleg) return;
    if (puzzel.type === "meerkeuze") { setAntwoorden([id]); return; }
    if (puzzel.type === "eliminatie") {
      setAntwoorden(antwoorden.includes(id) ? antwoorden.filter(a => a !== id) : antwoorden.length < 3 ? [...antwoorden, id] : antwoorden);
      return;
    }
    setAntwoorden(antwoorden.includes(id) ? antwoorden.filter(a => a !== id) : [...antwoorden, id]);
  };

  return (
    <div className="bg-gray-900 rounded-2xl p-4 border border-coral-500/30 space-y-4 mx-4 mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2"><Trophy className="w-4 h-4 text-coral-400" /><span className="text-white font-bold text-sm">Puzzel</span></div>
        <div className="flex items-center gap-3">
          <span className="text-white/40 text-xs">{minuten}:{seconden.toString().padStart(2,"0")}</span>
          <span className="bg-coral-500/20 text-coral-400 text-xs font-bold px-2 py-1 rounded-full">{berekenPunten()} pts</span>
        </div>
      </div>
      <div><h3 className="text-white font-bold text-sm mb-1">{puzzel.vraag}</h3><p className="text-white/50 text-xs">{puzzel.beschrijving}</p></div>
      {puzzel.foto && <img src={puzzel.foto} alt="Bewijs" className="w-full rounded-xl" />}

      <div className="space-y-2">
        {puzzel.type === "koppel" ? (
          <>
            <div className="bg-gray-800 rounded-xl p-3">
              <p className="text-white/40 text-xs mb-2">Klik foto's in volgorde: Sanne → Mila → Noor → Fleur → Roos</p>
              <div className="flex gap-1">
                {(puzzel.correctAntwoord as string[]).map((_, i) => {
                  const namen = ["Sanne","Mila","Noor","Fleur","Roos"];
                  const gekozen = antwoorden[i];
                  const opt = gekozen ? puzzel.opties.find(o => o.id === gekozen) : null;
                  return (
                    <div key={i} className={`flex-1 text-center p-1.5 rounded-lg border ${gekozen ? "border-coral-500 bg-coral-500/10" : "border-gray-700"}`}>
                      <p className="text-coral-400 text-[10px] font-bold">{namen[i]}</p>
                      {opt ? (<button onClick={() => setAntwoorden(antwoorden.filter(a => a !== gekozen))}><img src={opt.foto} alt="" className="w-full h-10 object-cover rounded mt-0.5" /></button>) : <p className="text-white/20 text-[10px] mt-1">?</p>}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {shuffled.map(opt => {
                const isGekozen = antwoorden.includes(opt.id);
                return (
                  <button key={opt.id} onClick={() => !isGekozen && !toonUitleg && toggle(opt.id)} disabled={isGekozen || toonUitleg}
                    className={`rounded-xl border overflow-hidden transition-all ${isGekozen ? "opacity-30 border-gray-700" : "border-gray-700 hover:border-coral-500/50"}`}>
                    {opt.foto && <img src={opt.foto} alt={opt.label} className="w-full h-24 object-cover" />}
                    <p className="text-white/60 text-[10px] p-1.5">{opt.label}</p>
                  </button>
                );
              })}
            </div>
          </>
        ) : puzzel.deelVragen ? (
          <div className="space-y-3">
            {puzzel.deelVragen.map((dv, i) => {
              const status = deelStatus[i];
              const isGoed = status === true;
              const isFout = status === false;
              return (
                <div key={i} className={`rounded-xl p-3 border transition-colors ${isGoed ? "border-green-500/50 bg-green-500/5" : isFout ? "border-red-500/40 bg-red-500/5" : "border-gray-700 bg-gray-800/50"}`}>
                  <div className="flex items-start gap-2 mb-2">
                    {isGoed ? <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" /> : isFout ? <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" /> : <span className="w-4 h-4 rounded-full border-2 border-gray-600 flex-shrink-0 mt-0.5 block" />}
                    <p className="text-white/80 text-xs font-medium leading-tight">{i + 1}. {dv.label}</p>
                  </div>
                  {isGoed || (opgegeven && isFout) ? (
                    <p className={`text-xs ml-6 ${isGoed ? "text-green-400" : "text-amber-400"}`}>{isGoed ? dv.uitleg : `Antwoord: ${dv.uitleg}`}</p>
                  ) : (
                    <>
                      <div className="flex gap-2 ml-6">
                        <input value={deelAntwoorden[i]}
                          onChange={e => { const n=[...deelAntwoorden]; n[i]=e.target.value; setDeelAntwoorden(n); if (status!==null){ const ns=[...deelStatus]; ns[i]=null; setDeelStatus(ns); } }}
                          onKeyDown={e => e.key==="Enter" && deelAntwoorden[i].trim() && controleerDeel(i)}
                          disabled={toonUitleg}
                          placeholder="Typ je antwoord..."
                          className="flex-1 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 border border-gray-700 focus:outline-none focus:border-coral-500 placeholder:text-white/20 min-w-0" />
                        <button onClick={() => controleerDeel(i)} disabled={!deelAntwoorden[i].trim() || toonUitleg}
                          className="bg-coral-500 text-white px-3 py-2 rounded-lg text-xs font-semibold hover:bg-coral-600 disabled:opacity-40 flex-shrink-0">
                          OK
                        </button>
                      </div>
                      {isFout && <p className="text-red-400 text-[10px] mt-1.5 ml-6">Probeer het opnieuw of gebruik een hint.</p>}
                      {hintsGebruikt > i && <p className="text-yellow-400 text-[10px] mt-1.5 ml-6 flex items-center gap-1"><Lightbulb className="w-3 h-3" /> {dv.hint}</p>}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        ) : puzzel.type === "open" ? (
          <textarea value={openAntwoord} onChange={e => setOpenAntwoord(e.target.value)} disabled={toonUitleg}
            placeholder="Typ jullie antwoord hier..." rows={3}
            className="w-full bg-gray-800 text-white text-sm rounded-xl p-3 border border-gray-700 focus:outline-none focus:border-coral-500 placeholder:text-white/20 resize-none" />
        ) : puzzel.type === "eliminatie" ? (
          <>
            <p className="text-white/40 text-xs">Selecteer 3 verdachten die het NIET gedaan kunnen hebben:</p>
            {puzzel.opties.map(opt => (
              <button key={opt.id} onClick={() => toggle(opt.id)}
                className={`w-full text-left p-3 rounded-xl border transition-colors text-sm ${antwoorden.includes(opt.id) ? "border-green-500 bg-green-500/10" : "border-gray-700 bg-gray-800/50 hover:border-coral-500/30"}`}>
                <div className="flex items-center gap-2">
                  {antwoorden.includes(opt.id) && <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />}
                  <span className="text-white/80">{opt.label}</span>
                </div>
              </button>
            ))}
          </>
        ) : (
          puzzel.opties.map(opt => (
            <button key={opt.id} onClick={() => toggle(opt.id)}
              className={`w-full text-left p-3 rounded-xl border transition-colors ${antwoorden.includes(opt.id) ? "border-coral-500 bg-coral-500/10" : "border-gray-700 bg-gray-800/50 hover:border-coral-500/30"}`}>
              <span className="text-white/80 text-sm">{opt.label}</span>
            </button>
          ))
        )}
      </div>

      {!toonUitleg && Array.from({length: hintsGebruikt}).map((_, i) => (
        <div key={i} className="bg-yellow-500/10 rounded-xl p-3 border border-yellow-500/20">
          <p className="text-yellow-400 text-xs flex items-center gap-1"><Lightbulb className="w-3 h-3" /> Hint {i+1}: {puzzel.hints[i]}</p>
        </div>
      ))}

      {toonUitleg && (
        <div className={`rounded-xl p-4 border ${isCorrect ? "bg-green-500/10 border-green-500/30" : "bg-red-500/10 border-red-500/30"}`}>
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? <CheckCircle className="w-4 h-4 text-green-400" /> : <XCircle className="w-4 h-4 text-red-400" />}
            <span className={`font-bold text-sm ${isCorrect ? "text-green-400" : "text-red-400"}`}>
              {isCorrect ? (puzzel.deelVragen ? "Alle aspecten gevonden!" : "Goed gedaan!") : opgegeven ? "Oplossing:" : "Niet helemaal..."}
            </span>
            <span className="ml-auto text-white/40 text-xs">{berekenPunten()} punten</span>
          </div>
          <p className="text-white/70 text-sm">{puzzel.uitleg}</p>
        </div>
      )}

      <div className="flex gap-2">
        {!toonUitleg && (<>
          {puzzel.deelVragen ? (
            <>
              {hintsGebruikt < puzzel.deelVragen.length ? (
                <button onClick={() => setHintsGebruikt(h => h+1)} className="flex-1 bg-yellow-500/20 text-yellow-400 py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-1 hover:bg-yellow-500/30">
                  <HelpCircle className="w-4 h-4" /> Hint (-{PUNTEN.aftrekPerHint}pts)
                </button>
              ) : (
                <button onClick={geefOpDeelVragen} className="flex-1 bg-red-500/20 text-red-400 py-2.5 rounded-xl text-sm font-medium hover:bg-red-500/30">
                  Toon oplossing (0pts)
                </button>
              )}
            </>
          ) : (
            <>
              {hintsGebruikt < puzzel.hints.length ? (
                <button onClick={() => setHintsGebruikt(h => h+1)} className="flex-1 bg-yellow-500/20 text-yellow-400 py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-1 hover:bg-yellow-500/30">
                  <HelpCircle className="w-4 h-4" /> Hint (-{PUNTEN.aftrekPerHint}pts)
                </button>
              ) : (
                <button onClick={() => { setOpgegeven(true); setIsCorrect(false); setToonUitleg(true); }} className="flex-1 bg-red-500/20 text-red-400 py-2.5 rounded-xl text-sm font-medium hover:bg-red-500/30">
                  Toon oplossing (0pts)
                </button>
              )}
              <button onClick={controleer} disabled={antwoorden.length === 0 && !openAntwoord.trim()}
                className="flex-1 bg-coral-500 text-white py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-1 hover:bg-coral-600 disabled:opacity-50">
                <CheckCircle className="w-4 h-4" /> Controleer
              </button>
            </>
          )}
        </>)}
        {toonUitleg && (
          <button onClick={() => onVoltooid(berekenPunten())} className="w-full bg-coral-500 text-white py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-coral-600">
            Volgende ronde <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
      {!toonUitleg && isCorrect === false && !opgegeven && <p className="text-red-400 text-xs text-center">Probeer het nog eens of gebruik een hint!</p>}
    </div>
  );
}

// ─── RECHERCHE APP ───────────────────────────────────────────────────────────
function RecherchApp({ onTerug, huidigeRonde, onPuzzelVoltooid }: { onTerug: () => void; huidigeRonde: number; onPuzzelVoltooid: (punten: number) => void }) {
  const berichten: { van: string; tekst: string; systeem?: boolean }[][] = [
    [
      { van: "rechercheur", tekst: "Goedemorgen. Ik ben rechercheur De Vries van de politie Amsterdam." },
      { van: "rechercheur", tekst: "We hebben de telefoon van het slachtoffer Alex Vermeer (28) veiliggesteld. Hij werd vrijdag 5 april dood aangetroffen in zijn appartement." },
      { van: "rechercheur", tekst: rondes[0].intro },
    ],
    [
      { van: "rechercheur", tekst: "Goed werk. De chats zijn duidelijk." },
      { van: "systeem", tekst: "📸 Foto's en 📝 Notities zijn ontgrendeld", systeem: true },
      { van: "rechercheur", tekst: rondes[1].intro },
    ],
    [
      { van: "rechercheur", tekst: "Uitstekend. Nu de dates reconstrueren." },
      { van: "systeem", tekst: "🗺️ Maps en 📷 Instagram zijn ontgrendeld", systeem: true },
      { van: "rechercheur", tekst: rondes[2].intro },
    ],
    [
      { van: "rechercheur", tekst: "We graven dieper. Er is meer." },
      { van: "systeem", tekst: "📁 Bestanden en nieuwe WhatsApp chats ontgrendeld", systeem: true },
      { van: "rechercheur", tekst: rondes[3].intro },
    ],
    [
      { van: "rechercheur", tekst: "Dit is de laatste ronde. Alles wijst naar één persoon." },
      { van: "systeem", tekst: "🔒 CCTV beelden en alibi's beschikbaar in Foto's", systeem: true },
      { van: "rechercheur", tekst: rondes[4].intro },
    ],
  ];

  return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <div className="bg-gradient-to-b from-gray-700 to-gray-900 pb-3">
        <StatusBar />
        <AppHeader titel="Recherche" onTerug={onTerug} sub="Rechercheur De Vries" />
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain">
        <div className="space-y-3 p-4">
          {berichten.slice(0, huidigeRonde + 1).flatMap((groep, ri) => [
            ...groep.map((b, i) => (
              <div key={`${ri}-${i}`} className={b.systeem ? "flex justify-center" : "flex justify-start"}>
                {b.systeem ? (
                  <div className="bg-gray-800 rounded-full px-4 py-1.5 border border-gray-700">
                    <p className="text-white/50 text-xs text-center">{b.tekst}</p>
                  </div>
                ) : (
                  <div className="max-w-[85%] flex items-start gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0 mt-1"><span className="text-sm">🔍</span></div>
                    <div className="bg-gray-800 rounded-2xl rounded-tl-sm px-4 py-3">
                      <p className="text-white/90 text-sm leading-snug">{b.tekst}</p>
                    </div>
                  </div>
                )}
              </div>
            )),
            ri < huidigeRonde && rondes[ri] && (
              <div key={`solved-${ri}`} className="flex justify-center">
                <div className="bg-green-500/20 rounded-full px-4 py-1.5 border border-green-500/30">
                  <p className="text-green-400 text-xs">✓ Ronde {ri+1} opgelost</p>
                </div>
              </div>
            ),
          ])}
          {huidigeRonde < 5 && (
            <div className="mt-2">
              <div className="flex justify-start mb-3">
                <div className="max-w-[85%] flex items-start gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0 mt-1"><span className="text-sm">🔍</span></div>
                  <div className="bg-gray-800 rounded-2xl rounded-tl-sm px-4 py-3">
                    <p className="text-coral-400 font-semibold text-sm mb-0.5">Ronde {huidigeRonde + 1}: {rondes[huidigeRonde].titel} {rondes[huidigeRonde].emoji}</p>
                    <p className="text-white/70 text-sm">{rondes[huidigeRonde].outro}</p>
                  </div>
                </div>
              </div>
              <Puzzel key={huidigeRonde} puzzel={rondes[huidigeRonde].puzzel} onVoltooid={onPuzzelVoltooid} />
            </div>
          )}
          {huidigeRonde >= 5 && (
            <div className="mx-4 bg-green-500/10 border border-green-500/30 rounded-xl p-4 text-center">
              <p className="text-green-400 font-bold mb-1">Alle rondes opgelost!</p>
              <p className="text-white/60 text-sm">Ga naar het verdict scherm.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── VERDICT ─────────────────────────────────────────────────────────────────
function VerdictScherm({ scores, onGekozen }: { scores: number[]; onGekozen: (id: string) => void }) {
  const [index, setIndex] = useState(0);
  const [bevestig, setBevestig] = useState<string|null>(null);
  const totaal = scores.reduce((s, a) => s + a, 0);
  if (bevestig) {
    const v = verdachten.find(v => v.id === bevestig)!;
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gray-950 gap-6">
        <span className="text-5xl">🔍</span>
        <h2 className="text-white text-xl font-bold text-center">Jullie verdict is binnen</h2>
        <p className="text-white/60 text-center">Jullie denken dat <span className="text-coral-400 font-bold">{v.naam}</span> de dader is.</p>
        <button onClick={() => onGekozen(bevestig)} className="w-full bg-coral-500 text-white py-4 rounded-xl font-medium hover:bg-coral-600">Onthul de waarheid</button>
        <button onClick={() => setBevestig(null)} className="w-full bg-gray-800 text-white/60 py-3 rounded-xl text-sm">Nee, opnieuw kiezen</button>
      </div>
    );
  }
  const v = verdachten[index];
  return (
    <div className="flex-1 flex flex-col bg-gray-950 min-h-0">
      <StatusBar />
      <div className="p-4">
        <div className="bg-coral-500/10 border border-coral-500/30 rounded-xl p-3 mb-4 flex items-center justify-between">
          <div><p className="text-coral-400 font-bold text-sm">Totaalscore</p><p className="text-white text-xs">{scores.length} rondes voltooid</p></div>
          <div className="flex items-center gap-1"><Trophy className="w-5 h-5 text-yellow-400" /><span className="text-yellow-400 font-bold text-lg">{totaal}</span></div>
        </div>
        <p className="text-white/50 text-sm text-center mb-2">Wie is de dader? ({index+1}/{verdachten.length})</p>
      </div>
      <div className="px-4 flex-1">
        <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">
          <div className="h-52 relative">
            <img src={v.fotos[0]} alt={v.naam} className="w-full h-full object-cover object-top" onError={e => { (e.target as HTMLImageElement).parentElement!.style.background = "#1f2937"; }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-3 left-4"><h3 className="text-white text-2xl font-bold">{v.naam}, {v.leeftijd}</h3></div>
          </div>
          <div className="p-4"><p className="text-white/60 text-sm">{v.bio}</p></div>
        </div>
        <div className="flex items-center justify-center gap-10 mt-5">
          <div className="text-center">
            <button onClick={() => setIndex(i => (i + 1) % verdachten.length)} className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center border-2 border-red-500/50 hover:border-red-500 hover:bg-red-500/10 transition-all">
              <X className="w-8 h-8 text-red-500" />
            </button>
            <p className="text-white/30 text-xs mt-2">Onschuldig</p>
          </div>
          <div className="text-center">
            <button onClick={() => setBevestig(v.id)} className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center border-2 border-green-500/50 hover:border-green-500 hover:bg-green-500/10 transition-all">
              <AlertTriangle className="w-8 h-8 text-green-500" />
            </button>
            <p className="text-white/30 text-xs mt-2">Dit is de dader!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── OPLOSSING ───────────────────────────────────────────────────────────────
function OplossingScherm({ gekozenDader, scores }: { gekozenDader: string; scores: number[] }) {
  const goed = gekozenDader === oplossing.dader;
  const totaal = scores.reduce((s, a) => s + a, 0) + (goed ? 50 : 0);
  return (
    <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain bg-gray-950 p-4">
      <StatusBar />
      <div className="text-center mb-6 pt-4">
        <span className="text-5xl block mb-3">{goed ? "🎉" : "😱"}</span>
        <h2 className="text-white text-2xl font-bold mb-1">{goed ? "Jullie hadden gelijk!" : "Niet helemaal..."}</h2>
        <p className="text-coral-400 font-semibold">De dader was: Roos</p>
      </div>
      <div className="space-y-4">
        <div className="bg-gray-900 rounded-xl p-4 border border-red-500/30"><h3 className="text-red-400 font-bold text-sm mb-2">Het motief</h3><p className="text-white/80 text-sm leading-relaxed">{oplossing.motief}</p></div>
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800"><h3 className="text-coral-400 font-bold text-sm mb-2">Wat er gebeurde</h3><p className="text-white/80 text-sm leading-relaxed whitespace-pre-line">{oplossing.watErGebeurdde}</p></div>
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <h3 className="text-white/60 font-bold text-sm mb-3">Het bewijs</h3>
          <div className="grid grid-cols-2 gap-2">
            {["/spel/bewijs-cctv-nieuw.png","/spel/bewijs-verborgen-map.png","/spel/bewijs-cafe-zurich.png","/spel/bewijs-telefoon.png"].map((src, i) => (
              <img key={i} src={src} alt="" className="w-full rounded-lg" />
            ))}
          </div>
        </div>
        <div className="bg-gray-900 rounded-xl p-4 border border-blue-500/30"><h3 className="text-blue-400 font-bold text-sm mb-2">Epiloog</h3><p className="text-white/80 text-sm leading-relaxed whitespace-pre-line">{oplossing.epiloog}</p></div>
        <div className="bg-gradient-to-br from-coral-500/20 to-pink-500/20 rounded-xl p-6 border border-coral-500/30 text-center">
          <Trophy className="w-10 h-10 text-yellow-400 mx-auto mb-2" />
          <h3 className="text-white text-xl font-bold mb-1">Eindscore</h3>
          <p className="text-3xl font-bold text-coral-400 mb-1">{totaal} <span className="text-base text-white/40">/ {PUNTEN.maxPerRonde * rondes.length + 50}</span></p>
          {goed && <p className="text-green-400 text-xs">+50 bonus voor de juiste dader!</p>}
        </div>
      </div>
    </div>
  );
}

// ─── NOTITIEBLAD ─────────────────────────────────────────────────────────────
function Notitieblad({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [notities, setNotities] = useState<Record<string,string>>(() => { try { return JSON.parse(localStorage.getItem("srtd_notities") || "{}"); } catch { return {}; } });
  const [verdenkingen, setVerdenkingen] = useState<Record<string,"verdacht"|"onschuldig"|null>>(() => { try { return JSON.parse(localStorage.getItem("srtd_verdenkingen") || "{}"); } catch { return {}; } });
  const [algemeen, setAlgemeen] = useState(() => { try { return localStorage.getItem("srtd_algemeen") || ""; } catch { return ""; } });
  useEffect(() => { localStorage.setItem("srtd_notities", JSON.stringify(notities)); }, [notities]);
  useEffect(() => { localStorage.setItem("srtd_verdenkingen", JSON.stringify(verdenkingen)); }, [verdenkingen]);
  useEffect(() => { localStorage.setItem("srtd_algemeen", algemeen); }, [algemeen]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative bg-gray-900 rounded-t-2xl sm:rounded-2xl w-full max-w-sm max-h-[80vh] overflow-y-auto border border-gray-800">
        <div className="sticky top-0 bg-gray-900 p-4 border-b border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-2"><FileText className="w-5 h-5 text-coral-400" /><h3 className="text-white font-bold">Notities</h3></div>
          <button onClick={onClose} className="text-white/40 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-4 space-y-3">
          {verdachten.map(v => (
            <div key={v.id} className="bg-gray-800/50 rounded-xl p-3 border border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium text-sm">{v.naam}</span>
                <div className="flex gap-1">
                  <button onClick={() => setVerdenkingen({...verdenkingen,[v.id]: verdenkingen[v.id]==="verdacht"?null:"verdacht"})}
                    className={`px-2 py-1 rounded-full text-xs font-medium transition-colors ${verdenkingen[v.id]==="verdacht"?"bg-red-500/20 text-red-400":"bg-gray-700 text-white/40"}`}>🔴</button>
                  <button onClick={() => setVerdenkingen({...verdenkingen,[v.id]: verdenkingen[v.id]==="onschuldig"?null:"onschuldig"})}
                    className={`px-2 py-1 rounded-full text-xs font-medium transition-colors ${verdenkingen[v.id]==="onschuldig"?"bg-green-500/20 text-green-400":"bg-gray-700 text-white/40"}`}>🟢</button>
                </div>
              </div>
              <textarea value={notities[v.id]||""} onChange={e => setNotities({...notities,[v.id]:e.target.value})}
                placeholder="Motief? Bewijs? Alibi?" rows={2}
                className="w-full bg-gray-900/50 text-white/80 text-sm rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-coral-500 placeholder:text-white/20 resize-none" />
            </div>
          ))}
          <div className="bg-gray-800/30 rounded-xl p-3 border border-gray-700/50">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-2">Algemene aantekeningen</p>
            <textarea value={algemeen} onChange={e => setAlgemeen(e.target.value)}
              placeholder="Tijdlijn, verbanden, losse aanwijzingen..." rows={4}
              className="w-full bg-gray-900/50 text-white/80 text-sm rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-coral-500 placeholder:text-white/20 resize-none" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function SpelPagina() {
  const [scherm, setScherm] = useState<"lock"|"welkom"|"home"|"app"|"verdict"|"oplossing">("lock");
  const [openApp, setOpenApp] = useState<AppId|null>(null);
  const [huidigeRonde, setHuidigeRonde] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [gekozenDader, setGekozenDader] = useState<string|null>(null);
  const [notitiesOpen, setNotitiesOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [toast, setToast] = useState<{tekst:string;toon:boolean}>({tekst:"",toon:false});

  const toonToast = (tekst: string) => {
    setToast({tekst, toon:true});
    setTimeout(() => setToast(t => ({...t, toon:false})), 3500);
  };

  const onOpenApp = (id: AppId) => { setOpenApp(id); setScherm("app"); };
  const onTerug = () => { setOpenApp(null); setScherm("home"); };

  const onPuzzelVoltooid = (punten: number) => {
    const nieuweScores = [...scores];
    nieuweScores[huidigeRonde] = punten;
    setScores(nieuweScores);
    const volgend = huidigeRonde + 1;
    setHuidigeRonde(volgend);
    if (volgend >= rondes.length) {
      setOpenApp(null);
      setScherm("verdict");
    } else {
      const toastBerichten: Record<number,string> = {
        1: "Foto's en Notities ontgrendeld",
        2: "Maps en Instagram ontgrendeld",
        3: "Bestanden ontgrendeld · WhatsApp bijgewerkt",
      };
      if (toastBerichten[volgend]) toonToast(toastBerichten[volgend]);
      setOpenApp(null);
      setScherm("home");
    }
  };

  return (
    <main className="bg-gray-950 min-h-screen">
      <Navbar />
      <div className="min-h-screen bg-gray-950 pt-20 pb-16 px-4">
        {scherm !== "lock" && scherm !== "welkom" && scherm !== "verdict" && scherm !== "oplossing" && (
          <div className={`mx-auto mb-4 ${fullscreen ? "max-w-lg" : "max-w-[390px]"}`}>
            <div className="flex items-center justify-between text-xs text-white/40">
              <span className="text-white/60 font-medium">Swipe Right to Die</span>
              <div className="flex items-center gap-3">
                <button onClick={() => setNotitiesOpen(true)} className="flex items-center gap-1 text-coral-400 hover:text-coral-300">
                  <FileText className="w-3.5 h-3.5" /> Notities
                </button>
                <button onClick={() => setFullscreen(f => !f)} className="text-white/40 hover:text-white/60">
                  {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <span>Ronde {Math.min(huidigeRonde+1, rondes.length)}/{rondes.length}</span>
              </div>
            </div>
          </div>
        )}

        <TelefoonFrame fullscreen={fullscreen} toastBericht={toast.toon ? toast.tekst : undefined}>
          {scherm === "lock" && <LockScreen onOntgrendel={() => setScherm("welkom")} />}

          {scherm === "welkom" && <WelkomScherm onStart={() => setScherm("home")} />}

          {scherm === "home" && (
            <HomeScreen onOpenApp={onOpenApp} huidigeRonde={huidigeRonde} scores={scores} />
          )}

          {scherm === "app" && openApp === "tinder" && <TinderApp onTerug={onTerug} huidigeRonde={huidigeRonde} />}
          {scherm === "app" && openApp === "hinge" && <HingeApp onTerug={onTerug} />}
          {scherm === "app" && openApp === "bumble" && <BumbleApp onTerug={onTerug} />}
          {scherm === "app" && openApp === "whatsapp" && <WhatsAppApp onTerug={onTerug} huidigeRonde={huidigeRonde} />}
          {scherm === "app" && openApp === "fotos" && <FotosApp onTerug={onTerug} huidigeRonde={huidigeRonde} />}
          {scherm === "app" && openApp === "notities" && <NotitiesApp onTerug={onTerug} huidigeRonde={huidigeRonde} />}
          {scherm === "app" && openApp === "maps" && <MapsApp onTerug={onTerug} />}
          {scherm === "app" && openApp === "instagram" && <InstagramApp onTerug={onTerug} />}
          {scherm === "app" && openApp === "bestanden" && <BestandenApp onTerug={onTerug} />}
          {scherm === "app" && openApp === "recherche" && (
            <RecherchApp onTerug={onTerug} huidigeRonde={huidigeRonde} onPuzzelVoltooid={onPuzzelVoltooid} />
          )}

          {scherm === "verdict" && !gekozenDader && (
            <VerdictScherm scores={scores} onGekozen={id => { setGekozenDader(id); setScherm("oplossing"); }} />
          )}
          {scherm === "oplossing" && gekozenDader && (
            <OplossingScherm gekozenDader={gekozenDader} scores={scores} />
          )}
        </TelefoonFrame>

        <Notitieblad open={notitiesOpen} onClose={() => setNotitiesOpen(false)} />
      </div>
    </main>
  );
}
