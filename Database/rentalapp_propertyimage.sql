-- MySQL dump 10.13  Distrib 8.0.33, for Win64 (x86_64)
--
-- Host: localhost    Database: rentalapp
-- ------------------------------------------------------
-- Server version	8.0.33

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `propertyimage`
--

DROP TABLE IF EXISTS `propertyimage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `propertyimage` (
  `id` bigint NOT NULL,
  `image_path` varchar(255) DEFAULT NULL,
  `property_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKmp6vhneadm0aawbnw9b8ydrn0` (`property_id`),
  CONSTRAINT `FKmp6vhneadm0aawbnw9b8ydrn0` FOREIGN KEY (`property_id`) REFERENCES `property` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `propertyimage`
--

LOCK TABLES `propertyimage` WRITE;
/*!40000 ALTER TABLE `propertyimage` DISABLE KEYS */;
INSERT INTO `propertyimage` VALUES (5,'https://ik.imagekit.io/rentalapp/download__1__KT1w3Nzus.jpg',3),(6,'https://ik.imagekit.io/rentalapp/download__6__AG546GgWw.jpg',3),(7,'https://ik.imagekit.io/rentalapp/download__7__T5qDTsjkp.jpg',3),(8,'https://ik.imagekit.io/rentalapp/download__10__ItVGq60YX.jpg',3),(1107,'https://ik.imagekit.io/rentalapp/download__14__T_gXVAnUu.jpg',1105),(1108,'https://ik.imagekit.io/rentalapp/download__15__cBV4UwyYg.jpg',1105),(1109,'https://ik.imagekit.io/rentalapp/download__16__9e-6RZIdH.jpg',1105),(1110,'https://ik.imagekit.io/rentalapp/download__19__MzNBur5Aj.jpg',1105),(2211,'https://ik.imagekit.io/rentalapp/download__20__1mpqdLaLy.jpg',2207),(2212,'https://ik.imagekit.io/rentalapp/images__SajtSnrf.jpg',2207),(3309,'https://ik.imagekit.io/rentalapp/download__10__UG-cd1qan.jpg',2207),(3310,'https://ik.imagekit.io/rentalapp/download__17__pw4N8oy8y.jpg',2207),(3313,'https://ik.imagekit.io/rentalapp/download__7__Y-JEMujaK.jpg',3311),(3314,'https://ik.imagekit.io/rentalapp/download__16__oOVyV2fB7.jpg',3311),(3315,'https://ik.imagekit.io/rentalapp/download__18__K2ZET--a_.jpg',3311),(4414,'https://ik.imagekit.io/rentalapp/download__2__Mhq6ots5Z.jpg',4412),(4415,'https://ik.imagekit.io/rentalapp/download__5__nI5tj-9sq.jpg',4412),(4416,'https://ik.imagekit.io/rentalapp/download__16__XQH9Ji-yq.jpg',4412),(4417,'https://ik.imagekit.io/rentalapp/download__19__aEMGvBwtr.jpg',4412),(5516,'https://ik.imagekit.io/rentalapp/download__3__SviovKF5W.jpg',5514),(5517,'https://ik.imagekit.io/rentalapp/download__8__FWqnuEL5e.jpg',5514),(5518,'https://ik.imagekit.io/rentalapp/download__9__rsIpCY3KJ.jpg',5514),(5519,'https://ik.imagekit.io/rentalapp/download__19__zoR1elNc6.jpg',5514),(6621,'https://ik.imagekit.io/rentalapp/download__4__xmiBG39QA.jpg',6619),(6622,'https://ik.imagekit.io/rentalapp/download__5__qMQQIWRSg.jpg',6619),(6623,'https://ik.imagekit.io/rentalapp/download__11__n8MIfDgJJ.jpg',6619),(6624,'https://ik.imagekit.io/rentalapp/download__19__gUnVvgXXN.jpg',6619),(7723,'https://ik.imagekit.io/rentalapp/download__21__jgvg7bpvP.jpg',7721),(7724,'https://ik.imagekit.io/rentalapp/images__1__E-Ronl6ep.jpg',7721),(7725,'https://ik.imagekit.io/rentalapp/images__2__wSoXTzJ5a.jpg',7721),(8824,'https://ik.imagekit.io/rentalapp/download__15__86iWWNhpT.jpg',8822),(8825,'https://ik.imagekit.io/rentalapp/download__17__9UEgeRzmH.jpg',8822),(8826,'https://ik.imagekit.io/rentalapp/download__18__3e4kSZFOB.jpg',8822),(8827,'https://ik.imagekit.io/rentalapp/images__2__HSncRsD7V.jpg',8822),(9926,'https://ik.imagekit.io/rentalapp/download__5__Zkx6bDZch.jpg',9924),(9927,'https://ik.imagekit.io/rentalapp/download__16__F0fZpEC6O.jpg',9924),(9928,'https://ik.imagekit.io/rentalapp/download__18__v0Dk8PaER.jpg',9924),(9929,'https://ik.imagekit.io/rentalapp/download_UuDMVh9J6.jpg',9924),(11028,'https://ik.imagekit.io/rentalapp/download__17__K2T8484xX.jpg',11026),(12127,'https://ik.imagekit.io/rentalapp/download__11__ha7PRPydT.jpg',12125),(12128,'https://ik.imagekit.io/rentalapp/download__16__xuPf55QgA.jpg',12125),(12129,'https://ik.imagekit.io/rentalapp/download__18__dB6GP4EhxK.jpg',12125);
/*!40000 ALTER TABLE `propertyimage` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2023-08-28 18:09:32
