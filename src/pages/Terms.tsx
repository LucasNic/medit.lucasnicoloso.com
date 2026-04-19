import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export default function Terms() {
  return (
    <>
      <Nav />
      <main className="legal container">
        <Link to="/" className="back">← Voltar ao início</Link>
        <h1>Termos de Uso</h1>
        <div className="lastupdate">Última atualização: abril de 2026</div>

        <p>
          Bem-vindo ao MediT. Ao baixar, acessar ou utilizar o aplicativo MediT
          ("Aplicativo", "Serviço"), você concorda com estes Termos de Uso. Se você
          não concorda, por favor não utilize o Aplicativo.
        </p>

        <h2>1. Sobre o Serviço</h2>
        <p>
          MediT é um aplicativo de meditação que oferece sons ambientes, mixagens
          personalizáveis, respiração guiada e estatísticas de uso pessoal. O
          Aplicativo é fornecido "como está", sem garantias de qualquer natureza.
        </p>

        <h2>2. Conta de usuário</h2>
        <p>
          O uso do Aplicativo não requer cadastro obrigatório — você pode utilizá-lo
          de forma anônima. Ao criar uma conta (e-mail/senha ou Google), você se
          responsabiliza pelas informações fornecidas e pela segurança das suas
          credenciais.
        </p>

        <h2>3. Assinatura Premium</h2>
        <p>
          O MediT oferece recursos gratuitos e recursos Premium mediante assinatura
          processada pelas lojas de aplicativos (Apple App Store / Google Play). As
          cobranças, renovações e cancelamentos seguem as políticas da respectiva
          loja. Para cancelar, utilize as configurações da sua conta na loja.
        </p>

        <h2>4. Uso aceitável</h2>
        <p>Você concorda em <strong>não</strong>:</p>
        <ul>
          <li>Utilizar o Aplicativo para fins ilegais ou não autorizados</li>
          <li>Tentar burlar restrições técnicas ou de assinatura</li>
          <li>Fazer engenharia reversa, descompilar ou extrair o código-fonte</li>
          <li>Redistribuir ou comercializar o conteúdo do Aplicativo</li>
        </ul>

        <h2>5. Propriedade intelectual</h2>
        <p>
          Todo o conteúdo do Aplicativo — incluindo áudios, ícones, textos, código e
          design — é protegido por direitos autorais. O uso do Aplicativo concede
          apenas uma licença pessoal, limitada, não exclusiva e intransferível.
        </p>

        <h2>6. Avisos de saúde</h2>
        <p>
          O MediT <strong>não substitui</strong> atendimento médico, psicológico ou
          psiquiátrico. Se você sofre de qualquer condição de saúde, consulte um
          profissional antes de utilizar técnicas de respiração ou meditação.
          Descontinue o uso se sentir desconforto.
        </p>

        <h2>7. Limitação de responsabilidade</h2>
        <p>
          Na máxima extensão permitida por lei, o MediT e seus desenvolvedores não se
          responsabilizam por quaisquer danos diretos, indiretos, incidentais ou
          consequenciais decorrentes do uso ou incapacidade de uso do Aplicativo.
        </p>

        <h2>8. Alterações</h2>
        <p>
          Podemos atualizar estes Termos a qualquer momento. Alterações significativas
          serão comunicadas pelo Aplicativo ou pelo e-mail da conta. O uso continuado
          após a notificação constitui aceite da nova versão.
        </p>

        <h2>9. Lei aplicável</h2>
        <p>
          Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica
          eleito o foro da comarca de domicílio do usuário para dirimir quaisquer
          controvérsias.
        </p>

        <h2>10. Contato</h2>
        <p>
          Dúvidas sobre estes Termos?{" "}
          <a href="mailto:support@lucasnicoloso.com">support@lucasnicoloso.com</a>
        </p>
      </main>
      <Footer />
    </>
  );
}
