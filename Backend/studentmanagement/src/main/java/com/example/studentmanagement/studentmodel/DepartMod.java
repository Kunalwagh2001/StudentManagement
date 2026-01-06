package com.example.studentmanagement.studentmodel;

import java.util.Set;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Entity
@Table(name = "Departments")
public class DepartMod {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    private String depnamet;
    private long intake;

    @OneToMany(mappedBy = "departMod", cascade = CascadeType.ALL, fetch = FetchType.EAGER) 
    @JsonIgnore
    private Set<Studmod> studmods;

    public DepartMod(long id, String depnamet, long intake, Set<Studmod> studmods) {
        this.id = id;
        this.depnamet = depnamet;
        this.intake = intake;
        this.studmods = studmods;
    }

    public DepartMod() {
        // Default constructor
    }

    // Getters and Setters
    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getDepnamet() {
        return depnamet;
    }

    public void setDepnamet(String depnamet) {
        this.depnamet = depnamet;
    }

    public long getIntake() {
        return intake;
    }

    public void setIntake(long intake) {
        this.intake = intake;
    }

    public Set<Studmod> getStudmods() {
        return studmods;
    }

    public void setStudmods(Set<Studmod> studmods) {
        this.studmods = studmods;
    }

    @Override
    public String toString() {
        return "DepartMod [id=" + id + ", depnamet=" + depnamet + ", intake=" + intake + ", studmods=" + studmods + "]";
    }
}
