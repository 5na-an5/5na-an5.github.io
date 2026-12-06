<?php
// .envファイルを読み込み、改行と空行を無視して環境変数に設定
$envFile = dirname(__DIR__,3) . '/.env';
if (!is_readable($envFile)) {
    throw new RuntimeException('.envファイルを読み込めません。');
}

foreach (file($envFile, FILE_IGNORE_NEW_LINES) as $line) {
    $line = trim($line);
    if ($line === '' || $line[0] === '#') {
        continue;
    }

    $parts = explode('=', $line, 2);
    if (count($parts) !== 2) {
        throw new RuntimeException('.envファイルの形式が正しくありません。');
    }

    $name = trim($parts[0]);
    $value = trim($parts[1]);
    if (!in_array($name, ['DB_USER', 'DB_PASS'], true)) {
        continue;
    }

    putenv($name . '=' . $value);
}

$dbUser = getenv('DB_USER');
$dbPass = getenv('DB_PASS');
if ($dbUser === false || $dbUser === '' || $dbPass === false || $dbPass === '') {
    throw new RuntimeException('.envにDB_USERとDB_PASSを設定してください。');
}

define('DB_USER', $dbUser);
define('DB_PASS', $dbPass);