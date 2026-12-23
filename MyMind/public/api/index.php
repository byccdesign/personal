<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

ini_set('session.use_strict_mode', '1');
session_name('MYMINDSESSID');
$scriptPath = '/' . ltrim(str_replace('\\', '/', (string) ($_SERVER['SCRIPT_NAME'] ?? '/api/index.php')), '/');
$sessionPath = preg_replace('#/(?:public/)?api/index\.php$#i', '', $scriptPath);
if (!is_string($sessionPath) || $sessionPath === '') $sessionPath = '/';
session_set_cookie_params([
    'path' => $sessionPath,
    'httponly' => true,
    'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    'samesite' => 'Strict',
]);
session_start();

function reply(array $payload, int $status = 200): never
{
    http_response_code($status);
    $json = json_encode($payload, JSON_UNESCAPED_SLASHES);
    if (!is_string($json)) $json = '{"error":"Response encoding failed"}';
    $acceptsGzip = str_contains(strtolower((string) ($_SERVER['HTTP_ACCEPT_ENCODING'] ?? '')), 'gzip');
    if ($acceptsGzip && function_exists('gzencode') && strlen($json) > 1024) {
        $compressed = gzencode($json, 6);
        if (is_string($compressed)) {
            header('Content-Encoding: gzip');
            header('Vary: Accept-Encoding');
            header('Content-Length: ' . strlen($compressed));
            echo $compressed;
            exit;
        }
    }
    header('Content-Length: ' . strlen($json));
    echo $json;
    exit;
}

function body(): array
{
    $raw = file_get_contents('php://input') ?: '{}';
    if (strtolower((string) ($_SERVER['HTTP_CONTENT_ENCODING'] ?? '')) === 'gzip' && function_exists('gzdecode')) {
        $decodedBody = gzdecode($raw);
        if ($decodedBody !== false) $raw = $decodedBody;
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function public_annotations(array $annotations): array
{
    return array_map(static function (array $annotation): array {
        unset($annotation['editTokenHash']);
        $annotation['replies'] = array_map(static function (array $reply): array {
            unset($reply['editTokenHash']);
            return $reply;
        }, is_array($annotation['replies'] ?? null) ? $annotation['replies'] : []);
        return $annotation;
    }, $annotations);
}

function graph_pages(array $graph): array
{
    $pages = is_array($graph['pages'] ?? null) ? array_values(array_filter($graph['pages'], 'is_array')) : [];
    if (!$pages) {
        $pages = [[
            'id' => (string) ($graph['activePageId'] ?? 'page-1'),
            'name' => 'Page 1',
            'nodes' => is_array($graph['nodes'] ?? null) ? $graph['nodes'] : [],
            'edges' => is_array($graph['edges'] ?? null) ? $graph['edges'] : [],
            'drawings' => is_array($graph['drawings'] ?? null) ? $graph['drawings'] : [],
            'annotations' => is_array($graph['annotations'] ?? null) ? $graph['annotations'] : [],
        ]];
    }
    return $pages;
}

function clean_page(array $page, int $index, array $existingAnnotations = [], array $deletedAnnotations = [], array $deletedReplies = []): array
{
    $pageId = substr((string) ($page['id'] ?? ('page-' . ($index + 1))), 0, 96);
    return [
        'id' => $pageId,
        'name' => mb_substr(trim(strip_tags((string) ($page['name'] ?? ('Page ' . ($index + 1))))) ?: ('Page ' . ($index + 1)), 0, 60),
        'nodes' => is_array($page['nodes'] ?? null) ? array_values($page['nodes']) : [],
        'edges' => is_array($page['edges'] ?? null) ? array_values($page['edges']) : [],
        'drawings' => is_array($page['drawings'] ?? null) ? array_values($page['drawings']) : [],
        'annotations' => merge_annotations(is_array($page['annotations'] ?? null) ? $page['annotations'] : [], $existingAnnotations, $deletedAnnotations, $deletedReplies),
    ];
}

function merge_annotations(array $incoming, array $existing, array $deletedAnnotations, array $deletedReplies): array
{
    $existingIds = array_fill_keys(array_filter(array_map(static fn ($item) => is_array($item) ? (string) ($item['id'] ?? '') : '', $existing)), true);
    $existingById = [];
    foreach ($existing as $item) if (is_array($item) && !empty($item['id'])) $existingById[(string) $item['id']] = $item;
    $usedNumbers = array_fill_keys(array_map(static fn ($item) => (int) ($item['number'] ?? 0), $existing), true);
    $maxNumber = $usedNumbers ? max(array_keys($usedNumbers)) : 0;
    foreach ($incoming as &$annotation) {
        if (!is_array($annotation)) continue;
        $annotationId = (string) ($annotation['id'] ?? '');
        $number = (int) ($annotation['number'] ?? 0);
        if (!isset($existingIds[$annotationId]) && ($number < 1 || isset($usedNumbers[$number]))) $annotation['number'] = ++$maxNumber;
        $usedNumbers[(int) ($annotation['number'] ?? 0)] = true;
        if (!isset($existingById[$annotationId])) continue;
        $existingAnnotation = $existingById[$annotationId];
        if (!empty($existingAnnotation['editTokenHash'])) $annotation['editTokenHash'] = $existingAnnotation['editTokenHash'];
        $existingReplies = is_array($existingAnnotation['replies'] ?? null) ? $existingAnnotation['replies'] : [];
        $incomingReplies = is_array($annotation['replies'] ?? null) ? $annotation['replies'] : [];
        $existingRepliesById = [];
        foreach ($existingReplies as $reply) if (is_array($reply) && !empty($reply['id'])) $existingRepliesById[(string) $reply['id']] = $reply;
        $incomingReplyIds = [];
        foreach ($incomingReplies as &$reply) {
            if (!is_array($reply)) continue;
            $replyId = (string) ($reply['id'] ?? '');
            if ($replyId !== '') $incomingReplyIds[$replyId] = true;
            if ($replyId !== '' && !empty($existingRepliesById[$replyId]['editTokenHash'])) $reply['editTokenHash'] = $existingRepliesById[$replyId]['editTokenHash'];
        }
        unset($reply);
        foreach ($existingReplies as $reply) {
            $replyId = is_array($reply) ? (string) ($reply['id'] ?? '') : '';
            if ($replyId !== '' && !isset($incomingReplyIds[$replyId]) && !isset($deletedReplies[$replyId])) $incomingReplies[] = $reply;
        }
        $annotation['replies'] = $incomingReplies;
    }
    unset($annotation);
    $knownIds = array_fill_keys(array_filter(array_map(static fn ($item) => is_array($item) ? (string) ($item['id'] ?? '') : '', $incoming)), true);
    foreach ($existing as $annotation) {
        $annotationId = is_array($annotation) ? (string) ($annotation['id'] ?? '') : '';
        if ($annotationId !== '' && !isset($knownIds[$annotationId]) && !isset($deletedAnnotations[$annotationId])) $incoming[] = $annotation;
    }
    return $incoming;
}

function document_from_row(array $row): array
{
    $graph = json_decode((string) $row['graph_json'], true);
    if (!is_array($graph)) {
        $graph = ['nodes' => [], 'edges' => []];
    }

    $pages = graph_pages($graph);
    foreach ($pages as &$page) $page['annotations'] = public_annotations(is_array($page['annotations'] ?? null) ? $page['annotations'] : []);
    unset($page);
    $activePageId = (string) ($graph['activePageId'] ?? ($pages[0]['id'] ?? 'page-1'));
    $activePage = $pages[0];
    foreach ($pages as $page) if ((string) ($page['id'] ?? '') === $activePageId) { $activePage = $page; break; }
    return [
        'id' => $row['id'],
        'title' => $row['title'],
        'slug' => $row['slug'],
        'shared' => (bool) $row['is_shared'],
        'guestEditable' => !empty($graph['guestEditable']),
        'folderId' => !empty($graph['folderId']) ? (string) $graph['folderId'] : null,
        'updatedAt' => $row['updated_at'],
        'revision' => (int) ($row['revision'] ?? 0),
        'activePageId' => $activePageId,
        'pages' => $pages,
        'workspaceType' => (string) ($graph['workspaceType'] ?? ''),
        'uxMapping' => is_array($graph['uxMapping'] ?? null) ? $graph['uxMapping'] : null,
        'nodes' => is_array($activePage['nodes'] ?? null) ? $activePage['nodes'] : [],
        'edges' => is_array($activePage['edges'] ?? null) ? $activePage['edges'] : [],
        'drawings' => is_array($activePage['drawings'] ?? null) ? $activePage['drawings'] : [],
        'annotations' => is_array($activePage['annotations'] ?? null) ? $activePage['annotations'] : [],
    ];
}

function ensure_sync_row(PDO $pdo, string $documentId): void
{
    $statement = $pdo->prepare('INSERT IGNORE INTO mind_document_sync (document_id, revision) VALUES (?, 0)');
    $statement->execute([$documentId]);
}

function locked_revision(PDO $pdo, string $documentId): int
{
    ensure_sync_row($pdo, $documentId);
    $statement = $pdo->prepare('SELECT revision FROM mind_document_sync WHERE document_id = ? FOR UPDATE');
    $statement->execute([$documentId]);
    return (int) ($statement->fetchColumn() ?: 0);
}

function bump_revision(PDO $pdo, string $documentId): int
{
    ensure_sync_row($pdo, $documentId);
    $statement = $pdo->prepare('UPDATE mind_document_sync SET revision = revision + 1, updated_at = CURRENT_TIMESTAMP WHERE document_id = ?');
    $statement->execute([$documentId]);
    $statement = $pdo->prepare('SELECT revision FROM mind_document_sync WHERE document_id = ?');
    $statement->execute([$documentId]);
    return (int) ($statement->fetchColumn() ?: 0);
}

function revision_conflict(array $payload, int $currentRevision): bool
{
    return array_key_exists('baseRevision', $payload) && (int) $payload['baseRevision'] !== $currentRevision;
}

function document_select_columns(): string
{
    return 'd.id, d.title, d.slug, d.is_shared, d.graph_json, d.updated_at, COALESCE(s.revision, 0) AS revision';
}

function shared_document_row(PDO $pdo, string $slug, string $columns, bool $withSync = false, bool $forUpdate = false): array|false
{
    $slug = substr(trim($slug), 0, 96);
    $suffix = preg_match('/-([a-z0-9]{4})$/i', $slug, $matches) ? strtolower($matches[1]) : '';
    $join = $withSync ? ' LEFT JOIN mind_document_sync s ON s.document_id = d.id' : '';
    $lock = $forUpdate ? ' FOR UPDATE' : '';
    $statement = $pdo->prepare(
        'SELECT ' . $columns . ' FROM mind_documents d' . $join .
        ' WHERE d.is_shared = 1 AND (d.slug = ? OR (? <> "" AND RIGHT(d.id, 4) = ?))' .
        ' ORDER BY CASE WHEN d.slug = ? THEN 0 ELSE 1 END LIMIT 1' . $lock
    );
    $statement->execute([$slug, $suffix, $suffix, $slug]);
    return $statement->fetch();
}

function document_list_select_columns(): string
{
    // JSON_VALID prevents one malformed legacy row from failing the whole list,
    // while keeping every full canvas body out of PHP memory and the response.
    return 'd.id, d.title, d.slug, d.is_shared, d.updated_at, COALESCE(s.revision, 0) AS revision,
        CASE
            WHEN JSON_VALID(d.graph_json)
            THEN JSON_UNQUOTE(JSON_EXTRACT(d.graph_json, "$.folderId"))
            ELSE NULL
        END AS folder_id,
        CASE
            WHEN JSON_VALID(d.graph_json)
            THEN CASE
                WHEN JSON_UNQUOTE(JSON_EXTRACT(d.graph_json, "$.guestEditable")) IN ("true", "1") THEN 1
                ELSE 0
            END
            ELSE 0
        END AS guest_editable,
        CASE
            WHEN JSON_VALID(d.graph_json)
            THEN JSON_UNQUOTE(JSON_EXTRACT(d.graph_json, "$.workspaceType"))
            ELSE NULL
        END AS workspace_type';
}

function document_metadata_from_row(array $row): array
{
    $folderId = trim((string) ($row['folder_id'] ?? ''));
    return [
        'id' => (string) $row['id'],
        'title' => (string) $row['title'],
        'slug' => (string) $row['slug'],
        'shared' => (bool) $row['is_shared'],
        'guestEditable' => !empty($row['guest_editable']),
        'workspaceType' => (string) ($row['workspace_type'] ?? ''),
        'folderId' => $folderId !== '' && strtolower($folderId) !== 'null' ? $folderId : null,
        'updatedAt' => (string) $row['updated_at'],
        'revision' => (int) ($row['revision'] ?? 0),
    ];
}

function document_preview_from_graph(array $graph): array
{
    $pages = graph_pages($graph);
    $activePageId = (string) ($graph['activePageId'] ?? ($pages[0]['id'] ?? 'page-1'));
    $activePage = $pages[0] ?? ['nodes' => [], 'edges' => [], 'drawings' => []];
    foreach ($pages as $page) {
        if ((string) ($page['id'] ?? '') === $activePageId) { $activePage = $page; break; }
    }

    $allowedNodeFields = array_fill_keys([
        'id', 'type', 'shape', 'shapeKind', 'x', 'y', 'width', 'height', 'rotation',
        'color', 'fillColor', 'outlineColor', 'strokeWidth', 'label', 'subtitle',
        'fontSize', 'textFit', 'linkDisplay', 'aspectRatio', 'cropAspect',
    ], true);
    $nodes = [];
    foreach (array_slice(is_array($activePage['nodes'] ?? null) ? $activePage['nodes'] : [], 0, 32) as $node) {
        if (!is_array($node) || empty($node['id'])) continue;
        $nodes[] = array_intersect_key($node, $allowedNodeFields);
    }
    $nodeIds = array_fill_keys(array_map(static fn (array $node): string => (string) $node['id'], $nodes), true);

    $edges = [];
    foreach (array_slice(is_array($activePage['edges'] ?? null) ? $activePage['edges'] : [], 0, 64) as $edge) {
        if (!is_array($edge)) continue;
        $source = (string) ($edge['source'] ?? '');
        $target = (string) ($edge['target'] ?? '');
        if (!isset($nodeIds[$source], $nodeIds[$target])) continue;
        $edges[] = ['id' => (string) ($edge['id'] ?? ($source . '-' . $target)), 'source' => $source, 'target' => $target];
    }

    $drawings = [];
    foreach (array_slice(is_array($activePage['drawings'] ?? null) ? $activePage['drawings'] : [], 0, 12) as $drawing) {
        if (!is_array($drawing)) continue;
        $sourcePoints = is_array($drawing['points'] ?? null) ? array_values($drawing['points']) : [];
        $pointCount = count($sourcePoints);
        $step = max(1, (int) ceil($pointCount / 64));
        $points = [];
        for ($index = 0; $index < $pointCount; $index += $step) {
            $point = $sourcePoints[$index];
            if (!is_array($point)) continue;
            $points[] = ['x' => (float) ($point['x'] ?? 0), 'y' => (float) ($point['y'] ?? 0)];
        }
        if ($pointCount > 1 && ($pointCount - 1) % $step !== 0 && is_array($sourcePoints[$pointCount - 1])) {
            $point = $sourcePoints[$pointCount - 1];
            $points[] = ['x' => (float) ($point['x'] ?? 0), 'y' => (float) ($point['y'] ?? 0)];
        }
        if ($points) $drawings[] = [
            'id' => (string) ($drawing['id'] ?? ('drawing-' . count($drawings))),
            'points' => $points,
            'color' => (string) ($drawing['color'] ?? '#697386'),
            'width' => max(.5, min(40, (float) ($drawing['width'] ?? 2.4))),
            'mode' => (string) ($drawing['mode'] ?? 'pen'),
        ];
    }

    return ['nodes' => $nodes, 'edges' => $edges, 'drawings' => $drawings];
}

function public_http_target(string $value): ?array
{
    if (!filter_var($value, FILTER_VALIDATE_URL)) return null;
    $parts = parse_url($value);
    $scheme = strtolower((string) ($parts['scheme'] ?? ''));
    $host = strtolower((string) ($parts['host'] ?? ''));
    if (!in_array($scheme, ['http', 'https'], true) || $host === '' || isset($parts['user']) || isset($parts['pass'])) return null;
    $addresses = filter_var($host, FILTER_VALIDATE_IP) ? [$host] : (gethostbynamel($host) ?: []);
    foreach ($addresses as $address) {
        if (filter_var($address, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
            return ['url' => $value, 'host' => $host, 'ip' => $address, 'port' => (int) ($parts['port'] ?? ($scheme === 'https' ? 443 : 80))];
        }
    }
    return null;
}

function absolute_asset_url(string $base, string $asset): ?string
{
    $asset = trim(html_entity_decode($asset, ENT_QUOTES | ENT_HTML5));
    if ($asset === '' || str_starts_with(strtolower($asset), 'data:')) return null;
    if (preg_match('#^https?://#i', $asset)) return public_http_target($asset) ? $asset : null;
    $parts = parse_url($base);
    if (!$parts || empty($parts['scheme']) || empty($parts['host'])) return null;
    $origin = $parts['scheme'] . '://' . $parts['host'] . (isset($parts['port']) ? ':' . $parts['port'] : '');
    if (str_starts_with($asset, '//')) return absolute_asset_url($base, $parts['scheme'] . ':' . $asset);
    if (str_starts_with($asset, '/')) return $origin . $asset;
    $path = (string) ($parts['path'] ?? '/');
    return $origin . rtrim(str_replace('\\', '/', dirname($path)), '/') . '/' . $asset;
}

function xpath_value(DOMXPath $xpath, array $queries): string
{
    foreach ($queries as $query) {
        $node = $xpath->query($query)?->item(0);
        $value = trim((string) ($node?->nodeValue ?? ''));
        if ($value !== '') return $value;
    }
    return '';
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    reply(['ok' => true]);
}

$action = $_GET['action'] ?? 'list';

if ($action === 'logout' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        setcookie(session_name(), '', [
            'expires' => time() - 42000,
            'path' => $sessionPath,
            'httponly' => true,
            'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
            'samesite' => 'Strict',
        ]);
    }
    session_destroy();
    reply(['ok' => true]);
}

if ($action === 'youtube-thumbnail' && $_SERVER['REQUEST_METHOD'] === 'GET') {
    $videoId = trim((string) ($_GET['id'] ?? ''));
    if (!preg_match('/^[A-Za-z0-9_-]{6,20}$/', $videoId)) reply(['error' => 'Invalid YouTube video id'], 422);
    if (!function_exists('curl_init')) reply(['error' => 'Thumbnail proxy unavailable'], 501);
    foreach (['maxresdefault.jpg', 'hqdefault.jpg', 'mqdefault.jpg'] as $variant) {
        $handle = curl_init('https://i.ytimg.com/vi/' . rawurlencode($videoId) . '/' . $variant);
        curl_setopt_array($handle, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => false,
            CURLOPT_CONNECTTIMEOUT => 4,
            CURLOPT_TIMEOUT => 8,
            CURLOPT_USERAGENT => 'MyMind Thumbnail Proxy/1.0',
        ]);
        $image = curl_exec($handle);
        $status = (int) curl_getinfo($handle, CURLINFO_RESPONSE_CODE);
        $contentType = strtolower((string) curl_getinfo($handle, CURLINFO_CONTENT_TYPE));
        if ($status === 200 && is_string($image) && $image !== '' && str_starts_with($contentType, 'image/') && strlen($image) <= 5 * 1024 * 1024) {
            header('Content-Type: ' . $contentType);
            header('Cache-Control: public, max-age=86400, stale-while-revalidate=604800');
            echo $image;
            exit;
        }
    }
    reply(['error' => 'YouTube thumbnail unavailable'], 502);
}

if ($action === 'link-preview' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $payload = body();
    $target = public_http_target(trim((string) ($payload['url'] ?? '')));
    if (!$target) reply(['error' => 'Invalid or private URL'], 422);
    if (!function_exists('curl_init') || !class_exists('DOMDocument')) reply(['error' => 'Link previews are unavailable'], 501);

    $html = '';
    $handle = curl_init($target['url']);
    curl_setopt_array($handle, [
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_CONNECTTIMEOUT => 4,
        CURLOPT_TIMEOUT => 8,
        CURLOPT_USERAGENT => 'MyMind Link Preview/1.0',
        CURLOPT_HTTPHEADER => ['Accept: text/html,application/xhtml+xml'],
        CURLOPT_RESOLVE => [$target['host'] . ':' . $target['port'] . ':' . $target['ip']],
        CURLOPT_WRITEFUNCTION => static function ($curl, string $chunk) use (&$html): int {
            $remaining = 524288 - strlen($html);
            if ($remaining <= 0) return 0;
            $html .= substr($chunk, 0, $remaining);
            return strlen($chunk) <= $remaining ? strlen($chunk) : 0;
        },
    ]);
    curl_exec($handle);
    $status = (int) curl_getinfo($handle, CURLINFO_RESPONSE_CODE);
    $contentType = strtolower((string) curl_getinfo($handle, CURLINFO_CONTENT_TYPE));
    if ($status < 200 || $status >= 300 || $html === '' || ($contentType !== '' && !str_contains($contentType, 'html'))) reply(['error' => 'Preview unavailable'], 422);

    libxml_use_internal_errors(true);
    $dom = new DOMDocument();
    $dom->loadHTML('<?xml encoding="utf-8" ?>' . $html, LIBXML_NONET | LIBXML_NOWARNING | LIBXML_NOERROR);
    $xpath = new DOMXPath($dom);
    $title = xpath_value($xpath, ['//meta[@property="og:title"]/@content', '//meta[@name="twitter:title"]/@content', '//title']);
    $description = xpath_value($xpath, ['//meta[@property="og:description"]/@content', '//meta[@name="description"]/@content', '//meta[@name="twitter:description"]/@content']);
    $image = absolute_asset_url($target['url'], xpath_value($xpath, ['//meta[@property="og:image"]/@content', '//meta[@name="twitter:image"]/@content']));
    $icon = absolute_asset_url($target['url'], xpath_value($xpath, ['//link[contains(translate(@rel,"ICON","icon"),"icon")]/@href']));
    libxml_clear_errors();
    reply([
        'title' => mb_substr(strip_tags($title), 0, 180),
        'description' => mb_substr(strip_tags($description), 0, 280),
        'image' => $image,
        'icon' => $icon,
    ]);
}

if ($action === 'embed-check' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $payload = body();
    $target = public_http_target(trim((string) ($payload['url'] ?? '')));
    if (!$target) reply(['error' => 'Invalid or private URL'], 422);
    if (!function_exists('curl_init')) reply(['embeddable' => true, 'status' => 'unknown']);

    $headers = [];
    $handle = curl_init($target['url']);
    curl_setopt_array($handle, [
        CURLOPT_NOBODY => true,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_CONNECTTIMEOUT => 4,
        CURLOPT_TIMEOUT => 8,
        CURLOPT_USERAGENT => 'MyMind Embed Check/1.0',
        CURLOPT_RESOLVE => [$target['host'] . ':' . $target['port'] . ':' . $target['ip']],
        CURLOPT_HEADERFUNCTION => static function ($curl, string $line) use (&$headers): int {
            $separator = strpos($line, ':');
            if ($separator !== false) {
                $name = strtolower(trim(substr($line, 0, $separator)));
                $value = trim(substr($line, $separator + 1));
                if ($name !== '') $headers[$name][] = $value;
            }
            return strlen($line);
        },
    ]);
    $completed = curl_exec($handle);
    $status = (int) curl_getinfo($handle, CURLINFO_RESPONSE_CODE);
    if ($completed === false || $status === 405 || $status === 501 || $status === 0) {
        reply(['embeddable' => true, 'status' => 'unknown']);
    }

    $frameOptions = strtolower(implode(';', $headers['x-frame-options'] ?? []));
    $contentSecurityPolicy = strtolower(implode(';', $headers['content-security-policy'] ?? []));
    $blockedByFrameOptions = str_contains($frameOptions, 'deny') || str_contains($frameOptions, 'sameorigin');
    $blockedByCsp = preg_match("/(?:^|;)\\s*frame-ancestors\\s+(?:'none'|'self')\\s*(?:;|$)/i", $contentSecurityPolicy) === 1;
    $blockedByResponse = in_array($status, [401, 403, 451], true);

    if ($blockedByFrameOptions || $blockedByCsp || $blockedByResponse) {
        reply([
            'embeddable' => false,
            'status' => 'blocked',
            'message' => 'This website does not allow its pages to be displayed inside another site.',
        ]);
    }

    reply(['embeddable' => true, 'status' => 'allowed']);
}

$configPath = __DIR__ . '/config.php';
if (!is_file($configPath)) {
    reply(['error' => 'Database is not configured. Copy config.example.php to config.php.'], 503);
}

try {
    $config = require $configPath;
    $requestHost = strtolower(preg_replace('/:\d+$/', '', (string) ($_SERVER['HTTP_HOST'] ?? '')));
    $useLocalDatabase = in_array($requestHost, ['localhost', '127.0.0.1', '::1'], true)
        && isset($config['local_dsn'], $config['local_username'], $config['local_password']);
    $pdo = new PDO(
        $useLocalDatabase ? $config['local_dsn'] : $config['dsn'],
        $useLocalDatabase ? $config['local_username'] : $config['username'],
        $useLocalDatabase ? $config['local_password'] : $config['password'],
        [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );
    if ($action === 'login' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        $payload = body();
        $valid = isset($config['app_password_hash']) && password_verify((string) ($payload['password'] ?? ''), (string) $config['app_password_hash']);
        if (!$valid) reply(['error' => 'Invalid password'], 401);
        session_regenerate_id(true);
        $_SESSION['mymind_authenticated'] = true;
        reply(['ok' => true]);
    }

    if ($action === 'shared' && $_SERVER['REQUEST_METHOD'] === 'GET') {
        $slug = trim((string) ($_GET['slug'] ?? ''));
        $row = shared_document_row($pdo, $slug, document_select_columns(), true);
        $row ? reply(['document' => document_from_row($row)]) : reply(['error' => 'Canvas not found'], 404);
    }

    if ($action === 'document-meta' && $_SERVER['REQUEST_METHOD'] === 'GET') {
        if (empty($_SESSION['mymind_authenticated'])) reply(['error' => 'Authentication required'], 401);
        $id = substr(trim((string) ($_GET['id'] ?? '')), 0, 96);
        if ($id === '') reply(['error' => 'Missing canvas id'], 422);
        $statement = $pdo->prepare('SELECT ' . document_list_select_columns() . ' FROM mind_documents d LEFT JOIN mind_document_sync s ON s.document_id = d.id WHERE d.id = ? LIMIT 1');
        $statement->execute([$id]);
        $row = $statement->fetch();
        $row ? reply(['document' => document_metadata_from_row($row)]) : reply(['error' => 'Canvas not found'], 404);
    }

    if ($action === 'document-preview' && $_SERVER['REQUEST_METHOD'] === 'GET') {
        if (empty($_SESSION['mymind_authenticated'])) reply(['error' => 'Authentication required'], 401);
        $id = substr(trim((string) ($_GET['id'] ?? '')), 0, 96);
        if ($id === '') reply(['error' => 'Missing canvas id'], 422);
        $statement = $pdo->prepare('SELECT graph_json FROM mind_documents WHERE id = ? LIMIT 1');
        $statement->execute([$id]);
        $graphJson = $statement->fetchColumn();
        if ($graphJson === false) reply(['error' => 'Canvas not found'], 404);
        $graph = json_decode((string) $graphJson, true);
        reply(['preview' => document_preview_from_graph(is_array($graph) ? $graph : [])]);
    }

    if ($action === 'document' && $_SERVER['REQUEST_METHOD'] === 'GET') {
        $authenticated = !empty($_SESSION['mymind_authenticated']);
        if ($authenticated) {
            $id = substr(trim((string) ($_GET['id'] ?? '')), 0, 96);
            if ($id === '') reply(['error' => 'Missing canvas id'], 422);
            $statement = $pdo->prepare('SELECT ' . document_select_columns() . ' FROM mind_documents d LEFT JOIN mind_document_sync s ON s.document_id = d.id WHERE d.id = ? LIMIT 1');
            $statement->execute([$id]);
        } else {
            if (trim((string) ($_GET['id'] ?? '')) !== '') reply(['error' => 'Authentication required'], 401);
            $slug = substr(trim((string) ($_GET['slug'] ?? '')), 0, 96);
            $row = shared_document_row($pdo, $slug, document_select_columns(), true);
        }
        if ($authenticated) $row = $statement->fetch();
        $row ? reply(['document' => document_from_row($row)]) : reply(['error' => 'Canvas not found'], 404);
    }

    if ($action === 'presence' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        $payload = body();
        $clientId = substr(preg_replace('/[^a-zA-Z0-9_-]/', '', (string) ($payload['clientId'] ?? '')), 0, 96);
        if ($clientId === '') reply(['error' => 'Invalid presence client'], 422);
        $authenticated = !empty($_SESSION['mymind_authenticated']);
        if ($authenticated && !empty($payload['documentId'])) {
            $statement = $pdo->prepare('SELECT id FROM mind_documents WHERE id = ? LIMIT 1');
            $statement->execute([substr((string) $payload['documentId'], 0, 96)]);
            $documentId = (string) ($statement->fetchColumn() ?: '');
            $role = 'owner';
            $displayName = 'Christine';
        } else {
            $row = shared_document_row($pdo, (string) ($payload['slug'] ?? ''), 'd.id, d.graph_json');
            $documentId = (string) ($row['id'] ?? '');
            $graph = $row ? json_decode((string) $row['graph_json'], true) : null;
            $role = is_array($graph) && !empty($graph['guestEditable']) ? 'editor' : 'viewer';
            $displayName = $role === 'editor' ? 'Guest editor' : 'Guest viewer';
        }
        if ($documentId === '') reply(['error' => 'Canvas not found'], 404);
        $pdo->prepare('DELETE FROM mind_presence WHERE last_seen < (CURRENT_TIMESTAMP - INTERVAL 2 MINUTE)')->execute();
        $statement = $pdo->prepare('INSERT INTO mind_presence (document_id, client_id, display_name, participant_role, last_seen) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP) ON DUPLICATE KEY UPDATE display_name = VALUES(display_name), participant_role = VALUES(participant_role), last_seen = CURRENT_TIMESTAMP');
        $statement->execute([$documentId, $clientId, $displayName, $role]);
        $statement = $pdo->prepare('SELECT client_id, display_name, participant_role FROM mind_presence WHERE document_id = ? AND last_seen >= (CURRENT_TIMESTAMP - INTERVAL 30 SECOND) ORDER BY participant_role, display_name');
        $statement->execute([$documentId]);
        reply(['participants' => array_map(static fn (array $participant): array => [
            'clientId' => $participant['client_id'],
            'name' => $participant['display_name'],
            'role' => $participant['participant_role'],
        ], $statement->fetchAll())]);
    }

    if ($action === 'page-save' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 25 * 1024 * 1024) reply(['error' => 'Canvas update is too large'], 413);
        $payload = body();
        $incoming = is_array($payload['document'] ?? null) ? $payload['document'] : [];
        $incomingPage = is_array($incoming['page'] ?? null) ? $incoming['page'] : [];
        $pageMeta = is_array($incoming['pages'] ?? null) ? array_values(array_filter($incoming['pages'], 'is_array')) : [];
        if (!$incoming || !$incomingPage || empty($incomingPage['id']) || count($pageMeta) > 100) reply(['error' => 'Invalid page update'], 422);
        $authenticated = !empty($_SESSION['mymind_authenticated']);

        $pdo->beginTransaction();
        if ($authenticated) {
            $statement = $pdo->prepare('SELECT id, title, slug, is_shared, graph_json FROM mind_documents WHERE id = ? LIMIT 1 FOR UPDATE');
            $statement->execute([substr((string) ($incoming['id'] ?? ''), 0, 96)]);
            $row = $statement->fetch();
        } else {
            $row = shared_document_row($pdo, (string) ($payload['slug'] ?? ''), 'd.id, d.title, d.slug, d.is_shared, d.graph_json', false, true);
        }
        if (!$row) { $pdo->rollBack(); reply(['error' => 'Canvas not found'], 404); }
        $graph = json_decode((string) $row['graph_json'], true);
        if (!is_array($graph)) $graph = [];
        if (!$authenticated && empty($graph['guestEditable'])) { $pdo->rollBack(); reply(['error' => 'Guest editing is disabled'], 403); }

        $currentRevision = locked_revision($pdo, (string) $row['id']);
        if (revision_conflict($payload, $currentRevision)) {
            $pdo->rollBack();
            reply(['error' => 'Canvas changed in another session', 'currentRevision' => $currentRevision], 409);
        }

        $existingPages = graph_pages($graph);
        $existingById = [];
        foreach ($existingPages as $page) if (!empty($page['id'])) $existingById[(string) $page['id']] = $page;
        $incomingPageId = substr((string) $incomingPage['id'], 0, 96);
        $deletedAnnotationIds = array_fill_keys(array_map('strval', is_array($incoming['deletedAnnotationIds'] ?? null) ? $incoming['deletedAnnotationIds'] : []), true);
        $deletedReplyIds = array_fill_keys(array_map('strval', is_array($incoming['deletedReplyIds'] ?? null) ? $incoming['deletedReplyIds'] : []), true);
        $pages = [];
        foreach ($pageMeta as $index => $meta) {
            $pageId = substr((string) ($meta['id'] ?? ''), 0, 96);
            if ($pageId === '') continue;
            if ($pageId === $incomingPageId) {
                $incomingPage['name'] = (string) ($meta['name'] ?? ($incomingPage['name'] ?? 'Page ' . ($index + 1)));
                $pages[] = clean_page($incomingPage, $index, is_array($existingById[$pageId]['annotations'] ?? null) ? $existingById[$pageId]['annotations'] : [], $deletedAnnotationIds, $deletedReplyIds);
            } elseif (isset($existingById[$pageId])) {
                $page = $existingById[$pageId];
                $page['name'] = (string) ($meta['name'] ?? ($page['name'] ?? 'Page ' . ($index + 1)));
                $pages[] = clean_page($page, $index, is_array($page['annotations'] ?? null) ? $page['annotations'] : []);
            } else {
                $pages[] = clean_page(['id' => $pageId, 'name' => (string) ($meta['name'] ?? 'Page ' . ($index + 1))], $index);
            }
        }
        if (!array_filter($pages, static fn (array $page): bool => (string) $page['id'] === $incomingPageId)) {
            $pages[] = clean_page($incomingPage, count($pages), is_array($existingById[$incomingPageId]['annotations'] ?? null) ? $existingById[$incomingPageId]['annotations'] : [], $deletedAnnotationIds, $deletedReplyIds);
        }
        if (!$pages) { $pdo->rollBack(); reply(['error' => 'Canvas needs at least one page'], 422); }

        $totalItems = 0;
        $totalPoints = 0;
        foreach ($pages as $page) {
            $totalItems += count($page['nodes']) + count($page['edges']) + count($page['drawings']);
            foreach ($page['drawings'] as $drawing) $totalPoints += is_array($drawing['points'] ?? null) ? count($drawing['points']) : 0;
        }
        if ($totalItems > 100000 || $totalPoints > 2000000) { $pdo->rollBack(); reply(['error' => 'Canvas exceeds safe limits'], 422); }

        $activePageId = substr((string) ($incoming['activePageId'] ?? $incomingPageId), 0, 96);
        $activePage = $pages[0];
        foreach ($pages as $page) if ((string) $page['id'] === $activePageId) { $activePage = $page; break; }
        $graph['activePageId'] = (string) $activePage['id'];
        $graph['pages'] = $pages;
        $graph['nodes'] = $activePage['nodes'];
        $graph['edges'] = $activePage['edges'];
        $graph['drawings'] = $activePage['drawings'];
        $graph['annotations'] = $activePage['annotations'];
        if (array_key_exists('workspaceType', $incoming)) $graph['workspaceType'] = (string) $incoming['workspaceType'];
        if (array_key_exists('uxMapping', $incoming) && is_array($incoming['uxMapping'])) $graph['uxMapping'] = $incoming['uxMapping'];
        if ($authenticated) {
            $graph['folderId'] = !empty($incoming['folderId']) ? substr((string) $incoming['folderId'], 0, 96) : null;
            $graph['guestEditable'] = !empty($incoming['guestEditable']);
            $title = mb_substr(trim(strip_tags((string) ($incoming['title'] ?? $row['title']))) ?: 'Untitled canvas', 0, 255);
            $slug = substr(trim((string) ($incoming['slug'] ?? $row['slug'])), 0, 96);
            $shared = !empty($incoming['shared']) ? 1 : 0;
        } else {
            $title = mb_substr(trim(strip_tags((string) ($incoming['title'] ?? $row['title']))) ?: (string) $row['title'], 0, 255);
            $slug = (string) $row['slug'];
            $shared = 1;
        }
        $statement = $pdo->prepare('UPDATE mind_documents SET title = ?, slug = ?, is_shared = ?, graph_json = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
        $statement->execute([$title, $slug, $shared, json_encode($graph, JSON_UNESCAPED_SLASHES), $row['id']]);
        $revision = bump_revision($pdo, (string) $row['id']);
        $pdo->commit();
        reply(['ok' => true, 'revision' => $revision]);
    }

    if ($action === 'guest-save' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 25 * 1024 * 1024) reply(['error' => 'Canvas update is too large'], 413);
        $payload = body();
        $slug = substr(trim((string) ($payload['slug'] ?? '')), 0, 96);
        $incoming = is_array($payload['document'] ?? null) ? $payload['document'] : [];
        if ($slug === '' || !$incoming) reply(['error' => 'Invalid canvas update'], 422);
        $pdo->beginTransaction();
        $row = shared_document_row($pdo, $slug, 'd.id, d.graph_json', false, true);
        if (!$row) { $pdo->rollBack(); reply(['error' => 'Canvas not found'], 404); }
        $graph = json_decode((string) $row['graph_json'], true);
        if (!is_array($graph) || empty($graph['guestEditable'])) { $pdo->rollBack(); reply(['error' => 'Guest editing is disabled'], 403); }
        $currentRevision = locked_revision($pdo, (string) $row['id']);
        if (revision_conflict($payload, $currentRevision)) {
            $pdo->rollBack();
            reply(['error' => 'Canvas changed in another session', 'currentRevision' => $currentRevision], 409);
        }

        $pages = is_array($incoming['pages'] ?? null) && $incoming['pages'] ? array_values(array_filter($incoming['pages'], 'is_array')) : [[
            'id' => (string) ($incoming['activePageId'] ?? 'page-1'),
            'name' => 'Page 1',
            'nodes' => is_array($incoming['nodes'] ?? null) ? $incoming['nodes'] : [],
            'edges' => is_array($incoming['edges'] ?? null) ? $incoming['edges'] : [],
            'drawings' => is_array($incoming['drawings'] ?? null) ? $incoming['drawings'] : [],
            'annotations' => is_array($incoming['annotations'] ?? null) ? $incoming['annotations'] : [],
        ]];
        if (count($pages) > 100) { $pdo->rollBack(); reply(['error' => 'Too many pages'], 422); }
        $existingPages = graph_pages($graph);
        $existingById = [];
        foreach ($existingPages as $page) if (!empty($page['id'])) $existingById[(string) $page['id']] = $page;
        $totalItems = 0;
        $totalPoints = 0;
        foreach ($pages as $index => &$page) {
            $pageId = substr((string) ($page['id'] ?? ('page-' . ($index + 1))), 0, 96);
            $page['id'] = $pageId;
            $page['name'] = mb_substr(trim(strip_tags((string) ($page['name'] ?? ('Page ' . ($index + 1))))) ?: ('Page ' . ($index + 1)), 0, 60);
            $page['nodes'] = is_array($page['nodes'] ?? null) ? array_values($page['nodes']) : [];
            $page['edges'] = is_array($page['edges'] ?? null) ? array_values($page['edges']) : [];
            $page['drawings'] = is_array($page['drawings'] ?? null) ? array_values($page['drawings']) : [];
            $page['annotations'] = merge_annotations(is_array($page['annotations'] ?? null) ? $page['annotations'] : [], is_array($existingById[$pageId]['annotations'] ?? null) ? $existingById[$pageId]['annotations'] : [], [], []);
            $totalItems += count($page['nodes']) + count($page['edges']) + count($page['drawings']);
            foreach ($page['drawings'] as $drawing) $totalPoints += is_array($drawing['points'] ?? null) ? count($drawing['points']) : 0;
        }
        unset($page);
        if ($totalItems > 100000 || $totalPoints > 2000000) { $pdo->rollBack(); reply(['error' => 'Canvas exceeds safe guest-edit limits'], 422); }
        $activePageId = substr((string) ($incoming['activePageId'] ?? $pages[0]['id']), 0, 96);
        $activePage = $pages[0];
        foreach ($pages as $page) if ((string) $page['id'] === $activePageId) { $activePage = $page; break; }
        $graph['activePageId'] = $activePageId;
        $graph['pages'] = $pages;
        $graph['nodes'] = $activePage['nodes'];
        $graph['edges'] = $activePage['edges'];
        $graph['drawings'] = $activePage['drawings'];
        $graph['annotations'] = $activePage['annotations'];
        $title = mb_substr(trim(strip_tags((string) ($incoming['title'] ?? 'Untitled canvas'))) ?: 'Untitled canvas', 0, 255);
        $update = $pdo->prepare('UPDATE mind_documents SET title = ?, graph_json = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
        $update->execute([$title, json_encode($graph, JSON_UNESCAPED_SLASHES), $row['id']]);
        $revision = bump_revision($pdo, (string) $row['id']);
        $pdo->commit();
        reply(['ok' => true, 'revision' => $revision]);
    }

    if ($action === 'comment' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        $payload = body();
        $slug = substr(trim((string) ($payload['slug'] ?? '')), 0, 96);
        $pageId = substr(trim((string) ($payload['pageId'] ?? 'page-1')), 0, 96);
        $incoming = is_array($payload['annotation'] ?? null) ? $payload['annotation'] : [];
        $comment = trim(strip_tags((string) ($incoming['comment'] ?? '')));
        $author = trim(strip_tags((string) ($incoming['author'] ?? 'Guest'))) ?: 'Guest';
        if ($slug === '' || $comment === '' || mb_strlen($comment) > 1000 || !is_numeric($incoming['x'] ?? null) || !is_numeric($incoming['y'] ?? null)) {
            reply(['error' => 'Invalid annotation'], 422);
        }
        $now = time();
        $recentComments = array_values(array_filter((array) ($_SESSION['mymind_comment_times'] ?? []), static fn ($time) => is_int($time) && $time > $now - 60));
        if (count($recentComments) >= 10) reply(['error' => 'Please wait before adding another comment'], 429);

        $pdo->beginTransaction();
        $row = shared_document_row($pdo, $slug, 'd.id, d.graph_json', false, true);
        if (!$row) { $pdo->rollBack(); reply(['error' => 'Canvas not found'], 404); }
        $graph = json_decode((string) $row['graph_json'], true);
        if (!is_array($graph)) $graph = ['nodes' => [], 'edges' => [], 'drawings' => [], 'annotations' => []];
        $pages = graph_pages($graph);
        $pageIndex = null;
        foreach ($pages as $index => $page) if ((string) ($page['id'] ?? '') === $pageId) { $pageIndex = $index; break; }
        if ($pageIndex === null) { $pdo->rollBack(); reply(['error' => 'Page not found'], 404); }
        $annotations = is_array($pages[$pageIndex]['annotations'] ?? null) ? $pages[$pageIndex]['annotations'] : [];
        $number = array_reduce($annotations, static fn (int $max, array $item): int => max($max, (int) ($item['number'] ?? 0)), 0) + 1;
        $editToken = bin2hex(random_bytes(24));
        $annotation = [
            'id' => 'annotation-' . bin2hex(random_bytes(8)),
            'number' => $number,
            'x' => max(-100000, min(100000, (float) $incoming['x'])),
            'y' => max(-100000, min(100000, (float) $incoming['y'])),
            'comment' => mb_substr($comment, 0, 1000),
            'author' => mb_substr($author, 0, 80),
            'createdAt' => gmdate(DATE_ATOM),
            'replies' => [],
            'editTokenHash' => password_hash($editToken, PASSWORD_DEFAULT),
        ];
        $pages[$pageIndex]['annotations'] = [...$annotations, $annotation];
        $graph['pages'] = $pages;
        if ((string) ($graph['activePageId'] ?? $pageId) === $pageId) $graph['annotations'] = $pages[$pageIndex]['annotations'];
        $update = $pdo->prepare('UPDATE mind_documents SET graph_json = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
        $update->execute([json_encode($graph, JSON_UNESCAPED_SLASHES), $row['id']]);
        $revision = bump_revision($pdo, (string) $row['id']);
        $pdo->commit();
        $recentComments[] = $now;
        $_SESSION['mymind_comment_times'] = $recentComments;
        reply(['annotation' => public_annotations([$annotation])[0], 'editToken' => $editToken, 'revision' => $revision]);
    }

    if ($action === 'annotation' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        $payload = body();
        $slug = substr(trim((string) ($payload['slug'] ?? '')), 0, 96);
        $pageId = substr(trim((string) ($payload['pageId'] ?? 'page-1')), 0, 96);
        $annotationId = trim((string) ($payload['annotationId'] ?? ''));
        $operation = (string) ($payload['operation'] ?? '');
        $allowed = ['update', 'delete', 'move', 'reply', 'reply-update', 'reply-delete'];
        if ($slug === '' || $annotationId === '' || !in_array($operation, $allowed, true)) reply(['error' => 'Invalid annotation request'], 422);

        $pdo->beginTransaction();
        $row = shared_document_row($pdo, $slug, 'd.id, d.graph_json', false, true);
        if (!$row) { $pdo->rollBack(); reply(['error' => 'Canvas not found'], 404); }
        $graph = json_decode((string) $row['graph_json'], true);
        if (!is_array($graph)) $graph = [];
        $pages = graph_pages($graph);
        $pageIndex = null;
        foreach ($pages as $index => $page) if ((string) ($page['id'] ?? '') === $pageId) { $pageIndex = $index; break; }
        if ($pageIndex === null) { $pdo->rollBack(); reply(['error' => 'Page not found'], 404); }
        $annotations = is_array($pages[$pageIndex]['annotations'] ?? null) ? $pages[$pageIndex]['annotations'] : [];
        $annotationIndex = null;
        foreach ($annotations as $index => $item) if ((string) ($item['id'] ?? '') === $annotationId) { $annotationIndex = $index; break; }
        if ($annotationIndex === null) { $pdo->rollBack(); reply(['error' => 'Annotation not found'], 404); }
        $annotation =& $annotations[$annotationIndex];
        $authenticated = !empty($_SESSION['mymind_authenticated']);
        $token = (string) ($payload['token'] ?? '');
        $canEditAnnotation = $authenticated || ($token !== '' && !empty($annotation['editTokenHash']) && password_verify($token, (string) $annotation['editTokenHash']));
        $replyItem = null;
        $replyToken = null;

        if ($operation === 'reply') {
            $comment = trim(strip_tags((string) ($payload['comment'] ?? '')));
            $author = trim(strip_tags((string) ($payload['author'] ?? 'Guest'))) ?: 'Guest';
            if ($comment === '' || mb_strlen($comment) > 1000) { $pdo->rollBack(); reply(['error' => 'Invalid reply'], 422); }
            $now = time();
            $recent = array_values(array_filter((array) ($_SESSION['mymind_comment_times'] ?? []), static fn ($time) => is_int($time) && $time > $now - 60));
            if (count($recent) >= 10) { $pdo->rollBack(); reply(['error' => 'Please wait before replying'], 429); }
            $replyToken = bin2hex(random_bytes(24));
            $replyItem = ['id' => 'reply-' . bin2hex(random_bytes(8)), 'comment' => mb_substr($comment, 0, 1000), 'author' => mb_substr($author, 0, 80), 'createdAt' => gmdate(DATE_ATOM), 'editTokenHash' => password_hash($replyToken, PASSWORD_DEFAULT)];
            $annotation['replies'] = [...(is_array($annotation['replies'] ?? null) ? $annotation['replies'] : []), $replyItem];
            $recent[] = $now;
            $_SESSION['mymind_comment_times'] = $recent;
        } elseif (str_starts_with($operation, 'reply-')) {
            $replyId = trim((string) ($payload['replyId'] ?? ''));
            $replies = is_array($annotation['replies'] ?? null) ? $annotation['replies'] : [];
            $replyIndex = null;
            foreach ($replies as $index => $item) if ((string) ($item['id'] ?? '') === $replyId) { $replyIndex = $index; break; }
            if ($replyIndex === null) { $pdo->rollBack(); reply(['error' => 'Reply not found'], 404); }
            $replyEditToken = (string) ($payload['token'] ?? '');
            $canEditReply = $authenticated || ($replyEditToken !== '' && !empty($replies[$replyIndex]['editTokenHash']) && password_verify($replyEditToken, (string) $replies[$replyIndex]['editTokenHash']));
            if (!$canEditReply) { $pdo->rollBack(); reply(['error' => 'You cannot edit this reply'], 403); }
            if ($operation === 'reply-delete') array_splice($replies, $replyIndex, 1);
            else {
                $comment = trim(strip_tags((string) ($payload['comment'] ?? '')));
                if ($comment === '' || mb_strlen($comment) > 1000) { $pdo->rollBack(); reply(['error' => 'Invalid reply'], 422); }
                $replies[$replyIndex]['comment'] = mb_substr($comment, 0, 1000);
                $replies[$replyIndex]['editedAt'] = gmdate(DATE_ATOM);
            }
            $annotation['replies'] = $replies;
        } else {
            if (!$canEditAnnotation) { $pdo->rollBack(); reply(['error' => 'You cannot edit this annotation'], 403); }
            if ($operation === 'delete') array_splice($annotations, $annotationIndex, 1);
            elseif ($operation === 'move') {
                if (!is_numeric($payload['x'] ?? null) || !is_numeric($payload['y'] ?? null)) { $pdo->rollBack(); reply(['error' => 'Invalid position'], 422); }
                $annotation['x'] = max(-100000, min(100000, (float) $payload['x']));
                $annotation['y'] = max(-100000, min(100000, (float) $payload['y']));
            } else {
                $comment = trim(strip_tags((string) ($payload['comment'] ?? '')));
                if ($comment === '' || mb_strlen($comment) > 1000) { $pdo->rollBack(); reply(['error' => 'Invalid comment'], 422); }
                $annotation['comment'] = mb_substr($comment, 0, 1000);
                $annotation['editedAt'] = gmdate(DATE_ATOM);
            }
        }

        $pages[$pageIndex]['annotations'] = $annotations;
        $graph['pages'] = $pages;
        if ((string) ($graph['activePageId'] ?? $pageId) === $pageId) $graph['annotations'] = $annotations;
        $update = $pdo->prepare('UPDATE mind_documents SET graph_json = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
        $update->execute([json_encode($graph, JSON_UNESCAPED_SLASHES), $row['id']]);
        $revision = bump_revision($pdo, (string) $row['id']);
        $pdo->commit();
        $response = ['annotations' => public_annotations($annotations), 'revision' => $revision];
        if ($replyItem) $response += ['reply' => public_annotations([['replies' => [$replyItem]]])[0]['replies'][0], 'editToken' => $replyToken];
        reply($response);
    }

    if ($action === 'media-upload' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        if (empty($_SESSION['mymind_authenticated'])) {
            $guestSlug = substr(trim((string) ($_POST['slug'] ?? '')), 0, 96);
            $guestRow = shared_document_row($pdo, $guestSlug, 'd.graph_json');
            $guestGraph = $guestRow ? json_decode((string) $guestRow['graph_json'], true) : null;
            if ($guestSlug === '' || !is_array($guestGraph) || empty($guestGraph['guestEditable'])) reply(['error' => 'Authentication required'], 401);
        }
        $file = $_FILES['file'] ?? null;
        if (!is_array($file) || ($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK || !is_uploaded_file((string) ($file['tmp_name'] ?? ''))) {
            reply(['error' => 'File upload failed'], 422);
        }
        if ((int) ($file['size'] ?? 0) < 1 || (int) $file['size'] > 25 * 1024 * 1024) reply(['error' => 'File must be smaller than 25 MB'], 413);
        $mime = (new finfo(FILEINFO_MIME_TYPE))->file((string) $file['tmp_name']);
        $extensions = ['image/gif' => 'gif', 'image/png' => 'png', 'image/jpeg' => 'jpg', 'image/webp' => 'webp', 'application/pdf' => 'pdf', 'application/msword' => 'doc', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' => 'docx'];
        $originalExtension = strtolower((string) pathinfo((string) ($file['name'] ?? ''), PATHINFO_EXTENSION));
        if (!isset($extensions[$mime]) && $originalExtension === 'docx' && in_array($mime, ['application/zip', 'application/octet-stream'], true)) $extensions[$mime] = 'docx';
        if (!isset($extensions[$mime]) && $originalExtension === 'doc' && $mime === 'application/octet-stream') $extensions[$mime] = 'doc';
        if (!isset($extensions[$mime])) reply(['error' => 'Unsupported file type'], 415);
        $uploadDirectory = dirname(__DIR__) . '/uploads';
        if (!is_dir($uploadDirectory) && !mkdir($uploadDirectory, 0755, true) && !is_dir($uploadDirectory)) reply(['error' => 'Upload directory unavailable'], 500);
        $filename = bin2hex(random_bytes(18)) . '.' . $extensions[$mime];
        if (!move_uploaded_file((string) $file['tmp_name'], $uploadDirectory . '/' . $filename)) reply(['error' => 'Could not store file'], 500);
        reply(['url' => ($sessionPath === '/' ? '' : $sessionPath) . '/uploads/' . $filename, 'mimeType' => $mime]);
    }

    if (empty($_SESSION['mymind_authenticated'])) {
        reply(['error' => 'Authentication required'], 401);
    }

    if ($action === 'flow-generate' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        if (!function_exists('curl_init')) reply(['error' => 'AI generation is unavailable on this server'], 503);
        $payload = body();
        $text = trim((string) ($payload['text'] ?? ''));
        if (mb_strlen($text) < 20) reply(['error' => 'Describe at least two steps for the process flow'], 422);
        if (mb_strlen($text) > 8000) reply(['error' => 'Keep the process description under 8,000 characters'], 422);
        $apiKey = trim((string) ($config['openai_api_key'] ?? (getenv('OPENAI_API_KEY') ?: '')));
        if ($apiKey === '') reply(['error' => 'Add OPENAI_API_KEY to enable custom flow generation. The onboarding sample works without it.'], 503);
        $model = trim((string) ($config['openai_model'] ?? (getenv('OPENAI_MODEL') ?: 'gpt-5.6-sol'))) ?: 'gpt-5.6-sol';

        $schema = [
            'type' => 'object',
            'additionalProperties' => false,
            'required' => ['title', 'nodes', 'edges'],
            'properties' => [
                'title' => ['type' => 'string'],
                'nodes' => [
                    'type' => 'array',
                    'items' => [
                        'type' => 'object',
                        'additionalProperties' => false,
                        'required' => ['id', 'title', 'description', 'type', 'column', 'row'],
                        'properties' => [
                            'id' => ['type' => 'string'],
                            'title' => ['type' => 'string'],
                            'description' => ['type' => 'string'],
                            'type' => ['type' => 'string', 'enum' => ['start', 'process', 'decision', 'input', 'end']],
                            'column' => ['type' => 'integer'],
                            'row' => ['type' => 'integer'],
                        ],
                    ],
                ],
                'edges' => [
                    'type' => 'array',
                    'items' => [
                        'type' => 'object',
                        'additionalProperties' => false,
                        'required' => ['source', 'target', 'label'],
                        'properties' => [
                            'source' => ['type' => 'string'],
                            'target' => ['type' => 'string'],
                            'label' => ['type' => 'string'],
                        ],
                    ],
                ],
            ],
        ];
        $request = [
            'model' => $model,
            'reasoning' => ['effort' => 'low'],
            'instructions' => 'Convert the supplied product journey into a concise process flow of 2 to 24 nodes and no more than 36 edges. Preserve the user intent, add only steps needed for clarity, use decisions only for real branches, and reconnect every branch to a meaningful next step. Keep titles under 120 characters and descriptions under 240 characters. Arrange the diagram left-to-right with integer columns from 0 to 12 and rows from 0 to 8 for branches. IDs must be unique slugs under 48 characters. Start with one start node and finish with at least one end node. Return only the requested structured data.',
            'input' => $text,
            'text' => ['format' => ['type' => 'json_schema', 'name' => 'mymind_product_flow', 'strict' => true, 'schema' => $schema]],
        ];
        $curl = curl_init('https://api.openai.com/v1/responses');
        curl_setopt_array($curl, [
            CURLOPT_POST => true,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 8,
            CURLOPT_TIMEOUT => 45,
            CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $apiKey, 'Content-Type: application/json'],
            CURLOPT_POSTFIELDS => json_encode($request, JSON_UNESCAPED_SLASHES),
        ]);
        $rawResponse = curl_exec($curl);
        $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
        $transportError = curl_error($curl);
        curl_close($curl);
        if (!is_string($rawResponse)) reply(['error' => $transportError !== '' ? 'OpenAI request failed: ' . $transportError : 'OpenAI request failed'], 502);
        $response = json_decode($rawResponse, true);
        if ($status < 200 || $status >= 300) {
            $message = is_array($response) ? (string) ($response['error']['message'] ?? 'OpenAI could not generate this flow') : 'OpenAI could not generate this flow';
            reply(['error' => mb_substr($message, 0, 300)], 502);
        }
        $outputText = '';
        foreach (is_array($response['output'] ?? null) ? $response['output'] : [] as $output) {
            if (($output['type'] ?? '') !== 'message') continue;
            foreach (is_array($output['content'] ?? null) ? $output['content'] : [] as $content) {
                if (($content['type'] ?? '') === 'output_text' && is_string($content['text'] ?? null)) $outputText .= $content['text'];
            }
        }
        $flow = json_decode($outputText, true);
        if (!is_array($flow) || !is_array($flow['nodes'] ?? null) || !is_array($flow['edges'] ?? null)) reply(['error' => 'OpenAI returned an invalid flow'], 502);
        $nodeIds = [];
        $nodes = [];
        $allowedTypes = ['start', 'process', 'decision', 'input', 'end'];
        foreach (array_slice($flow['nodes'], 0, 24) as $node) {
            if (!is_array($node)) continue;
            $id = substr(preg_replace('/[^a-zA-Z0-9_-]/', '-', trim((string) ($node['id'] ?? ''))), 0, 48);
            $title = mb_substr(trim(strip_tags((string) ($node['title'] ?? ''))), 0, 120);
            $type = (string) ($node['type'] ?? '');
            if ($id === '' || $title === '' || isset($nodeIds[$id]) || !in_array($type, $allowedTypes, true)) continue;
            $nodeIds[$id] = true;
            $nodes[] = [
                'id' => $id,
                'title' => $title,
                'description' => mb_substr(trim(strip_tags((string) ($node['description'] ?? ''))), 0, 240),
                'type' => $type,
                'column' => max(0, min(12, (int) ($node['column'] ?? 0))),
                'row' => max(0, min(8, (int) ($node['row'] ?? 0))),
            ];
        }
        if (count($nodes) < 2) reply(['error' => 'OpenAI did not return enough valid flow steps'], 502);
        $edges = [];
        foreach (array_slice($flow['edges'], 0, 36) as $edge) {
            if (!is_array($edge)) continue;
            $source = substr((string) ($edge['source'] ?? ''), 0, 48);
            $target = substr((string) ($edge['target'] ?? ''), 0, 48);
            if ($source === $target || !isset($nodeIds[$source], $nodeIds[$target])) continue;
            $edges[] = ['source' => $source, 'target' => $target, 'label' => mb_substr(trim(strip_tags((string) ($edge['label'] ?? ''))), 0, 48)];
        }
        reply(['title' => mb_substr(trim(strip_tags((string) ($flow['title'] ?? 'Generated process flow'))), 0, 100), 'nodes' => $nodes, 'edges' => $edges, 'model' => $model]);
    }

    if ($action === 'list' && $_SERVER['REQUEST_METHOD'] === 'GET') {
        $rows = $pdo->query('SELECT ' . document_list_select_columns() . ' FROM mind_documents d LEFT JOIN mind_document_sync s ON s.document_id = d.id ORDER BY d.updated_at DESC')->fetchAll();
        $folders = $pdo->query('SELECT id, name FROM mind_folders ORDER BY name')->fetchAll();
        reply(['documents' => array_map('document_metadata_from_row', $rows), 'folders' => $folders]);
    }

    if ($action === 'folder-save' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        $folder = body()['folder'] ?? null;
        if (!is_array($folder) || empty($folder['id']) || trim((string) ($folder['name'] ?? '')) === '') reply(['error' => 'Invalid folder'], 422);
        $statement = $pdo->prepare('INSERT INTO mind_folders (id, name) VALUES (?, ?) ON DUPLICATE KEY UPDATE name = VALUES(name), updated_at = CURRENT_TIMESTAMP');
        $statement->execute([substr((string) $folder['id'], 0, 96), mb_substr(trim(strip_tags((string) $folder['name'])), 0, 120)]);
        reply(['ok' => true]);
    }

    if ($action === 'folder-delete' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        $id = substr(trim((string) (body()['id'] ?? '')), 0, 96);
        if ($id === '') reply(['error' => 'Missing folder id'], 422);
        $pdo->beginTransaction();
        $statement = $pdo->prepare(
            'SELECT id, graph_json
             FROM mind_documents
             WHERE CASE
                WHEN JSON_VALID(graph_json)
                THEN JSON_UNQUOTE(JSON_EXTRACT(graph_json, "$.folderId"))
                ELSE NULL
             END = ?
             FOR UPDATE'
        );
        $statement->execute([$id]);
        $documents = $statement->fetchAll();
        $update = $pdo->prepare('UPDATE mind_documents SET graph_json = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
        foreach ($documents as $document) {
            $graph = json_decode((string) $document['graph_json'], true);
            if (!is_array($graph)) $graph = [];
            $graph['folderId'] = null;
            $encoded = json_encode($graph, JSON_UNESCAPED_SLASHES);
            if (!is_string($encoded)) { $pdo->rollBack(); reply(['error' => 'Could not update folder canvases'], 500); }
            $update->execute([$encoded, (string) $document['id']]);
            bump_revision($pdo, (string) $document['id']);
        }
        $pdo->prepare('DELETE FROM mind_folders WHERE id = ?')->execute([$id]);
        $pdo->commit();
        reply(['ok' => true]);
    }

    if ($action === 'document-folder' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        $payload = body();
        $id = substr(trim((string) ($payload['id'] ?? '')), 0, 96);
        $folderId = isset($payload['folderId']) && trim((string) $payload['folderId']) !== ''
            ? substr(trim((string) $payload['folderId']), 0, 96)
            : null;
        if ($id === '') reply(['error' => 'Missing canvas id'], 422);
        if ($folderId !== null) {
            $folderCheck = $pdo->prepare('SELECT 1 FROM mind_folders WHERE id = ? LIMIT 1');
            $folderCheck->execute([$folderId]);
            if (!$folderCheck->fetchColumn()) reply(['error' => 'Folder not found'], 404);
        }
        $pdo->beginTransaction();
        $statement = $pdo->prepare('SELECT graph_json FROM mind_documents WHERE id = ? LIMIT 1 FOR UPDATE');
        $statement->execute([$id]);
        $row = $statement->fetch();
        if (!$row) { $pdo->rollBack(); reply(['error' => 'Canvas not found'], 404); }
        $graph = json_decode((string) $row['graph_json'], true);
        if (!is_array($graph)) $graph = [];
        $graph['folderId'] = $folderId;
        $encoded = json_encode($graph, JSON_UNESCAPED_SLASHES);
        if (!is_string($encoded)) { $pdo->rollBack(); reply(['error' => 'Could not move canvas'], 500); }
        $statement = $pdo->prepare('UPDATE mind_documents SET graph_json = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
        $statement->execute([$encoded, $id]);
        $revision = bump_revision($pdo, $id);
        $pdo->commit();
        reply(['ok' => true, 'revision' => $revision]);
    }

    if ($action === 'save' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        $payload = body();
        $document = $payload['document'] ?? null;
        if (!is_array($document) || empty($document['id']) || empty($document['title']) || empty($document['slug'])) {
            reply(['error' => 'Invalid document'], 422);
        }

        $deletedAnnotationIds = array_fill_keys(array_map('strval', is_array($document['deletedAnnotationIds'] ?? null) ? $document['deletedAnnotationIds'] : []), true);
        $deletedReplyIds = array_fill_keys(array_map('strval', is_array($document['deletedReplyIds'] ?? null) ? $document['deletedReplyIds'] : []), true);
        $activePageId = substr((string) ($document['activePageId'] ?? 'page-1'), 0, 96);
        $pages = is_array($document['pages'] ?? null) && $document['pages'] ? array_values(array_filter($document['pages'], 'is_array')) : [[
            'id' => $activePageId,
            'name' => 'Page 1',
            'nodes' => is_array($document['nodes'] ?? null) ? $document['nodes'] : [],
            'edges' => is_array($document['edges'] ?? null) ? $document['edges'] : [],
            'drawings' => is_array($document['drawings'] ?? null) ? $document['drawings'] : [],
            'annotations' => is_array($document['annotations'] ?? null) ? $document['annotations'] : [],
        ]];
        $existingStatement = $pdo->prepare('SELECT graph_json FROM mind_documents WHERE id = ? LIMIT 1');
        $existingStatement->execute([(string) $document['id']]);
        $existingRow = $existingStatement->fetch();
        $existingPagesById = [];
        if ($existingRow) {
            $existingGraph = json_decode((string) $existingRow['graph_json'], true);
            if (is_array($existingGraph)) foreach (graph_pages($existingGraph) as $page) if (!empty($page['id'])) $existingPagesById[(string) $page['id']] = $page;
        }

        foreach ($pages as $index => &$page) {
            $pageId = substr((string) ($page['id'] ?? ('page-' . ($index + 1))), 0, 96);
            $page['id'] = $pageId;
            $page['name'] = mb_substr(trim(strip_tags((string) ($page['name'] ?? ('Page ' . ($index + 1))))) ?: ('Page ' . ($index + 1)), 0, 60);
            $page['nodes'] = is_array($page['nodes'] ?? null) ? $page['nodes'] : [];
            $page['edges'] = is_array($page['edges'] ?? null) ? $page['edges'] : [];
            $page['drawings'] = is_array($page['drawings'] ?? null) ? $page['drawings'] : [];
            $page['annotations'] = merge_annotations(is_array($page['annotations'] ?? null) ? $page['annotations'] : [], is_array($existingPagesById[$pageId]['annotations'] ?? null) ? $existingPagesById[$pageId]['annotations'] : [], $deletedAnnotationIds, $deletedReplyIds);
        }
        unset($page);
        if (!array_filter($pages, static fn ($page) => (string) ($page['id'] ?? '') === $activePageId)) $activePageId = (string) $pages[0]['id'];
        $activePage = $pages[0];
        foreach ($pages as $page) if ((string) ($page['id'] ?? '') === $activePageId) { $activePage = $page; break; }

        $graph = json_encode([
            'folderId' => !empty($document['folderId']) ? substr((string) $document['folderId'], 0, 96) : null,
            'guestEditable' => !empty($document['guestEditable']),
            'activePageId' => $activePageId,
            'pages' => $pages,
            'nodes' => $activePage['nodes'],
            'edges' => $activePage['edges'],
            'drawings' => $activePage['drawings'],
            'annotations' => $activePage['annotations'],
            'workspaceType' => (string) ($document['workspaceType'] ?? ''),
            'uxMapping' => is_array($document['uxMapping'] ?? null) ? $document['uxMapping'] : null,
        ], JSON_UNESCAPED_SLASHES);

        $statement = $pdo->prepare(
            'INSERT INTO mind_documents (id, title, slug, is_shared, graph_json)
             VALUES (:id, :title, :slug, :shared, :graph)
             ON DUPLICATE KEY UPDATE title = VALUES(title), slug = VALUES(slug), is_shared = VALUES(is_shared), graph_json = VALUES(graph_json), updated_at = CURRENT_TIMESTAMP'
        );
        $statement->execute([
            ':id' => substr((string) $document['id'], 0, 96),
            ':title' => substr(trim((string) $document['title']), 0, 255),
            ':slug' => substr(trim((string) $document['slug']), 0, 96),
            ':shared' => !empty($document['shared']) ? 1 : 0,
            ':graph' => $graph,
        ]);
        $revision = bump_revision($pdo, substr((string) $document['id'], 0, 96));
        reply(['ok' => true, 'revision' => $revision]);
    }

    if ($action === 'delete' && $_SERVER['REQUEST_METHOD'] === 'POST') {
        $payload = body();
        $id = trim((string) ($payload['id'] ?? ''));
        if ($id === '') reply(['error' => 'Missing id'], 422);
        $statement = $pdo->prepare('DELETE FROM mind_documents WHERE id = ?');
        $statement->execute([$id]);
        $pdo->prepare('DELETE FROM mind_document_sync WHERE document_id = ?')->execute([$id]);
        $pdo->prepare('DELETE FROM mind_presence WHERE document_id = ?')->execute([$id]);
        reply(['ok' => true]);
    }

    reply(['error' => 'Unsupported action'], 404);
} catch (Throwable $error) {
    if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) $pdo->rollBack();
    error_log('MyMind API error: ' . $error->getMessage());
    reply(['error' => 'Database request failed'], 500);
}
