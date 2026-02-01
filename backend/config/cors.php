<?php

return [

    // 'paths' => ['api/*', 'login', 'logout', 'check-session'],  // routes you want to allow
    'paths' => ['api/*'],  // routes you want to allow
    'allowed_methods' => ['*'],
    'allowed_origins' => ['http://localhost:5173'],            // React dev server
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,                             // must for sessions
];
