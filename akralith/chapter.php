<?php
// Include the Parsedown library
require 'Parsedown.php';

// Initialize Parsedown
$parsedown = new Parsedown();

// Get the requested chapter file from the URL
$file = $_GET['file'] ?? 'chapter1.md';
$filePath = "chapters/$file";

// Check if the file exists
if (file_exists($filePath)) {
    $markdownContent = file_get_contents($filePath);
    $htmlContent = $parsedown->text($markdownContent);
} else {
    $htmlContent = "<p>Chapter not found.</p>";
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Chapter - The Akralith</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <!-- Header with link back to index -->
        <header>
            <h1><a href="index.php">The Akralith</a></h1>
            <center><img style="max-width: 100%;" src="sep.png" /></center>
        </header>

        <!-- Chapter Content -->
        <section class="chapter-content">
            <?php echo $htmlContent; ?>
        </section>

        <!-- Back to TOC Link -->
        <center><img style="max-width: 100%;" src="sep.png" /></center>
        <div class="back-link">
            <a href="index.php">Back to Table of Contents</a>
        </div>
    </div>
</body>
</html>