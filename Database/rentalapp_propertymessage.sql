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
-- Table structure for table `propertymessage`
--

DROP TABLE IF EXISTS `propertymessage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `propertymessage` (
  `id` bigint NOT NULL,
  `conversation_id` varchar(255) DEFAULT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `message` varchar(1000) DEFAULT NULL,
  `fromuserid` bigint DEFAULT NULL,
  `property_id` bigint DEFAULT NULL,
  `touserid` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK6rvtewmhaqx9mqlfnr2jqwh7t` (`fromuserid`),
  KEY `FK902q2wuutjyckd5fw5n299l17` (`property_id`),
  KEY `FKk1p0rsxu967si1esqg2a4dcdv` (`touserid`),
  CONSTRAINT `FK6rvtewmhaqx9mqlfnr2jqwh7t` FOREIGN KEY (`fromuserid`) REFERENCES `user` (`id`),
  CONSTRAINT `FK902q2wuutjyckd5fw5n299l17` FOREIGN KEY (`property_id`) REFERENCES `property` (`id`),
  CONSTRAINT `FKk1p0rsxu967si1esqg2a4dcdv` FOREIGN KEY (`touserid`) REFERENCES `user` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `propertymessage`
--

LOCK TABLES `propertymessage` WRITE;
/*!40000 ALTER TABLE `propertymessage` DISABLE KEYS */;
INSERT INTO `propertymessage` VALUES (13229,'d7280087-f0cc-4777-8484-06125345dba3','2023-08-28 17:37:30.169667','Hello',6617,11026,6616),(13232,'d7280087-f0cc-4777-8484-06125345dba3','2023-08-28 17:39:49.360470','Hey there',6616,11026,6616);
/*!40000 ALTER TABLE `propertymessage` ENABLE KEYS */;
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
