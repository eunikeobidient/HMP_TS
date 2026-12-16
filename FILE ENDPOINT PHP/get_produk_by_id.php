<?php
include "koneksi.php";

extract($_POST);
$sql = "SELECT p.*, s.stok, s.terjual FROM produk p 
        JOIN stok_produk_toko s ON p.id=s.produk_id
        WHERE s.toko_id = ? AND p.id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ii", $toko_id, $produk_id);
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