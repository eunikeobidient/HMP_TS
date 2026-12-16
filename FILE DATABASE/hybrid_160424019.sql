-- phpMyAdmin SQL Dump
-- version 5.2.1deb3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Dec 14, 2026 at 10:40 AM
-- Server version: 8.0.46-0ubuntu0.24.04.6
-- PHP Version: 8.3.6

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `hybrid_160424019`
--
CREATE DATABASE IF NOT EXISTS `hybrid_160424019` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE `hybrid_160424019`;

-- --------------------------------------------------------

--
-- Table structure for table `master_user`
--

DROP TABLE IF EXISTS `master_user`;
CREATE TABLE IF NOT EXISTS `master_user` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(64) NOT NULL,
  `password` varchar(64) NOT NULL,
  `fullname` varchar(64) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `master_user`
--

INSERT INTO `master_user` (`id`, `username`, `password`, `fullname`) VALUES
(1, 'marni', 'ubaya', 'Bu Marni');

-- --------------------------------------------------------

--
-- Table structure for table `produk`
--

DROP TABLE IF EXISTS `produk`;
CREATE TABLE IF NOT EXISTS `produk` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nama` text NOT NULL,
  `kategori` text NOT NULL,
  `harga_beli` double NOT NULL,
  `harga_jual` double NOT NULL,
  `url` text NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `produk`
--

INSERT INTO `produk` (`id`, `nama`, `kategori`, `harga_beli`, `harga_jual`, `url`) VALUES
(1, 'Beras Premium 5kg', 'Sembako', 58000, 65000, 'https://image.astronauts.cloud/product-images/2026/7/SumoMerahBerasFortif_351ab95e-5b60-46d4-9745-1b57cc434b3e_900x900.jpg'),
(2, 'Minyak Goreng 2L', 'Sembako', 32000, 35000, 'https://down-id.img.susercontent.com/file/sg-11134201-23020-acjeupfkvinv60'),
(3, 'Gula Pasir 1kg', 'Sembako', 13500, 15000, 'https://pasarsegar.co.id/wp-content/uploads/2022/12/71faa2b0-05e0-4263-aa67-2b4b12ec9a95_Gulaku-Gula-Pasir-1-kg-11-1.jpeg'),
(4, 'Telur Ayam 1kg', 'Sembako', 25000, 28000, 'https://i0.wp.com/raisa.aeonstore.id/wp-content/uploads/2023/08/300605.png?fit=1080%2C1080&ssl=1'),
(5, 'Indomie Goreng', 'Makanan', 2500, 3000, 'https://image.astronauts.cloud/product-images/2026/7/IndomieGorengSpesial_414accae-05bf-440a-b59f-b9b621dc486c_900x900.png'),
(6, 'Susu UHT 1L', 'Minuman', 15500, 20000, 'https://www.static-src.com/siva/asset/09_2024/SusuUHT-Ultra.jpg'),
(7, 'Kopi Bubuk 200g', 'Minuman', 12000, 15000, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYe34SD95nAz2uQ_V0CQ5NCXON5h3yunmKO_P6kejS9cB2-UAygBH8o6sv&s=10'),
(8, 'Teh Celup Kotak', 'Minuman', 5000, 7000, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8p5Ohc3k7BJ1myF7kEdzQs-P0qkp9i4HsjLjxlDLFRSgP5vi7PcLC3O0&s=10'),
(9, 'Sabun Mandi Cair', 'Perlengkapan', 18000, 22000, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNUrv4z41ICCZ13G9sViTtjxLWjetwpG6oQooAF_PLIzmqWAWIWYGNwuM&s=10'),
(10, 'Pasta Gigi 150g', 'Perlengkapan', 12000, 15000, 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/102/MTA-173268282/pepsodent_pepsodent-pasta-gigi-ekonomis-150-g_full01.jpg'),
(14, 'Daging Sapi 1kg', 'Makanan', 100000, 140000, 'https://cdn.store.link/products/store4588/gdkg0t-71.jpg?versionId=.U15sDkKdYc0HIenoZhxnE5Jp3esOgb3'),
(16, 'Telur Omega 1kg', 'Sembako', 15000, 35000, 'https://ubaya.fun/hybrid/160424019/simobile/images/Telur Omega 1kg_1797144990026.png'),
(17, 'Gas Elpiji 3kg', 'Perlengkapan', 10000, 20000, 'https://ubaya.fun/hybrid/160424019/simobile/images/Gas Elpiji 3kg.png');

-- --------------------------------------------------------

--
-- Table structure for table `stok_produk_toko`
--

DROP TABLE IF EXISTS `stok_produk_toko`;
CREATE TABLE IF NOT EXISTS `stok_produk_toko` (
  `produk_id` int NOT NULL,
  `toko_id` int NOT NULL,
  `stok` int NOT NULL,
  `terjual` int NOT NULL,
  PRIMARY KEY (`toko_id`,`produk_id`),
  KEY `produk_id` (`produk_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `stok_produk_toko`
--

INSERT INTO `stok_produk_toko` (`produk_id`, `toko_id`, `stok`, `terjual`) VALUES
(1, 1, 7, 45),
(2, 1, 4, 26),
(3, 1, 4, 27),
(4, 1, 6, 34),
(5, 1, 4, 27),
(6, 1, 15, 19),
(7, 1, 5, 39),
(8, 1, 8, 33),
(9, 1, 7, 43),
(10, 1, 15, 29),
(14, 1, 10, 0),
(16, 1, 5, 0),
(17, 1, 15, 0),
(1, 2, 0, 41),
(2, 2, 0, 17),
(3, 2, 2, 29),
(4, 2, 4, 24),
(5, 2, 6, 42),
(6, 2, 1, 17),
(7, 2, 3, 22),
(8, 2, 12, 38),
(9, 2, 5, 27),
(10, 2, 0, 32),
(14, 2, 0, 0),
(16, 2, 0, 0),
(17, 2, 0, 0),
(1, 3, 0, 19),
(2, 3, 15, 32),
(3, 3, 3, 10),
(4, 3, 0, 50),
(5, 3, 7, 18),
(6, 3, 22, 24),
(7, 3, 4, 27),
(8, 3, 9, 18),
(9, 3, 18, 35),
(10, 3, 0, 37),
(14, 3, 0, 0),
(16, 3, 0, 0),
(17, 3, 0, 0);

-- --------------------------------------------------------

--
-- Table structure for table `toko`
--

DROP TABLE IF EXISTS `toko`;
CREATE TABLE IF NOT EXISTS `toko` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nama` text NOT NULL,
  `alamat` text NOT NULL,
  `jam_buka` time NOT NULL,
  `jam_tutup` time NOT NULL,
  `latitude` double NOT NULL,
  `longitude` double NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `toko`
--

INSERT INTO `toko` (`id`, `nama`, `alamat`, `jam_buka`, `jam_tutup`, `latitude`, `longitude`) VALUES
(1, 'Toko Makmur Jaya Cabang Tenggilis', 'Jl. Raya Kalirungkut, Kali Rungkut, Kec. Rungkut, Surabaya, Jawa Timur 60293', '08:00:00', '21:00:00', -7.3200511413024785, 112.76791653975178),
(2, 'Toko Makmur Jaya Cabang Trawas', 'Jl. Udayana, Tamiajeng, Kec. Trawas, Kabupaten Mojokerto, Jawa Timur 61375', '08:00:00', '21:00:00', -7.643874288459868, 112.60240099590071),
(3, 'Toko Makmur Jaya Cabang Ngagel', 'Jl. Ngagel Jaya Sel. No.169, Baratajaya, Kec. Gubeng, Surabaya, Jawa Timur 60284', '08:00:00', '21:00:00', -7.293216148503518, 112.76117577116361);

-- --------------------------------------------------------

--
-- Table structure for table `transaksi`
--

DROP TABLE IF EXISTS `transaksi`;
CREATE TABLE IF NOT EXISTS `transaksi` (
  `no_nota` varchar(50) NOT NULL,
  `toko_id` int NOT NULL,
  `tanggal` int NOT NULL,
  `customer` varchar(255) NOT NULL,
  `bulan` int NOT NULL,
  `tahun` int NOT NULL,
  `harga_total` int NOT NULL,
  `jenis_transaksi` varchar(50) NOT NULL,
  PRIMARY KEY (`no_nota`),
  KEY `toko_id` (`toko_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `transaksi`
--

INSERT INTO `transaksi` (`no_nota`, `toko_id`, `tanggal`, `customer`, `bulan`, `tahun`, `harga_total`, `jenis_transaksi`) VALUES
('TMJ1010920260001', 1, 1, 'Larasati Dewi', 9, 2026, 372000, 'Transfer Bank'),
('TMJ1011120170001', 1, 1, 'Oktavia Putri', 11, 2017, 35000, 'QRIS'),
('TMJ1011120170002', 1, 1, 'Intan Maharani', 11, 2017, 18000, 'E-Wallet'),
('TMJ1020220200001', 1, 2, 'Lukman Hakim', 2, 2020, 75000, 'Tunai'),
('TMJ1030220170001', 1, 3, 'Kevin Halim', 2, 2017, 211000, 'QRIS'),
('TMJ1050320190001', 1, 5, 'Yusuf Abdullah', 3, 2019, 260000, 'QRIS'),
('TMJ1050920240001', 1, 5, 'Lukman Hakim', 9, 2024, 208000, 'E-Wallet'),
('TMJ1070620230001', 1, 7, 'Putra Wijaya', 6, 2023, 127000, 'QRIS'),
('TMJ1080320220001', 1, 8, 'Vina Melati', 3, 2022, 60000, 'Transfer Bank'),
('TMJ1080420180001', 1, 8, 'Larasati Dewi', 4, 2018, 252000, 'QRIS'),
('TMJ1080920240001', 1, 8, 'Sinta Kumala', 9, 2024, 50000, 'Tunai'),
('TMJ1080920240002', 1, 8, 'Oktavia Putri', 9, 2024, 84000, 'Tunai'),
('TMJ1081120170001', 1, 8, 'Putra Wijaya', 11, 2017, 243000, 'Transfer Bank'),
('TMJ1090220210001', 1, 9, 'Yusuf Abdullah', 2, 2021, 190000, 'QRIS'),
('TMJ1090320190001', 1, 9, 'Siti Nurhaliza', 3, 2019, 124000, 'E-Wallet'),
('TMJ1090420210001', 1, 9, 'Fajar Maulana', 4, 2021, 14000, 'Tunai'),
('TMJ1090920260001', 1, 9, 'Rizky Hidayat', 9, 2026, 411000, 'E-Wallet'),
('TMJ1111120260001', 1, 11, 'Rangga Aditya', 11, 2026, 9000, 'Transfer Bank'),
('TMJ1111220260001', 1, 11, 'Xi Jinping', 12, 2026, 105000, 'E-Wallet'),
('TMJ1120720190001', 1, 12, 'Joko Susilo', 7, 2019, 559000, 'Transfer Bank'),
('TMJ1131220260001', 1, 13, 'Ahmad Sahroni', 12, 2026, 130000, 'QRIS'),
('TMJ1141220260001', 1, 14, 'Soen Hizkia', 12, 2026, 65000, 'Tunai'),
('TMJ1150320250001', 1, 15, 'Gita Wulandari', 3, 2025, 335000, 'Tunai'),
('TMJ1150320250002', 1, 15, 'Siti Nurhaliza', 3, 2025, 84000, 'Transfer Bank'),
('TMJ1150720230001', 1, 15, 'Vina Melati', 7, 2023, 105000, 'Tunai'),
('TMJ1160720230001', 1, 16, 'Putra Wijaya', 7, 2023, 310000, 'Transfer Bank'),
('TMJ1160720230002', 1, 16, 'Rangga Aditya', 7, 2023, 321000, 'Tunai'),
('TMJ1160920240001', 1, 16, 'Rizky Hidayat', 9, 2024, 331000, 'QRIS'),
('TMJ1170220180001', 1, 17, 'Agus Setiawan', 2, 2018, 74000, 'QRIS'),
('TMJ1170920240001', 1, 17, 'Indra Gunawan', 9, 2024, 66000, 'Transfer Bank'),
('TMJ1180220170001', 1, 18, 'Fitri Handayani', 2, 2017, 367000, 'QRIS'),
('TMJ1180320220001', 1, 18, 'Gita Wulandari', 3, 2022, 516000, 'QRIS'),
('TMJ1180320250001', 1, 18, 'Dewi Anggraini', 3, 2025, 212000, 'E-Wallet'),
('TMJ1210720230001', 1, 21, 'Rizky Hidayat', 7, 2023, 320000, 'Tunai'),
('TMJ1220320220001', 1, 22, 'Oktavia Putri', 3, 2022, 200000, 'Transfer Bank'),
('TMJ1230220200001', 1, 23, 'Sinta Kumala', 2, 2020, 18000, 'Transfer Bank'),
('TMJ1241120170001', 1, 24, 'Vina Melati', 11, 2017, 260000, 'QRIS'),
('TMJ1251120260001', 1, 25, 'Umi Kalsum', 11, 2026, 212000, 'Transfer Bank'),
('TMJ1251120260002', 1, 25, 'Gilang Ramadhan', 11, 2026, 301000, 'Transfer Bank'),
('TMJ1261120250001', 1, 26, 'Gita Wulandari', 11, 2025, 237000, 'Tunai'),
('TMJ1261120250002', 1, 26, 'Siti Nurhaliza', 11, 2025, 244000, 'Transfer Bank'),
('TMJ2030220200001', 2, 3, 'Oktavia Putri', 2, 2020, 190000, 'E-Wallet'),
('TMJ2030620230001', 2, 3, 'Rangga Aditya', 6, 2023, 133000, 'QRIS'),
('TMJ2040720190001', 2, 4, 'Fitri Handayani', 7, 2019, 315000, 'Transfer Bank'),
('TMJ2040720190002', 2, 4, 'Dian Permatasari', 7, 2019, 214000, 'Transfer Bank'),
('TMJ2070320190001', 2, 7, 'Intan Maharani', 3, 2019, 44000, 'Tunai'),
('TMJ2081120220001', 2, 8, 'Umi Kalsum', 11, 2022, 12000, 'E-Wallet'),
('TMJ2091120260001', 2, 9, 'Vina Melati', 11, 2026, 12000, 'Tunai'),
('TMJ2110320190001', 2, 11, 'Qori Amalia', 3, 2019, 396000, 'QRIS'),
('TMJ2110320190002', 2, 11, 'Rizky Hidayat', 3, 2019, 44000, 'Tunai'),
('TMJ2130420210001', 2, 13, 'Dian Permatasari', 4, 2021, 207000, 'Tunai'),
('TMJ2130420210002', 2, 13, 'Rizky Hidayat', 4, 2021, 56000, 'Transfer Bank'),
('TMJ2130720230001', 2, 13, 'Hendra Kurniawan', 7, 2023, 52000, 'Tunai'),
('TMJ2140420180001', 2, 14, 'Dewi Anggraini', 4, 2018, 390000, 'QRIS'),
('TMJ2141120250001', 2, 14, 'Agus Setiawan', 11, 2025, 76000, 'Tunai'),
('TMJ2141220260001', 2, 14, 'test', 12, 2026, 325000, 'E-Wallet'),
('TMJ2150420210001', 2, 15, 'Rizky Hidayat', 4, 2021, 6000, 'Tunai'),
('TMJ2180920200001', 2, 18, 'Umi Kalsum', 9, 2020, 315000, 'Transfer Bank'),
('TMJ2181120220001', 2, 18, 'Budi Santoso', 11, 2022, 189000, 'QRIS'),
('TMJ2181120220002', 2, 18, 'Budi Santoso', 11, 2022, 191000, 'E-Wallet'),
('TMJ2181220240001', 2, 18, 'Agus Setiawan', 12, 2024, 280000, 'Transfer Bank'),
('TMJ2181220240002', 2, 18, 'Joko Susilo', 12, 2024, 15000, 'E-Wallet'),
('TMJ2191220240001', 2, 19, 'Kevin Halim', 12, 2024, 620000, 'Transfer Bank'),
('TMJ2200720190001', 2, 20, 'Wahyu Nugroho', 7, 2019, 198000, 'E-Wallet'),
('TMJ2210420210001', 2, 21, 'Joko Susilo', 4, 2021, 188000, 'E-Wallet'),
('TMJ2211120260001', 2, 21, 'Vina Melati', 11, 2026, 94000, 'Transfer Bank'),
('TMJ2221120250001', 2, 22, 'Citra Lestari', 11, 2025, 270000, 'E-Wallet'),
('TMJ2230320220001', 2, 23, 'Zahra Aulia', 3, 2022, 27000, 'Tunai'),
('TMJ2230320220002', 2, 23, 'Novita Rahayu', 3, 2022, 181000, 'QRIS'),
('TMJ2230420180001', 2, 23, 'Nanda Saputra', 4, 2018, 739000, 'Tunai'),
('TMJ2230420180002', 2, 23, 'Fajar Maulana', 4, 2018, 51000, 'Tunai'),
('TMJ2240220170001', 2, 24, 'Rangga Aditya', 2, 2017, 449000, 'E-Wallet'),
('TMJ2241120220001', 2, 24, 'Nanda Saputra', 11, 2022, 50000, 'Transfer Bank'),
('TMJ2241220240001', 2, 24, 'Gilang Ramadhan', 12, 2024, 140000, 'E-Wallet'),
('TMJ3010220180001', 3, 1, 'Indra Gunawan', 2, 2018, 200000, 'Transfer Bank'),
('TMJ3030920200001', 3, 3, 'Qori Amalia', 9, 2020, 260000, 'QRIS'),
('TMJ3061120220001', 3, 6, 'Fajar Maulana', 11, 2022, 30000, 'E-Wallet'),
('TMJ3070220200001', 3, 7, 'Rizky Hidayat', 2, 2020, 157000, 'QRIS'),
('TMJ3070220200002', 3, 7, 'Hana Safitri', 2, 2020, 157000, 'Tunai'),
('TMJ3070220210001', 3, 7, 'Yusuf Abdullah', 2, 2021, 167000, 'Tunai'),
('TMJ3070220210002', 3, 7, 'Oktavia Putri', 2, 2021, 84000, 'E-Wallet'),
('TMJ3080220180001', 3, 8, 'Dian Permatasari', 2, 2018, 13000, 'QRIS'),
('TMJ3080220180002', 3, 8, 'Fitri Handayani', 2, 2018, 22000, 'E-Wallet'),
('TMJ3090320250001', 3, 9, 'Lukman Hakim', 3, 2025, 76000, 'QRIS'),
('TMJ3090620230001', 3, 9, 'Yoga Permana', 6, 2023, 430000, 'QRIS'),
('TMJ3090620230002', 3, 9, 'Candra Kusuma', 6, 2023, 305000, 'E-Wallet'),
('TMJ3091120170001', 3, 9, 'Fajar Maulana', 11, 2017, 384000, 'QRIS'),
('TMJ3091220240001', 3, 9, 'Siti Nurhaliza', 12, 2024, 325000, 'Transfer Bank'),
('TMJ3100920200001', 3, 10, 'Umi Kalsum', 9, 2020, 469000, 'QRIS'),
('TMJ3111220260001', 3, 11, 'Han', 12, 2026, 100000, 'Transfer Bank'),
('TMJ3111220260002', 3, 11, 'Yanto', 12, 2026, 35000, 'Tunai'),
('TMJ3111220260003', 3, 11, 'Benny Lianto', 12, 2026, 30000, 'QRIS'),
('TMJ3111220260004', 3, 11, 'Ivan', 12, 2026, 15000, 'Transfer Bank'),
('TMJ3111220260005', 3, 11, 'Putin', 12, 2026, 196000, 'QRIS'),
('TMJ3130920200001', 3, 13, 'Michael Tanjung', 9, 2020, 135000, 'E-Wallet'),
('TMJ3130920200002', 3, 13, 'Novita Rahayu', 9, 2020, 105000, 'Tunai'),
('TMJ3131220260001', 3, 13, 'Gabriel Rey', 12, 2026, 95000, 'E-Wallet'),
('TMJ3141220260001', 3, 14, 'beli telor', 12, 2026, 224000, 'Tunai'),
('TMJ3150920260001', 3, 15, 'Kartika Sari', 9, 2026, 100000, 'Tunai'),
('TMJ3150920260002', 3, 15, 'Siti Nurhaliza', 9, 2026, 324000, 'Tunai'),
('TMJ3170320250001', 3, 17, 'Rangga Aditya', 3, 2025, 84000, 'E-Wallet'),
('TMJ3180420180001', 3, 18, 'Hana Safitri', 4, 2018, 130000, 'E-Wallet'),
('TMJ3190620230001', 3, 19, 'Rizky Hidayat', 6, 2023, 230000, 'Transfer Bank'),
('TMJ3200220180001', 3, 20, 'Fajar Maulana', 2, 2018, 305000, 'Tunai'),
('TMJ3201120250001', 3, 20, 'Budi Santoso', 11, 2025, 253000, 'QRIS'),
('TMJ3220220170001', 3, 22, 'Kevin Halim', 2, 2017, 304000, 'Transfer Bank'),
('TMJ3220220170002', 3, 22, 'Yoga Permana', 2, 2017, 172000, 'Transfer Bank'),
('TMJ3220220210001', 3, 22, 'Gilang Ramadhan', 2, 2021, 201000, 'Transfer Bank'),
('TMJ3230220210001', 3, 23, 'Michael Tanjung', 2, 2021, 82000, 'E-Wallet'),
('TMJ3240920260001', 3, 24, 'Sinta Kumala', 9, 2026, 272000, 'E-Wallet'),
('TMJ3280720190001', 3, 28, 'Yusuf Abdullah', 7, 2019, 247000, 'E-Wallet');

-- --------------------------------------------------------

--
-- Table structure for table `transaksi_produk`
--

DROP TABLE IF EXISTS `transaksi_produk`;
CREATE TABLE IF NOT EXISTS `transaksi_produk` (
  `no_nota` varchar(50) NOT NULL,
  `toko_id` int NOT NULL,
  `produk_id` int NOT NULL,
  `quantity` int NOT NULL,
  `subtotal` int NOT NULL,
  PRIMARY KEY (`no_nota`,`toko_id`,`produk_id`),
  KEY `produk_id` (`produk_id`),
  KEY `transaksi_produk_ibfk_3` (`toko_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `transaksi_produk`
--

INSERT INTO `transaksi_produk` (`no_nota`, `toko_id`, `produk_id`, `quantity`, `subtotal`) VALUES
('TMJ1010920260001', 1, 1, 3, 195000),
('TMJ1010920260001', 1, 2, 1, 35000),
('TMJ1010920260001', 1, 3, 4, 60000),
('TMJ1010920260001', 1, 7, 5, 75000),
('TMJ1010920260001', 1, 8, 1, 7000),
('TMJ1011120170001', 1, 2, 1, 35000),
('TMJ1011120170002', 1, 6, 1, 18000),
('TMJ1020220200001', 1, 3, 4, 60000),
('TMJ1020220200001', 1, 10, 1, 15000),
('TMJ1030220170001', 1, 3, 3, 45000),
('TMJ1030220170001', 1, 4, 2, 56000),
('TMJ1030220170001', 1, 9, 5, 110000),
('TMJ1050320190001', 1, 1, 4, 260000),
('TMJ1050920240001', 1, 2, 3, 105000),
('TMJ1050920240001', 1, 4, 1, 28000),
('TMJ1050920240001', 1, 10, 5, 75000),
('TMJ1070620230001', 1, 7, 2, 30000),
('TMJ1070620230001', 1, 9, 1, 22000),
('TMJ1070620230001', 1, 10, 5, 75000),
('TMJ1080320220001', 1, 7, 4, 60000),
('TMJ1080420180001', 1, 2, 3, 105000),
('TMJ1080420180001', 1, 3, 2, 30000),
('TMJ1080420180001', 1, 8, 1, 7000),
('TMJ1080420180001', 1, 9, 5, 110000),
('TMJ1080920240001', 1, 5, 5, 15000),
('TMJ1080920240001', 1, 8, 5, 35000),
('TMJ1080920240002', 1, 4, 3, 84000),
('TMJ1081120170001', 1, 3, 5, 75000),
('TMJ1081120170001', 1, 4, 5, 140000),
('TMJ1081120170001', 1, 8, 4, 28000),
('TMJ1090220210001', 1, 1, 2, 130000),
('TMJ1090220210001', 1, 10, 4, 60000),
('TMJ1090320190001', 1, 2, 2, 70000),
('TMJ1090320190001', 1, 6, 3, 54000),
('TMJ1090420210001', 1, 8, 2, 14000),
('TMJ1090920260001', 1, 1, 4, 260000),
('TMJ1090920260001', 1, 4, 4, 112000),
('TMJ1090920260001', 1, 5, 1, 3000),
('TMJ1090920260001', 1, 6, 2, 36000),
('TMJ1111120260001', 1, 5, 3, 9000),
('TMJ1111220260001', 1, 2, 3, 105000),
('TMJ1120720190001', 1, 1, 5, 325000),
('TMJ1120720190001', 1, 2, 1, 35000),
('TMJ1120720190001', 1, 6, 3, 54000),
('TMJ1120720190001', 1, 8, 5, 35000),
('TMJ1120720190001', 1, 9, 5, 110000),
('TMJ1131220260001', 1, 1, 2, 130000),
('TMJ1141220260001', 1, 1, 1, 65000),
('TMJ1150320250001', 1, 1, 4, 260000),
('TMJ1150320250001', 1, 7, 5, 75000),
('TMJ1150320250002', 1, 4, 3, 84000),
('TMJ1150720230001', 1, 4, 3, 84000),
('TMJ1150720230001', 1, 8, 3, 21000),
('TMJ1160720230001', 1, 1, 1, 65000),
('TMJ1160720230001', 1, 2, 2, 70000),
('TMJ1160720230001', 1, 5, 4, 12000),
('TMJ1160720230001', 1, 9, 4, 88000),
('TMJ1160720230001', 1, 10, 5, 75000),
('TMJ1160720230002', 1, 1, 2, 130000),
('TMJ1160720230002', 1, 2, 4, 140000),
('TMJ1160720230002', 1, 3, 2, 30000),
('TMJ1160720230002', 1, 8, 3, 21000),
('TMJ1160920240001', 1, 1, 5, 325000),
('TMJ1160920240001', 1, 5, 2, 6000),
('TMJ1170220180001', 1, 7, 4, 60000),
('TMJ1170220180001', 1, 8, 2, 14000),
('TMJ1170920240001', 1, 9, 3, 66000),
('TMJ1180220170001', 1, 1, 3, 195000),
('TMJ1180220170001', 1, 3, 2, 30000),
('TMJ1180220170001', 1, 6, 1, 18000),
('TMJ1180220170001', 1, 8, 2, 14000),
('TMJ1180220170001', 1, 9, 5, 110000),
('TMJ1180320220001', 1, 1, 5, 325000),
('TMJ1180320220001', 1, 4, 1, 28000),
('TMJ1180320220001', 1, 7, 5, 75000),
('TMJ1180320220001', 1, 9, 4, 88000),
('TMJ1180320250001', 1, 2, 2, 70000),
('TMJ1180320250001', 1, 4, 3, 84000),
('TMJ1180320250001', 1, 6, 2, 36000),
('TMJ1180320250001', 1, 9, 1, 22000),
('TMJ1210720230001', 1, 4, 5, 140000),
('TMJ1210720230001', 1, 6, 3, 54000),
('TMJ1210720230001', 1, 9, 3, 66000),
('TMJ1210720230001', 1, 10, 4, 60000),
('TMJ1220320220001', 1, 5, 5, 15000),
('TMJ1220320220001', 1, 7, 5, 75000),
('TMJ1220320220001', 1, 9, 5, 110000),
('TMJ1230220200001', 1, 5, 1, 3000),
('TMJ1230220200001', 1, 10, 1, 15000),
('TMJ1241120170001', 1, 1, 4, 260000),
('TMJ1251120260001', 1, 4, 4, 112000),
('TMJ1251120260001', 1, 5, 2, 6000),
('TMJ1251120260001', 1, 6, 4, 72000),
('TMJ1251120260001', 1, 9, 1, 22000),
('TMJ1251120260002', 1, 1, 2, 130000),
('TMJ1251120260002', 1, 3, 5, 75000),
('TMJ1251120260002', 1, 7, 5, 75000),
('TMJ1251120260002', 1, 8, 3, 21000),
('TMJ1261120250001', 1, 2, 5, 175000),
('TMJ1261120250001', 1, 5, 4, 12000),
('TMJ1261120250001', 1, 8, 4, 28000),
('TMJ1261120250001', 1, 9, 1, 22000),
('TMJ1261120250002', 1, 2, 2, 70000),
('TMJ1261120250002', 1, 6, 3, 54000),
('TMJ1261120250002', 1, 7, 4, 60000),
('TMJ1261120250002', 1, 10, 4, 60000),
('TMJ2030220200001', 2, 3, 1, 15000),
('TMJ2030220200001', 2, 4, 4, 112000),
('TMJ2030220200001', 2, 5, 1, 3000),
('TMJ2030220200001', 2, 7, 4, 60000),
('TMJ2030620230001', 2, 2, 2, 70000),
('TMJ2030620230001', 2, 3, 3, 45000),
('TMJ2030620230001', 2, 6, 1, 18000),
('TMJ2040720190001', 2, 4, 3, 84000),
('TMJ2040720190001', 2, 6, 5, 90000),
('TMJ2040720190001', 2, 7, 4, 60000),
('TMJ2040720190001', 2, 9, 3, 66000),
('TMJ2040720190001', 2, 10, 1, 15000),
('TMJ2040720190002', 2, 1, 2, 130000),
('TMJ2040720190002', 2, 6, 3, 54000),
('TMJ2040720190002', 2, 10, 2, 30000),
('TMJ2070320190001', 2, 9, 2, 44000),
('TMJ2081120220001', 2, 5, 4, 12000),
('TMJ2091120260001', 2, 5, 4, 12000),
('TMJ2110320190001', 2, 1, 5, 325000),
('TMJ2110320190001', 2, 5, 3, 9000),
('TMJ2110320190001', 2, 6, 1, 18000),
('TMJ2110320190001', 2, 9, 2, 44000),
('TMJ2110320190002', 2, 9, 2, 44000),
('TMJ2130420210001', 2, 7, 5, 75000),
('TMJ2130420210001', 2, 8, 4, 28000),
('TMJ2130420210001', 2, 9, 2, 44000),
('TMJ2130420210001', 2, 10, 4, 60000),
('TMJ2130420210002', 2, 5, 4, 12000),
('TMJ2130420210002', 2, 9, 2, 44000),
('TMJ2130720230001', 2, 7, 3, 45000),
('TMJ2130720230001', 2, 8, 1, 7000),
('TMJ2140420180001', 2, 1, 5, 325000),
('TMJ2140420180001', 2, 8, 5, 35000),
('TMJ2140420180001', 2, 10, 2, 30000),
('TMJ2141120250001', 2, 5, 1, 3000),
('TMJ2141120250001', 2, 8, 4, 28000),
('TMJ2141120250001', 2, 10, 3, 45000),
('TMJ2141220260001', 2, 1, 5, 325000),
('TMJ2150420210001', 2, 5, 2, 6000),
('TMJ2180920200001', 2, 1, 2, 130000),
('TMJ2180920200001', 2, 3, 4, 60000),
('TMJ2180920200001', 2, 5, 5, 15000),
('TMJ2180920200001', 2, 9, 5, 110000),
('TMJ2181120220001', 2, 3, 4, 60000),
('TMJ2181120220001', 2, 6, 3, 54000),
('TMJ2181120220001', 2, 7, 1, 15000),
('TMJ2181120220001', 2, 10, 4, 60000),
('TMJ2181120220002', 2, 1, 1, 65000),
('TMJ2181120220002', 2, 2, 2, 70000),
('TMJ2181120220002', 2, 4, 2, 56000),
('TMJ2181220240001', 2, 1, 3, 195000),
('TMJ2181220240001', 2, 3, 4, 60000),
('TMJ2181220240001', 2, 6, 1, 18000),
('TMJ2181220240001', 2, 8, 1, 7000),
('TMJ2181220240002', 2, 10, 1, 15000),
('TMJ2191220240001', 2, 1, 4, 260000),
('TMJ2191220240001', 2, 2, 5, 175000),
('TMJ2191220240001', 2, 4, 5, 140000),
('TMJ2191220240001', 2, 5, 5, 15000),
('TMJ2191220240001', 2, 10, 2, 30000),
('TMJ2200720190001', 2, 1, 3, 195000),
('TMJ2200720190001', 2, 5, 1, 3000),
('TMJ2210420210001', 2, 2, 2, 70000),
('TMJ2210420210001', 2, 3, 2, 30000),
('TMJ2210420210001', 2, 9, 4, 88000),
('TMJ2211120260001', 2, 8, 4, 28000),
('TMJ2211120260001', 2, 9, 3, 66000),
('TMJ2221120250001', 2, 1, 3, 195000),
('TMJ2221120250001', 2, 10, 5, 75000),
('TMJ2230320220001', 2, 5, 4, 12000),
('TMJ2230320220001', 2, 7, 1, 15000),
('TMJ2230320220002', 2, 3, 5, 75000),
('TMJ2230320220002', 2, 5, 1, 3000),
('TMJ2230320220002', 2, 8, 4, 28000),
('TMJ2230320220002', 2, 10, 5, 75000),
('TMJ2230420180001', 2, 1, 5, 325000),
('TMJ2230420180001', 2, 2, 5, 175000),
('TMJ2230420180001', 2, 4, 5, 140000),
('TMJ2230420180001', 2, 6, 3, 54000),
('TMJ2230420180001', 2, 10, 3, 45000),
('TMJ2230420180002', 2, 5, 2, 6000),
('TMJ2230420180002', 2, 7, 3, 45000),
('TMJ2240220170001', 2, 1, 3, 195000),
('TMJ2240220170001', 2, 2, 1, 35000),
('TMJ2240220170001', 2, 4, 5, 140000),
('TMJ2240220170001', 2, 8, 5, 35000),
('TMJ2240220170001', 2, 9, 2, 44000),
('TMJ2241120220001', 2, 3, 1, 15000),
('TMJ2241120220001', 2, 8, 5, 35000),
('TMJ2241220240001', 2, 3, 5, 75000),
('TMJ2241220240001', 2, 5, 5, 15000),
('TMJ2241220240001', 2, 7, 1, 15000),
('TMJ2241220240001', 2, 8, 5, 35000),
('TMJ3010220180001', 3, 4, 5, 140000),
('TMJ3010220180001', 3, 10, 4, 60000),
('TMJ3030920200001', 3, 2, 4, 140000),
('TMJ3030920200001', 3, 6, 5, 90000),
('TMJ3030920200001', 3, 7, 2, 30000),
('TMJ3061120220001', 3, 7, 2, 30000),
('TMJ3070220200001', 3, 2, 1, 35000),
('TMJ3070220200001', 3, 4, 2, 56000),
('TMJ3070220200001', 3, 5, 4, 12000),
('TMJ3070220200001', 3, 6, 3, 54000),
('TMJ3070220200002', 3, 6, 5, 90000),
('TMJ3070220200002', 3, 7, 3, 45000),
('TMJ3070220200002', 3, 9, 1, 22000),
('TMJ3070220210001', 3, 4, 2, 56000),
('TMJ3070220210001', 3, 7, 1, 15000),
('TMJ3070220210001', 3, 8, 3, 21000),
('TMJ3070220210001', 3, 10, 5, 75000),
('TMJ3070220210002', 3, 4, 3, 84000),
('TMJ3080220180001', 3, 5, 2, 6000),
('TMJ3080220180001', 3, 8, 1, 7000),
('TMJ3080220180002', 3, 9, 1, 22000),
('TMJ3090320250001', 3, 2, 2, 70000),
('TMJ3090320250001', 3, 5, 2, 6000),
('TMJ3090620230001', 3, 1, 3, 195000),
('TMJ3090620230001', 3, 2, 5, 175000),
('TMJ3090620230001', 3, 10, 4, 60000),
('TMJ3090620230002', 3, 1, 1, 65000),
('TMJ3090620230002', 3, 4, 4, 112000),
('TMJ3090620230002', 3, 6, 3, 54000),
('TMJ3090620230002', 3, 7, 4, 60000),
('TMJ3090620230002', 3, 8, 2, 14000),
('TMJ3091120170001', 3, 2, 4, 140000),
('TMJ3091120170001', 3, 4, 3, 84000),
('TMJ3091120170001', 3, 6, 4, 72000),
('TMJ3091120170001', 3, 9, 4, 88000),
('TMJ3091220240001', 3, 1, 5, 325000),
('TMJ3100920200001', 3, 1, 4, 260000),
('TMJ3100920200001', 3, 3, 1, 15000),
('TMJ3100920200001', 3, 4, 3, 84000),
('TMJ3100920200001', 3, 9, 5, 110000),
('TMJ3111220260001', 3, 2, 2, 70000),
('TMJ3111220260001', 3, 3, 1, 15000),
('TMJ3111220260001', 3, 7, 1, 15000),
('TMJ3111220260002', 3, 2, 1, 35000),
('TMJ3111220260003', 3, 3, 2, 30000),
('TMJ3111220260004', 3, 3, 1, 15000),
('TMJ3111220260005', 3, 4, 7, 196000),
('TMJ3130920200001', 3, 5, 3, 9000),
('TMJ3130920200001', 3, 7, 4, 60000),
('TMJ3130920200001', 3, 9, 3, 66000),
('TMJ3130920200002', 3, 7, 2, 30000),
('TMJ3130920200002', 3, 10, 5, 75000),
('TMJ3131220260001', 3, 2, 2, 70000),
('TMJ3131220260001', 3, 5, 6, 18000),
('TMJ3131220260001', 3, 8, 1, 7000),
('TMJ3141220260001', 3, 4, 8, 224000),
('TMJ3150920260001', 3, 2, 1, 35000),
('TMJ3150920260001', 3, 8, 5, 35000),
('TMJ3150920260001', 3, 10, 2, 30000),
('TMJ3150920260002', 3, 1, 1, 65000),
('TMJ3150920260002', 3, 2, 4, 140000),
('TMJ3150920260002', 3, 7, 1, 15000),
('TMJ3150920260002', 3, 9, 2, 44000),
('TMJ3150920260002', 3, 10, 4, 60000),
('TMJ3170320250001', 3, 4, 3, 84000),
('TMJ3180420180001', 3, 2, 2, 70000),
('TMJ3180420180001', 3, 10, 4, 60000),
('TMJ3190620230001', 3, 4, 5, 140000),
('TMJ3190620230001', 3, 5, 3, 9000),
('TMJ3190620230001', 3, 7, 3, 45000),
('TMJ3190620230001', 3, 8, 2, 14000),
('TMJ3190620230001', 3, 9, 1, 22000),
('TMJ3200220180001', 3, 1, 4, 260000),
('TMJ3200220180001', 3, 7, 3, 45000),
('TMJ3201120250001', 3, 1, 1, 65000),
('TMJ3201120250001', 3, 5, 4, 12000),
('TMJ3201120250001', 3, 8, 3, 21000),
('TMJ3201120250001', 3, 9, 5, 110000),
('TMJ3201120250001', 3, 10, 3, 45000),
('TMJ3220220170001', 3, 2, 4, 140000),
('TMJ3220220170001', 3, 3, 5, 75000),
('TMJ3220220170001', 3, 9, 2, 44000),
('TMJ3220220170001', 3, 10, 3, 45000),
('TMJ3220220170002', 3, 4, 3, 84000),
('TMJ3220220170002', 3, 9, 4, 88000),
('TMJ3220220210001', 3, 4, 4, 112000),
('TMJ3220220210001', 3, 7, 2, 30000),
('TMJ3220220210001', 3, 9, 2, 44000),
('TMJ3220220210001', 3, 10, 1, 15000),
('TMJ3230220210001', 3, 3, 4, 60000),
('TMJ3230220210001', 3, 9, 1, 22000),
('TMJ3240920260001', 3, 4, 5, 140000),
('TMJ3240920260001', 3, 8, 2, 14000),
('TMJ3240920260001', 3, 9, 4, 88000),
('TMJ3240920260001', 3, 10, 2, 30000),
('TMJ3280720190001', 3, 2, 5, 175000),
('TMJ3280720190001', 3, 6, 4, 72000);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `stok_produk_toko`
--
ALTER TABLE `stok_produk_toko`
  ADD CONSTRAINT `stok_produk_toko_ibfk_1` FOREIGN KEY (`produk_id`) REFERENCES `produk` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `stok_produk_toko_ibfk_2` FOREIGN KEY (`toko_id`) REFERENCES `toko` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

--
-- Constraints for table `transaksi`
--
ALTER TABLE `transaksi`
  ADD CONSTRAINT `transaksi_ibfk_1` FOREIGN KEY (`toko_id`) REFERENCES `toko` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `transaksi_produk`
--
ALTER TABLE `transaksi_produk`
  ADD CONSTRAINT `transaksi_produk_ibfk_1` FOREIGN KEY (`no_nota`) REFERENCES `transaksi` (`no_nota`),
  ADD CONSTRAINT `transaksi_produk_ibfk_2` FOREIGN KEY (`produk_id`) REFERENCES `produk` (`id`),
  ADD CONSTRAINT `transaksi_produk_ibfk_3` FOREIGN KEY (`toko_id`) REFERENCES `toko` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
