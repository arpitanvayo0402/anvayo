<?php
// Emails "Request a school walkthrough" submissions from index.html
// and brochure requests (type "brochure") from brochure-popup.js.
// Upload this file next to index.html (public_html/send-demo.php).

// ---------- Settings ----------
$TO        = 'neel@anvayo.org';
$FROM      = 'neel@anvayo.org';   // MUST be an @anvayo.org mailbox created in Hostinger hPanel → Emails (never a @gmail.com address)
$FROM_NAME = 'Anvayo Website';

// Recommended: send through Hostinger SMTP (much more reliable than PHP mail()).
// Put the password of the $FROM mailbox here. Leave empty to fall back to PHP mail().
$SMTP_HOST = 'smtp.hostinger.com';
$SMTP_PORT = 465;                        // SSL
$SMTP_PASS = '';
// ------------------------------

header('Content-Type: application/json; charset=utf-8');

function reply($ok, $msg, $code = 200) {
    http_response_code($code);
    echo json_encode(['success' => $ok, 'message' => $msg]);
    exit;
}
function logError($msg) {
    @file_put_contents(__DIR__ . '/send-demo-error.log', date('c') . '  ' . $msg . "\n", FILE_APPEND);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(false, 'Method not allowed', 405);

$in = json_decode(file_get_contents('php://input'), true);
if (!is_array($in)) $in = $_POST;

// Honeypot: real visitors never fill this hidden field.
if (!empty($in['website'])) reply(true, 'OK');

$clean = function ($key, $max = 200) use ($in) {
    $v = isset($in[$key]) ? trim((string)$in[$key]) : '';
    $v = str_replace(["\r", "\n"], ' ', $v);
    return mb_substr($v, 0, $max);
};

$name   = $clean('name');
$email  = $clean('email');
$phone  = $clean('phone', 40);
$school = $clean('school');
$size   = $clean('size', 60);
$needs  = isset($in['needs']) ? mb_substr(trim((string)$in['needs']), 0, 3000) : '';

$isBrochure = $clean('type', 20) === 'brochure';
$location   = $clean('location');

if ($isBrochure) {
    $digits = preg_replace('/\D/', '', $phone);
    if ($school === '' || $location === '' || strlen($digits) < 10 || strlen($digits) > 15) {
        reply(false, 'Please fill in all required fields.', 422);
    }
} elseif ($name === '' || $phone === '' || $school === '' || $size === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(false, 'Please fill in all required fields.', 422);
}

$e = function ($s) { return nl2br(htmlspecialchars($s, ENT_QUOTES, 'UTF-8')); };
$rows = [
    'Full name'                   => $name,
    'Official email'              => $email,
    'Phone / WhatsApp'            => $phone,
    'School / institution'        => $school,
    'Number of students'          => $size,
    'Challenges / modules needed' => $needs !== '' ? $needs : '—',
];

$html = '<div style="font-family:Arial,sans-serif;color:#1d1030">'
      . '<h2 style="margin:0 0 14px;color:#7c3aed">New demo request — anvayo.org</h2>'
      . '<table cellpadding="10" cellspacing="0" style="border-collapse:collapse;border:1px solid #e5dcf5;min-width:420px">';
foreach ($rows as $label => $value) {
    $html .= '<tr><td style="background:#f6f0ff;border:1px solid #e5dcf5;font-weight:bold;white-space:nowrap">' . $e($label)
           . '</td><td style="border:1px solid #e5dcf5">' . $e($value) . '</td></tr>';
}
$html .= '</table><p style="color:#6b5e80;font-size:12px;margin-top:14px">Sent ' . date('d M Y, h:i A T')
       . ' · Reply to this email to respond to ' . $e($name) . '.</p></div>';

$enc     = function ($s) { return '=?UTF-8?B?' . base64_encode($s) . '?='; };
$encName = $enc($name);

// Builds the headers + base64 body for one HTML email.
$build = function ($replyTo, $html) use ($FROM, $FROM_NAME, $enc) {
    $headers = [
        'Date: ' . date('r'),
        'From: ' . $enc($FROM_NAME) . ' <' . $FROM . '>',
        'Reply-To: ' . $replyTo,
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@anvayo.org>',
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
    ];
    return [$headers, chunk_split(base64_encode($html))];
};

// 1) Notification to the Anvayo team.
$subject = $enc('New demo request: ' . $school . ' (' . $name . ')');
$replyTo = $encName . ' <' . $email . '>';

// Brochure requests get their own email design. No name or email address is collected there.
if ($isBrochure) {
    $subject = $enc('New brochure request: ' . $school . ' (' . $location . ')');
    $replyTo = $FROM;
    // Indian numbers typed without a country code: 98765 43210 or 098765 43210.
    $intl = strlen($digits) === 10 ? '91' . $digits : (strlen($digits) === 11 && $digits[0] === '0' ? '91' . substr($digits, 1) : $digits);
    $line = function ($label, $value) use ($e) {
        return '<tr><td style="padding:14px 0;border-bottom:1px solid #eee6f8">'
             . '<div style="font-size:12px;color:#6b5e80;margin-bottom:3px">' . $label . '</div>'
             . '<div style="font-size:17px;font-weight:bold;color:#1d1030">' . $e($value) . '</div></td></tr>';
    };
    $html = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3edfb"><tr><td align="center" style="padding:28px 12px">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:540px;background:#ffffff;border-radius:18px;overflow:hidden;font-family:Arial,sans-serif">'
        . '<tr><td bgcolor="#7c3aed" style="background:#7c3aed;background-image:linear-gradient(110deg,#6d28d9,#a34fd0,#c94fae);padding:28px;color:#ffffff">'
        . '<div style="font-size:14px;font-weight:bold">Anvayo School ERP</div>'
        . '<div style="font-size:25px;font-weight:bold;margin-top:8px">New brochure request</div></td></tr>'
        . '<tr><td style="padding:14px 28px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">'
        . $line('School name', $school) . $line('Mobile number', $phone) . $line('Located in', $location) . '</table>'
        . '<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px"><tr>'
        . '<td bgcolor="#7c3aed" style="border-radius:10px"><a href="tel:+' . $intl . '" style="display:inline-block;padding:13px 24px;color:#ffffff;font-size:15px;font-weight:bold;text-decoration:none">Call school</a></td>'
        . '<td width="10"></td>'
        . '<td bgcolor="#15803d" style="border-radius:10px"><a href="https://wa.me/' . $intl . '" style="display:inline-block;padding:13px 24px;color:#ffffff;font-size:15px;font-weight:bold;text-decoration:none">WhatsApp</a></td>'
        . '</tr></table></td></tr>'
        . '<tr><td style="background:#faf7fe;padding:16px 28px;font-size:12px;color:#6b5e80">Sent from the brochure form on anvayo.org · ' . (new DateTime('now', new DateTimeZone('Asia/Kolkata')))->format('d M Y, h:i A T') . '</td></tr>'
        . '</table></td></tr></table>';
}
list($headers, $body) = $build($replyTo, $html);

// 2) Confirmation to the person who filled the form, addressed by name.
$confirmHtml = '<div style="font-family:Arial,sans-serif;color:#1d1030;font-size:15px;line-height:1.6;max-width:560px">'
    . '<p>Dear ' . $e($name) . ',</p>'
    . '<p>Thank you for requesting a walkthrough of <b>Anvayo</b> for <b>' . $e($school) . '</b>. '
    . 'We have received your request and our team will contact you shortly on ' . $e($phone) . ' or at this email to schedule a one-on-one session.</p>'
    . '<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;border:1px solid #e5dcf5;margin:6px 0 16px">';
foreach ($rows as $label => $value) {
    $confirmHtml .= '<tr><td style="background:#f6f0ff;border:1px solid #e5dcf5;font-weight:bold;white-space:nowrap">' . $e($label)
                  . '</td><td style="border:1px solid #e5dcf5">' . $e($value) . '</td></tr>';
}
$confirmHtml .= '</table>'
    . '<p>If you have any questions in the meantime, simply reply to this email.</p>'
    . '<p>Warm regards,<br><b>Neel</b><br>Anvayo<br><a href="mailto:' . $FROM . '" style="color:#7c3aed">' . $FROM . '</a></p></div>';
$confirmSubject = $enc('Your Anvayo walkthrough request, ' . $name);
list($confirmHeaders, $confirmBody) = $build($enc($FROM_NAME) . ' <' . $FROM . '>', $confirmHtml);

// ---------- Send via SMTP ----------
function smtpSend($host, $port, $user, $pass, $from, $to, $subject, $headers, $body, &$err) {
    $fp = @stream_socket_client("ssl://$host:$port", $errno, $errstr, 20);
    if (!$fp) { $err = "connect failed: $errstr ($errno)"; return false; }
    stream_set_timeout($fp, 20);
    $read = function () use ($fp) {
        $data = '';
        while (($line = fgets($fp, 515)) !== false) { $data .= $line; if (isset($line[3]) && $line[3] === ' ') break; }
        return $data;
    };
    $cmd = function ($c, $expect) use ($fp, $read, &$err) {
        if ($c !== null) fwrite($fp, $c . "\r\n");
        $r = $read();
        if ((int)substr($r, 0, 3) !== $expect) { $err = 'SMTP ' . ($c ? explode(' ', $c)[0] : 'greeting') . ' -> ' . trim($r); return false; }
        return true;
    };
    $ok = $cmd(null, 220)
       && $cmd('EHLO anvayo.org', 250)
       && $cmd('AUTH LOGIN', 334)
       && $cmd(base64_encode($user), 334)
       && $cmd(base64_encode($pass), 235)
       && $cmd("MAIL FROM:<$from>", 250)
       && $cmd("RCPT TO:<$to>", 250)
       && $cmd('DATA', 354);
    if ($ok) {
        $msg = implode("\r\n", array_merge(["To: <$to>", "Subject: $subject"], $headers)) . "\r\n\r\n" . $body;
        $msg = preg_replace('/^\./m', '..', $msg);
        $ok = $cmd($msg . "\r\n.", 250);
    }
    fwrite($fp, "QUIT\r\n");
    fclose($fp);
    return $ok;
}

// Sends one email via SMTP (if a password is set) or PHP mail() as a fallback.
function sendOne($to, $subject, $headers, $body, &$err) {
    global $SMTP_HOST, $SMTP_PORT, $SMTP_PASS, $FROM;
    $err = '';
    if ($SMTP_PASS !== '') return smtpSend($SMTP_HOST, $SMTP_PORT, $FROM, $SMTP_PASS, $FROM, $to, $subject, $headers, $body, $err);
    if (mail($to, $subject, $body, implode("\r\n", $headers), '-f' . $FROM)) return true;
    $err = 'mail() returned false';
    return false;
}

$err = '';
if (!sendOne($TO, $subject, $headers, $body, $err)) {
    logError('notification: ' . $err);
    reply(false, 'Mail server error. Please try again.', 500);
}
if ($isBrochure) reply(true, 'Sent'); // no email address to send a confirmation to
// The request already reached the team, so a failed confirmation is only logged.
if (!sendOne($email, $confirmSubject, $confirmHeaders, $confirmBody, $err)) logError('confirmation to ' . $email . ': ' . $err);
reply(true, 'Sent');
