//package com.rentalapp.entity;
//
//import java.time.LocalDateTime;
//
//import jakarta.persistence.Entity;
//import jakarta.persistence.GeneratedValue;
//import jakarta.persistence.GenerationType;
//import jakarta.persistence.Id;
//import jakarta.persistence.JoinColumn;
//import jakarta.persistence.ManyToOne;
//import jakarta.persistence.Table;
//
//import com.fasterxml.jackson.annotation.JsonIgnore;
//
//import lombok.Data;
//
//@Entity
//@Table(name = "propertyquestions")
//@Data
//public class PropertyQuestions {
//	
//	@Id
//    @GeneratedValue(strategy = GenerationType.AUTO)
//    private Long id;
//	
//	private String questions;
//	
//	private String answer;
//	
//	private LocalDateTime addedAt;
//	
//	@ManyToOne
//	@JoinColumn(name = "propertyId")
//	@JsonIgnore
//	private Property property;
//}
