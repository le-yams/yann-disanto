<?php

function parse_atom_url($url, $maxEntries = 0) {
	$curl_hd = curl_init($url);
	curl_setopt($curl_hd, CURLOPT_RETURNTRANSFER, true);
	curl_setopt($curl_hd, CURLOPT_HEADER, 0);
	$rss = curl_exec($curl_hd);
	curl_close($curl_hd);

	$rss_doc = new SimpleXmlElement($rss, LIBXML_NOCDATA);
	return parse_atom($rss_doc, $maxEntries);
}

function parse_atom($doc, $maxEntries)
{
	$entries = array();
	$entryId = 0;
    foreach($doc->entry as $item)
    {
		if($maxEntries > 0 && $entryId ++ == $maxEntries) {
			break;
		}
		$entries[] = parse_atom_entry($item);
    }
	return $entries;
}

function parse_atom_entry($item) 
{
	$entry = array();
	$title = $item->title;
	foreach($item->link as $linkItem) {
		if($linkItem["rel"] == "alternate") {
		  $link = $linkItem["href"];
		}
	}
	$entry["title"] = $title;
	$entry["link"] = $link;
	$entry["published"] = strtotime($item->published);
	$entry["updated"] = strtotime($item->updated);
	return $entry;
}

?>
