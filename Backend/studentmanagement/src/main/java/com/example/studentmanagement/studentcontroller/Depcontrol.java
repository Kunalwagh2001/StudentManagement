package com.example.studentmanagement.studentcontroller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.studentmanagement.studentmodel.DepartMod;
import com.example.studentmanagement.studentmodel.Studmod;
import com.example.studentmanagement.studentservice.DepServ;

@RestController
@RequestMapping("/api/Departments")
public class Depcontrol {

	@Autowired
	private DepServ deps;
	

	@PostMapping("/addDepartment")
	public ResponseEntity<DepartMod> addDepartment(@RequestBody DepartMod departMod){
		DepartMod mod = deps.addDepartment(departMod);
		return ResponseEntity.ok(mod);
	}
	@GetMapping("/getallDepartment")
	public List<DepartMod> getallDepartment(){
		return deps.getallDepartment();
	}
	@DeleteMapping("/deleteDepartment")
	public ResponseEntity<Void> deleteDepartment(@RequestBody DepartMod idRequest) {
	    deps.deleteDep(idRequest);
	    return ResponseEntity.noContent().build();
	}

	@PutMapping("/updateDepartmentName")
	public ResponseEntity<DepartMod> updateDepartmentName(@RequestBody DepartMod departMod){
		DepartMod departMod2 =deps.updateDepartName(departMod);
		return  ResponseEntity.ok(departMod2);
	}
	@PutMapping("/updateDepartmentIntake")
	public ResponseEntity<DepartMod> updateDepartmentIntake(@RequestBody DepartMod departMod){
		DepartMod departMod2 =deps.updateIntake(departMod);
		return ResponseEntity.ok(departMod2);
	}
	@DeleteMapping("/DeleteAllDep")
	public ResponseEntity<Void> DeleteAllDep(){
		 deps.DeleteAll();
		 return ResponseEntity.noContent().build();
	}
	
	
	}

