package com.cognizant.accountservice;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@SpringBootApplication
@RestController
public class AccountServiceApplication {
    public static void main(String[] args) { SpringApplication.run(AccountServiceApplication.class, args); }
    @GetMapping("/accounts/{number}") public Map<String, Object> find(@PathVariable String number) { return Map.of("number", number, "type", "savings", "balance", 234343); }
}
