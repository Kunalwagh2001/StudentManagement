package com.example.studentmanagement.studentcontroller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


import com.example.studentmanagement.studentmodel.Studmod;
import com.example.studentmanagement.studentservice.StudServ;

@RestController
@RequestMapping("/api/Students")
public class StudControl {
	@Autowired
	private StudServ serv;
	
	@GetMapping("/getById/{id}")
	public Studmod getById(@PathVariable Long id) {
		return serv.getbyid(id);
	}
	
	@GetMapping("/getallstud")
	public List<Studmod> getallstud(){
		  return serv.getallstud();
	}
	
	@PostMapping("/addstudent")
	public ResponseEntity<Studmod> addstudent(@RequestBody Studmod studmod)throws Exception{
		Studmod stud = serv.addstud(studmod);
		return ResponseEntity.ok(stud);
	}
	
	@DeleteMapping("/deletestudent")
	public ResponseEntity<Void> deletstudent(@RequestBody Studmod studmod){
		serv.deletestud(studmod);
		return ResponseEntity.noContent().build();
	}
	
	@PutMapping("/updatefname")
	public ResponseEntity<Studmod> updatefname(@RequestBody Studmod studmod){
		Studmod mod = serv.updatefnmae(studmod);
		return ResponseEntity.ok(mod);
	}
	@PutMapping("/updateLname")
	public ResponseEntity<Studmod> updatelname(@RequestBody Studmod studmod){
		Studmod mod = serv.updatelnmae(studmod);
		return ResponseEntity.ok(mod);
	}
	
	@PutMapping("/updateEmail")
	public ResponseEntity<Studmod> updateEmail(@RequestBody Studmod studmod){
		Studmod mod = serv.updateEmail(studmod);
		return ResponseEntity.ok(mod);
		}

	@PutMapping("/updateContact")
	public ResponseEntity<Studmod> updateContact(@RequestBody Studmod studmod){
		Studmod mod = serv.updateContactno(studmod);
		return ResponseEntity.ok(mod);
	}
	
	@PutMapping("/updateDepartment")
	public ResponseEntity<Studmod> updateDepartment(@RequestBody Studmod studmod){
		Studmod mod = serv.updateDepart(studmod);
		return ResponseEntity.ok(mod);
		
	}
	

}