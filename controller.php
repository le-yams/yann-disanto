<?php
session_start();

if(isset($_GET['lang'])) {
    if(in_array($_GET['lang'], $I_LANGUAGES)) {
        $_SESSION['lang'] = $_GET['lang'];
    }
}

if(isset($_SESSION['lang'])) {
    $lang = $_SESSION['lang'];
} else {
    $lang = explode(',', $_SERVER["HTTP_ACCEPT_LANGUAGE"]);
    $lang = strtolower(substr($lang[0],0,2));
    if(!in_array($lang, $I_LANGUAGES)) {
        $lang = $I_DEFAULT_LANG;
    }
}

$page = PAGE_HOME;
if(isset($_GET['page'])) {
    if(in_array($_GET['page'], $I_PAGES)) {
        $page = $_GET['page'];
    }
}

$pageTitle = $D_PAGES[$lang][$page];
$title = SITE_TITLE . " - $pageTitle";

// Load data
include_once "data_$page.php";

?>
