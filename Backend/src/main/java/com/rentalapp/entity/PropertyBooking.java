//package com.rentalapp.entity;
//
//import java.time.LocalDate;
//
//import jakarta.persistence.CascadeType;
//import jakarta.persistence.Entity;
//import jakarta.persistence.GeneratedValue;
//import jakarta.persistence.GenerationType;
//import jakarta.persistence.Id;
//import jakarta.persistence.JoinColumn;
//import jakarta.persistence.ManyToOne;
//import jakarta.persistence.OneToOne;
//import jakarta.persistence.Table;
//
//import com.fasterxml.jackson.annotation.JsonIgnore;
//
//import lombok.Data;
//
//@Data
//@Entity
//@Table(name = "property_booking")
//public class PropertyBooking {
//	
//	@Id
//	@GeneratedValue(strategy = GenerationType.AUTO)
//	private Long id;
//	
//	private LocalDate checkIn;
//	
//	private LocalDate checkOut;
//	
//	@OneToOne(cascade = {CascadeType.PERSIST, CascadeType.MERGE ,CascadeType.REMOVE})
//	@JoinColumn(name = "paymentId", referencedColumnName = "id")
// 	private PaymentDetail paymentDetail;
//	
//	
//	private long numberOfPeoples;
//	
//	
//	@ManyToOne
//	@JoinColumn(name = "propertyId")
//	@JsonIgnore
//	private Property property;
//	
//	
//}
