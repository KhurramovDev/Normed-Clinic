package uz.normed.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import uz.normed.entity.Appointment;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

@Service
@Slf4j
public class TelegramService {

    @Value("${telegram.bot.token:}")
    private String botToken;

    @Value("${telegram.chat.id:}")
    private String chatId;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public void sendNewAppointmentNotification(Appointment a) {
        if (botToken == null || botToken.isBlank()) {
            log.warn("Telegram bot token sozlanmagan. Xabar yuborilmadi.");
            return;
        }

        String targetChatId = chatId;

        // Agar chat.id bo'sh bo'lsa, dinamik ravishda oxirgi yozgan chat_id ni aniqlashga harakat qilamiz
        if (targetChatId == null || targetChatId.isBlank()) {
            log.info("Telegram chat_id aniqlanmagan. /getUpdates orqali qidirilmoqda...");
            targetChatId = fetchLatestChatId();
        }

        if (targetChatId == null || targetChatId.isBlank()) {
            log.warn("Telegram chat_id topilmadi. Iltimos, Telegram-da botga (@Normeduz_bot) xabar yozing va '/start' bosing, so'ngra qaytadan arizani yuboring.");
            return;
        }

        try {
            String text = String.format(
                "🏥 <b>Normed+ — Yangi Bemor Arizasi</b>\n\n" +
                "👤 <b>Ismi:</b> %s\n" +
                "📞 <b>Telefon:</b> %s\n" +
                "🩺 <b>Yo'nalish:</b> %s\n" +
                "💬 <b>Izoh:</b> %s",
                escapeHtml(a.getFullName()),
                escapeHtml(a.getPhone()),
                escapeHtml(a.getSpecialty() != null ? a.getSpecialty() : "—"),
                escapeHtml(a.getMessage() != null && !a.getMessage().isBlank() ? a.getMessage() : "—")
            );
            String encoded = URLEncoder.encode(text, StandardCharsets.UTF_8);
            String url = String.format(
                "https://api.telegram.org/bot%s/sendMessage?chat_id=%s&text=%s&parse_mode=HTML",
                botToken, targetChatId, encoded
            );
            restTemplate.getForObject(java.net.URI.create(url), String.class);
            log.info("Telegram xabarnomasi muvaffaqiyatli yuborildi. Chat ID: {}", targetChatId);
        } catch (Exception e) {
            log.error("Telegram xabarnomasi yuborishda xatolik: {}", e.getMessage());
        }
    }

    private String fetchLatestChatId() {
        try {
            String url = String.format("https://api.telegram.org/bot%s/getUpdates", botToken);
            String response = restTemplate.getForObject(url, String.class);
            if (response != null) {
                JsonNode root = objectMapper.readTree(response);
                JsonNode result = root.path("result");
                if (result.isArray() && result.size() > 0) {
                    // Oxirgi yangilanishni olamiz
                    JsonNode lastUpdate = result.get(result.size() - 1);
                    JsonNode message = lastUpdate.path("message");
                    if (!message.isMissingNode()) {
                        String foundChatId = message.path("chat").path("id").asText();
                        log.info("Dinamik ravishda Telegram chat_id topildi: {}", foundChatId);
                        return foundChatId;
                    }
                }
            }
        } catch (Exception e) {
            log.error("Telegram /getUpdates so'rovida xatolik: {}", e.getMessage());
        }
        return null;
    }

    private String escapeHtml(String text) {
        if (text == null) return "";
        return text.replace("&", "&amp;")
                   .replace("<", "&lt;")
                   .replace(">", "&gt;");
    }
}
