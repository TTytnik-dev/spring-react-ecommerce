package com.myshop;
import org.junit.jupiter.api.Test;
import com.myshop.controllers.ProductController;
import com.myshop.model.Product;
import com.myshop.repository.ProductRepository;
import com.myshop.service.OrderService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import java.util.Arrays;

import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ProductController.class)
public class ProductControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ProductRepository productRepository;

    @Test
    @WithMockUser
    void getAllProducts_ShouldReturnJsonArray() throws Exception {
        Product p1 = new Product();
        p1.setName("Taser");
        p1.setPrice(100.0);

        Product p2 = new Product();
        p2.setName("Spray");
        p2.setPrice(20.0);

        given(productRepository.findAll()).willReturn(Arrays.asList(p1, p2));

        mockMvc.perform(get("/api/products")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].name").value("Taser"));
    }
}