package com.example.ecomm.controller;

import com.example.ecomm.service.CurtainChatService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/chat/curtains")
public class ChatController {
    private final CurtainChatService chatService;

    public ChatController(CurtainChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping
    public ChatResponse chat(@Valid @RequestBody ChatRequest request) {
        return new ChatResponse(chatService.reply(request.messages()));
    }

    public record ChatRequest(
            @NotEmpty @Size(max = 10) List<@Valid ChatMessage> messages
    ) {}

    public record ChatMessage(
            @NotBlank @Size(max = 1200) String role,
            @NotBlank @Size(max = 1200) String text
    ) {}

    public record ChatResponse(String reply) {}
}
