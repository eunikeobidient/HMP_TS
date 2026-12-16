<?php 
include "koneksi.php";

$sql = "SELECT * FROM toko";
$stmt = $conn->prepare($sql);
$stmt->execute();
$res = $stmt->get_result();
$data = array();
if ($res->num_rows > 0) {
    while ($row = $res->fetch_assoc()) {
        $data[] = $row;
    }
}
else{
    $data = ["result" => "error", "message" => "data tidak ditemukan"];
}
echo json_encode($data);
$stmt->close();
$conn->close();
?>
