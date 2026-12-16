<?php
header('Content-Type: application/json; charset=utf-8');
include "koneksi.php";

extract($_POST);
$sql = "SELECT * FROM transaksi WHERE no_nota = ? 
        ORDER BY tahun DESC, bulan DESC, tanggal DESC";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $no_nota);
$stmt->execute();
$res = $stmt->get_result();

$data = [];

if ($res->num_rows > 0) {
    $transaksi = $res->fetch_assoc();
    
    $sql2 = "SELECT p.nama, p.harga_jual, p.url, tp.quantity, tp.subtotal 
             FROM transaksi_produk tp 
             JOIN produk p ON tp.produk_id = p.id
             WHERE tp.no_nota = ?";
    $stmt2 = $conn->prepare($sql2);
    $stmt2->bind_param("s", $transaksi['no_nota']);
    $stmt2->execute();
    $res2 = $stmt2->get_result();

    $listProduk = [];
    while ($row2 = $res2->fetch_assoc()) {
        $listProduk[] = $row2;
    }

    $transaksi['list_produk'] = $listProduk;
    $data = $transaksi;

    $stmt2->close();
} else {
    $data = ["result" => "error", "message" => "data tidak ditemukan"];
}

echo json_encode($data);

$stmt->close();
$conn->close();
