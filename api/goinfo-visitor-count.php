<?php
/**
 * GoInfo visitor counter (v2.0 redesign).
 *
 * POST  -> increment the aggregate count by 1 and return it as JSON.
 * GET   -> return the current count as JSON without incrementing.
 *
 * Privacy: aggregate number only. No IP addresses, user agents, or any
 * per-visitor data are logged or stored. The once-per-day de-duplication
 * happens in the visitor's browser (localStorage/cookie flag), so this
 * endpoint never needs to identify anyone.
 *
 * Storage: goinfo-visitor-count-data.php in this folder, created on first
 * use. It is a .php file whose first statement returns 404 and exits, so
 * the count inside it is not readable over the web. The folder must be
 * writable by PHP (normal on Hostinger). Preserve the data file across
 * redeploys/backups or the count restarts from 0. To seed a starting
 * number, edit the COUNT value inside the data file.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');
header('X-Robots-Tag: noindex, nofollow');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method !== 'GET' && $method !== 'POST') {
    http_response_code(405);
    header('Allow: GET, POST');
    echo json_encode(['error' => 'method_not_allowed']);
    exit;
}

$dataFile = __DIR__ . '/goinfo-visitor-count-data.php';
$handle = @fopen($dataFile, 'c+');
if ($handle === false) {
    http_response_code(500);
    echo json_encode(['error' => 'counter_unavailable']);
    exit;
}

$count = 0;
if (flock($handle, LOCK_EX)) {
    $contents = stream_get_contents($handle);
    if (is_string($contents) && preg_match('/COUNT:(\d+)/', $contents, $m) === 1) {
        $count = (int) $m[1];
    }

    if ($method === 'POST') {
        $count++;
    }

    // (Re)write the guarded data file while still holding the lock, so
    // concurrent visitors cannot lose increments or corrupt the file.
    $payload = "<?php http_response_code(404); exit; /*COUNT:" . $count . "*/ ?>\n";
    rewind($handle);
    ftruncate($handle, 0);
    fwrite($handle, $payload);
    fflush($handle);
    flock($handle, LOCK_UN);
} else {
    fclose($handle);
    http_response_code(500);
    echo json_encode(['error' => 'counter_unavailable']);
    exit;
}
fclose($handle);

echo json_encode(['count' => $count]);
