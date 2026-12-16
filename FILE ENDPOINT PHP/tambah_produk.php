<?php
include "koneksi.php";

extract($_POST);
$sql = "INSERT INTO produk ( nama, kategori, harga_beli, harga_jual, url) VALUES (?,?,?,?,?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssdds", $nama, $kategori, $harga_beli, $harga_jual, $url);
if ($stmt->execute()) {
    $produk_id = $conn->insert_id;
    $stok = 0;
    $terjual = 0;
    $sql2 = "SELECT id FROM toko";
    $stmt2 = $conn->prepare($sql2);
    $stmt2->execute();
    $res = $stmt2->get_result();
    if ($res->num_rows > 0) {
        while ($row = $res->fetch_assoc()) {
            $toko_id = (int) $row['id'];
            $sql3 = "INSERT INTO stok_produk_toko (produk_id, toko_id, stok, terjual) VALUES (?,?,?,?)";
            $stmt3 = $conn->prepare($sql3);
            $stmt3->bind_param("iiii", $produk_id, $toko_id, $stok, $terjual);
            $stmt3->execute();
        }
        $status = ["result" => "success"];
    }
    else{
        $status = ["result" => "error", "message" => "Data toko tidak ditemukan"];
    }
} else {
    $status = ["result" => "error", "message" => "Gagal simpan data"];
}
echo json_encode($status);
$stmt->close();
$conn->close();
