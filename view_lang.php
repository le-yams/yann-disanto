<?php foreach ($I_LANGUAGES as $l) { ?>
<a href="<?php print SITE_URL . "/$page-$l"; ?>">
    <img src="images/<?php print $l ?>.png" alt="<?php print $l ?>" />
</a>
<?php } ?>