<!DOCTYPE html>
<html>
<head>
<title>Jobs</title>
<link rel="stylesheet" href="css/style.css">
</head>

<body>

<header>
<h1>Available Internships</h1>
<nav>
<a href="index.html">Home</a>
<a href="jobs.html">Jobs</a>
<a href="about.html">About</a>
<a href="help.html">Help</a>
</nav>
</header>

<section class="job-container" id="jobList">

</section>

<script src="js/script.js"></script>

</body>
</html>
<?php
include "backend/db.php";

$result = $conn->query("SELECT * FROM internships");
?>

<!DOCTYPE html>
<html>
<head>
<title>Internships</title>
<link rel="stylesheet" href="css/style.css">
</head>

<body>

<h2>Available Internships</h2>

<?php while($row=$result->fetch_assoc()){ ?>

<div class="job-card">

<h3><?php echo $row['title']; ?></h3>

<p>Company: <?php echo $row['company']; ?></p>

<p>Skill: <?php echo $row['skill']; ?></p>

<p>Type: <?php echo $row['type']; ?></p>

<p><?php echo $row['paid']; ?></p>

<form action="apply.php" method="POST" enctype="multipart/form-data">

<input type="hidden" name="job_id" value="<?php echo $row['id']; ?>">

<input type="file" name="resume" required>

<button type="submit">Apply</button>

</form>

</div>

<?php } ?>

</body>
</html>