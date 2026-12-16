<?php
include "koneksi.php";

extract($_POST);
$sql = "UPDATE produk SET nama = ?, kategori = ?, harga_beli = ?, harga_jual = ?, url = ? WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssddsi", $nama, $kategori, $harga_beli, $harga_jual, $url, $produk_id);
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