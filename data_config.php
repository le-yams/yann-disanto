<?php

define("SITE_URL", "http://yann-disanto.com");
define("SITE_TITLE", "Yann D'Isanto");

define("ENGLISH", "en");
define("FRENCH", "fr");

define("PAGE_HOME", "home");
//define("PAGE_RESUME", "resume");
define("PAGE_ARTICLES", "articles");
//define("PAGE_PROJECTS", "projects");
define("PAGE_CONTACT", "contact");

$I_LANGUAGES = array( FRENCH, ENGLISH );
$I_PAGES = array( PAGE_HOME, PAGE_ARTICLES, PAGE_CONTACT );

$I_DEFAULT_LANG = ENGLISH;
if($_SERVER["SERVER_NAME"] == "localhost") {
    $I_DEFAULT_LANG = FRENCH;
}

$D_EMAIL = '<a href="mailto:contact@yann-disanto.com">contact@yann-disanto.com</a>';

$D_PUSHLINE = array(
    ENGLISH => "Java Software Engineer",
    FRENCH => "Ing&eacute;nieur Logiciel Java"
);

$D_PAGES = array(
    ENGLISH => array(
        PAGE_HOME => "Home",
//        PAGE_RESUME => "My Resume",
        PAGE_ARTICLES => "Articles",
//        PAGE_PROJECTS => "Projects",
        PAGE_CONTACT => "Contact"
    ),
    FRENCH => array(
        PAGE_HOME => "Accueil",
//        PAGE_RESUME => "Mon CV",
        PAGE_ARTICLES => "Articles",
//        PAGE_PROJECTS => "Projets",
        PAGE_CONTACT => "Contact"
    )
);

?>
