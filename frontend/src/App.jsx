import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import "./App.css";

const socket = io(import.meta.env.VITE_SOCKET_URL);

function App() {
  const [poll, setPoll] = useState(null);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState("React\nVue\nAngular\nSvelte");

  const isAdmin = window.location.port === "3001";

  useEffect(() => {
    socket.on("poll:update", (data) => {
      setPoll(data);
    });

    return () => {
      socket.off("poll:update");
    };
  }, []);

  const createPoll = () => {
    const preparedOptions = options
        .split("\n")
        .map((option) => option.trim())
        .filter(Boolean);

    if (!question || preparedOptions.length < 2) {
      alert("Podaj pytanie i minimum 2 odpowiedzi.");
      return;
    }

    socket.emit("poll:create", {
      question,
      options: preparedOptions
    });
  };

  const vote = (index) => {
    socket.emit("poll:vote", index);
  };

  const resetVotes = () => {
    socket.emit("poll:reset");
  };

  const totalVotes = poll ? poll.votes.reduce((sum, value) => sum + value, 0) : 0;

  return (
      <div className="app">
        <header>
          <h1>Live-Techniki</h1>
          <p>System ankiet Live z wykorzystaniem WebSockets</p>
        </header>

        {isAdmin ? (
            <main className="single">
              <section className="card">
                <h2>Panel administratora</h2>

                <input
                    placeholder="Treść pytania"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                />

                <textarea
                    value={options}
                    onChange={(e) => setOptions(e.target.value)}
                    rows="6"
                    placeholder="Każda odpowiedź w osobnej linii"
                />

                <button onClick={createPoll}>Utwórz ankietę</button>
                <button className="secondary" onClick={resetVotes}>
                  Resetuj głosy
                </button>
              </section>

              <Results poll={poll} totalVotes={totalVotes} />
            </main>
        ) : (
            <main className="single">
              <section className="card">
                <h2>Panel użytkownika</h2>

                {poll ? (
                    <>
                      <h3>{poll.question}</h3>

                      {poll.options.map((option, index) => (
                          <button key={option} onClick={() => vote(index)}>
                            {option}
                          </button>
                      ))}
                    </>
                ) : (
                    <p>Brak aktywnej ankiety.</p>
                )}
              </section>

              <Results poll={poll} totalVotes={totalVotes} />
            </main>
        )}
      </div>
  );
}

function Results({ poll, totalVotes }) {
  if (!poll) {
    return (
        <section className="card">
          <h2>Wyniki na żywo</h2>
          <p>Brak danych.</p>
        </section>
    );
  }

  return (
      <section className="card">
        <h2>Wyniki na żywo</h2>

        {poll.options.map((option, index) => {
          const percent =
              totalVotes === 0
                  ? 0
                  : Math.round((poll.votes[index] / totalVotes) * 100);

          return (
              <div className="result" key={option}>
                <div className="result-label">
                  <span>{option}</span>
                  <span>
                {poll.votes[index]} głosów ({percent}%)
              </span>
                </div>

                <div className="bar">
                  <div style={{ width: `${percent}%` }} />
                </div>
              </div>
          );
        })}
      </section>
  );
}

export default App;