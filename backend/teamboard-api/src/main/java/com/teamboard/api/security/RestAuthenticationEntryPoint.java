package com.teamboard.api.security;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;

/**
 * 인증 자체가 안 된 요청(토큰 없음/무효) → 401.
 * 권한(역할)이 부족한 요청은 RestAccessDeniedHandler가 403을 담당한다.
 *
 * ObjectMapper를 직접 쓰지 않고 JSON을 수동으로 쓰는 이유: Spring Boot 4는 내부적으로
 * tools.jackson(Jackson 3) 패키지를 쓰는데, 이건 컴파일 스코프 의존성으로 노출되어 있지 않다.
 * 응답 형태가 { "message": "..." } 로 고정되어 있으니 굳이 라이브러리에 의존하지 않는다.
 */
@Component
public class RestAuthenticationEntryPoint implements AuthenticationEntryPoint {

    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response, AuthenticationException authException)
            throws IOException {
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setCharacterEncoding("UTF-8");
        response.getWriter().write("{\"message\":\"로그인이 필요합니다.\"}");
    }
}
