package com.smartorder.controller;

import com.smartorder.model.SpecialOffer;
import com.smartorder.repository.SpecialOfferRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/special-offers")
@CrossOrigin(origins = "*")
public class SpecialOfferController {

    @Autowired
    private SpecialOfferRepository specialOfferRepository;

    @GetMapping
    public ResponseEntity<List<SpecialOffer>> getAllOffers() {
        return ResponseEntity.ok(specialOfferRepository.findAll());
    }

    @GetMapping("/active")
    public ResponseEntity<List<SpecialOffer>> getActiveOffers() {
        return ResponseEntity.ok(specialOfferRepository.findCurrentActiveOffers(LocalDateTime.now()));
    }

    @PostMapping
    public ResponseEntity<SpecialOffer> createOffer(@RequestBody SpecialOffer offer) {
        return ResponseEntity.ok(specialOfferRepository.save(offer));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SpecialOffer> updateOffer(@PathVariable Long id, @RequestBody SpecialOffer offer) {
        if (!specialOfferRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        offer.setId(id);
        return ResponseEntity.ok(specialOfferRepository.save(offer));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOffer(@PathVariable Long id) {
        if (!specialOfferRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        specialOfferRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
