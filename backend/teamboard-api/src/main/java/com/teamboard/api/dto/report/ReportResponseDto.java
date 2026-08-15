package com.teamboard.api.dto.report;

import com.teamboard.api.domain.Report;
import com.teamboard.api.domain.ReportStatus;
import com.teamboard.api.dto.common.UserSummaryDto;

import java.time.LocalDateTime;

/**
 * 프론트엔드 Report 타입과 1:1 대응 (32강에서 설계한 신규 도메인).
 */
public record ReportResponseDto(
        Long id,
        PostSummaryDto post,
        UserSummaryDto reporter,
        String reason,
        ReportStatus status,
        LocalDateTime createdAt
) {
    public static ReportResponseDto from(Report report) {
        return new ReportResponseDto(
                report.getId(),
                PostSummaryDto.from(report.getPost()),
                UserSummaryDto.from(report.getReporter()),
                report.getReason(),
                report.getStatus(),
                report.getCreatedAt()
        );
    }
}
