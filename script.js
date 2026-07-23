const caixaMensagem = document.getElementById("message");
const botaoCriptografar = document.getElementById("btn-crypt");
const botaoDescriptografar = document.getElementById("btn-decrypt");
const caixaResultado = document.getElementById("text-result");
const imagemQrCode = document.getElementById("qr-code");
const tabelaCaracteres = " 1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZÁÀÃÂÉÈÊÍÌÓÒÕÔÚÙÇabcdefghijklmnopqrstuvwxyzáàãâéèêíìóòõôúùç,.!?:;'@#$%&=+<>()[]{}°ª";
const numeroCaracteres = tabelaCaracteres.length;

function mod(n, m) {
    return ((n % m) + m) % m;
}

botaoCriptografar.addEventListener("click", function(){
    let texto = caixaMensagem.value;
    
    while (texto.length % 4 !== 0){
        texto += " ";
    }

    let mensagemFinal = "";

    for (let i = 0; i < texto.length; i += 4) {
        let bloco = texto.slice(i, i + 4);
        
        let num1 = Math.max(0, tabelaCaracteres.indexOf(bloco[0]));
        let num2 = Math.max(0, tabelaCaracteres.indexOf(bloco[1]));
        let num3 = Math.max(0, tabelaCaracteres.indexOf(bloco[2]));
        let num4 = Math.max(0, tabelaCaracteres.indexOf(bloco[3]));

        let numcrypt1 = num1 + (12 * num2) + (10 * num3) + (5 * num4);
        let numcrypt2 = (-1 * num1) + (5 * num2) + (-8 * num3) + (3 * num4);
        let numcrypt3 = (-2 * num1) + (-18 * num2) + (8 * num3) + (-7 * num4);
        let numcrypt4 = (2 * num2) + (9 * num3) + num4;

        mensagemFinal += tabelaCaracteres[mod(numcrypt1, numeroCaracteres)];
        mensagemFinal += tabelaCaracteres[mod(numcrypt2, numeroCaracteres)];
        mensagemFinal += tabelaCaracteres[mod(numcrypt3, numeroCaracteres)];
        mensagemFinal += tabelaCaracteres[mod(numcrypt4, numeroCaracteres)];
    }

    caixaResultado.innerText = mensagemFinal;
    imagemQrCode.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + encodeURIComponent(mensagemFinal);
});

botaoDescriptografar.addEventListener("click", function(){
    let texto = caixaMensagem.value;
    
    while (texto.length % 4 !== 0){
        texto += " ";
    }

    let mensagemFinal = "";

    for (let i = 0; i < texto.length; i += 4) {
        let bloco = texto.slice(i, i + 4);
        
        let num1 = Math.max(0, tabelaCaracteres.indexOf(bloco[0]));
        let num2 = Math.max(0, tabelaCaracteres.indexOf(bloco[1]));
        let num3 = Math.max(0, tabelaCaracteres.indexOf(bloco[2]));
        let num4 = Math.max(0, tabelaCaracteres.indexOf(bloco[3]));
        
        let numdescrypt1 = (-211 * num1) + (-2 * num2) + (-105 * num3) + (326 * num4);
        let numdescrypt2 = (141 * num1) + num2 + (70 * num3) + (-218 * num4);
        let numdescrypt3 = (2 * num1) + num3 + (-3 * num4);
        let numdescrypt4 = (-300 * num1) + (-2 * num2) + (-149 * num3) + (464 * num4);

        mensagemFinal += tabelaCaracteres[mod(numdescrypt1, numeroCaracteres)];
        mensagemFinal += tabelaCaracteres[mod(numdescrypt2, numeroCaracteres)];
        mensagemFinal += tabelaCaracteres[mod(numdescrypt3, numeroCaracteres)];
        mensagemFinal += tabelaCaracteres[mod(numdescrypt4, numeroCaracteres)];
    }

    caixaResultado.innerText = mensagemFinal;
    imagemQrCode.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + encodeURIComponent(mensagemFinal);
});
