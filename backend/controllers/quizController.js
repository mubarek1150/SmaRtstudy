const questions = [
    {
        id: 1,
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0,
        explanation: "HTML stands for Hyper Text Markup Language."
    },
    {
        id: 2,
        question: "Which language styles web pages?",
        options: ["Python", "CSS", "Java", "SQL"],
        answer: 1,
        explanation: "CSS is used to style web pages."
    },
    {
        id: 3,
        question: "Which environment runs JavaScript on the server?",
        options: ["React", "Node.js", "HTML", "CSS"],
        answer: 1,
        explanation: "Node.js runs JavaScript outside the browser."
    },
    {
        id: 4,
        question: "Which database is used in SmartStudy?",
        options: ["MongoDB", "Photoshop", "PowerPoint", "HTML"],
        answer: 0,
        explanation: "SmartStudy uses MongoDB."
    },
    {
        id: 5,
        question: "Which framework is used for the backend?",
        options: ["Bootstrap", "Express.js", "CSS", "Figma"],
        answer: 1,
        explanation: "Express.js is a Node.js web framework."
    }
];

// GET QUESTIONS
const getQuiz = (req, res) => {
    const publicQuestions = questions.map(q => ({
        id: q.id,
        question: q.question,
        options: q.options
    }));

    res.json(publicQuestions);
};

// SUBMIT ANSWERS
const submitQuiz = (req, res) => {
    const { answers } = req.body;

    if (!Array.isArray(answers)) {
        return res.status(400).json({
            message: "Answers must be an array."
        });
    }

    let score = 0;

    const results = questions.map(question => {
        const submitted = answers.find(
            answer => Number(answer.id) === question.id
        );

        const selected = submitted
            ? Number(submitted.answer)
            : -1;

        const correct = selected === question.answer;

        if (correct) score++;

        return {
            id: question.id,
            correct,
            correctAnswer: question.answer,
            explanation: question.explanation
        };
    });

    res.json({
        score,
        total: questions.length,
        percentage: Math.round(
            (score / questions.length) * 100
        ),
        results
    });
};

module.exports = {
    getQuiz,
    submitQuiz
};