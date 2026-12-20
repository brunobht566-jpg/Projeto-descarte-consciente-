const quiz = document.getElementById("quiz");

quiz.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(quiz);
    const pontos = ["q1", "q2", "q3"].reduce(
        (total, pergunta) => total + Number(formData.get(pergunta)),
        0
    );
    const mensagens = [
        "📚 Nenhuma resposta correta. Leia as orientações e tente novamente.",
        "📚 Você acertou 1 de 3. Revise as orientações.",
        "👍 Muito bem! Você acertou 2 de 3.",
        "✅ Excelente! Você acertou 3 de 3."
    ];

    document.getElementById("resultado").textContent = mensagens[pontos];
});
