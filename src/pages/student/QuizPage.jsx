import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Clock, ChevronRight, ChevronLeft, CheckCircle } from "lucide-react";
import { useAppStore } from "../../hooks/useAppStore";

const QuizPage = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { data, submitQuiz, addXP } = useAppStore();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // If no quizId in URL, fallback to the first quiz for demo purposes
  const quiz = data.quizzes.find(q => q.id === (quizId || "q1"));
  
  if (!quiz) return <div style={{ padding: "var(--space-xxl)" }}>Kuis tidak ditemukan.</div>;

  const handleSelect = (idx) => {
    setAnswers({ ...answers, [currentQuestion]: idx });
  };

  const handleSubmit = () => {
    let calculatedScore = 0;
    quiz.questions.forEach((q, idx) => {
      if (answers[idx] === q.correct) {
        calculatedScore += 1;
      }
    });
    const finalScore = Math.round((calculatedScore / quiz.questions.length) * 100);
    setScore(finalScore);
    
    // Get logged in user or default to budi
    const studentId = data.users.find(u => u.role === (localStorage.getItem("role") || "student"))?.id || "u1";
    submitQuiz(quiz.id, finalScore, studentId);
    addXP(studentId, Math.round(finalScore / 2), `Kuis Selesai: ${quiz.title}`);
    
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="tool-panel flex-col gap-lg" style={{ padding: "var(--space-xl)", alignItems: "center", textAlign: "center" }}>
        <CheckCircle size={64} color="var(--semantic-success)" />
        <div className="flex-col gap-xs">
          <h2 style={{ margin: 0 }}>Kuis Selesai!</h2>
          <p style={{ margin: 0, fontSize: "18px", color: "var(--ink-secondary)" }}>
            Skor Anda: <strong style={{ color: "var(--ink)", fontSize: "24px" }}>{Math.round(score)}%</strong>
          </p>
          <div className="caption mt-sm" style={{ color: "var(--block-lime)", fontWeight: 700 }}>
            + {Math.round(score / 2)} XP Diperoleh
          </div>
        </div>
        <button className="btn-secondary mt-md" onClick={() => navigate(-1)}>Kembali ke Kelas</button>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];

  return (
    <div className="flex-col gap-xl" style={{ maxWidth: "1000px", margin: "0 auto" }}>
      <div className="flex justify-between items-center pb-md" style={{ borderBottom: "1px solid var(--hairline)" }}>
        <h2 style={{ margin: 0 }}>{quiz.title}</h2>
        <div className="flex items-center gap-sm" style={{ color: "var(--accent-magenta)", fontWeight: 700 }}>
          <Clock size={24} /> {quiz.duration}:00
        </div>
      </div>

      <div className="flex gap-xl" style={{ flexWrap: "wrap", alignItems: "flex-start" }}>
        {/* Main Quiz Area */}
        <div className="tool-panel flex-col gap-lg" style={{ flex: 3, minWidth: "350px" }}>
          <div className="eyebrow" style={{ color: "gray" }}>PERTANYAAN {currentQuestion + 1} DARI {quiz.questions.length}</div>
          <h3 style={{ margin: 0 }}>{question.text}</h3>
          
          <div className="flex-col gap-sm mt-md">
            {question.options.map((opt, idx) => (
              <label key={idx} className="flex items-center gap-md" style={{ padding: "var(--space-md)", border: "1px solid", borderRadius: "var(--radius-md)", cursor: "pointer", backgroundColor: answers[currentQuestion] === idx ? "var(--surface-soft)" : "transparent", borderColor: answers[currentQuestion] === idx ? "var(--primary)" : "var(--hairline)" }}>
                <input type="radio" name={`q-${currentQuestion}`} checked={answers[currentQuestion] === idx} onChange={() => handleSelect(idx)} style={{ width: "20px", height: "20px", accentColor: "var(--primary)" }} />
                <span style={{ fontSize: "18px" }}>{opt}</span>
              </label>
            ))}
          </div>

          <div className="flex justify-between mt-xl">
            <button className="btn-secondary flex items-center gap-xs" disabled={currentQuestion === 0} onClick={() => setCurrentQuestion(curr => curr - 1)}>
              <ChevronLeft size={20} /> Sebelumnya
            </button>
            {currentQuestion < quiz.questions.length - 1 ? (
              <button className="btn-primary flex items-center gap-xs" onClick={() => setCurrentQuestion(curr => curr + 1)}>
                Selanjutnya <ChevronRight size={20} />
              </button>
            ) : (
              <button className="btn-primary" style={{ backgroundColor: "var(--semantic-success)", color: "var(--canvas)" }} onClick={handleSubmit}>
                Kumpulkan Kuis
              </button>
            )}
          </div>
        </div>

        {/* Navigator Area */}
        <div className="tool-panel-soft" style={{ flex: 1, minWidth: "250px" }}>
          <h4 style={{ marginTop: 0 }}>Navigasi</h4>
          <div className="flex gap-sm" style={{ flexWrap: "wrap" }}>
            {quiz.questions.map((q, idx) => (
              <button 
                key={q.id}
                onClick={() => setCurrentQuestion(idx)}
                style={{ 
                  width: "48px", height: "48px", 
                  borderRadius: "var(--radius-sm)", 
                  border: "1px solid",
                  borderColor: currentQuestion === idx ? "var(--primary)" : "var(--hairline)",
                  backgroundColor: currentQuestion === idx ? "var(--primary)" : answers[idx] !== undefined ? "var(--canvas)" : "transparent",
                  color: currentQuestion === idx ? "var(--on-primary)" : "var(--ink)",
                  cursor: "pointer",
                  fontSize: "18px",
                  fontWeight: 500
                }}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
