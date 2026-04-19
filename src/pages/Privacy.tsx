import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export default function Privacy() {
  return (
    <>
      <Nav />
      <main className="legal container">
        <Link to="/" className="back">← Voltar ao início</Link>
        <h1>Política de Privacidade</h1>
        <div className="lastupdate">Última atualização: abril de 2026</div>

        <p>
          O MediT ("nós") respeita a sua privacidade e está comprometido com a proteção
          dos seus dados pessoais, em conformidade com a Lei Geral de Proteção de Dados
          (Lei nº 13.709/2018 — LGPD).
        </p>

        <h2>1. Dados que coletamos</h2>
        <ul>
          <li>Nome e e-mail (fornecidos no cadastro)</li>
          <li>Dados de autenticação (Firebase Auth — e-mail/senha ou Google OAuth)</li>
          <li>
            Dados de uso: sessões de escuta, tempo acumulado, mixes salvos, sessões de
            respiração, preferências (tema, idioma)
          </li>
        </ul>

        <h2>2. Finalidade do tratamento</h2>
        <p>Utilizamos seus dados para:</p>
        <ul>
          <li>Autenticar seu acesso ao app</li>
          <li>Sincronizar configurações e mixes entre dispositivos</li>
          <li>Exibir estatísticas pessoais de uso</li>
          <li>Melhorar a experiência do app com base em padrões de uso agregados</li>
        </ul>

        <h2>3. Base legal</h2>
        <p>
          O tratamento é realizado com base no seu consentimento (Art. 7º, I da LGPD)
          concedido ao criar sua conta, e na execução do contrato de uso do app
          (Art. 7º, V).
        </p>

        <h2>4. Compartilhamento</h2>
        <p>
          Seus dados não são vendidos, alugados ou compartilhados com terceiros para
          fins de marketing. Os dados são armazenados no Google Firebase (servidores
          nos EUA) para autenticação e sincronização.
        </p>

        <h2>5. Retenção</h2>
        <p>
          Seus dados são mantidos enquanto sua conta estiver ativa. Ao solicitar
          exclusão da conta, todos os dados pessoais serão removidos em até 30 dias.
        </p>

        <h2>6. Seus direitos (ARCO)</h2>
        <p>Você pode, a qualquer momento:</p>
        <ul>
          <li>Acessar seus dados pessoais</li>
          <li>Corrigir dados incompletos ou incorretos</li>
          <li>Solicitar a exclusão dos seus dados</li>
          <li>Revogar o consentimento</li>
        </ul>
        <p>Para exercer seus direitos, entre em contato pelo e-mail abaixo.</p>

        <h2>7. Contato do Encarregado (DPO)</h2>
        <p>
          Lucas Nicoloso
          <br />
          <a href="mailto:support@lucasnicoloso.com">support@lucasnicoloso.com</a>
        </p>
      </main>
      <Footer />
    </>
  );
}
