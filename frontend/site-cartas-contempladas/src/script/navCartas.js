var dropdownToggle = document.querySelector('.dropdown-toggle');
var subMenu = dropdownToggle.nextElementSibling;

// Adicionar evento de clique ao botão
dropdownToggle.addEventListener('click', function (e) {
    e.preventDefault();
    subMenu.classList.toggle('open');
});

// Adicionar evento de clique ao documento
document.addEventListener('click', function (e) {
    var target = e.target;

    // Verificar se o clique ocorreu fora do menu
    if (!target.closest('.subitem')) {
        subMenu.classList.remove('open');
    }
});