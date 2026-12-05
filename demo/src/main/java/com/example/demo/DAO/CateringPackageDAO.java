package com.example.demo.DAO;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Component;

import com.example.demo.Model.CateringPackageEntity;
import com.example.demo.Repository.CateringPackageRepository;

@Component
public class CateringPackageDAO {

    private final CateringPackageRepository repository;

    public CateringPackageDAO(CateringPackageRepository repository) {
        this.repository = repository;
    }

    public CateringPackageEntity add(CateringPackageEntity cateringPackage) {
        return repository.save(cateringPackage);
    }

    public List<CateringPackageEntity> displayAll() {
        return repository.findAll();
    }

    public Optional<CateringPackageEntity> displayById(Long id) {
        return repository.findById(id);
    }

    public CateringPackageEntity update(Long id, CateringPackageEntity cateringPackage) {
        cateringPackage.setPackageId(id);
        return repository.save(cateringPackage);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}