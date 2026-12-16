<?php
include "koneksi.php";

extract($_POST);
$sql = "UPDATE stok_produk_toko SET stok = ? WHERE produk_id = ? AND toko_id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("iii", $stok, $produk_id, $toko_id);
if($stmt->execute()){
    $status = ["result"=>"success"];
}
else{
    $status = ["result"=>"error","message"=>"Gagal simpan data"];
}
echo json_encode($status);
$stmt->close();
$conn->close();

?>