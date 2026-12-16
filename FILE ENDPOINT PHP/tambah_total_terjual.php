<?php
include "koneksi.php";

extract($_POST);
$sql = "SELECT toko_id, produk_id, quantity FROM  transaksi_produk WHERE no_nota = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $no_nota);
$stmt->execute();
$res = $stmt->get_result();
$data = array();

if ($res->num_rows > 0) {
    $sql2 = "UPDATE stok_produk_toko SET terjual = terjual + ? WHERE produk_id = ? AND toko_id = ?";
    $stmt2 = $conn->prepare($sql2);

    while ($row = $res->fetch_assoc()) {
        $toko_id = (int) $row['toko_id'];
        $produk_id = (int) $row['produk_id'];
        $quantity = (int) $row['quantity'];

        $stmt2->bind_param("iii", $quantity, $produk_id, $toko_id);
        if ($stmt2->execute()) {
            $data[] = ["result" => "success", "produk_id" => $produk_id, "toko_id" => $toko_id, "added_qty" => $quantity];
        } else {
            $data[] = ["result" => "error", "produk_id" => $produk_id, "toko_id" => $toko_id];
        }
    }
    $stmt2->close();
} else {
    $data = ["result" => "error", "message" => "no transaction found"];
}
echo json_encode($data);
$stmt->close();
$conn->close();
?>