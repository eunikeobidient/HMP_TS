<?php
include "koneksi.php";

extract($_POST);
$sql = "SELECT * FROM toko WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $toko_id);
$stmt->execute();
$res = $stmt->get_result();
$data = array();
if($res->num_rows > 0){
    $data[] = $res->fetch_assoc();
}
else{
    $data = ["result" => "error", "message" => "data tidak ditemukan"];
}
echo json_encode($data);
$stmt->close();
$conn->close();
?>