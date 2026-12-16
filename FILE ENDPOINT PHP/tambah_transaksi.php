<?php
include "koneksi.php";

extract($_POST);
$sql = "INSERT INTO transaksi(no_nota, toko_id, tanggal, customer, bulan, tahun, harga_total, 
        jenis_transaksi) VALUES (?,?,?,?,?,?,?,?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("siisiiis", $no_nota, $toko_id, $tanggal, $customer, $bulan, $tahun, $harga_total, $jenis_transaksi);
if ($stmt->execute()) {
    $status = ["result" => "success"];
} else {
    $status = ["result" => "error", "message" => "Gagal simpan data"];
}
echo json_encode($status);
$stmt->close();
$conn->close();
