<?php
include "koneksi.php";

extract($_POST);
$sql = "SELECT COUNT(no_nota) FROM transaksi 
        WHERE toko_id = ?
        AND tanggal = DAY(CURDATE()) 
        AND bulan = MONTH(CURDATE()) 
        AND tahun = YEAR(CURDATE())";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $toko_id);
$stmt->execute();
$res = $stmt->get_result();
$data = array();
if($res->num_rows > 0){
    $data[] = $res->fetch_assoc();
}
else{
    $data = ["result" => "error", "message" => "tidak ada transaksi hari ini"];
}
echo json_encode($data);
$stmt->close();
$conn->close();
?>