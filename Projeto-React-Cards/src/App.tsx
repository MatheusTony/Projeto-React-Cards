
import Card from './Card';
import { alunos } from './data';

function App() {
  return (
    <div className="cards-container">
      <h1>Cards do Projeto PEI</h1>
      {alunos.map(aluno => (
        <Card key={aluno.id} data={aluno} />
      ))}
    </div>
  );
}

export default App;