<?php
include "koneksi.php";

extract($_POST);
$sql = "INSERT INTO transaksi_produk (no_nota, toko_id, produk_id, quantity, subtotal) 
        VALUES (?,?,?,?,?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("siiii", $no_nota, $toko_id, $produk_id, $quantity, $subtotal);
if ($stmt->execute()) {
    $status = ["result" => "success"];
} else {
    $status = ["result" => "error", "message" => "Gagal simpan data"];
}
echo json_encode($status);
$stmt->close();
$conn->close();
