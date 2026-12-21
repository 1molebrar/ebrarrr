package com.example.ecomm.config;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;
import jakarta.annotation.PostConstruct;
import java.io.InputStream;

@Configuration
public class FirebaseAdminConfig {

    @Value("${firebase.service-account-file}")
    private String firebasePath;

    @PostConstruct
    public void init() {
        try {
            String path = firebasePath.replace("classpath:", "");
            ClassPathResource res = new ClassPathResource(path);
            if (res.exists()) {
                InputStream is = res.getInputStream();
                FirebaseOptions options = FirebaseOptions.builder()
                        .setCredentials(GoogleCredentials.fromStream(is))
                        .build();
                if (FirebaseApp.getApps().isEmpty()) {
                    FirebaseApp.initializeApp(options);
                    System.out.println("✅ Firebase baglantisi basarili.");
                }
            }
        } catch (Exception e) {
            System.err.println("❌ Firebase Hatasi: " + e.getMessage());
        }
    }
}