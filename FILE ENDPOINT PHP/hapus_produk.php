<?php
include "koneksi.php";

extract($_POST);

// Cek apakah produk sudah pernah dipakai di transaksi_produk
$cekSql = "SELECT COUNT(*) AS total FROM transaksi_produk WHERE produk_id = ?";
$cekStmt = $conn->prepare($cekSql);
$cekStmt->bind_param("i", $produk_id);
$cekStmt->execute();
$totalTransaksi = (int) $cekStmt->get_result()->fetch_assoc()['total'];
$cekStmt->close();

if ($totalTransaksi > 0) {
    echo json_encode([
        "result" => "error",
        "message" => "Produk tidak dapat dihapus karena sudah tercatat pada riwayat transaksi"
    ]);
    $conn->close();
    exit;
}

try {
    $sql = "DELETE FROM stok_produk_toko WHERE produk_id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $produk_id);
    $stmt->execute();
    $stmt->close();

    $sql2 = "DELETE FROM produk WHERE id = ?";
    $stmt2 = $conn->prepare($sql2);
    $stmt2->bind_param("i", $produk_id);
    if ($stmt2->execute()) {
        $status = ["result" => "success"];
    } else {
        $status = ["result" => "error", "message" => "Gagal hapus data produk"];
    }
    $stmt2->close();
} catch (Exception $e) {
    $status = ["result" => "error", "message" => "Gagal hapus data: " . $e->getMessage()];
}

echo json_encode($status);
$conn->close();
?>