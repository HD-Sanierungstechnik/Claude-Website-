<?php
// Auftragszettel -> E-Mail an die Werkstatt. Läuft auf jedem Hosting mit PHP und mail().
// Ohne PHP: siehe README.md (Alternativen).
declare(strict_types=1);
date_default_timezone_set('Europe/Berlin');

const EMPFAENGER = 'kfz-werkstatt.kern@hotmail.com';      // bei eigener Domain ersetzen
const ABSENDER   = 'webseite@kfz-kern.de';                 // muss zur Domain des Hostings passen
const BETREFF    = 'Neue Anfrage über die Website';

function feld(string $name, int $max = 500): string {
    $v = $_POST[$name] ?? '';
    if (!is_string($v)) return '';
    $v = trim(str_replace(["\r", "\0"], '', $v));
    return mb_substr($v, 0, $max);
}
function zurueck(string $ziel): never { header('Location: ' . $ziel, true, 303); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') zurueck('/kontakt/#anfrage');

// Spamschutz: Honigtopf muss leer sein, Formular muss mindestens 3 s offen gewesen sein.
if (feld('website') !== '') zurueck('/danke/');
$ts = (int) feld('ts', 20);
if ($ts > 0 && time() - $ts < 3) zurueck('/danke/');

$name    = feld('name', 120);
$telefon = feld('telefon', 60);
$email   = feld('email', 160);
if ($name === '' || $telefon === '' || feld('datenschutz') !== 'ja') zurueck('/kontakt/#anfrage');
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) $email = '';

$anliegen = array_filter(array_map(
    fn($a) => is_string($a) ? mb_substr(trim($a), 0, 80) : '',
    is_array($_POST['anliegen'] ?? null) ? $_POST['anliegen'] : []
));

$text = implode("\n", [
    'Neue Anfrage über den Auftragszettel auf der Website',
    str_repeat('-', 48),
    'Anliegen:     ' . ($anliegen ? implode(', ', $anliegen) : '–'),
    'Fahrzeug:     ' . (feld('fahrzeug', 160) ?: '–'),
    'Wunschtermin: ' . (feld('wunschtermin', 160) ?: '–'),
    '',
    'Beschreibung:',
    feld('nachricht', 3000) ?: '–',
    '',
    'Name:         ' . $name,
    'Telefon:      ' . $telefon,
    'E-Mail:       ' . ($email ?: '–'),
    '',
    'Eingegangen:  ' . date('d.m.Y H:i'),
]);

$header = [
    'From: Website Kfz-Werkstatt Kern <' . ABSENDER . '>',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];
if ($email !== '') $header[] = 'Reply-To: ' . $email;

$ok = mail(EMPFAENGER, '=?UTF-8?B?' . base64_encode(BETREFF . ': ' . $name) . '?=', $text, implode("\r\n", $header));
zurueck($ok ? '/danke/' : '/kontakt/?fehler=1#anfrage');
