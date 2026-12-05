package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.Model.CateringPackageEntity;

@Repository
public interface CateringPackageRepository extends JpaRepository<CateringPackageEntity, Long> {

}