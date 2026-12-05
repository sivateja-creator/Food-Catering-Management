package com.example.demo.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.CateringPackageDAO;
import com.example.demo.Model.CateringPackageEntity;

@Service
public class CateringPackageService {

    private final CateringPackageDAO dao;

    public CateringPackageService(CateringPackageDAO dao) {
        this.dao = dao;
    }

    public CateringPackageEntity addPackage(CateringPackageEntity cateringPackage) {
        return dao.add(cateringPackage);
    }

    public List<CateringPackageEntity> getAllPackages() {
        return dao.displayAll();
    }

    public Optional<CateringPackageEntity> getPackageById(Long id) {
        return dao.displayById(id);
    }

    public CateringPackageEntity updatePackage(Long id, CateringPackageEntity cateringPackage) {
        return dao.update(id, cateringPackage);
    }

    public void deletePackage(Long id) {
        dao.delete(id);
    }
}