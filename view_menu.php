<ul>
<?php
foreach ($D_PAGES[$lang] as $menuId => $menuValue) {
    $link = SITE_URL . "/$menuId-$lang";

    print '<li><a' . ($menuId == $page ? ' class="selected"' : "") .
    ' href="'. $link .'">' . $menuValue . '</a></li>';
}
?>
</ul>