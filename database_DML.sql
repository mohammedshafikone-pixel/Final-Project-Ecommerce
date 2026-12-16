-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: electromart_test
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` (`admin_id`, `full_name`, `email`, `password_hash`, `created_at`) VALUES (1,'ali ahmed','ali11@gmail.com','$2a$12$z7xBkopxG2tC..m3IsfzDOCHwxFCD17spP4HsinQQAlslGOtZj/zq','2026-12-15 21:39:08'),(2,'Store Manager','admin@electromart.test','$2a$12$KIXQ1v6q5Z7u9m2p4R8sOe1H3j5L7n9P1r3T5v7W9y1A3c5E7g9Ki','2026-12-15 22:46:22');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `customers`
--

LOCK TABLES `customers` WRITE;
/*!40000 ALTER TABLE `customers` DISABLE KEYS */;
INSERT INTO `customers` (`customer_id`, `full_name`, `email`, `password_hash`, `phone`, `address`, `created_at`) VALUES (1,'Mohammed Shafik','mohammedshafik.one@gmail.com','$2a$12$0ykhR5G/qVmVht8x7QX7wuhqSHGIN.Xc2r6/yAfiGBGEwQ3pKU8Pu','+201287943414','mohammedshafik.one@gmail.com','2026-12-15 21:56:24'),(2,'Sara Hassan','sara@electromart.test','$2a$12$8N9m0P1q2R3s4T5u6V7w8e9F0g1H2i3J4k5L6m7N8o9P0q1R2s3T','01012345678','15 Nile St, Maadi, Cairo','2026-12-15 22:46:22'),(3,'Omar Khaled','omar@electromart.test','$2a$12$8N9m0P1q2R3s4T5u6V7w8e9F0g1H2i3J4k5L6m7N8o9P0q1R2s3T','01198765432','28 Fouad St, Alexandria','2026-12-15 22:46:22');
/*!40000 ALTER TABLE `customers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` (`category_id`, `category_name`, `description`) VALUES (1,'Laptops','Work, study, and gaming notebooks'),(2,'Smartphones','Mobile phones and accessories'),(7,'Tablets','Android and media tablets'),(8,'iPads','Apple iPad tablets'),(11,'Accessories','Cables, chargers, adapters, and tech accessories'),(25,'Audio','Headphones, earbuds, and wireless speakers'),(26,'Gaming','Controllers, headsets, and gaming gear'),(27,'Tablets & Wearables','Tablets, smartwatches, and fitness bands');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `brands`
--

LOCK TABLES `brands` WRITE;
/*!40000 ALTER TABLE `brands` DISABLE KEYS */;
INSERT INTO `brands` (`brand_id`, `brand_name`, `description`) VALUES (1,'TechNova','Performance laptops and smart electronics'),(7,'Sony','Sony electronics and devices'),(8,'Samsung','Samsung Galaxy and electronics'),(9,'Apple','Apple Mac, iPhone, and iPad devices'),(10,'Panasonic','Panasonic electronics and hardware'),(11,'Oppo','Oppo smartphones and smart devices'),(12,'Huawei','Huawei laptops, tablets, and smart devices'),(25,'PulseSound','Wireless audio hardware and headphones'),(26,'ApexPlay','Gaming peripherals and accessories'),(27,'Veloce','Everyday smart devices and chargers'),(28,'HyperCore','High-speed computing and hardware'),(29,'SoundWave','Portable speakers and studio audio');
/*!40000 ALTER TABLE `brands` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` (`product_id`, `product_name`, `description`, `price`, `stock_quantity`, `reorder_level`, `category_id`, `brand_id`, `is_active`, `created_at`) VALUES (1,'Headphone',NULL,200.00,7,5,1,1,1,'2026-12-15 21:55:21'),(2,'iPad Pro 13 M4','13-inch Ultra Retina XDR iPad, 256GB Wi-Fi',54000.00,9,4,8,9,1,'2026-12-15 22:27:13'),(3,'iPad Air 11 M2','11-inch Liquid Retina iPad with M2 chip, 128GB',29500.00,13,5,8,9,1,'2026-12-15 22:27:13'),(4,'iPad Mini 7','8.3-inch compact iPad with A17 Pro, 128GB',23500.00,9,5,8,9,1,'2026-12-15 22:27:13'),(5,'MacBook Air 13 M3','13.6-inch laptop, 16GB RAM, 256GB SSD',46500.00,14,5,1,9,1,'2026-12-15 22:27:13'),(6,'MacBook Pro 14 M3 Pro','14.2-inch Liquid Retina XDR laptop, 18GB RAM, 512GB SSD',78000.00,11,4,1,9,1,'2026-12-15 22:27:13'),(7,'MacBook Air 15 M3','15.3-inch thin laptop, 16GB RAM, 512GB SSD',56000.00,10,5,1,9,1,'2026-12-15 22:27:13'),(8,'Galaxy Book4 Pro','14-inch AMOLED laptop, Intel Core Ultra 7, 16GB RAM',52000.00,11,5,1,8,1,'2026-12-15 22:27:13'),(9,'Galaxy Book4 360','15.6-inch 2-in-1 touchscreen laptop, 16GB RAM, 512GB SSD',44500.00,7,4,1,8,1,'2026-12-15 22:27:13'),(10,'Sony VAIO FE 14','14-inch FHD business & study laptop, 16GB RAM, 512GB SSD',27500.00,9,4,1,7,1,'2026-12-15 22:27:13'),(11,'Sony VAIO SX14','14-inch lightweight carbon-fiber laptop, 16GB RAM, 1TB SSD',49500.00,5,3,1,7,1,'2026-12-15 22:27:13'),(12,'Sony VAIO Z Flip','14-inch convertible workstation laptop, 32GB RAM, 1TB SSD',67000.00,4,2,1,7,1,'2026-12-15 22:27:13'),(13,'iPhone 16 Pro','6.3-inch OLED smartphone, A18 Pro chip, 256GB',58500.00,16,6,2,9,1,'2026-12-15 22:27:13'),(14,'iPhone 16','6.1-inch smartphone, A18 chip, 128GB',43000.00,22,6,2,9,1,'2026-12-15 22:27:13'),(15,'Galaxy S24 Ultra','6.8-inch QHD+ smartphone with S Pen, 256GB',54900.00,13,5,2,8,1,'2026-12-15 22:27:13'),(16,'Galaxy S24+','6.7-inch AMOLED smartphone, 256GB',41500.00,17,6,2,8,1,'2026-12-15 22:27:13'),(17,'Galaxy A55 5G','6.6-inch Super AMOLED mid-range smartphone, 256GB',18900.00,25,8,2,8,1,'2026-12-15 22:27:13'),(18,'Sony Xperia 1 VI','6.5-inch OLED smartphone with pro camera system, 256GB',48500.00,8,4,2,7,1,'2026-12-15 22:27:13'),(19,'Sony Xperia 5 V','6.1-inch compact OLED smartphone, 128GB',35500.00,10,4,2,7,1,'2026-12-15 22:27:13'),(20,'Sony Xperia 10 VI','6.1-inch lightweight OLED smartphone, 128GB',16800.00,15,5,2,7,1,'2026-12-15 22:27:13'),(21,'Galaxy Tab S9 Ultra','14.6-inch Dynamic AMOLED 2X tablet, 256GB',47500.00,6,3,7,8,1,'2026-12-15 22:27:13'),(22,'Galaxy Tab S9 FE','10.9-inch 90Hz tablet with S Pen included, 128GB',17500.00,19,6,7,8,1,'2026-12-15 22:27:13'),(23,'Galaxy Tab A9+','11-inch everyday entertainment tablet, 128GB',11200.00,24,7,7,8,1,'2026-12-15 22:27:13'),(24,'Sony Media Tablet Z4','10.1-inch slim display tablet for streaming & reading, 128GB',19500.00,7,3,7,7,1,'2026-12-15 22:27:13'),(25,'Sony Creator Pad Pro','11-inch high-contrast media & editing tablet, 256GB',26000.00,6,3,7,7,1,'2026-12-15 22:27:13'),(33,'ASUS',NULL,50000.00,212,5,1,1,1,'2026-12-15 22:39:23');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `suppliers`
--

LOCK TABLES `suppliers` WRITE;
/*!40000 ALTER TABLE `suppliers` DISABLE KEYS */;
INSERT INTO `suppliers` (`supplier_id`, `supplier_name`, `email`, `phone`, `address`) VALUES (1,'Global Tech Supply','orders@globaltech.test','01000000001','Cairo Smart Village'),(2,'Delta Electronics Hub','supply@deltahub.test','01000000002','Alexandria Industrial Zone');
/*!40000 ALTER TABLE `suppliers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `supplier_products`
--

LOCK TABLES `supplier_products` WRITE;
/*!40000 ALTER TABLE `supplier_products` DISABLE KEYS */;
INSERT INTO `supplier_products` (`supplier_id`, `product_id`, `supplier_price`, `lead_time_days`) VALUES (1,6,68000.00,4),(2,21,41000.00,3);
/*!40000 ALTER TABLE `supplier_products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `supplier_orders`
--

LOCK TABLES `supplier_orders` WRITE;
/*!40000 ALTER TABLE `supplier_orders` DISABLE KEYS */;
INSERT INTO `supplier_orders` (`supplier_order_id`, `supplier_id`, `order_date`, `expected_date`, `status`, `total_amount`) VALUES (1,1,'2026-12-15 22:46:23','2026-12-19','Received',204000.00),(2,2,'2026-12-16 00:16:48',NULL,'Received',100000.00),(3,2,'2026-12-16 00:18:07','0026-02-27','Received',2020000.00),(4,2,'2026-12-16 00:19:42','0026-02-27','Received',2020000.00);
/*!40000 ALTER TABLE `supplier_orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `supplier_order_items`
--

LOCK TABLES `supplier_order_items` WRITE;
/*!40000 ALTER TABLE `supplier_order_items` DISABLE KEYS */;
INSERT INTO `supplier_order_items` (`supplier_order_item_id`, `supplier_order_id`, `product_id`, `quantity_ordered`, `quantity_received`, `unit_cost`) VALUES (1,1,6,3,3,68000.00),(2,2,33,10,10,10000.00),(3,3,33,101,101,20000.00),(4,4,33,101,101,20000.00);
/*!40000 ALTER TABLE `supplier_order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `supplier_receipts`
--

LOCK TABLES `supplier_receipts` WRITE;
/*!40000 ALTER TABLE `supplier_receipts` DISABLE KEYS */;
INSERT INTO `supplier_receipts` (`receipt_id`, `supplier_order_id`, `received_at`, `notes`) VALUES (1,4,'2026-12-16 00:19:49','Confirmed via Admin UI'),(2,1,'2026-12-16 00:19:56','Confirmed via Admin UI'),(3,2,'2026-12-16 00:19:57','Confirmed via Admin UI'),(4,3,'2026-12-16 00:19:59','Confirmed via Admin UI');
/*!40000 ALTER TABLE `supplier_receipts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `supplier_receipt_items`
--

LOCK TABLES `supplier_receipt_items` WRITE;
/*!40000 ALTER TABLE `supplier_receipt_items` DISABLE KEYS */;
INSERT INTO `supplier_receipt_items` (`receipt_item_id`, `receipt_id`, `supplier_order_item_id`, `quantity_received`) VALUES (1,1,4,101),(2,2,1,3),(3,3,2,10),(4,4,3,101);
/*!40000 ALTER TABLE `supplier_receipt_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `promo_codes`
--

LOCK TABLES `promo_codes` WRITE;
/*!40000 ALTER TABLE `promo_codes` DISABLE KEYS */;
INSERT INTO `promo_codes` (`promo_code_id`, `code`, `discount_type`, `discount_value`, `start_date`, `end_date`, `usage_limit`, `times_used`, `is_active`) VALUES (1,'WELCOME10','Percentage',10.00,'2026-01-01 00:00:00','2027-12-31 23:59:59',100,0,1),(2,'SAVE500','Fixed',500.00,'2026-01-01 00:00:00','2027-12-31 23:59:59',50,0,1),(5,'TTRRYY','Percentage',50.00,'2026-12-16 00:00:00','2027-12-16 12:55:00',NULL,0,1),(6,'KLKL','Percentage',50.00,'2005-01-27 00:50:00','2027-01-01 02:51:00',500,1,1);
/*!40000 ALTER TABLE `promo_codes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `carts`
--

LOCK TABLES `carts` WRITE;
/*!40000 ALTER TABLE `carts` DISABLE KEYS */;
INSERT INTO `carts` (`cart_id`, `customer_id`, `created_at`) VALUES (1,1,'2026-12-15 21:56:24');
/*!40000 ALTER TABLE `carts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `cart_items`
--

LOCK TABLES `cart_items` WRITE;
/*!40000 ALTER TABLE `cart_items` DISABLE KEYS */;
/*!40000 ALTER TABLE `cart_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` (`order_id`, `customer_id`, `promo_code_id`, `order_date`, `status`, `subtotal`, `discount_amount`, `total_amount`, `shipping_address`) VALUES (1,1,NULL,'2026-12-15 22:40:04','Pending',550000.00,0.00,550000.00,'mohammedshafik.one@gmail.com'),(2,2,1,'2026-12-15 22:46:23','Delivered',46500.00,4650.00,41850.00,'15 Nile St, Maadi, Cairo'),(3,1,NULL,'2026-12-16 00:04:19','Confirmed',29500.00,0.00,29500.00,'mohammedshafik.one@gmail.com'),(22,1,NULL,'2026-12-16 00:48:20','Confirmed',53600.00,0.00,53600.00,'mohammedshafik.one@gmail.com'),(28,1,6,'2026-12-16 01:00:02','Confirmed',47000.00,23500.00,23500.00,'agamie bitash');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` (`order_item_id`, `order_id`, `product_id`, `quantity`, `unit_price`) VALUES (1,1,33,11,50000.00),(2,2,5,1,46500.00),(3,3,3,1,29500.00),(45,22,1,3,200.00),(46,22,3,1,29500.00),(47,22,4,1,23500.00),(53,28,4,2,23500.00);
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `promo_code_usage`
--

LOCK TABLES `promo_code_usage` WRITE;
/*!40000 ALTER TABLE `promo_code_usage` DISABLE KEYS */;
INSERT INTO `promo_code_usage` (`usage_id`, `promo_code_id`, `customer_id`, `order_id`, `used_at`) VALUES (1,1,1,1,'2026-12-12 22:01:51'),(2,2,2,2,'2026-12-12 22:01:51'),(26,6,1,28,'2026-12-16 03:00:02');
/*!40000 ALTER TABLE `promo_code_usage` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `payments`
--

LOCK TABLES `payments` WRITE;
/*!40000 ALTER TABLE `payments` DISABLE KEYS */;
INSERT INTO `payments` (`payment_id`, `order_id`, `payment_method`, `payment_status`, `amount`, `payment_date`) VALUES (1,1,'COD','Pending',550000.00,NULL),(2,2,'Card','Completed',41850.00,'2026-12-16 00:46:23'),(4,3,'COD','Pending',29500.00,'2026-12-16 02:04:19'),(5,22,'COD','Pending',53600.00,'2026-12-16 02:48:20'),(6,28,'COD','Pending',23500.00,'2026-12-16 03:00:02');
/*!40000 ALTER TABLE `payments` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-16 16:28:56
