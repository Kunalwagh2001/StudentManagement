package com.example.studentmanagement.studentrepository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.studentmanagement.studentmodel.Studmod;



@Repository
public interface StudRepo extends JpaRepository<Studmod, Long>  {

}
