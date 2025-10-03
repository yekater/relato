package com.relato.backend.model.blocks;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ImageBlockData {
    private String imageUrl;
    private String caption;
    private String width;
}
