package com.example.studentmanagement.studentservice;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.studentmanagement.studentmodel.DepartMod;
import com.example.studentmanagement.studentmodel.Studmod;
import com.example.studentmanagement.studentrepository.Departmentrepo;
import com.example.studentmanagement.studentrepository.StudRepo;

import jakarta.persistence.EntityNotFoundException;

@Service
public class DepServ {

	@Autowired
	private Departmentrepo depart;
	
	public DepartMod getbyid(long id) {
		return depart.getById(id);
	}
	
    public List<DepartMod> getallDepartment(){
    	return depart.findAll();
    }
    
    public DepartMod addDepartment(DepartMod departMod) {
    	return depart.save(departMod);
    }
    public DepartMod updateDepartName(DepartMod departMod) {
    	DepartMod dep = getbyid(departMod.getId());
    	dep.setDepnamet(departMod.getDepnamet());
    	return depart.save(dep);
    }
    public DepartMod updateIntake(DepartMod departMod) {
    	DepartMod dep = getbyid(departMod.getId());
    	dep.setIntake(departMod.getIntake());
    	return depart.save(dep);
    }
    public void deleteDep(DepartMod departMod) { // Accept ID instead of DepartMod
        DepartMod mod = getbyid(departMod.getId());
        depart.delete(mod);
         
    }
    public void DeleteAll(){
    	depart.deleteAll();
	}
	
}
