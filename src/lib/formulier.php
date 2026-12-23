<?php
// Verwerkt twee formulieren: de herroeping (herroepen.html) en de bevestiging van een bestelling (bedankt-<code>.html).
// Stuurt een e-mail naar de klant en een naar Michael, en gaat daarna terug naar de pagina. Bewaart zelf niets.
// Gebouwd door src/pages/formulier.php.ts, die de gegevens hieronder invult. Heeft PHP-hosting nodig.
declare(strict_types=1);
date_default_timezone_set('Europe/Amsterdam');
$cfg = json_decode(<<<'JSON'
%%GEGEVENS%%
JSON, true);

function veld(string $naam, int $max): string {
    $v = $_POST[$naam] ?? '';
    $v = is_string($v) ? trim((string) preg_replace('/[\x00-\x1F\x7F]+/', ' ', $v)) : '';
    return mb_substr($v, 0, $max);
}
function terug(string $pagina, string $anker): never {
    header('Location: ' . $pagina . '#' . $anker, true, 303);
    exit;
}
function stuur(array $cfg, string $aan, string $onderwerp, string $tekst, string $antwoord): bool {
    $kop = [
        'From' => mb_encode_mimeheader($cfg['naam'], 'UTF-8') . ' <' . $cfg['mail'] . '>',
        'Reply-To' => $antwoord,
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => 'base64',
    ];
    return mail($aan, mb_encode_mimeheader($onderwerp, 'UTF-8'), chunk_split(base64_encode($tekst)), $kop, '-f' . $cfg['mail']);
}
/** De voorwaarden als gewone tekst, zodat de klant ze in de e-mail zelf bewaart. */
function voorwaarden(string $lang): string {
    $html = (string) file_get_contents(__DIR__ . ($lang === 'en' ? '/en' : '') . '/voorwaarden.html');
    if (!preg_match('~<main>(.*)</main>~s', $html, $m)) return '';
    $t = (string) preg_replace(['~<button.*?</button>~s', '~\s+~', '~<br\s*/?>|</dd>~', '~</(p|h1|h2|li|dl|span)>~', '~</dt>~'], ['', ' ', "\n", "\n\n", ': '], $m[1]);
    $t = html_entity_decode(strip_tags($t), ENT_QUOTES | ENT_HTML5, 'UTF-8');
    return trim((string) preg_replace(['~[ \t]*\n[ \t]*~', '~\n{3,}~'], ["\n", "\n\n"], $t));
}

$pagina = veld('terug', 80);
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST' || !preg_match('~^(en/)?(herroepen|bedankt-[0-9a-f]{24})\.html$~', $pagina, $m)) {
    http_response_code(400);
    exit('400');
}
$lang = $m[1] === 'en/' ? 'en' : 'nl';
$herroeping = $m[2] === 'herroepen';
$en = $lang === 'en';
if (veld('website', 10) !== '') terug($pagina, 'klaar'); // onzichtbaar veld, alleen robots vullen het in

$mail = veld('email', 200);
$product = $cfg['producten'][veld('product', 80)] ?? null;
if (!filter_var($mail, FILTER_VALIDATE_EMAIL) || !$product) terug($pagina, 'fout');
$wat = $product[$lang];
$nu = date('d-m-Y H:i') . ' (Amsterdam)';
$site = $cfg['site'] . '/' . ($en ? 'en/' : '');

if ($herroeping) {
    $naam = veld('naam', 100);
    $nummer = veld('bestelnummer', 40);
    // Naam en nummer gaan mee in de e-mail; zonder links kan niemand het formulier voor spam gebruiken.
    if ($naam === '' || preg_match('~[<>/@]|www\.~i', $naam . $nummer)) terug($pagina, 'fout');
    $gegevens = $en
        ? "Order: $wat\nName: $naam\nEmail: $mail\nPayPal transaction ID: " . ($nummer ?: 'not given') . "\nReceived: $nu"
        : "Bestelling: $wat\nNaam: $naam\nE-mail: $mail\nTransactiecode PayPal: " . ($nummer ?: 'niet ingevuld') . "\nOntvangen: $nu";
    $onderwerp = $en ? "Your withdrawal: $wat" : "Je herroeping: $wat";
    $tekst = $en
        ? "Hello,\n\nI have received your withdrawal. You told me that you withdraw from the agreement for this order:\n\n$gegevens\n\nIf you had not started downloading, you will get your money back within 14 days, the same way you paid. If you had, your right of withdrawal had already ended. I will let you know either way.\n\n{$cfg['ondertekening']}"
        : "Hallo,\n\nIk heb je herroeping ontvangen. Je liet weten dat je de overeenkomst over deze bestelling herroept:\n\n$gegevens\n\nHad je het downloaden nog niet gestart? Dan krijg je binnen 14 dagen je geld terug, op dezelfde manier als je betaalde. Had je dat wel, dan was je herroepingsrecht al vervallen. Je hoort het in beide gevallen van me.\n\n{$cfg['ondertekening']}";
    $intern = "Herroeping via de site. Controleer de bestelling in PayPal.\n\n$gegevens";
} else {
    if (veld('akkoord', 5) !== 'ja') terug($pagina, 'fout');
    $prijs = '€ ' . $product['prijs'];
    $onderwerp = $en ? "Confirmation of your order: $wat" : "Bevestiging van je bestelling: $wat";
    $tekst = $en
        ? "Hello,\n\nThank you for your order.\n\nProduct: $wat\nPrice: $prijs including VAT, paid through PayPal\nConfirmed: $nu\nDownload page: {$cfg['site']}/$pagina\n\nYour consent\nYou asked to download the file right away, and stated that your right of withdrawal ends as soon as you start downloading.\n\nNot downloaded yet and changed your mind? You can withdraw up to 14 days after your order: {$site}herroepen.html\n\n{$cfg['ondertekening']}\n\n----------\n\n"
        : "Hallo,\n\nDank je wel voor je bestelling.\n\nProduct: $wat\nPrijs: $prijs inclusief btw, betaald via PayPal\nBevestigd: $nu\nDownloadpagina: {$cfg['site']}/$pagina\n\nJe akkoord\nJe vroeg om het bestand meteen te kunnen downloaden, en verklaarde dat je herroepingsrecht vervalt zodra je het downloaden start.\n\nNog niet gedownload en toch bedacht? Tot 14 dagen na je bestelling kun je herroepen: {$site}herroepen.html\n\n{$cfg['ondertekening']}\n\n----------\n\n";
    $tekst .= voorwaarden($lang);
    $intern = "Bevestiging van een bestelling, met akkoord over het herroepingsrecht. De betaling zelf staat in PayPal.\n\nProduct: $wat\nE-mail: $mail\nAkkoord: $nu";
}
// Michael krijgt altijd bericht, ook als de e-mail naar de klant niet lukt.
$intern_ok = stuur($cfg, $cfg['mail'], $herroeping ? "Herroeping: $wat" : "Bestelling: $wat", $intern, $mail);
$klant_ok = stuur($cfg, $mail, $onderwerp, $tekst, $cfg['mail']);
terug($pagina, $intern_ok && $klant_ok ? 'klaar' : 'fout');
