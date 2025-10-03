package com.relato.backend.model.blocks;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FillInTheBlankBlockData {
    private String text;
    private List<String> answers = new ArrayList<>();
    private String hint;
}
