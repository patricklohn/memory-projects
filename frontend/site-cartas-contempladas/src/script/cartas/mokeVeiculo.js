document.addEventListener("DOMContentLoaded", async function () {
  const nocacheParam = 'nocache';
  const currentTimestamp = new Date().getTime();

  // Variável global para armazenar os dados formatados
  let mockData = [];

  const loadingMessage = document.querySelector("#loading-message");
  loadingMessage.style.display = "block";

  async function fetchJsonWithoutCache(url) {
    const cacheBustedUrl = `${url}?${nocacheParam}=${currentTimestamp}`;
    const response = await fetch(cacheBustedUrl);
    if (!response.ok) {
      throw new Error(`Erro ao carregar JSON: ${response.status}`);
    }
    return await response.json();
  }

  try {
    let dados = await fetchJsonWithoutCache("https://apicoletacartas-patricklohn-patricklohns-projects.vercel.app/api/contemplados");

    // Filtrar dados para mostrar apenas veículos com status "Reservar"
    const filteredData = dados.filter(objeto => objeto.categoria === "Veículo" && objeto.reserva === "Reservar");

    // Ordenar dados por valor do crédito (convertendo de string para float)
    filteredData.sort((a, b) => parseFloat(a.valor_credito.replace(/\./g, '').replace(',', '.')) - parseFloat(b.valor_credito.replace(/\./g, '').replace(',', '.')));

    // Preencher mockData com dados formatados
    mockData = filteredData.map(objeto => {
      return {
        categoria: objeto.categoria,
        id: objeto.id,
        valor_credito: formatarNumero(objeto.valor_credito),
        entrada: formatarNumero(objeto.entrada),
        parcelas: objeto.parcelas + "x " + Math.trunc(objeto.valor_parcela) + ",00",
        // parcelas: objeto.parcelas + "x " + formatarNumero(objeto.valor_parcela),
        administradora: objeto.administradora,
        administradoraLogo: imgBanco(objeto.administradora)
      };
    });

    // Criar container para as cartas
    let mockContainer = document.createElement("div");
    mockContainer.id = "mock-container";

    // Adicionar cartas ao container
    mockData.forEach(function (mock) {
      let mockDiv = document.createElement("div");
      mockDiv.classList.add("mock");

      let table = document.createElement("table");
      table.classList.add("mock-table");

      let headerNames = ["Ct.", "Código", "Crédito", "Entrada", "Parcela", "Administradora"];
      let headerRow = document.createElement("tr");
      headerNames.forEach(function (headerName) {
        let header = document.createElement("th");
        header.textContent = headerName;
        headerRow.appendChild(header);
      });
      table.appendChild(headerRow);

      let row = document.createElement("tr");
      Object.keys(mock).forEach(function (key) {
        let cell = document.createElement("td");

        if (key === "categoria") {
          let icon = document.createElement("i");
          icon.classList.add("fa-solid", "fa-car");
          cell.appendChild(icon);
        } else if (key === "administradoraLogo") {
          let image = document.createElement("img");
          image.src = mock.administradoraLogo;
          image.alt = mock.administradora;
          image.width = 50; // Tamanho padrão para logos
          cell.appendChild(image);
        } else {
          cell.textContent = mock[key];
        }

        row.appendChild(cell);
      });

      addCheckbox(row, mock.id);
      table.appendChild(row);
      mockDiv.appendChild(table);
      mockContainer.appendChild(mockDiv);
    });

    // Adicionar container ao DOM
    let divContempladas = document.querySelector(".contempladas");
    divContempladas.appendChild(mockContainer);

    // Esconder mensagem de carregamento
    loadingMessage.style.display = "none";

    // Inicializar checkboxes e botões
    initializeCheckboxes();
  } catch (error) {
    console.error(error);
  }

  function addCheckbox(row, valor) {
    let cell = document.createElement("td");
    let cellDiv = document.createElement("div");
    let input = document.createElement("input");
    input.type = "checkbox";
    input.name = "dynamicCheckbox";
    input.value = valor;

    cellDiv.appendChild(input);
    cell.appendChild(cellDiv);
    row.appendChild(cell);
  }

  function initializeCheckboxes() {
    let checkboxes = document.getElementsByName("dynamicCheckbox");
    let envioDeCartas = document.getElementById("envioDeCartas");
    let btnEnvio = document.querySelector(".envie");
    let calcularBtn = document.getElementById("CalcularCartas");

    btnEnvio.classList.add("noneEnvie");

    checkboxes.forEach(function (checkbox) {
      checkbox.addEventListener("change", function () {
        let valoresSelecionados = getSelectedValues();
        if (valoresSelecionados.length > 0) {
          btnEnvio.classList.remove("noneEnvie");
          envioDeCartas.target = "_blank";
          envioDeCartas.href = `https://wa.me/5548999733143?text=Oi,%20gostaria%20de%20verificar%20sobre%20essas%20cartas%20contempladas:%20${valoresSelecionados.join(", ")}%20.`;
        } else {
          btnEnvio.classList.add("noneEnvie");
          envioDeCartas.removeAttribute("href");
        }

        verificarCartasSelecionadas();
      });
    });

    calcularBtn.addEventListener("click", mostrarSomaDasCartas);
  }

  function verificarCartasSelecionadas() {
    let checkboxes = document.getElementsByName("dynamicCheckbox");
    let calcularBtn = document.getElementById("CalcularCartas");

    let selecionadas = [];
    checkboxes.forEach(function (checkbox) {
        if (checkbox.checked) {
            let carta = mockData.find(carta => carta.id.toString() === checkbox.value);
            if (carta) {
                selecionadas.push(carta);
            }
        }
    });

    if (selecionadas.length > 1) {
        // Verifica se todas as cartas selecionadas têm a mesma administradora
        let primeiraAdmin = selecionadas[0].administradora;
        let mesmaAdmin = selecionadas.every(carta => carta.administradora === primeiraAdmin);

        if (mesmaAdmin) {
            calcularBtn.style.display = "block";
        } else {
            calcularBtn.style.display = "none";
        }
    } else {
        calcularBtn.style.display = "none";
    }
}

function mostrarSomaDasCartas() {
  let checkboxes = document.getElementsByName("dynamicCheckbox");
  let somaCartasDiv = document.getElementById("somaCartas");
  let somaValueDiv = document.querySelector(".somaValue");
  let codigoCartasDiv = document.querySelector(".codigoCartas");

  let selecionadas = [];
  checkboxes.forEach(function (checkbox) {
    if (checkbox.checked) {
      let carta = mockData.find(carta => carta.id.toString() === checkbox.value);
      if (carta) {
        selecionadas.push(carta);
      }
    }
  });

  if (selecionadas.length < 1) {
    return;
  }

  let totalCredito = 0;
  let totalEntrada = 0;
  let totalParcela = 0;
  let totalParcelas = 0;
  let quantidadeDeCartas = selecionadas.length;

  selecionadas.forEach(function (carta) {
    totalCredito += parseFloat(carta.valor_credito.replace("R$ ", "").replace(/\./g, "").replace(",", "."));
    totalEntrada += parseFloat(carta.entrada.replace("R$ ", "").replace(/\./g, "").replace(",", "."));
    // totalParcela += parseFloat(carta.parcelas.split(" ")[1].replace("R$ ", "").replace(/\./g, "").replace(",", "."));
    totalParcela += parseFloat(carta.parcelas.split(" ")[1].replace("R$ ", "").replace(/\./g, "").replace(",", "."));
    totalParcelas += parseInt(carta.parcelas.split("x")[0]);
  });
 

  let mediaParcelas = (totalParcelas / quantidadeDeCartas).toFixed(2);


  somaValueDiv.innerHTML = `
    <p>Crédito: ${formatarNumero(totalCredito.toFixed(2))}</p>
    <p>Entrada: ${formatarNumero(totalEntrada.toFixed(2))}</p>
    <p>Prazo médio ${Math.ceil(mediaParcelas)}x de ${formatarNumero(totalParcela.toFixed(2))}</p>
  `;
  // formatarNumero(valorMediaParcelas)

  codigoCartasDiv.innerHTML = "<h3>Cartas selecionadas</h3>";
  selecionadas.forEach(function (carta) {
    codigoCartasDiv.innerHTML += `<p>${carta.id} - ${carta.valor_credito} - ${carta.parcelas}</p>`;
  });

  document.body.classList.add("blur-background");
  somaCartasDiv.style.display = "block";

  let somaCartasLink = document.getElementById("somaCartasA");
  somaCartasLink.href = `https://wa.me/5548999733143?text=Oi,%20gostaria%20de%20verificar%20sobre%20as%20cartas%20contempladas%20somadas:%20${selecionadas.map(carta => carta.id).join(", ")}.%20Valor%20total%20${formatarNumero(totalCredito.toFixed(2))}.%20Total%20de%20entrada%20${formatarNumero(totalEntrada.toFixed(2))}.`;
  somaCartasLink.target = "_blank";

  let closeBtn = document.getElementById("closeSoma");
  closeBtn.addEventListener("click", function () {
    somaCartasDiv.style.display = "none";
    document.body.classList.remove("blur-background");
  });
}

  function getSelectedValues() {
    let selectedValues = [];
    let checkboxes = document.getElementsByName("dynamicCheckbox");

    checkboxes.forEach(function (checkbox) {
      if (checkbox.checked) {
        selectedValues.push(checkbox.value);
      }
    });

    return selectedValues;
  }

  function formatarNumero(numero) {
    let partes = numero.toString().split(".");
    let parteInteira = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    let parteDecimal = partes[1] ? "," + partes[1] : "";
    let numeroPronto = `R$ ${parteInteira + parteDecimal}`;
    return numeroPronto;
  }

  function imgBanco(banco) {
    switch (banco) {
      case "HS Consórcios":
        return "../src/img/bancos/hs.svg";
        break
      case "Embracon":
        return "../src/img/bancos/embracon.svg";
        break
      case "CNP":
        return "../src/img/bancos/cnp.svg";
        break
      case "Magalu":
        return "../src/img/bancos/magalu.svg";
        break
      case "Banrisul":
        return "../src/img/bancos/banrisul.svg";
        break
      case "Servopa":
        return "../src/img/bancos/servopa.svg";
        break
      case "Bradesco":
        return "../src/img/bancos/bradesco.svg";
        break
      case "Unifisa":
        return "../src/img/bancos/unifisa.svg";
        break
      case "Rodobens":
        return "../src/img/bancos/rodobens.svg";
        break
      case "Santander":
        return "../src/img/bancos/santander.svg";
        break
      case "Sponchiado":
        return "../src/img/bancos/sponchiado.svg";
        break
      case "RCI":
        return "../src/img/bancos/rci.svg";
        break
      case "SCANIA":
        return "../src/img/bancos/scania.svg";
        break
      case "Zema":
        return "../src/img/bancos/zema.svg";
        break
      default:
        return "";
    }
  }
});