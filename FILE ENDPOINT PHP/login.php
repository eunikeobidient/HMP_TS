<?php
include "koneksi.php";

extract($_POST);

$sql = "SELECT * FROM master_user WHERE username = ? AND password = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ss", $username, $password);
$stmt->execute();
$res = $stmt->get_result();
$data = array();
if($res->num_rows > 0){
    $user = $res->fetch_assoc();
    $data = ["result" => "success", "data" => $user];
}
else{
    $data = ["result" => "error", "message" => "Username dan Password tidak sesuai"];
}
echo json_encode($data);
$stmt->close();
$conn->close();
?>