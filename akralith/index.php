<?php
// Include the Parsedown library
require 'Parsedown.php';

// Initialize Parsedown
$parsedown = new Parsedown();

// Define the table of contents structure
$tableOfContents = [
    "I. The Nature of the Ether" => [
        "1. The Ether and Its Breaches" => "chapter1.md",
        "2. The Forgotten Civilization" => "chapter2.md",
        "3. The Black Star and Its Influence" => "chapter3.md",
    ],
    "II. The Devourer and Its Minions" => [
        "4. Xal'tharoth: The Devourer of Ethers" => "chapter4.md",
        "5. The Harbingers of the Void" => "chapter5.md",
        "6. The Great Old Ones" => "chapter6.md",
    ],
    "III. Rituals and Wards" => [
        "7. The Elder Sign and Its Uses" => "chapter7.md",
        "8. The Binding of the Hollowed Ones" => "chapter8.md",
        "9. The Summoning of the Whisperer" => "chapter9.md",
        "10. The Warding of the Ether" => "chapter10.md",
    ],
    "IV. Artifacts of Power" => [
        "11. The Obsidian Shard" => "chapter11.md",
        "12. The Lantern of Lost Souls" => "chapter12.md",
        "13. The Bone Whistle" => "chapter13.md",
        "14. The Mirror of Truth" => "chapter14.md",
    ],
    "V. Prophecies and Omens" => [
        "15. The Whisperer’s Prophecies" => "chapter15.md",
        "16. The Signs of the Black Star" => "chapter16.md",
        "17. The Doom of the Forgotten" => "chapter17.md",
    ],
    "VI. The Forgotten Realms" => [
        "18. The Sunken City of R’lyeh" => "chapter18.md",
        "19. The Temple of the Forgotten" => "chapter19.md",
        "20. The Whispering Woods" => "chapter20.md",
    ],
    "VII. The Etherbound Order" => [
        "21. The History of the Etherbound" => "chapter21.md",
        "22. The Codex of the Etherbound" => "chapter22.md",
        "23. The Fall of the Etherbound" => "chapter23.md",
    ],
    "VIII. Appendices" => [
        "24. Glossary of Terms" => "chapter24.md",
        "25. Maps and Diagrams" => "chapter25.md",
        "26. Marginal Notes and Annotations" => "chapter26.md",
    ],
    "IX. Hidden Pages (Revealed Under UV Light)" => [
        "27. The True Nature of Xal'tharoth" => "chapter27.md",
        "28. The Ritual of Unmaking" => "chapter28.md",
        "29. The Whisperer’s Warning" => "chapter29.md",
    ],
];

// Function to generate the table of contents
function generateTOC($toc) {
    $html = "<ul>";
    foreach ($toc as $section => $chapters) {
        $html .= "<li><strong>$section</strong><ul>";
        foreach ($chapters as $chapter => $file) {
            $html .= "<li><a href='chapter.php?file=$file'>$chapter</a></li>";
        }
        $html .= "</ul></li>";
    }
    $html .= "</ul>";
    return $html;
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Akralith</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <!-- Header with link back to index -->
        <header>
            <h1><a href="index.php">The Akralith</a></h1>
            <div align="center"><img style="max-width: 100%;" src="sep.png" /></div>
            <!--<h2>A Grimoire of the Ether and the Devourer</h2>-->
        </header>

        <!-- Introduction -->
        <section class="introduction">
            <p>Within these pages lies the forbidden knowledge of the Ether, the ancient entity Xal'tharoth, and the forgotten realms that lie beyond. This tome, compiled by the Etherbound Order, serves as both a guide and a warning to those who dare to delve into the mysteries of the Void. Beware, for the secrets within are as dangerous as they are enlightening.</p>
        </section>

        <!-- Table of Contents -->
        <section class="table-of-contents">
            <h4>Table of Contents</h4>
            <?php echo generateTOC($tableOfContents); ?>
        </section>

        <!-- Footer -->
        <footer>
        </footer>
    </div>
</body>
</html>