<?php
header('Content-Type: application/json');

// ---- CONFIG ----
$to = "suryasreeni18@gmail.com";
$siteName = "Portfolio Contact Form";
// ----------------

$input = json_decode(file_get_contents('php://input'), true);

$name    = trim($input['name'] ?? '');
$email   = trim($input['email'] ?? '');
$company = trim($input['company'] ?? '');
$message = trim($input['message'] ?? '');

if (empty($name) || empty($email) || empty($message)) {
    echo json_encode(['success' => false, 'error' => 'Please fill in all required fields.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'error' => 'Please enter a valid email address.']);
    exit;
}

$subject = "New Job Inquiry from $name" . ($company ? " ($company)" : "");

$body = "You have a new job inquiry from your portfolio site.\n\n";
$body .= "Name: $name\n";
$body .= "Email: $email\n";
$body .= "Company / Location: " . ($company ?: 'Not provided') . "\n\n";
$body .= "Message:\n$message\n";

$headers   = [];
$headers[] = "MIME-Version: 1.0";
$headers[] = "Content-type: text/plain; charset=UTF-8";
$headers[] = "From: $siteName <no-reply@" . $_SERVER['HTTP_HOST'] . ">";
$headers[] = "Reply-To: $name <$email>";
$headers[] = "X-Mailer: PHP/" . phpversion();

$sent = mail($to, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'error' => 'Failed to send. Please try again or email me directly.']);
}