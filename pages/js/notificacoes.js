async function carregarNotificacoes() {

    const lista = document.getElementById("listaNotificacoes");

    // ID do usuario para teste
    const idUsuario = localStorage.getItem('id_usuario');

    try {

        const response = await axios.get(
            `http://127.0.0.1:3000/notificacoes/${idUsuario}`
        );

        const notificacoes = response.data;

        lista.innerHTML = "";

        if (notificacoes.length === 0) {
            lista.innerHTML = "<p>Você não possui notificações.</p>";
            return;
        }

        notificacoes.forEach(notificacao => {

            const elemento = document.createElement("div");

            elemento.classList.add("notificacao");

            elemento.innerHTML = `
                <h3>${notificacao.titulo}</h3>

                <p>${notificacao.mensagem}</p>

                <small>
                    Tipo: ${notificacao.tipo_notificacao}
                </small>

                <br>

                <small>
                    Canal: ${notificacao.canal || "Não informado"}
                </small>

                <br>

                <small class="status">
                    Status: ${notificacao.status}
                </small>

                <br>

                <small>
                    Data: ${new Date(notificacao.data_envio).toLocaleString("pt-BR")}
                </small>
            `;

            lista.appendChild(elemento);

        });

    } catch (error) {

        console.error("Erro ao buscar notificações:", error);

        lista.innerHTML =
            "<p>Não foi possível carregar as notificações.</p>";

    }
}

// Carregar notificações ao abrir a página
document.addEventListener("DOMContentLoaded", carregarNotificacoes);
