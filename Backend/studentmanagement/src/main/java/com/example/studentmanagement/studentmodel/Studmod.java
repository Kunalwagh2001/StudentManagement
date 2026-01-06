package com.example.studentmanagement.studentmodel;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Entity
@Table(name = "Students")
public class Studmod {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    private String fname;
    private String lname;
    private String email;
 

    @Column(unique = true, nullable = false)
    private long conno;  // Changed to camelCase

    // Removed redundant department field

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "depid")
    @JsonIgnoreProperties("students")
    private DepartMod departMod;

    // Constructor with parameters
    public Studmod(long id, String fname, String lname, long conno, DepartMod departMod, String email) {
        this.id = id;
        this.fname = fname;
        this.lname = lname;
        this.conno = conno;  // Changed to camelCase
        this.departMod = departMod;
       
        this.email = email;
        }

    // No-argument constructor
    public Studmod() {
    }

    // Getters and Setters
    
    public long getId() {
        return id;
    }

   

	public void setId(long id) {
        this.id = id;
    }

    public String getFname() {
        return fname;
    }

    public void setFname(String fname) {
        this.fname = fname;
    }

    public String getLname() {
        return lname;
    }

    public void setLname(String lname) {
        this.lname = lname;
    }

    public long getConno() {
        return conno;  // Changed to camelCase
    }

    public void setConno(long conno) {
        this.conno = conno;  // Changed to camelCase
    }

    public DepartMod getDepartMod() {
        return departMod;
    }

    public void setDepartMod(DepartMod departMod) {
        this.departMod = departMod;
    }
    

    public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	@Override
    public String toString() {
        return "Studmod [id=" + id + ", fname=" + fname + ", lname=" + lname + ", conno=" + conno + ", departMod=" + departMod + "]";
    }
    

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Studmod)) return false;
        Studmod that = (Studmod) o;
        return id == that.id;
    }

    @Override
    public int hashCode() {
        return Long.hashCode(id);
    }
}


