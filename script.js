// SELETORES DE ELEMENTOS
const formulario = document.getElementById('formulario-contato');
const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');
const mensagemInput = document.getElementById('mensagem-input');
const botaoEnviar = document.getElementById('botao-enviar');

// Seletores das mensagens de erro específicas
const erroNome = document.getElementById('erro-nome');
const erroEmail = document.getElementById('erro-email');
const erroMensagem = document.getElementById('erro-mensagem');
const feedbackGeral = document.querySelector('#feedback-geral');

// FUNÇÃO PARA VALIDAÇÃO DE E-MAIL COM REGEX
function validarEmail(email) {
    // Regex simples para verificar formato básico: algo@algo.algo
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexEmail.test(email);
}

emailInput.addEventListener('blur', () => {
    const emailValor = emailInput.value.trim();
    erroEmail.textContent = '';


    if (emailValor === '') {
        erroEmail.textContent = 'O E-mail é obrigatório.';
        emailInput.style.border = '2px solid #dc3545'

    } else if (!validarEmail(emailValor)) {
        erroEmail.textContent = 'Formato de E-mail inválido (ex: nome@dominio.com).';
        emailInput.style.border = '2px solid #dc3545';
    }
    else {
        console.log('Email válido');
        emailInput.style.border = '1px solid #ced4da';
    }
});

// FUNÇÃO PRINCIPAL DE VALIDAÇÃO E ENVIO (ASYNC)
async function validarEEnviar(event) {
    event.preventDefault();

    // Limpeza inicial
    erroNome.textContent = '';
    erroEmail.textContent = '';
    erroMensagem.textContent = '';
    feedbackGeral.textContent = '';
    feedbackGeral.className = '';
    botaoEnviar.disabled = true;

    const nomeValor = nomeInput.value.trim();
    const emailValor = emailInput.value.trim();
    const mensagemValor = mensagemInput.value.trim();

    let formularioValido = true;

    if (nomeValor === '') {
        erroNome.textContent = 'O Nome é obrigatório.';
        formularioValido = false;
        nomeInput.style.border = '2px solid #dc3545';
    } else if (nomeValor.length < 3) {
        erroNome.textContent = 'O nome deve conter 3 ou mais caracteres.';
        formularioValido = false;
        nomeInput.style.border = '2px solid #dc3545';
    }

    if (mensagemValor === '') {
        erroMensagem.textContent = 'A Mensagem é obrigatória.';
        formularioValido = false;
        mensagemInput.style.border = '2px solid #dc3545';
    }

    if (!formularioValido) {
        feedbackGeral.textContent = 'Por favor, corrija os erros antes de enviar.';
        feedbackGeral.className = 'erro';
        botaoEnviar.disabled = false;
        return;
    }

    const formData = new FormData(formulario);

    console.log('Dados enviados com sucesso!');
    const form = Object.fromEntries(formData.entries());
    console.log(JSON.stringify(form))

    try {
        const resposta = await new Promise((resolve, reject) => {
            fetch('processo_contato.php', {
                method: 'POST',
                body: formData
            })
            .then(res => {
                if (!res.ok) {
                    reject(new Error(`Erro no servidor ${res.status}`));
                } else {
                    resolve(res);
                }
            })
            .catch(err => reject(err));
        });

        const resultado = await resposta.json();

        if (resultado.sucesso) {
            feedbackGeral.textContent = resultado.mensagem || 'Mensagem enviada com sucesso!';
            feedbackGeral.className = 'sucesso';
            formulario.reset();
        } else {
            feedbackGeral.textContent = resultado.mensagem || 'Erro ao processar o envio.';
            feedbackGeral.className = 'erro';
        }

    } catch (erro) {
        feedbackGeral.textContent = 'Erro de conexão. Verifique o servidor e tente novamente.';
        feedbackGeral.className = 'erro';
        console.error('Erro na requisição:', erro);
    } finally {
        botaoEnviar.disabled = false;
    }
}

// OUVINTE DE EVENTO (fica fora da função)
formulario.addEventListener('submit', validarEEnviar);
