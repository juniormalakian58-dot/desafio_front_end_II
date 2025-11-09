function validar(nome, sobrenome, email, idade) {
    const emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if (nome.length < 3 || nome.length > 50) return "Nome deve ter entre 3 e 50 caracteres.";
    if (sobrenome.length < 3 || sobrenome.length > 50) return "Sobrenome deve ter entre 3 e 50 caracteres.";
    if (!emailRegex.test(email)) return "Email inválido.";
    if (isNaN(idade) || idade <= 0 || idade >= 120) return "Idade inválida.";

    return "";
}

if (window.location.pathname.includes("form.html")) {
    document.getElementById("form").addEventListener("submit", function (e) {
        e.preventDefault();

        let nome = document.getElementById("nome").value.trim();
        let sobrenome = document.getElementById("sobrenome").value.trim();
        let email = document.getElementById("email").value.trim();
        let idade = document.getElementById("idade").value.trim();

        let erro = validar(nome, sobrenome, email, idade);

        if (erro !== "") {
            document.getElementById("erro").innerText = erro;
            return;
        }

        let dados = new URLSearchParams();
        dados.append("nome", nome);
        dados.append("sobrenome", sobrenome);
        dados.append("email", email);
        dados.append("idade", idade);

        window.location.href = "confirmation.html?" + dados.toString();
    });
}

if (window.location.pathname.includes("confirmation.html")) {
    const params = new URLSearchParams(window.location.search);

    const nome = params.get("nome");
    const sobrenome = params.get("sobrenome");
    const email = params.get("email");
    const idade = params.get("idade");

    document.getElementById("conf-nome").innerText = nome;
    document.getElementById("conf-sobrenome").innerText = sobrenome;
    document.getElementById("conf-email").innerText = email;
    document.getElementById("conf-idade").innerText = idade;

    document.getElementById("btn-voltar").addEventListener("click", () => {
        window.location.href = "form.html";
    });

    document.getElementById("btn-confirmar").addEventListener("click", () => {
        const data = {
            nome: nome,
            sobrenome: sobrenome,
            email: email,
            idade: Number(idade)
        };

        fetch("data.json", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }).finally(() => {
            window.location.href = "index.html";
        });
    });
}
