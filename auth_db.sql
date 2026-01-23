-- phpMyAdmin SQL Dump
-- version 4.5.1
-- http://www.phpmyadmin.net
--
-- Host: 127.0.0.1
-- Generation Time: Jan 23, 2026 at 08:46 AM
-- Server version: 10.1.13-MariaDB
-- PHP Version: 7.0.5

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `auth_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `expense`
--

CREATE TABLE `expense` (
  `id` bigint(20) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `amount` double DEFAULT NULL,
  `expense_date` date DEFAULT NULL,
  `category` varchar(255) DEFAULT NULL,
  `vendor_name` varchar(255) DEFAULT NULL,
  `receipt_url` varchar(255) DEFAULT NULL,
  `is_recurring` tinyint(1) DEFAULT '0',
  `quantity` int(11) DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `expense`
--

INSERT INTO `expense` (`id`, `title`, `amount`, `expense_date`, `category`, `vendor_name`, `receipt_url`, `is_recurring`, `quantity`) VALUES
(2, 'Dal', 50000, '2026-01-03', 'high', 'Suresh', NULL, 0, 122),
(3, 'Kaddu', 4500, '2026-01-03', 'vegitable', 'Sabjiii', 'uploads\\Screenshot 2026-01-01 115325.png', 0, 0),
(6, 'milk', 5500, '2026-01-06', 'aa', 'aa', NULL, 0, 20),
(8, 'Oil', 15000, '2026-01-21', 'Others', '', NULL, 0, 10),
(9, 'Rice (Premium)', 12000, '2026-01-22', 'Grocery', 'Mohan & sons', 'uploads\\India-Gate-Basmati-Rice-Bag-Super-5kg.jpg', 0, 50),
(10, 'chana dal', 8000, '2026-01-22', 'Grocery', 'Sohan', 'uploads\\chana-dal-packaging-pouch-407.jpg', 0, 19),
(11, 'Bread', 1000, '2026-01-22', 'Daily needs', 'Kunal', 'uploads\\bread.jpg', 0, 8);

-- --------------------------------------------------------

--
-- Table structure for table `inventory`
--

CREATE TABLE `inventory` (
  `id` bigint(20) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `category_id` int(11) DEFAULT NULL,
  `supplier_id` int(11) DEFAULT NULL,
  `quantity` int(11) NOT NULL,
  `price` double NOT NULL,
  `gst_rate` double NOT NULL,
  `expiry_date` datetime(6) DEFAULT NULL,
  `batch_number` varchar(255) DEFAULT NULL,
  `sales_count` int(11) DEFAULT '0',
  `image_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `inventory`
--

INSERT INTO `inventory` (`id`, `name`, `category_id`, `supplier_id`, `quantity`, `price`, `gst_rate`, `expiry_date`, `batch_number`, `sales_count`, `image_url`, `created_at`, `updated_at`) VALUES
(1, 'Maggi', NULL, NULL, 50, 15, 5, '2026-02-24 00:00:00.000000', '36', 32, 'https://velocitymarketplace.in/wp-content/uploads/2024/08/8b6d83fb56ddb329d4656168533d6816.png', '2025-12-29 13:20:13', '2026-01-22 14:12:32'),
(2, 'sooji', NULL, NULL, 13, 20, 5, '2026-02-26 00:00:00.000000', '6565', 27, 'https://ranibrand.com/cdn/shop/files/680901062224RaniSoojiFine2lbsfront_4343b426-1019-4a58-995e-a65f02bef59f_566x700.jpg?v=1708498835', '2025-12-29 13:26:11', '2026-01-22 10:30:48'),
(3, 'Aloo', NULL, NULL, 30, 9.98, 0, '2026-03-04 00:00:00.000000', '33223', 18, 'https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/NI_CATALOG/IMAGES/CIW/2025/1/15/d81d80c8-9153-4e88-9cb1-4eb5f01b412e_1108.png', '2025-12-29 14:17:49', '2026-01-22 12:19:31'),
(8, 'yippee', NULL, NULL, 18, 12, 2, '2026-02-21 00:00:00.000000', '3698', 2, 'https://m.media-amazon.com/images/I/71otACOCRxL.jpg', '2026-01-21 13:57:04', '2026-01-22 09:59:08'),
(9, 'Kaju', NULL, NULL, 11, 250, 1.98, '2026-03-28 00:00:00.000000', '', 4, 'https://manakmewa.com/wp-content/uploads/2021/04/30B-600x600.jpg', '2026-01-22 07:20:22', '2026-01-22 09:59:08');

-- --------------------------------------------------------

--
-- Table structure for table `invoice`
--

CREATE TABLE `invoice` (
  `id` bigint(20) NOT NULL,
  `invoice_number` varchar(255) DEFAULT NULL,
  `customer_name` varchar(255) DEFAULT NULL,
  `customer_mobile` varchar(255) DEFAULT NULL,
  `customer_gstin` varchar(255) DEFAULT NULL,
  `total_amount` double DEFAULT NULL,
  `paid_amount` double DEFAULT NULL,
  `payment_mode` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `invoice`
--

INSERT INTO `invoice` (`id`, `invoice_number`, `customer_name`, `customer_mobile`, `customer_gstin`, `total_amount`, `paid_amount`, `payment_mode`, `status`, `created_at`) VALUES
(1, 'INV-1767447083634', '', '', '', 6045, 0, 'UPI', 'PARTIAL', '2026-01-03 19:01:23'),
(2, 'INV-1767447572667', '', '', '', 210, 210, 'CASH', 'PAID', '2026-01-03 19:09:32'),
(3, 'INV-1767447850202', '', '', '', 210, 0, 'CASH', 'PARTIAL', '2026-01-03 19:14:10'),
(4, 'INV-1767447913982', 'Rohan', '7896541236', '', 230, 230, 'UPI', 'PAID', '2026-01-03 19:15:13'),
(5, 'INV-1767448072922', 'Suresh', '9874563214', '', 525, 525, 'CARD', 'PAID', '2026-01-03 19:17:52'),
(6, 'INV-1767511211325', '', '', '', 315, 0, 'CASH', 'PARTIAL', '2026-01-04 12:50:11'),
(7, 'INV-1767604239318', '', '', '', 15.75, 0, 'CASH', 'PARTIAL', '2026-01-05 14:40:39'),
(8, 'INV-1767604289896', '', '', '', 42, 0, 'CASH', 'PARTIAL', '2026-01-05 14:41:29'),
(9, 'INV-1767682427353', '', '', '', 107.1, 0, 'CASH', 'PARTIAL', '2026-01-06 12:23:47'),
(10, 'INV-1768991493426', 'scsadsd', '7412589631', '', 36.75, 0, 'CASH', 'PARTIAL', '2026-01-21 16:01:33'),
(11, 'INV-1768991534408', 'asdsasaf', '1234556778', '', 234.16, 0, 'CASH', 'PARTIAL', '2026-01-21 16:02:14'),
(12, 'INV-1769002598457', 'komal', '7896541236', '', 55, 0, 'CASH', 'PARTIAL', '2026-01-21 19:06:38'),
(13, 'INV-1769002684067', 'kunal', '3214569874', '', 35, 0, 'UPI', 'PARTIAL', '2026-01-21 19:08:04'),
(14, 'INV-1769002871099', 'aasr', '7896541236', '', 21, 0, 'CASH', 'PARTIAL', '2026-01-21 19:11:11'),
(15, 'INV-1769066354672', 'kumar', '9632587412', '', 36.75, 0, 'CASH', 'PARTIAL', '2026-01-22 12:49:14'),
(16, 'INV-1769066476024', 'saadas', '9632589632', '', 25.73, 0, 'CASH', 'PARTIAL', '2026-01-22 12:51:16'),
(17, 'INV-1769066776829', 'saass`', '963693369', '', 15.75, 0, 'CASH', 'PARTIAL', '2026-01-22 12:56:16'),
(18, 'INV-1769075265535', 'ffdssd', 'sdfsddsfsfdsd', '', 275.35, 0, 'CASH', 'PARTIAL', '2026-01-22 15:17:45'),
(19, 'INV-1769075948658', 'sdfdssd', 'sdfsdsdfssdfsfssddsffd', '', 308.59, 0, 'CASH', 'PARTIAL', '2026-01-22 15:29:08'),
(20, 'INV-1769077848484', 'casdfas', 'sdsfsfs', '', 21, 0, 'CASH', 'PARTIAL', '2026-01-22 16:00:48'),
(21, 'INV-1769078767695', 'csdfaf', 'cc', '', 163.2, 0, 'CASH', 'PARTIAL', '2026-01-22 16:16:07'),
(22, 'INV-1769083474690', 'ddd', 'sdasadas', '', 15.75, 0, 'CASH', 'PARTIAL', '2026-01-22 17:34:34'),
(23, 'INV-1769084267775', 'ss', 's', '', 47.25, 0, 'CASH', 'PARTIAL', '2026-01-22 17:47:47'),
(24, 'INV-1769084371198', 'dsf', 'sdss', '', 264.32, 0, 'CASH', 'PARTIAL', '2026-01-22 17:49:31');

-- --------------------------------------------------------

--
-- Table structure for table `invoice_item`
--

CREATE TABLE `invoice_item` (
  `id` bigint(20) NOT NULL,
  `invoice_id` bigint(20) DEFAULT NULL,
  `product_id` bigint(20) DEFAULT NULL,
  `quantity` int(11) DEFAULT NULL,
  `price` double DEFAULT NULL,
  `gst_rate` double DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Table structure for table `monthly_budget`
--

CREATE TABLE `monthly_budget` (
  `id` bigint(20) NOT NULL,
  `month` int(11) NOT NULL,
  `year` int(11) NOT NULL,
  `budget_amount` double DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Table structure for table `staff`
--

CREATE TABLE `staff` (
  `id` bigint(20) NOT NULL,
  `username` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `staff`
--

INSERT INTO `staff` (`id`, `username`, `password`) VALUES
(1, 'staff', 'staff1');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `expense`
--
ALTER TABLE `expense`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `inventory`
--
ALTER TABLE `inventory`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`),
  ADD KEY `supplier_id` (`supplier_id`);

--
-- Indexes for table `invoice`
--
ALTER TABLE `invoice`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `invoice_item`
--
ALTER TABLE `invoice_item`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKbu6tmpd0mtgu9wrw5bj5uv09v` (`invoice_id`);

--
-- Indexes for table `monthly_budget`
--
ALTER TABLE `monthly_budget`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `staff`
--
ALTER TABLE `staff`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `expense`
--
ALTER TABLE `expense`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;
--
-- AUTO_INCREMENT for table `inventory`
--
ALTER TABLE `inventory`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;
--
-- AUTO_INCREMENT for table `invoice`
--
ALTER TABLE `invoice`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;
--
-- AUTO_INCREMENT for table `invoice_item`
--
ALTER TABLE `invoice_item`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;
--
-- AUTO_INCREMENT for table `monthly_budget`
--
ALTER TABLE `monthly_budget`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;
--
-- AUTO_INCREMENT for table `staff`
--
ALTER TABLE `staff`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
--
-- Constraints for dumped tables
--

--
-- Constraints for table `inventory`
--
ALTER TABLE `inventory`
  ADD CONSTRAINT `inventory_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `product_category` (`id`),
  ADD CONSTRAINT `inventory_ibfk_2` FOREIGN KEY (`supplier_id`) REFERENCES `supplier` (`id`);

--
-- Constraints for table `invoice_item`
--
ALTER TABLE `invoice_item`
  ADD CONSTRAINT `FKbu6tmpd0mtgu9wrw5bj5uv09v` FOREIGN KEY (`invoice_id`) REFERENCES `invoice` (`id`);

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
