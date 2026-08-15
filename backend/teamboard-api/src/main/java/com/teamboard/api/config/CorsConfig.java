package com.teamboard.api.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * 29강("개발 서버와 CORS 설정") 실습용 설정.
 *
 * ⚠️ 28강을 촬영할 때는 이 파일 전체를 주석 처리하거나 삭제해서 CORS 에러를 의도적으로 재현하고,
 *    29강에서 이 파일을 (다시) 추가하는 순서로 촬영하세요. project-spec.md의
 *    "28강→29강 CORS 클리프행어" 노트 참고.
 */
@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(
                        "http://localhost:5173",
                        "https://teamboard-xxxx.vercel.app" // 36강 배포 후 실제 주소로 교체
                )
                .allowedMethods("GET", "POST", "PUT", "DELETE", "PATCH")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
