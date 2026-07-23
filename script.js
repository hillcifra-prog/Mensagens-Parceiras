const caixaMensagem = document.getElementById("message");
const botaoCriptografar = document.getElementById("btn-crypt");
const botaoDescriptografar = document.getElementById("btn-decrypt");
const caixaResultado = document.getElementById("text-result");
const imagemQrCode = document.getElementById("qr-code");
const tabelaCaracteres = " 1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZÁÀÃÂÉÈÊÍÌÓÒÕÔÚÙÇabcdefghijklmnopqrstuvwxyzáàãâéèêóòõôúùç,.!?:;'@#$%&=+<>()[]{}°ª";
const numeroCaracteres = 117;
botaoDescriptografar.addEventListener("click", function(){

    let texto = caixaMensagem.value.toUpperCase();
    
    while (texto.length % 4 !== 0){
        texto += " ";
    }

    let mensagemFinal = "";

    for (let i = 0; i < texto.length; i = i + 4) {
        let bloco = texto.slice(i, i+ 4);
        let num1 = tabelaCaracteres.indexOf(bloco[0]);
        let num2 = tabelaCaracteres.indexOf(bloco[1]);
        let num3 = tabelaCaracteres.indexOf(bloco[2]);
        let num4 = tabelaCaracteres.indexOf(bloco[3]);

        let numdescrypt1 = (-211 * num1) + (-2 * num2) + (-105 * num3) + (326 * num4);
        let numdescrypt2 = (141 * num1) + num2 + (70 * num3) + (-218 * num4);
        let numdescrypt3 = (2 * num1) + num3 + (-3 * num4);
        let numdescrypt4 = (-300 * num1) + (-2 * num2) + (-149 * num3) + (464 * num4);

        let numFinal1 = ((numdescrypt1 % numeroCaracteres) + numeroCaracteres) % numeroCaracteres;
        let numFinal2 = ((numdescrypt2 % numeroCaracteres) + numeroCaracteres) % numeroCaracteres;
        let numFinal3 = ((numdescrypt3 % numeroCaracteres) + numeroCaracteres) % numeroCaracteres;
        let numFinal4 = ((numdescrypt4 % numeroCaracteres) + numeroCaracteres) % numeroCaracteres;

        mensagemFinal += tabelaCaracteres[numFinal1];
        mensagemFinal += tabelaCaracteres[numFinal2];
        mensagemFinal += tabelaCaracteres[numFinal3];
        mensagemFinal += tabelaCaracteres[numFinal4];
    }

    caixaResultado.innerText = mensagemFinal;

    let linkQRCode = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=";
    linkQRCode += encodeURIComponent(mensagemFinal);

    imagemQrCode.src = linkQRCode;
});

botaoCriptografar.addEventListener("click", function(){

    let texto = caixaMensagem.value.toUpperCase();
    
    while (texto.length % 4 !== 0){
        texto += " ";
    }

    let mensagemFinal = "";

    for (let i = 0; i < texto.length; i = i + 4) {
        let bloco = texto.slice(i, i+ 4);
        let num1 = tabelaCaracteres.indexOf(bloco[0]);
        let num2 = tabelaCaracteres.indexOf(bloco[1]);
        let num3 = tabelaCaracteres.indexOf(bloco[2]);
        let num4 = tabelaCaracteres.indexOf(bloco[3]);

        let numcrypt1 = num1 + (12 * num2) + (10 * num3) + (5 * num4);
        let numcrypt2 = (-1 * num1) + (5 * num2) + (-8 * num3) + (3 * num4);
        let numcrypt3 = (-2 * num1) + (-18 * num2) + (8 * num3) + (-7 * num4);
        let numcrypt4 = (2 * num2) + (9 * num3) + num4;

        let numFinal1 = ((numcrypt1 % numeroCaracteres) + numeroCaracteres) % numeroCaracteres;
        let numFinal2 = ((numcrypt2 % numeroCaracteres) + numeroCaracteres) % numeroCaracteres;
        let numFinal3 = ((numcrypt3 % numeroCaracteres) + numeroCaracteres) % numeroCaracteres;
        let numFinal4 = ((numcrypt4 % numeroCaracteres) + numeroCaracteres) % numeroCaracteres;

        mensagemFinal += tabelaCaracteres[numFinal1];
        mensagemFinal += tabelaCaracteres[numFinal2];
        mensagemFinal += tabelaCaracteres[numFinal3];
        mensagemFinal += tabelaCaracteres[numFinal4];
    }

    caixaResultado.innerText = mensagemFinal;

    let linkQRCode = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=";
    linkQRCode += encodeURIComponent(mensagemFinal);

    imagemQrCode.src = linkQRCode;
});
