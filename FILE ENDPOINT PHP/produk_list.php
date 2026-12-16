<?php 
include "koneksi.php";

extract($_POST);
$sql = "SELECT p.*, s.stok, s.terjual, s.toko_id FROM produk p 
        JOIN stok_produk_toko s ON p.id=s.produk_id
        WHERE s.toko_id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $toko_id);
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
