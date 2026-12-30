package com.datashare.backend.integration;

import com.datashare.backend.service.FileService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.HttpStatus;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.server.ResponseStatusException;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class DownloadSecurityIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private FileService fileService;

    @Test
    void downloadShouldReturn403WhenPasswordIsWrong() throws Exception {

        when(fileService.getByDownloadToken("test-token", "mauvais-mot-de-passe"))
                .thenThrow(new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "Mot de passe incorrect"
                ));

        mockMvc.perform(
                get("/api/download/test-token/file")
                        .header(
                                "X-Download-Password",
                                "mauvais-mot-de-passe"
                        )
        )
        .andExpect(status().isForbidden());
    }
}