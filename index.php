<?php require_once 'data_config.php'; ?>
<?php require_once 'controller.php'; ?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
    <head>
        <meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
        <title><?php print $title; ?></title>
        <link href="css/style.css" rel="stylesheet" type="text/css" />
    </head>

    <body>
        <div id="wrapper">
            <div id="content">
                <div id="header">
                    <div id="logo">
                        <h1><?php print SITE_TITLE; ?></h1>
                        <h4><?php print $D_PUSHLINE[$lang]; ?></h4>
                    </div>
                    <div id="lang">
                        <?php require_once("view_lang.php"); ?>
                    </div>
                    <div id="links">
                        <?php require_once("view_menu.php"); ?>
                    </div>

                </div>

                <div id="mainimg">
                    <h3><?php print SITE_TITLE; ?></h3>
                    <h4><?php print $D_PUSHLINE[$lang]; ?></h4>
                </div>

                <div id="contentarea">
                    <?php require_once("view_$page.php"); ?>
                </div>

                <div id="bottom">
                    <div id="email"><?php print $D_EMAIL; ?></div>
                    <div id="validtext">
                        <p>Valid <a href="http://validator.w3.org/check?uri=referer">XHTML</a> | <a href="http://jigsaw.w3.org/css-validator/check/referer">CSS</a></p>
                    </div>
                </div>

            </div>
        </div>
    </body>
</html>
