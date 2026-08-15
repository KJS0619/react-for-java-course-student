package com.teamboard.api.controller;

import com.teamboard.api.dto.admin.UpdateRoleRequestDto;
import com.teamboard.api.dto.auth.UserResponseDto;
import com.teamboard.api.dto.common.PageResponse;
import com.teamboard.api.dto.post.PostResponseDto;
import com.teamboard.api.dto.report.ReportResponseDto;
import com.teamboard.api.service.AdminService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/users")
    public PageResponse<UserResponseDto> users(@RequestParam(defaultValue = "0") int page) {
        return adminService.findAllUsers(page);
    }

    @PatchMapping("/users/{id}/role")
    public UserResponseDto updateRole(@PathVariable Long id, @Valid @RequestBody UpdateRoleRequestDto request) {
        return adminService.updateUserRole(id, request);
    }

    @GetMapping("/posts")
    public PageResponse<PostResponseDto> posts(@RequestParam(defaultValue = "0") int page) {
        return adminService.findAllPosts(page);
    }

    @DeleteMapping("/posts/{id}")
    public void deletePost(@PathVariable Long id) {
        adminService.deletePost(id);
    }

    @GetMapping("/reports")
    public PageResponse<ReportResponseDto> reports(@RequestParam(defaultValue = "0") int page) {
        return adminService.findAllReports(page);
    }

    @PatchMapping("/reports/{id}/resolve")
    public ReportResponseDto resolveReport(@PathVariable Long id) {
        return adminService.resolveReport(id);
    }
}
