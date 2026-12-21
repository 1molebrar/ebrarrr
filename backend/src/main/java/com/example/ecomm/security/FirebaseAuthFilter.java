package com.example.ecomm.security;

import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseToken;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.*;

/**
 * Firebase JWT doğrulama filtresi
 *
 * Authorization: Bearer <firebase_token>
 *
 * Roller:
 *  - ROLE_ADMIN -> token claim { admin: true } veya role=admin veya email whitelist
 *  - ROLE_USER  -> varsayılan
 */
public class FirebaseAuthFilter extends OncePerRequestFilter {

    private final Set<String> adminEmails;

    public FirebaseAuthFilter(String adminEmailsCsv) {
        this.adminEmails = parseAdminEmails(adminEmailsCsv);
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String authHeader = request.getHeader(HttpHeaders.AUTHORIZATION);

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);

            try {
                FirebaseToken decodedToken = FirebaseAuth.getInstance().verifyIdToken(token);

                String uid = decodedToken.getUid();
                String email = decodedToken.getEmail();
                String name = (String) decodedToken.getClaims().getOrDefault("name", "");

                boolean isAdmin = isAdmin(decodedToken, email);

                List<GrantedAuthority> authorities = new ArrayList<>();
                authorities.add(new SimpleGrantedAuthority("ROLE_USER"));

                if (isAdmin) {
                    authorities.add(new SimpleGrantedAuthority("ROLE_ADMIN"));
                }

                FirebasePrincipal principal =
                        new FirebasePrincipal(uid, email, name, isAdmin);

                UsernamePasswordAuthenticationToken authentication =
                        new UsernamePasswordAuthenticationToken(principal, null, authorities);

                authentication.setDetails(
                        new WebAuthenticationDetailsSource().buildDetails(request)
                );

                SecurityContextHolder.getContext().setAuthentication(authentication);

            } catch (Exception e) {
                // Token geçersizse context temizlenir, endpoint zaten 401 döner
                SecurityContextHolder.clearContext();
            }
        }

        filterChain.doFilter(request, response);
    }

    private boolean isAdmin(FirebaseToken token, String email) {

        // Custom claim: admin=true
        Object adminClaim = token.getClaims().get("admin");
        if (adminClaim instanceof Boolean && (Boolean) adminClaim) {
            return true;
        }

        // Custom claim: role=admin
        Object roleClaim = token.getClaims().get("role");
        if (roleClaim instanceof String && ((String) roleClaim).equalsIgnoreCase("admin")) {
            return true;
        }

        // application.properties admin email whitelist
        if (email == null || email.isBlank()) return false;

        return adminEmails.contains(email.toLowerCase(Locale.ROOT));
    }

    private Set<String> parseAdminEmails(String csv) {
        if (csv == null || csv.isBlank()) return Collections.emptySet();

        Set<String> set = new HashSet<>();
        for (String part : csv.split(",")) {
            String email = part.trim().toLowerCase(Locale.ROOT);
            if (!email.isBlank()) {
                set.add(email);
            }
        }
        return set;
    }
}
