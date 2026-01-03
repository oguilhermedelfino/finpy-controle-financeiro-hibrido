<?php
header('Content-Type: application/json');
require_once 'conexao.php';

$metodo = $_SERVER['REQUEST_METHOD'];

if ($metodo === 'GET') {
    $mes = $_GET['mes'] ?? date('m');
    $ano = $_GET['ano'] ?? date('Y');

    try {
        $sql = "SELECT * FROM movimentacoes 
                WHERE EXTRACT(MONTH FROM data_movimentacao) = :mes 
                AND EXTRACT(YEAR FROM data_movimentacao) = :ano 
                ORDER BY data_movimentacao DESC, id DESC";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([':mes' => $mes, ':ano' => $ano]);
        $lista = $stmt->fetchAll();

        $sqlSaldo = "SELECT 
            SUM(CASE WHEN tipo = 'receita' THEN valor ELSE 0 END) as entradas,
            SUM(CASE WHEN tipo = 'despesa' AND pago = TRUE THEN valor ELSE 0 END) as saidas,
            SUM(CASE WHEN tipo = 'despesa' AND pago = FALSE THEN valor ELSE 0 END) as pendente
            FROM movimentacoes
            WHERE EXTRACT(MONTH FROM data_movimentacao) = :mes 
            AND EXTRACT(YEAR FROM data_movimentacao) = :ano";
            
        $stmtSaldo = $pdo->prepare($sqlSaldo);
        $stmtSaldo->execute([':mes' => $mes, ':ano' => $ano]);
        $totais = $stmtSaldo->fetch();

        $entradas = $totais['entradas'] ?? 0;
        $saidas = $totais['saidas'] ?? 0;
        $saldo = $entradas - $saidas;

        echo json_encode([
            'dados' => $lista,
            'resumo' => [
                'saldo' => $saldo,
                'entradas' => $entradas,
                'saidas' => $saidas,
                'pendente' => $totais['pendente'] ?? 0
            ]
        ]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['erro' => $e->getMessage()]);
    }
}

if ($metodo === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);

    if (isset($_GET['acao']) && $_GET['acao'] === 'mudar_status') {
        $pdo->prepare("UPDATE movimentacoes SET pago = NOT pago WHERE id = ?")->execute([$input['id']]);
        echo json_encode(['ok' => true]);
        exit;
    }

    if (isset($_GET['acao']) && $_GET['acao'] === 'excluir') {
        $pdo->prepare("DELETE FROM movimentacoes WHERE id = ?")->execute([$input['id']]);
        echo json_encode(['ok' => true]);
        exit;
    }

    try {
        $sql = "INSERT INTO movimentacoes (descricao, valor, tipo, classificacao, pago, categoria, data_movimentacao) 
                VALUES (:descricao, :valor, :tipo, :classificacao, :pago, :categoria, :data)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            ':descricao' => $input['descricao'],
            ':valor' => $input['valor'],
            ':tipo' => $input['tipo'],
            ':classificacao' => $input['classificacao'],
            ':pago' => $input['pago'] ? 'true' : 'false',
            ':categoria' => $input['categoria'],
            ':data' => $input['data']
        ]);
        echo json_encode(['ok' => true]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['erro' => $e->getMessage()]);
    }
}
?>