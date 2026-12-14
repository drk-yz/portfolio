// botão

const botaoTema = document.querySelector("#tema");
const iconeTema = document.querySelector("#tema-icon");

botaoTema.addEventListener("click", function(){
    document.body.classList.toggle("escuro");

    if(document.body.classList.contains("escuro")){
        iconeTema.src = "assets/icons/sun.svg";
        botaoTema.setAttribute("aria-label", "Ativar modo claro");
        localStorage.setItem("tema", "escuro");
    }else{
        iconeTema.src = "assets/icons/moon.svg";
        botaoTema.setAttribute("aria-label", "Ativar modo escuro");
        localStorage.setItem("tema", "claro");
    }
});

// n reinicia quando atualiza

const temaSalvo = localStorage.getItem("tema");

if(temaSalvo === "escuro"){
    document.body.classList.add("escuro");
    iconeTema.src = "assets/icons/sun.svg";
    botaoTema.setAttribute("aria-label", "Ativar modo claro");
}

// o link do menu fica ativo quando clicado

const linksMenu = document.querySelectorAll(".link-menu");

linksMenu.forEach(function(link){
    link.addEventListener("click", function(){
        linksMenu.forEach(function(item){
            item.classList.remove("ativo");
        });

        link.classList.add("ativo");
    });
});
