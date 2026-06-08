JavaScript


// Aguarda o carregamento do DOM
document.addEventListener('DOMContentLoaded', () => {
    
    const botaoDownload = document.getElementById('btn-download');

    // Adiciona evento de clique ao botão
    botaoDownload.addEventListener('click', () => {
        alert('Obrigado pelo interesse! O download do VS Code iniciaria aqui.');
        // Para redirecionar de verdade, você usaria:
        // window.location.href = "https://code.visualstudio.com/";
    });

});