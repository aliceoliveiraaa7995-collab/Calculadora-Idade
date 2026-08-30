import { useState } from 'react';
import './App.css';

function App() {
    const [nome, setNome] = useState('');
    const [dataNascimento, setDataNascimento] = useState('');

    const [resultado, setResultado] = useState(null);
    const [erro, setErro] = useState('');

    // Função que calcula a idade exata com base no dia atual
    const calcularIdade = () => {
        if (!nome.trim() || !dataNascimento) {
            setErro('Por favor, preencha o nome e a data de nascimento.');
            setResultado(null);
            return;
        }

        const hoje = new Date();
        const nascimento = new Date(dataNascimento);

        if (nascimento > hoje) {
            setErro('A data de nascimento não pode ser no futuro!');
            setResultado(null);
            return;
        }

        let idade = hoje.getFullYear() - nascimento.getFullYear();
        const mes = hoje.getMonth() - nascimento.getMonth();

        if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
            idade--;
        }

        let classificacao = '';
        if (idade <= 12) {
            classificacao = 'Criança';
        } else if (idade >= 13 && idade <= 17) {
            classificacao = 'Adolescente';
        } else if (idade >= 18 && idade <= 59) {
            classificacao = 'Adulto';
        } else {
            classificacao = 'Pessoa Idosa';
        }

        setResultado({
            nome: nome.trim(),
            idadeCalculada: idade,
            grupo: classificacao
        });

        setErro('');
    };

    const limpar = () => {
        setNome('');
        setDataNascimento('');
        setResultado(null);
        setErro('');
    };

    return (
        <div className="card-formulario">
            <h2>CALCULADORA DE IDADE</h2>

            <input type="text" placeholder="Nome da pessoa" value={nome} onChange={(e) => setNome(e.target.value)} />
            <input type="date" value={dataNascimento} onChange={(e) => setDataNascimento(e.target.value)} />

            <button onClick={calcularIdade}>Calcular Idade</button>
            <button onClick={limpar} style={{ backgroundColor: '#6b7280', marginTop: '-5px' }}>Limpar</button>

            {erro && <p style={{ color: '#dc2626', margin: 0, fontSize: '0.9rem', textAlign: 'center' }}>{erro}</p>}

            {resultado && (
                <div className="Resultado">
                    <p>Nome: {resultado.nome}</p>
                    <p>Idade: {resultado.idadeCalculada} anos</p>
                    <p>Classificação: {resultado.grupo}</p>
                </div>
            )}
        </div>
    );
}

export default App;