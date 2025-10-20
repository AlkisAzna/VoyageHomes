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
-- Table structure for table `property`
--

DROP TABLE IF EXISTS `property`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `property` (
  `id` bigint NOT NULL,
  `rental_rules` varchar(3000) DEFAULT NULL,
  `available_days` varchar(255) DEFAULT NULL,
  `city` varchar(255) DEFAULT NULL,
  `cost_per_day` double NOT NULL,
  `country` varchar(255) DEFAULT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `floor_area_desc` varchar(3000) DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `over_all_rating` double NOT NULL,
  `room_type` varchar(255) DEFAULT NULL,
  `space` double NOT NULL,
  `state` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `street` varchar(255) DEFAULT NULL,
  `type` varchar(255) DEFAULT NULL,
  `propertyspec_id` bigint DEFAULT NULL,
  `host_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_hgo2avysvdf8312u6ivgyc1lp` (`name`),
  KEY `FK3u3k2ybnqv7fwyatd7cy467pk` (`propertyspec_id`),
  KEY `FKef6rf7039ccio3ht2ylr7ytr0` (`host_id`),
  CONSTRAINT `FK3u3k2ybnqv7fwyatd7cy467pk` FOREIGN KEY (`propertyspec_id`) REFERENCES `property_spec` (`id`),
  CONSTRAINT `FKef6rf7039ccio3ht2ylr7ytr0` FOREIGN KEY (`host_id`) REFERENCES `user` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `property`
--

LOCK TABLES `property` WRITE;
/*!40000 ALTER TABLE `property` DISABLE KEYS */;
INSERT INTO `property` VALUES (3,'No smoking, No BBQ!',NULL,'Kallithéa',150,'Greece','2023-08-22 17:44:32.734249','Perfect Flat for your vacation!','Exotic House',0,'Whole House',119,'Attica Region','active','Test Street','house',4,2),(1105,'None',NULL,'Papágou',75,'Greece','2023-08-22 17:49:00.980184','Single private room in flat house near beach!','Beach Flat',0,'Private Room',24,'Attica Region','active','Beach Street','flat',1106,2),(2207,'No smoking! No parties.',NULL,'Asprópyrgos',120,'Greece','2023-08-22 18:02:49.333208','Cozy bungalow!','Tiny Bungalow',5,'Whole House',75,'Attica Region','active','Bungalow Street','bungalow',2208,2),(3311,'None',NULL,'Metamórfosi',40,'Greece','2023-08-22 18:07:03.561310','Perfect space for your stay!','The Ultimate Room',0,'Shared Room',39,'Attica Region','active','Room Street','House',3312,2),(4412,'No smoking!',NULL,'Athens',85,'Greece','2023-08-22 18:16:40.914693','Amazing flat!','Beautiful Flat',0,'Whole House',65,'Attica Region','active','Flat Street','Flat',4413,2),(5514,'No smoking!',NULL,'Peristéri',126,'Greece','2023-08-22 18:19:05.708392','Amazing Flat!','Flat in City Center',0,'Whole House',56,'Attica Region','active','My Street','Flat',5515,2),(6619,'No smoking inside!',NULL,'Chaïdári',210,'Greece','2023-08-22 18:45:47.506931','Big House for your vacation!','Cozy House',0,'Whole House',145,'Attica Region','active','Big House Street','House',6620,6616),(7721,'Only for parties!',NULL,'Ágios Stéfanos',163,'Greece','2023-08-22 18:49:05.396189','Beautiful Bungalow!','Small Bungalow',0,'Whole House',85,'Attica Region','active','Bung Street','Bungalow',7722,6616),(8822,'No visitors!',NULL,'Andros',75,'Greece','2023-08-22 18:56:13.173105','Perfect flat for vacation!','Nice Flat',0,'Private Room',30,'South Aegean','active','Temp Street','Flat',8823,6616),(9924,'None!',NULL,'Aígio',140,'Greece','2023-08-22 18:58:34.805326','Big House!','The Amazing House',0,'Private Room',85,'West Greece Region','active','House Str','House',9925,6616),(11026,'Positive Attitude!',NULL,'Nomós Ileías',32,'Greece','2023-08-22 19:03:54.793751','Bring your friend along!','Best room in Town',4,'Shared Room',15,'West Greece Region','active','Flat Str','Flat',11027,6616),(12125,'Bring vodka!',NULL,'Anávyssos',45,'Greece','2023-08-22 19:05:38.852375','A room in a big house!','Party House',0,'Private Room',35,'Attica Region','active','Party Str','House',12126,6616);
/*!40000 ALTER TABLE `property` ENABLE KEYS */;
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
