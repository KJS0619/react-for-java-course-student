# TeamBoard 참조용 백엔드 (teamboard-api)

27강("API 클라이언트 설정")부터 이 백엔드가 필요합니다. `project-spec.md`의 API 명세, 도메인 모델과 정확히 맞춰 구현한 실제 동작하는 Spring Boot 서버입니다. 프론트엔드 실습과 별개로 그냥 띄워두기만 하면 됩니다.

## 스택

- Spring Boot **4.1.0**, Java 21
- Spring Data JPA + H2(파일 기반 — `teamboard-api/data/` 폴더에 저장, 재시작해도 유지)
- Spring Security + JWT(직접 구현, `io.jsonwebtoken` 0.12.6)
- Lombok
- Maven Wrapper 포함(`mvnw`) — Maven 설치 없이 실행 가능(Java 21만 있으면 됨)

## 실행 방법

```bash
cd backend/teamboard-api
./mvnw spring-boot:run
```

`http://localhost:8080`에서 뜹니다. 최초 실행 시 시드 데이터가 자동으로 채워집니다(재시작 시 기존 데이터가 있으면 다시 안 채움).

### 시드 계정

| 이메일 | 비밀번호 | 역할 |
|---|---|---|
| kimdev@teamboard.com | password123 | USER |
| leejava@teamboard.com | password123 | USER |
| admin@teamboard.com | admin123 | ADMIN |

데이터를 초기화하고 싶으면 `teamboard-api/data/` 폴더를 지우고 재시작하세요.

## 엔드포인트 요약

| Method | URL | 인증 | 설명 |
|---|---|---|---|
| POST | `/api/auth/login` | - | 로그인 |
| GET | `/api/posts` | - | 목록(`page`/`category`/`keyword` 쿼리) |
| GET | `/api/posts/{id}` | - | 상세 |
| POST | `/api/posts` | O | 작성 |
| DELETE | `/api/posts/{id}` | O(본인 글만) | 삭제 |
| GET | `/api/posts/{id}/comments` | - | 댓글 목록 |
| POST | `/api/posts/{id}/comments` | O | 댓글 작성 |
| GET | `/api/admin/users` | ADMIN | 회원 목록 |
| PATCH | `/api/admin/users/{id}/role` | ADMIN | 권한 변경 |
| GET | `/api/admin/posts` | ADMIN | 전체 게시글 |
| DELETE | `/api/admin/posts/{id}` | ADMIN | 강제 삭제 |
| GET | `/api/admin/reports` | ADMIN | 신고 목록 |
| PATCH | `/api/admin/reports/{id}/resolve` | ADMIN | 신고 처리 완료 |

인증이 필요한 요청은 `Authorization: Bearer <토큰>` 헤더 필요(로그인 응답의 `token` 값).

## 29강: CORS + Spring Security 함정

프론트엔드에서 이 서버를 호출하면 브라우저가 CORS 에러를 냅니다. `CorsConfig.java`가 이미 정상 설정되어 있지만, 직접 처음부터 만들어보고 싶다면 알아둘 게 하나 있습니다: Spring Security가 켜진 상태에서 `WebMvcConfigurer` 기반 CORS 설정만 넣으면 **OPTIONS preflight 요청이 CORS 핸들러에 도달하기 전에 Security 필터가 먼저 401로 막습니다.** `SecurityConfig.java`에 `.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()`을 authorizeHttpRequests의 **첫 번째 규칙**으로 넣어야 해결됩니다. (실제로 겪은 문제이며, 29강 대본에도 반영되어 있습니다.)

## H2 콘솔

`http://localhost:8080/h2-console`에서 DB를 직접 볼 수 있습니다. JDBC URL: `jdbc:h2:file:./data/teamboard`, 사용자명 `sa`, 비밀번호 빈칸.

## 배포(선택 사항)

로컬 실습만으로 충분합니다. 직접 배포까지 해보고 싶다면:
1. `./mvnw clean package`로 JAR 빌드 (`target/teamboard-api-0.0.1-SNAPSHOT.jar`)
2. `java -jar teamboard-api-0.0.1-SNAPSHOT.jar`로 실행 (Java 21 필요)
3. `teamboard.jwt.secret`은 `application.properties`에 하드코딩된 개발용 값 — 배포 시 환경변수로 교체 권장(`--teamboard.jwt.secret=...` 또는 `TEAMBOARD_JWT_SECRET` 환경변수)
4. `CorsConfig.java`의 `allowedOrigins`에 실제 배포된 프론트엔드 주소(Vercel URL 등) 추가
