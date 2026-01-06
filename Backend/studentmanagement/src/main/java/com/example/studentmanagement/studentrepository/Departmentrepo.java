package com.example.studentmanagement.studentrepository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.studentmanagement.studentmodel.DepartMod;
@Repository
public interface Departmentrepo extends JpaRepository<DepartMod, Long>{

}
