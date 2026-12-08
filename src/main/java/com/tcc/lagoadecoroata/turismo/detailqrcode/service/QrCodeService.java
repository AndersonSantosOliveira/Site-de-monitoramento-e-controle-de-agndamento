package com.tcc.lagoadecoroata.turismo.detailqrcode.service;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.EncodeHintType;
import com.google.zxing.WriterException;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import com.google.zxing.qrcode.decoder.ErrorCorrectionLevel;
import com.tcc.lagoadecoroata.turismo.detailqrcode.dto.QrCodeResponseDto;
import org.springframework.stereotype.Service;

import javax.imageio.ImageIO;
import java.awt.Color;
import java.awt.Graphics2D;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.EnumMap;
import java.util.Map;

@Service
public class QrCodeService {

    // Cada quadradinho do QR vira um bloco de 10x10 pixels. Como a escala é sempre um número
    // inteiro, as bordas ficam nítidas e a margem fica exatamente do tamanho pedido.
    private static final int PIXELS_POR_MODULO = 10;

    // Margem branca em volta do QR, em módulos. O mínimo da norma é 4, mas 2 funciona bem
    // em câmeras e celulares e evita o quadro branco grande. Se algum leitor falhar, suba para 3.
    private static final int MARGEM_EM_MODULOS = 2;

    public QrCodeResponseDto gerarQrCode(String codigoReserva) {
        try {
            Map<EncodeHintType, Object> dicas = new EnumMap<>(EncodeHintType.class);
            dicas.put(EncodeHintType.MARGIN, MARGEM_EM_MODULOS);
            dicas.put(EncodeHintType.ERROR_CORRECTION, ErrorCorrectionLevel.M);
            dicas.put(EncodeHintType.CHARACTER_SET, "UTF-8");

            // Largura e altura 0: a matriz sai no tamanho natural (módulos + margem).
            BitMatrix matriz = new QRCodeWriter()
                    .encode(codigoReserva, BarcodeFormat.QR_CODE, 0, 0, dicas);

            BufferedImage imagem = desenhar(matriz);

            ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
            ImageIO.write(imagem, "PNG", outputStream);

            byte[] qrCode = outputStream.toByteArray();
            return new QrCodeResponseDto(codigoReserva, qrCode);
        } catch (WriterException | IOException e) {
            throw new RuntimeException("Erro ao gerar QR Code.", e);
        }
    }

    private BufferedImage desenhar(BitMatrix matriz) {
        int largura = matriz.getWidth() * PIXELS_POR_MODULO;
        int altura = matriz.getHeight() * PIXELS_POR_MODULO;

        BufferedImage imagem = new BufferedImage(largura, altura, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = imagem.createGraphics();
        try {
            g.setColor(Color.WHITE);
            g.fillRect(0, 0, largura, altura);
            g.setColor(Color.BLACK);
            for (int y = 0; y < matriz.getHeight(); y++) {
                for (int x = 0; x < matriz.getWidth(); x++) {
                    if (matriz.get(x, y)) {
                        g.fillRect(x * PIXELS_POR_MODULO, y * PIXELS_POR_MODULO,
                                PIXELS_POR_MODULO, PIXELS_POR_MODULO);
                    }
                }
            }
        } finally {
            g.dispose();
        }
        return imagem;
    }
}