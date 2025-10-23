package com.rentalapp.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

import com.rentalapp.repository.Interaction;

import lombok.Data;
@Data
@Entity
@Table(name = "property_reservation")
public class PropertyReservation implements Interaction {
		@Id
	    @GeneratedValue(strategy = GenerationType.AUTO)
	    private Long id;
		
		private LocalDate checkInDate;
		
		private LocalDate checkOutDate;
		
		
		@OneToOne(cascade = {CascadeType.PERSIST, CascadeType.MERGE})
		@JoinColumn(name = "userId", referencedColumnName = "id")
		private User user;
		
		private String status;
		
		private double paidAmount;
		
		private LocalDateTime reservedOn; 
		
		@ManyToOne
		@JoinColumn(name = "propertyId")
		private Property property;
		
		@OneToMany(mappedBy = "propertyReservation", cascade = {CascadeType.PERSIST, CascadeType.MERGE})
		private List<PropertySlots> propertySLot;
		
//		@OneToOne(cascade = {CascadeType.PERSIST, CascadeType.MERGE ,CascadeType.REMOVE})
//		@JoinColumn(name = "paymentId", referencedColumnName = "id")
//	 	private PaymentDetail paymentDetail;
		
		
		private long numberOfPeoplesStay;
		 
		 
}
