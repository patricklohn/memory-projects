// Mail Contato

contatoMailJS = () => {

    const nameCliente = document.querySelector("#name");
    const phoneCliente = document.querySelector("#phone");
    const moneyCliente = document.querySelector("#money");
    const emailCliente = document.querySelector("#email");
    const textCliente = document.querySelector("#sonho");
    
    const dadosEmail = `
    <div style="background-color: #fefefe; padding: 2rem;">
    <h1 style="color: black;">Dados do cliente</h1>
    <p style="color: black; font-size: 15px; border-bottom: solid black 1px; width: 500px;">Nome do clinte: <span style="font-weight: 800;">${nameCliente.value}</span></p>
    <p style="color: black; font-size: 15px; border-bottom: solid black 1px; width: 500px;">Número do cliente: <span style="font-weight: 800;">${phoneCliente.value}</span></p>
    <p style="color: black; font-size: 15px; border-bottom: solid black 1px; width: 500px;">E-mail do cliente: <span style="font-weight: 800;">${emailCliente.value}</span></p>
    <p style="color: black; font-size: 15px; border-bottom: solid black 1px; width: 500px;">Valor desejado: <span style="font-weight: 800;">${moneyCliente.value}</span></p>
    <p style="color: black; font-size: 15px;">Um pouco mais sobre o pedido:
    <span style="color: black; font-size: 20px; font-weight:500;">${textCliente.value}</span>
    </div>
    `
    
    Email.send({
        SecureToken : "a4cdd6bd-a6f2-4ce0-b052-ab76e1bb3ad8",
        To : 'envio@investimentosbc.com.br',
        From : "envio@investimentosbc.com.br",
        Subject : "Dados do Cliente - Contato",
        Body : dadosEmail
    }).then(
      message => {
        if(message=="OK"){
            swal("Enviado", "Muito obrigado pelo contato!", "success");
        }else{
            swal("Algo deu errado!!", "Aguarde alguns minutos e tente novamente", "error");
        }
      }
    );
}

// Mail Parceiro

parceiroMailJS = () => {

    const nameCliente = document.querySelector("#name");
    const phoneCliente = document.querySelector("#phone");
    const emailCliente = document.querySelector("#email");
    const textCliente = document.querySelector("#sonho");
    
    const dadosEmail = `
    <div style="background-color: #fefefe; padding: 2rem;">
    <h1>Dados do futuro parceiro</h1>
    <p style="color: black; font-size: 15px; border-bottom: solid black 1px; width: 500px;">Nome do clinte: <span style="font-weight: 800;">${nameCliente.value}</span></p>
    <p style="color: black; font-size: 15px; border-bottom: solid black 1px; width: 500px;">Número do cliente: <span style="font-weight: 800;">${phoneCliente.value}</span></p>
    <p style="color: black; font-size: 15px; border-bottom: solid black 1px; width: 500px;">E-mail do cliente: <span style="font-weight: 800;">${emailCliente.value}</span></p>
    <p style="color: black; font-size: 15px;">Um pouco mais sobre o pedido:
    <span style="color: black; font-size: 20px; font-weight:500;">${textCliente.value}</span>
    </div>
    `
    
    Email.send({
        SecureToken : "a4cdd6bd-a6f2-4ce0-b052-ab76e1bb3ad8",
        To : 'envio@investimentosbc.com.br',
        From : "envio@investimentosbc.com.br",
        Subject : "Dados do Parceiro - Seja Parceiro",
        Body : dadosEmail
    }).then(
      message => {
        if(message=="OK"){
            swal("Enviado", "Muito obrigado pelo contato!", "success");
        }else{
            swal("Algo deu errado!!", "Aguarde alguns minutos e tente novamente", "error");
        }
      }
    );
}
    