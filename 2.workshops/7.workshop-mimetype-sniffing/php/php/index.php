<?php
// index.php

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $uploadDir = 'uploads/';
  $uploadFile = $uploadDir . basename($_FILES['file']['name']);
  
  if (move_uploaded_file($_FILES['file']['tmp_name'], $uploadFile)) {
    echo "File uploaded successfully!<br>";
    echo "<a href='$uploadFile'>Access uploaded file</a>";
  } else {
    echo "File upload failed!";
  }
}
?>

<h2>Upload a File</h2>
<form method="POST" enctype="multipart/form-data">
  <input type="file" name="file" />
  <button type="submit">Upload</button>
</form>
