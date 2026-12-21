package com.example.ecomm.service;

import com.example.ecomm.model.UserProfile;
import com.example.ecomm.repository.UserProfileRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@Transactional
public class ProfileService {

    private final UserProfileRepository userProfileRepository;

    public ProfileService(UserProfileRepository userProfileRepository) {
        this.userProfileRepository = userProfileRepository;
    }

    /**
     * Kullanıcı profili varsa getirir, yoksa oluşturur ve DB'ye kaydeder.
     */
    public UserProfile getOrCreate(String uid, String email) {
        if (uid == null || uid.isBlank()) {
            throw new IllegalArgumentException("User uid cannot be null or empty");
        }

        Optional<UserProfile> profileOpt = userProfileRepository.findByUserUid(uid);

        if (profileOpt.isPresent()) {
            return profileOpt.get();
        }

        UserProfile profile = new UserProfile(uid, email, "", "");
        return userProfileRepository.save(profile);
    }

    /**
     * Kullanıcı profilini günceller (yoksa oluşturur)
     */
    public UserProfile update(String uid, String email, String phone, String address) {
        if (uid == null || uid.isBlank()) {
            throw new IllegalArgumentException("User uid cannot be null or empty");
        }

        UserProfile profile = userProfileRepository.findByUserUid(uid)
                .orElseGet(() -> new UserProfile(uid, email, "", ""));

        profile.setEmail(email);
        profile.setPhone(phone);
        profile.setAddress(address);

        return userProfileRepository.save(profile);
    }

    /**
     * Sipariş sırasında profilin güncel olmasını garanti eder.
     */
    public void upsert(String uid, String email, String phone, String address) {
        if (uid == null || uid.isBlank()) return;

        UserProfile profile = userProfileRepository.findByUserUid(uid)
                .orElseGet(() -> new UserProfile(uid, email, "", ""));

        profile.setEmail(email);
        profile.setPhone(phone);
        profile.setAddress(address);

        userProfileRepository.save(profile);
    }
}
