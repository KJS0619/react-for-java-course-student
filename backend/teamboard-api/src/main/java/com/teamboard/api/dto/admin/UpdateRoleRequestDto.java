package com.teamboard.api.dto.admin;

import com.teamboard.api.domain.Role;
import jakarta.validation.constraints.NotNull;

public record UpdateRoleRequestDto(
        @NotNull(message = "역할을 지정해주세요.") Role role
) {
}
