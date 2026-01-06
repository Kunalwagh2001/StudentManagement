package com.example.studentmanagement.studentservice;

import java.lang.module.ResolutionException;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.studentmanagement.studentmodel.DepartMod;
import com.example.studentmanagement.studentmodel.Studmod;
import com.example.studentmanagement.studentrepository.Departmentrepo;
import com.example.studentmanagement.studentrepository.StudRepo;

@Service
public class StudServ {
	
	@Autowired
	private StudRepo repo;
	
	@Autowired
	private Departmentrepo drepo;

		public Studmod getbyid(long id){
	return repo.getById(id);	
	}
	
	public List<Studmod> getallstud() {
		// TODO Auto-generated method stub
		return repo.findAll();
	}


	@Transactional
	public Studmod addstud(Studmod studmod)throws Exception{
		if(studmod.getDepartMod()==null||studmod.getDepartMod().getId()==0) {
			throw new Exception("Department Id is missing");
		}
		
		long DepID = studmod.getDepartMod().getId();
		DepartMod departMod =drepo.findById(DepID).orElseThrow(()-> new Exception("Department not found"));
		studmod.setDepartMod(departMod);
		return repo.save(studmod);
		}

	public void deletestud(Studmod studmod) {
		Studmod stud = getbyid(studmod.getId());
		 repo.delete(stud);
	}

	public Studmod updatefnmae(Studmod studmod) {
		Studmod stud = getbyid(studmod.getId());
		stud.setFname(studmod.getFname());
		return repo.save(stud) ;
	}

	public Studmod updatelnmae(Studmod studmod) {
		Studmod stud = getbyid(studmod.getId());
		stud.setLname(studmod.getLname());
		return repo.save(stud) ;
	}
	public Studmod updateEmail(Studmod studmod) {
		Studmod stud = getbyid(studmod.getId());
		stud.setEmail(studmod.getEmail());
		return repo.save(stud) ;
	}

	public Studmod updateContactno(Studmod studmod) {
		Studmod stud = getbyid(studmod.getId());
		stud.setConno(studmod.getConno());
		return repo.save(stud);
	}

	public Studmod updateDepart(Studmod studmod) {
		Studmod stud = getbyid(studmod.getId());
		stud.setDepartMod(studmod.getDepartMod());
		return null;
	}
	public Studmod updateLname(Studmod studmod) {
		Studmod stud = getbyid(studmod.getId());
		stud.setLname(studmod.getLname());
		return repo.save(stud);

	}

}

