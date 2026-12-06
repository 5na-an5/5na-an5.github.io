<?php
require_once __DIR__ . '/config.php';

function getDbConnection(): PDO
{
    return new PDO(
        'mysql:host=localhost;dbname=x5nn5x_clog;charset=utf8mb4',
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );
}
