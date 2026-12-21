package com.example.ecomm.service;

import com.example.ecomm.model.Product;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Set;

@Service
public class PricingService {
    private static final Set<String> MECHANISM_CATEGORIES = Set.of("2", "4", "6", "7");

    public long calculateUnitPriceCents(Product product, Double widthCm, Double heightCm, Double pleat) {
        double width = widthCm == null || widthCm <= 0 ? 100d : widthCm;
        double height = heightCm == null || heightCm <= 0 ? 200d : heightCm;
        double areaSquareMeters = (width * height) / 10_000d;
        double pleatFactor = MECHANISM_CATEGORIES.contains(product.getCategory())
                ? 1d
                : (pleat == null || pleat <= 0 ? 1d : pleat);

        BigDecimal amount = BigDecimal.valueOf(product.getPrice())
                .multiply(BigDecimal.valueOf(areaSquareMeters))
                .multiply(BigDecimal.valueOf(pleatFactor))
                .multiply(BigDecimal.valueOf(100));

        return amount.setScale(0, RoundingMode.HALF_UP).longValue();
    }
}
