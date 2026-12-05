package com.example.demo.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.web.bind.annotation.*;

import com.example.demo.Model.CateringPackageEntity;
import com.example.demo.Service.CateringPackageService;

@RestController
@RequestMapping("/api/catering-packages")
public class CateringPackageController {

    private final CateringPackageService service;

    public CateringPackageController(CateringPackageService service) {
        this.service = service;
    }

    @PostMapping
    public CateringPackageEntity addPackage(@RequestBody CateringPackageEntity cateringPackage) {
        return service.addPackage(cateringPackage);
    }

    @GetMapping
    public List<CateringPackageEntity> getAllPackages() {
        return service.getAllPackages();
    }

    @GetMapping("/{id}")
    public Optional<CateringPackageEntity> getPackageById(@PathVariable Long id) {
        return service.getPackageById(id);
    }

    @PutMapping("/{id}")
    public CateringPackageEntity updatePackage(
            @PathVariable Long id,
            @RequestBody CateringPackageEntity cateringPackage) {
        return service.updatePackage(id, cateringPackage);
    }

    @DeleteMapping("/{id}")
    public String deletePackage(@PathVariable Long id) {
        service.deletePackage(id);
        return "Catering package deleted successfully";
    }
}