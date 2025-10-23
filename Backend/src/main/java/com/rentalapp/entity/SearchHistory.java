package com.rentalapp.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import lombok.Data;

@Entity
@Table(name = "search_history")
@Data
public class SearchHistory {
	
	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	private Long id;
	
	private String city;
	
	private String state;
	
	private String country;
	
	private Long maxNoOfPersonsAllowed;

	private LocalDateTime serachedAt;
	
	private String roomType;
	
	private String propertyName;
	
	private Integer noOfBeds;
	
	private LocalDate startDate;
	
	private LocalDate endDate;
	
	@ManyToOne
    @JoinColumn(name = "userId")
	private User user;

}
