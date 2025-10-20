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
-- Table structure for table `property_spec`
--

DROP TABLE IF EXISTS `property_spec`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `property_spec` (
  `id` bigint NOT NULL,
  `ac` bit(1) NOT NULL,
  `cooling` bit(1) NOT NULL,
  `freeparking` bit(1) NOT NULL,
  `heating` bit(1) NOT NULL,
  `hottub` bit(1) NOT NULL,
  `kitchen` bit(1) NOT NULL,
  `max_no_of_persons_allowed` bigint NOT NULL,
  `no_of_bathrooms` int NOT NULL,
  `no_of_bedrooms` int NOT NULL,
  `no_of_beds` int NOT NULL,
  `television` bit(1) NOT NULL,
  `washing_machine` bit(1) NOT NULL,
  `wireless_internet` bit(1) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `property_spec`
--

LOCK TABLES `property_spec` WRITE;
/*!40000 ALTER TABLE `property_spec` DISABLE KEYS */;
INSERT INTO `property_spec` VALUES (4,_binary '',_binary '',_binary '',_binary '',_binary '',_binary '',12,2,4,7,_binary '',_binary '',_binary ''),(1106,_binary '',_binary '\0',_binary '\0',_binary '\0',_binary '\0',_binary '',3,1,1,2,_binary '\0',_binary '',_binary ''),(2208,_binary '\0',_binary '',_binary '',_binary '',_binary '\0',_binary '',7,1,2,4,_binary '',_binary '\0',_binary ''),(3312,_binary '\0',_binary '',_binary '\0',_binary '\0',_binary '\0',_binary '\0',2,1,1,1,_binary '',_binary '\0',_binary ''),(4413,_binary '',_binary '',_binary '\0',_binary '',_binary '\0',_binary '',5,1,1,2,_binary '',_binary '',_binary ''),(5515,_binary '\0',_binary '',_binary '\0',_binary '',_binary '\0',_binary '',4,1,1,2,_binary '\0',_binary '',_binary '\0'),(6620,_binary '',_binary '',_binary '',_binary '',_binary '',_binary '',15,3,6,8,_binary '',_binary '',_binary ''),(7722,_binary '\0',_binary '',_binary '',_binary '\0',_binary '\0',_binary '',10,1,4,6,_binary '',_binary '',_binary ''),(8823,_binary '',_binary '',_binary '\0',_binary '',_binary '\0',_binary '',3,1,1,1,_binary '',_binary '',_binary '\0'),(9925,_binary '',_binary '',_binary '',_binary '',_binary '\0',_binary '',8,2,3,6,_binary '',_binary '\0',_binary ''),(11027,_binary '\0',_binary '',_binary '\0',_binary '\0',_binary '\0',_binary '',2,1,1,1,_binary '',_binary '\0',_binary ''),(12126,_binary '',_binary '',_binary '',_binary '',_binary '',_binary '',2,1,1,1,_binary '',_binary '',_binary '');
/*!40000 ALTER TABLE `property_spec` ENABLE KEYS */;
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
