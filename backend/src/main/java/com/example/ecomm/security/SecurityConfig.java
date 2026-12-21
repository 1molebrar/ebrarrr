package com.example.ecomm.security;

import com.example.ecomm.api.ApiError;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableMethodSecurity
public class SecurityConfig {

    @Value("${app.admin.emails:}")
    private String adminEmails;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, ObjectMapper objectMapper) throws Exception {
        FirebaseAuthFilter firebaseAuthFilter = new FirebaseAuthFilter(adminEmails);

        http
                .csrf(csrf -> csrf.disable())
                .cors(Customizer.withDefaults())
                .headers(headers -> headers.frameOptions(frame -> frame.disable())) // H2 console için
                .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .exceptionHandling(eh -> eh
                        .authenticationEntryPoint((request, response, authException) ->
                                writeError(objectMapper, request, response, 401, "Unauthorized", "Authentication required")
                        )
                        .accessDeniedHandler((request, response, accessDeniedException) ->
                                writeError(objectMapper, request, response, 403, "Forbidden", "Access denied")
                        )
                )
                .authorizeHttpRequests(auth -> auth

                        // H2 Console
                        .requestMatchers(new AntPathRequestMatcher("/h2-console/**")).permitAll()

                        // Static images / uploads
                        .requestMatchers(new AntPathRequestMatcher("/images/**")).permitAll()
                        .requestMatchers(new AntPathRequestMatcher("/uploads/**")).permitAll()

                        // Public product browsing
                        .requestMatchers(new AntPathRequestMatcher("/api/products/**", HttpMethod.GET.name())).permitAll()

                        // Public reviews read
                        .requestMatchers(new AntPathRequestMatcher("/api/products/*/reviews", HttpMethod.GET.name())).permitAll()

                        .requestMatchers(new AntPathRequestMatcher("/api/orders/**")).authenticated()

                        // Admin endpoints (Hala korumalı)
                        .requestMatchers(new AntPathRequestMatcher("/api/admin/**")).hasRole("ADMIN")

                        // Diğer korumalı alanlar (Profil vb.)
                        .requestMatchers(new AntPathRequestMatcher("/api/profile/**")).authenticated()
                        .requestMatchers(new AntPathRequestMatcher("/api/me")).authenticated()
                        .requestMatchers(new AntPathRequestMatcher("/api/products/*/reviews", HttpMethod.POST.name())).authenticated()

                        .anyRequest().permitAll()
                )
                .addFilterBefore(firebaseAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    private static void writeError(
            ObjectMapper objectMapper,
            HttpServletRequest request,
            HttpServletResponse response,
            int status,
            String error,
            String message
    ) {
        try {
            response.setStatus(status);
            response.setCharacterEncoding("UTF-8");
            response.setContentType(MediaType.APPLICATION_JSON_VALUE);
            ApiError payload = ApiError.of(status, error, message, request.getRequestURI());
            objectMapper.writeValue(response.getOutputStream(), payload);
        } catch (Exception ignored) {
        }
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        // Frontend portun ne olursa olsun hata almamak için "*" kullandık
        config.setAllowedOriginPatterns(List.of("*"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}
