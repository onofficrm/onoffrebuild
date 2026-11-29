<?php
/**
 * 개인정보처리방침 — 공식 URL은 /privacy (ONOFF Builder 공식 SPA)
 * Meta·Google 광고 및 예전 북마크용 하위 호환 301
 */
header('HTTP/1.1 301 Moved Permanently');
header('Location: /privacy', true, 301);
header('Cache-Control: no-store');
exit;