<?php
header('Content-Type: application/json; charset=utf-8');
include "koneksi.php";

$toko_id = isset($_POST['toko_id']) ? (int) $_POST['toko_id'] : 0;

if ($toko_id !== 0) {
    $sql = "SELECT * FROM transaksi 
            WHERE toko_id = ? 
            ORDER BY tahun DESC, bulan DESC, tanggal DESC";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $toko_id);
} else {
    $sql = "SELECT * FROM transaksi ORDER BY tahun DESC, bulan DESC, tanggal DESC";
    $stmt = $conn->prepare($sql);
}

$stmt->execute();
$res = $stmt->get_result();
$data = [];

if ($res->num_rows > 0) {
    $sql2 = "SELECT p.nama, p.harga_jual, p.url, tp.quantity, tp.subtotal 
             FROM transaksi_produk tp 
             JOIN produk p ON tp.produk_id = p.id
             WHERE tp.no_nota = ?";
    $stmt2 = $conn->prepare($sql2);

    while ($row = $res->fetch_assoc()) {
        $transaksi = $row;

        $stmt2->bind_param("s", $transaksi['no_nota']);
        $stmt2->execute();
        $res2 = $stmt2->get_result();

        $listProduk = [];
        while ($row2 = $res2->fetch_assoc()) {
            $listProduk[] = $row2;
        }

        $transaksi['list_produk'] = $listProduk;
        $data[] = $transaksi;
    }

    $stmt2->close();
} else {
    $data = ["result" => "error", "message" => "data tidak ditemukan"];
}

echo json_encode($data);
$stmt->close();
$conn->close();
?>