const quizContainer = document.getElementById("quizContainer");
const submitQuiz = document.getElementById("submitQuiz");
const quizResult = document.getElementById("quizResult");

let quizQuestions = [];

async function loadQuiz() {
    if (!quizContainer) return;

    try {
        quizQuestions = await apiRequest("/quizzes");

        quizContainer.replaceChildren();

        quizQuestions.forEach(question => {
            const section = document.createElement("div");
            section.className = "quiz-question";

            const title = document.createElement("h3");
            title.textContent = question.question;
            section.append(title);

            question.options.forEach((option, index) => {
                const label = document.createElement("label");
                const radio = document.createElement("input");

                radio.type = "radio";
                radio.name = `question-${question.id}`;
                radio.value = index;

                label.append(radio, document.createTextNode(option));
                section.append(label);
            });

            quizContainer.append(section);
        });

    } catch (error) {
        quizContainer.textContent = error.message;
    }
}

if (submitQuiz) {
    submitQuiz.addEventListener("click", async () => {
        const answers = quizQuestions.map(question => {
            const selected = document.querySelector(
                `input[name="question-${question.id}"]:checked`
            );

            return {
                id: question.id,
                answer: selected ? Number(selected.value) : -1
            };
        });

        try {
            const data = await apiRequest("/quizzes/submit", {
                method: "POST",
                body: JSON.stringify({ answers })
            });

            quizResult.replaceChildren();

            const score = document.createElement("h3");
            score.textContent =
                `Your score: ${data.score}/${data.total} (${data.percentage}%)`;

            quizResult.append(score);

            data.results.forEach(result => {
                const explanation = document.createElement("p");

                explanation.textContent =
                    `Question ${result.id}: ${
                        result.correct ? "Correct" : "Incorrect"
                    }. ${result.explanation}`;

                quizResult.append(explanation);
            });

            submitQuiz.disabled = true;

        } catch (error) {
            quizResult.textContent = error.message;
        }
    });

    loadQuiz();
}