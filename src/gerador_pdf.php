<?php
$caminhoScript = realpath(__DIR__ . '/../scripts/gerador_relatorio.py');

if (!$caminhoScript || !file_exists($caminhoScript)) {
    http_response_code(500);
    die("Erro: O script Python não foi encontrado em: " . __DIR__ . '/../scripts/gerador_relatorio.py');
}

$comando = "python " . escapeshellarg($caminhoScript) . " 2>&1";

$saida = shell_exec($comando);

$linhas = explode("\n", trim($saida));
$caminhoArquivoPDF = trim(end($linhas));

if (strpos($caminhoArquivoPDF, '.pdf') !== false && file_exists($caminhoArquivoPDF)) {

    header('Content-Description: File Transfer');
    header('Content-Type: application/pdf');
    header('Content-Disposition: attachment; filename="relatorio_financeiro.pdf"'); 
    header('Expires: 0');
    header('Cache-Control: must-revalidate');
    header('Pragma: public');
    header('Content-Length: ' . filesize($caminhoArquivoPDF));
    
    ob_clean();
    flush();
    readfile($caminhoArquivoPDF);
    unlink($caminhoArquivoPDF);
    
    exit;
} else {
    http_response_code(500);
    echo "<h1>Erro ao gerar PDF</h1>";
    echo "<p>Comando executado: $comando</p>";
    echo "<h3>Saída Completa do Python:</h3>";
    echo "<pre>" . htmlspecialchars($saida) . "</pre>";
    echo "<h3>Caminho tentado:</h3>";
    echo "<pre>" . htmlspecialchars($caminhoArquivoPDF) . "</pre>";
}
?>