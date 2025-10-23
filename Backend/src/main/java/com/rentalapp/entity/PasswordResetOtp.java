package com.rentalapp.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity; 
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;  
import jakarta.persistence.Table;

 

@Entity
@Table(name = "ResetPassword")
public class PasswordResetOtp {
	
		@Id
	    @GeneratedValue(strategy = GenerationType.AUTO)
	    private Long id;
	 	private String oneTimePassword; 
	 	private LocalDateTime expiryTime;
		@Column(unique = true, nullable = false)
	 	private String email;
		public void setId(Long id) {
			this.id = id;
		}
		public Long getId() {
			return id;
		}
		public String getOneTimePassword() {
			return oneTimePassword;
		}

		public void setOneTimePassword(String oneTimePassword) {
			this.oneTimePassword = oneTimePassword;
		}

		public LocalDateTime getExpiryTime() {
			return expiryTime;
		}

		public void setExpiryTime(LocalDateTime expiryTime) {
			this.expiryTime = expiryTime;
		}

		public String getEmail() {
			return email;
		}

		public void setEmail(String email) {
			this.email = email;
		}
	 	
	 	
	 	
	 	

}
