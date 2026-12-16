<?php
include "koneksi.php";

$bulan = isset($_POST['bulan']) ? (int) $_POST['bulan'] : 0;
$tahun = isset($_POST['tahun']) ? (int) $_POST['tahun'] : 0;
$toko_id = isset($_POST['toko_id']) ? (int) $_POST['toko_id'] : 0;

$conditions = array();
$types = "";
$params = array();

if ($bulan !== 0) {
    $conditions[] = "t.bulan = ?";
    $types .= "i";
    $params[] = $bulan;
}

if ($tahun !== 0) {
    $conditions[] = "t.tahun = ?";
    $types .= "i";
    $params[] = $tahun;
}

if ($toko_id !== 0) {
    $conditions[] = "t.toko_id = ?";
    $types .= "i";
    $params[] = $toko_id;
}

$sql = "SELECT p.id, p.nama, SUM(tp.quantity) AS quantity, t.bulan, t.tahun, p.url
        FROM produk p 
        JOIN transaksi_produk tp ON p.id = tp.produk_id
        JOIN transaksi t ON t.no_nota = tp.no_nota";

if (count($conditions) > 0) {
    $sql .= " WHERE " . implode(" AND ", $conditions);
}

$sql .= " GROUP BY t.tahun, t.bulan, p.id, p.nama, p.url
          ORDER BY t.tahun DESC, t.bulan DESC";

$stmt = $conn->prepare($sql);

if (count($params) > 0) {
    $stmt->bind_param($types, ...$params);
}

$stmt->execute();
$res = $stmt->get_result();

if ($res->num_rows > 0) {
    $rows = array();
    while ($row = $res->fetch_assoc()) {
        $rows[] = $row;
    }
    $data = ["result" => "success", "data" => $rows];
} else {
    $data = ["result" => "error", "message" => "data tidak ditemukan"];
}

echo json_encode($data);
$stmt->close();
$conn->close();
?>