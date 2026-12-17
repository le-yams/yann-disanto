<p><?php print $D_HOME_P1[$lang] ?></p>
<p><?php print $D_HOME_P2[$lang] ?></p>
<p><?php print $D_HOME_P3[$lang] ?></p>
<p class="blog"><?php print $D_HOME_P4[$lang] ?></p>
<div id="blog_entries">
<?php
require_once("atomlib.php");
$entries = parse_atom_url('http://yann-disanto.blogspot.com/feeds/posts/default', 10); 
foreach($entries as $entry) {
	echo '<li><a href="' . $entry["link"] . '">' . iconv("UTF-8", "ISO-8859-1", $entry["title"]) . '</a>&nbsp;<span class="blog_entry_date">' . date("d F Y", $entry["published"]) . '</span></li>';
}
?>
</div>
<p><?php print $D_HOME_P5[$lang] ?></p>