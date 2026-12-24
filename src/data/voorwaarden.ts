// Algemene voorwaarden, NL en EN. Pas bij elke wijziging ook VERSIE aan. Tekst mag HTML bevatten.
import type { Lang } from '../i18n/ui';
import { SITE } from '../config/site';

export const VERSIE: Record<Lang, string> = { nl: '24 december 2026', en: '24 December 2026' };
type Section = { id?: string; title: string; items: string[] };

const mail = `<a href="mailto:${SITE.email}">${SITE.email}</a>`;
const adres = `${SITE.company.name}, ${SITE.company.street}, ${SITE.company.city}`;
const reg = SITE.mfn.registered;

export const VOORWAARDEN: Record<Lang, Section[]> = {
  nl: [
    { title: 'Voor wie en waarvoor', items: [
      'Deze voorwaarden gelden voor elke download die je bij mij koopt en voor elke mediation die je met mij afspreekt.',
      `Met “ik” bedoel ik ${SITE.company.name}, de onderneming achter Praten over Erfenis. Met “je” bedoel ik jou als klant.`,
      'Voor mediation tekenen we ook een mediationovereenkomst. Staat daar iets anders in dan hier? Dan geldt de mediationovereenkomst.',
      'Je rechten als consument houd je altijd, ook als ze hier niet staan.',
    ] },
    { title: 'Prijs en betaling', items: [
      'Alle prijzen op de site zijn in euro en inclusief btw.',
      'Een download betaal je bij je bestelling, via PayPal. Een mediation betaal je vooraf.',
      'Staat er een prijs die duidelijk niet kan kloppen? Dan neem ik contact met je op. Je zit dan niet aan de koop vast.',
    ] },
    { title: 'Downloads', items: [
      'Na je betaling kom je op een pagina waar je het bestand meteen kunt downloaden. Lukt dat niet? Mail me, dan los ik het op.',
      'Op de productpagina staat wat je krijgt en wat je ervoor nodig hebt.',
      'Je mag het bestand gebruiken voor jezelf en je familie, en delen met wie jullie helpt, zoals een notaris. Doorverkopen of openbaar maken mag niet.',
      'Wat je invult, blijft op je eigen apparaat. Ik kan er niet bij en kan het dus ook niet terughalen. Bewaar daarom zelf een werkbestand.',
      'Een download geeft algemene informatie en een berekening als hulpmiddel. Het is geen juridisch, financieel, fiscaal of notarieel advies. Laat de uitkomst controleren voordat je iets tekent of aangifte doet.',
    ] },
    { id: 'herroepen', title: 'Herroepingsrecht bij downloads', items: [
      'Koop je online, dan heb je normaal 14 dagen bedenktijd. In die tijd mag je de koop herroepen, zonder reden.',
      '<b>Bij een download vervalt je herroepingsrecht zodra je het downloaden start.</b> Voor je betaalt, vraag ik je daarom om twee dingen: dat je het bestand meteen wilt kunnen downloaden, en dat je weet dat je herroepingsrecht dan vervalt. Je akkoord staat ook in de bevestiging die je per e-mail krijgt.',
      `Nog niet gedownload? Dan kun je tot 14 dagen na je bestelling herroepen. Dat doe je met de knop <a href="herroepen.html">Aankoop herroepen</a>, onderaan elke pagina. Mailen naar ${mail} of het formulier hieronder mag ook. Je krijgt een bevestiging en binnen 14 dagen je geld terug, op dezelfde manier als je betaalde.`,
    ] },
    { title: 'Werkt een download niet goed?', items: [
      'Een download moet doen wat je ervan mag verwachten. Werkt er iets niet, meld het dan zo snel mogelijk. Ik herstel het gratis, binnen een redelijke tijd.',
      'Lukt herstellen niet? Dan heb je recht op korting of, als het probleem niet klein is, op je geld terug. Dat recht vervalt niet door het downloaden.',
    ] },
    { title: 'Mediation', items: [
      'We beginnen pas als iedereen de mediationovereenkomst heeft getekend. Daarin staan de prijs, de geheimhouding en wat er geldt als je een afspraak verzet of afzegt.',
      ...(reg ? ['Op de mediation is het MfN-Mediationreglement van toepassing.'] : []),
      'Meedoen is vrijwillig. Iedereen mag op elk moment stoppen.',
      'Ik begeleid het gesprek en kies geen kant. Ik neem geen besluiten voor jullie en geef geen juridisch, financieel, fiscaal of notarieel advies. Dat jullie eruit komen, kan ik niet beloven.',
      'Kan ik zelf niet, bijvoorbeeld door ziekte? Dan kies je: een nieuwe datum, of je geld terug voor het deel dat niet doorgaat.',
    ] },
    { title: 'Herroepingsrecht bij mediation', items: [
      'Spreek je de mediation op afstand af, bijvoorbeeld online of per e-mail? Dan heb je als consument 14 dagen bedenktijd vanaf het moment dat de overeenkomst is gesloten.',
      'Wil je al binnen die 14 dagen beginnen? Dan vraag ik je om dat uitdrukkelijk te bevestigen. Herroep je daarna alsnog, dan betaal je alleen het deel dat al is uitgevoerd. Is de hele mediation al geweest en ging je daar vooraf mee akkoord, dan vervalt je herroepingsrecht.',
    ] },
    { title: 'Aansprakelijkheid', items: [
      'Maak ik een fout en heb jij daardoor schade? Dan gelden de regels van de wet. Meld het zo snel mogelijk, dan kan ik helpen om de schade te beperken.',
      'Een berekening in een download hangt af van wat je zelf invult en van de regels die op dat moment gelden. Jij en de andere erfgenamen beslissen zelf wat jullie ermee doen.',
    ] },
    { title: 'Je gegevens', items: [
      'Hoe ik met je gegevens omga, lees je in de <a href="privacy.html">privacyverklaring</a>.',
    ] },
    { title: 'Klachten en recht', items: [
      `Niet tevreden? Mail me op ${mail}. Ik reageer binnen 14 dagen. Voor mediation is er ook een <a href="klachten.html">klachtenregeling</a>.`,
      'Komen we er samen niet uit? Dan kun je naar de bevoegde rechter. Het Nederlandse recht geldt. Woon je in een ander EU-land, dan houd je ook de bescherming van de dwingende regels daar.',
      'Verander ik deze voorwaarden, dan geldt voor jou de versie van de dag waarop je bestelde of tekende.',
    ] },
    { id: 'formulier', title: 'Formulier voor herroeping', items: [
      `Stuur dit alleen als je de overeenkomst wilt herroepen. Kopieer de tekst in een e-mail aan ${mail}, of stuur hem per post.`,
      `<span class="form-box form-model">Aan: ${adres}, ${SITE.email}<br><br>Ik deel u mee dat ik onze overeenkomst over de volgende download of dienst herroep:<br>Besteld op:<br>Naam:<br>Adres:<br>Datum:<br>Handtekening (alleen op papier):</span>`,
    ] },
  ],
  en: [
    { title: 'Who and what this covers', items: [
      'These terms apply to every download you buy from me and to every mediation you agree with me.',
      `“I” means ${SITE.company.name}, the company behind Praten over Erfenis. “You” means you as a client.`,
      'For mediation we also sign a mediation agreement. If that says something different from these terms, the mediation agreement applies.',
      'You always keep your rights as a consumer, even if they are not listed here.',
    ] },
    { title: 'Price and payment', items: [
      'All prices on the site are in euros and include VAT.',
      'You pay for a download when you order it, through PayPal. You pay for mediation in advance.',
      'Is a price clearly a mistake? Then I will contact you. You are not bound to the purchase in that case.',
    ] },
    { title: 'Downloads', items: [
      'After payment you reach a page where you can download the file right away. Not working? Email me and I will fix it.',
      'The product page tells you what you get and what you need to use it.',
      'You may use the file for yourself and your family, and share it with those who help you, such as a notary. You may not resell it or make it public.',
      'What you fill in stays on your own device. I can’t see it, so I can’t recover it either. Please keep a work file yourself.',
      'A download gives general information and a calculation to guide you. It is not legal, financial, tax or notarial advice. Have the outcome checked before you sign anything or file a return.',
    ] },
    { id: 'herroepen', title: 'Right of withdrawal for downloads', items: [
      'When you buy online, you normally have a 14-day cooling-off period. During that time you may withdraw from the purchase without giving a reason.',
      '<b>For a download, your right of withdrawal ends as soon as you start downloading.</b> That is why I ask you to confirm two things before you pay: that you want to be able to download the file right away, and that you know your right of withdrawal then ends. Your consent is also included in the confirmation you get by email.',
      `Not downloaded yet? Then you can withdraw up to 14 days after your order. Use the <a href="herroepen.html">Withdraw from a purchase</a> link at the bottom of every page. Emailing ${mail} or using the form below is fine too. You will get a confirmation, and your money back within 14 days, the same way you paid.`,
    ] },
    { title: 'Is a download not working properly?', items: [
      'A download must do what you can reasonably expect of it. If something doesn’t work, let me know as soon as you can. I will fix it free of charge, within a reasonable time.',
      'Can’t it be fixed? Then you are entitled to a discount or, if the problem is not minor, to your money back. Downloading the file does not end that right.',
    ] },
    { title: 'Mediation', items: [
      'We only start once everyone has signed the mediation agreement. It sets out the price, the confidentiality and what applies if you move or cancel an appointment.',
      ...(reg ? ['The MfN Mediation Regulations apply to the mediation.'] : []),
      'Taking part is voluntary. Anyone may stop at any time.',
      'I guide the conversation and don’t take sides. I don’t decide for you and don’t give legal, financial, tax or notarial advice. I can’t promise that you will reach an agreement.',
      'If I can’t make it, for example because I’m ill, you choose: a new date, or your money back for the part that doesn’t take place.',
    ] },
    { title: 'Right of withdrawal for mediation', items: [
      'Did you agree the mediation at a distance, for example online or by email? Then as a consumer you have a 14-day cooling-off period from the moment the agreement is made.',
      'Do you want to start within those 14 days? Then I will ask you to confirm that explicitly. If you withdraw after that, you only pay for the part already carried out. If the whole mediation has taken place and you agreed to this beforehand, your right of withdrawal ends.',
    ] },
    { title: 'Liability', items: [
      'If I make a mistake and you suffer damage as a result, the rules of the law apply. Tell me as soon as you can, so I can help limit the damage.',
      'A calculation in a download depends on what you fill in and on the rules in force at that time. You and the other heirs decide for yourselves what to do with it.',
    ] },
    { title: 'Your data', items: [
      'How I handle your data is explained in the <a href="privacy.html">privacy statement</a>.',
    ] },
    { title: 'Complaints and law', items: [
      `Not happy? Email me at ${mail}. I will reply within 14 days. For mediation there is also a <a href="klachten.html">complaints procedure</a>.`,
      'Can’t we work it out together? Then you can go to the competent court. Dutch law applies. If you live in another EU country, you also keep the protection of the mandatory rules there.',
      'If I change these terms, the version of the day you ordered or signed applies to you.',
      'This is a translation. If the two versions differ, the Dutch text applies.',
    ] },
    { id: 'formulier', title: 'Withdrawal form', items: [
      `Only send this if you want to withdraw from the agreement. Copy the text into an email to ${mail}, or send it by post.`,
      `<span class="form-box form-model">To: ${adres}, ${SITE.email}<br><br>I hereby give notice that I withdraw from our agreement for the following download or service:<br>Ordered on:<br>Name:<br>Address:<br>Date:<br>Signature (only on paper):</span>`,
    ] },
  ],
};
