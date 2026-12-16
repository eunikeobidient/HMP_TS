<?php
include "koneksi.php";

extract($_POST);
$sql = "SELECT stok FROM stok_produk_toko WHERE produk_id = ? AND toko_id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ii", $produk_id, $toko_id);
$stmt->execute();
$res = $stmt->get_result();

if ($res->num_rows > 0) {
    $stok_sekarang = (int) $res->fetch_assoc()['stok'];
    $stmt->close();

    if ($stok_sekarang >= $jumlah) {
        $stok_sekarang -= $jumlah;

        $sql2 = "UPDATE stok_produk_toko SET stok = ? WHERE produk_id = ? AND toko_id = ?";
        $stmt2 = $conn->prepare($sql2);
        $stmt2->bind_param("iii", $stok_sekarang, $produk_id, $toko_id);
        if ($stmt2->execute()) {
            $status = ["result" => "success"];
        } else {
            $status = ["result" => "error", "message" => "Gagal kurangi stok"];
        }
        $stmt2->close();
    } else {
        $status = ["result" => "error", "message" => "Stok tidak cukup"];
    }
} else {
    $stmt->close();
    $status = ["result" => "error", "message" => "data tidak ditemukan"];
}

echo json_encode($status);
$conn->close();
?>