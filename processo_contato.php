<?php
// Configura o cabeçalho para indicar que a resposta é JSON
header('Content-Type: application/json');
// Define a URL base para o seu projeto (ajuste se necessário em produção)
// Para testes locais, pode ser importante lidar com CORS se o frontend estiver em uma porta diferente.
// header('Access-Control-Allow-Origin: *'); 


// 1. Verifica se a requisição é do tipo POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); // Method Not Allowed
    echo json_encode(['sucesso' => false, 'mensagem' => 'Método não permitido.']);
    exit;
}

// 2. Recebe e sanitiza os dados
$nome = isset($_POST['nome']) ? trim(htmlspecialchars($_POST['nome'])) : '';
$email = isset($_POST['email']) ? trim(htmlspecialchars($_POST['email'])) : '';
$mensagem = isset($_POST['mensagem']) ? trim(htmlspecialchars($_POST['mensagem'])) : '';

// 3. Revalidação Backend (Segurança!)
if (empty($nome) || empty($email) || empty($mensagem)) {
    http_response_code(400); // Bad Request (erro de dados do cliente)
    echo json_encode(['sucesso' => false, 'mensagem' => 'Todos os campos são obrigatórios (Validação PHP).']);
    exit;
}


if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400); // Bad Request
    echo json_encode(['sucesso' => false, 'mensagem' => 'O formato do E-mail é inválido (Validação PHP).']);
    exit;
}

// --- PONTO DE INTEGRAÇÃO REAL ---
// 4. Processamento dos Dados (Simulação)

$processamento_ok = true; 

if ($processamento_ok) {
    // Ações reais aqui: 
    // - Enviar email usando a função mail() ou PHPMailer
    // - Salvar no banco de dados (ex: MySQL com PDO)
    
    // SIMULAÇÃO: logar no servidor
    // file_put_contents('contatos.txt', "Nome: $nome, Email: $email, Msg: $mensagem\n", FILE_APPEND);
    
    // Retorna sucesso
    http_response_code(200); // OK
    echo json_encode([
        'sucesso' => true, 
        'mensagem' => 'Mensagem enviada com sucesso! Um de nossos atendentes entrará em contato.'
    ]);
} else {
    // Retorna erro interno, se a tentativa de salvar/enviar falhar
    http_response_code(500); // Internal Server Error
    echo json_encode(['sucesso' => false, 'mensagem' => 'Erro interno ao salvar. Tente novamente mais tarde.']);
}
?>