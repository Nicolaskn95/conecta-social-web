import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
   title: 'Termos de uso e privacidade | Conecta Social',
   description:
      'Condições de uso do Conecta Social e informações sobre o tratamento de dados pessoais e os direitos dos titulares.',
};

const sections = [
   { id: 'termos', title: 'Termos de uso' },
   { id: 'dados', title: 'Dados, finalidades e bases legais' },
   { id: 'dados-sensiveis', title: 'Dados sensíveis e de menores' },
   { id: 'compartilhamento', title: 'Compartilhamento e transferências' },
   { id: 'cookies', title: 'Cookies e serviços de terceiros' },
   { id: 'seguranca', title: 'Retenção e segurança' },
   { id: 'recomendacoes', title: 'Recomendações e decisões' },
   { id: 'direitos', title: 'Seus direitos' },
   { id: 'contato', title: 'Controlador e contato' },
] as const;

const privacyLaw =
   'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm';
const dataSubjectPetition =
   'https://www.gov.br/anpd/pt-br/canais_atendimento/cidadao-titular-de-dados/denuncia-peticao-de-titular-referente-lgpd';
const textLink = 'font-bold text-blue-800 underline underline-offset-4 hover:text-blue-950';

function PolicySection({
   index,
   children,
}: {
   index: (typeof sections)[number];
   children: ReactNode;
}) {
   return (
      <section
         id={index.id}
         aria-labelledby={index.id + '-titulo'}
         className="scroll-mt-28 border-b border-slate-200 pb-8 last:border-b-0 last:pb-0"
      >
         <h2
            id={index.id + '-titulo'}
            className="mb-4 text-2xl font-bold leading-tight text-text_color sm:text-3xl"
         >
            {index.title}
         </h2>
         <div className="space-y-4 leading-relaxed text-slate-700 [&>ul]:list-disc [&>ul]:space-y-2 [&>ul]:pl-6">
            {children}
         </div>
      </section>
   );
}

export default function TermsAndPrivacyPage() {
   const controller = process.env.PRIVACY_CONTROLLER_NAME?.trim();
   const identifier = process.env.PRIVACY_CONTROLLER_IDENTIFIER?.trim();
   const contact = process.env.PRIVACY_CONTACT_EMAIL?.trim();
   const officer = process.env.PRIVACY_OFFICER_NAME?.trim();

   return (
      <div className="bg-slate-50">
         <div className="border-b border-blue-100 bg-gradient-to-br from-blue-50 via-white to-white">
            <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
               <p className="mb-3 text-sm font-bold text-blue-800">
                  Conecta Social
               </p>
               <h1 className="text-4xl font-bold tracking-tight text-text_color sm:text-5xl">
                  Termos de uso e privacidade
               </h1>
               <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">
                  Saiba como usar a plataforma, quais dados são tratados na
                  operação dos projetos sociais e como exercer seus direitos.
               </p>
               <p className="mt-5 text-sm text-slate-600">
                  Versão de <time dateTime="2026-12-01">1º de dezembro de 2026</time>
               </p>
            </div>
         </div>

         <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
            <nav
               aria-label="Nesta página"
               className="self-start rounded-xl border border-slate-200 bg-white p-5 lg:sticky lg:top-24"
            >
               <p className="mb-3 text-sm font-bold text-text_color">Nesta página</p>
               <ul className="space-y-2 text-sm">
                  {sections.map(({ id, title }) => (
                     <li key={id}>
                        <a
                           href={'#' + id}
                           className="inline-block rounded py-1 text-slate-700 hover:text-blue-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700"
                        >
                           {title}
                        </a>
                     </li>
                  ))}
               </ul>
            </nav>

            <article className="min-w-0 space-y-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
               <PolicySection index={sections[0]}>
                  <p>
                     O Conecta Social oferece um site de informações sobre
                     iniciativas sociais e uma área credenciada para organizar
                     equipes, eventos, famílias, pedidos, doações e destinações.
                     Estes termos abrangem o site, o painel e o aplicativo
                     móvel. O acesso público pode ser feito sem conta. O acesso
                     operacional depende de credenciamento e permissões.
                  </p>
                  <ul>
                     <li>
                        Use a credencial individual e proteja sua senha.
                        Comunique suspeitas de acesso indevido à organização
                        responsável.
                     </li>
                     <li>
                        Registre informações corretas e necessárias para a
                        atividade autorizada. Trate dados de terceiros somente
                        no exercício de suas atribuições e informe inexatidões
                        para correção.
                     </li>
                     <li>
                        É proibido acessar áreas sem autorização, compartilhar
                        contas, extrair listas para fins alheios à operação,
                        expor dados de beneficiários ou usar a plataforma para
                        fraude, assédio ou discriminação.
                     </li>
                  </ul>
                  <p>
                     Os materiais e marcas da plataforma estão sujeitos aos
                     direitos de seus titulares. Conteúdo de terceiros mantém
                     suas próprias condições de uso. Quem registra ou publica
                     conteúdo deve ter autorização para tanto, inclusive para
                     uso de imagem.
                  </p>
                  <p>
                     A equipe responsável pode corrigir registros, rever
                     permissões e restringir um acesso em caso de risco,
                     desligamento ou uso indevido. Informações públicas sobre
                     eventos, doações ou formas de apoio podem mudar. A
                     confirmação de atendimento ou de entrega depende da
                     organização que conduz a ação.
                  </p>
                  <p>
                     Aplica-se a legislação brasileira. Alterações relevantes
                     nestes termos ou no aviso de privacidade serão
                     identificadas em nova versão e comunicadas pelos meios
                     pertinentes. A consulta a esta página e o uso da
                     plataforma, por si sós, não equivalem a consentimento
                     para o tratamento de dados.
                  </p>
               </PolicySection>

               <PolicySection index={sections[1]}>
                  <p>
                     Os dados têm origem no titular, em seu representante ou
                     na equipe que registra os atendimentos. Registros técnicos
                     são gerados na utilização dos serviços. Cada operação
                     precisa de finalidade definida e de hipótese legal
                     aplicável, conforme a{' '}
                     <a className={textLink} href={privacyLaw}>
                        Lei Geral de Proteção de Dados Pessoais (LGPD)
                     </a>.
                  </p>
                  <ul>
                     <li>
                        <strong>Credenciamento e acesso.</strong> Nome,
                        contato, identificadores, perfil, credencial e
                        registros de sessão. Servem para gerir o vínculo,
                        autenticar e atribuir permissões. Conforme o vínculo,
                        aplicam-se execução de contrato ou procedimentos
                        preliminares, obrigação legal ou interesse legítimo
                        avaliado para segurança.
                     </li>
                     <li>
                        <strong>Atendimento a famílias e pessoas.</strong>{' '}
                        Nome, nascimento, gênero, endereço, vínculo familiar e,
                        conforme o cadastro, contato, CPF, RG, renda familiar,
                        moradia e descrição de pedidos. Servem para organizar o
                        atendimento e vincular necessidades a doações. A
                        organização deve documentar a base aplicável a cada
                        finalidade, como consentimento válido, obrigação legal
                        ou interesse legítimo com avaliação, quando cabível
                        para dados comuns.
                     </li>
                     <li>
                        <strong>Doações e eventos.</strong> Identificação
                        registrada do doador, item, quantidade, destino,
                        retirada ou entrega e informações de organização ou
                        participação em eventos. Servem para gerir a operação,
                        prestar contas e manter o histórico. A base pode
                        decorrer da relação com o titular, de obrigação legal
                        ou de interesse legítimo devidamente avaliado.
                     </li>
                     <li>
                        <strong>Contatos e segurança.</strong> O conteúdo de
                        mensagens, consultas e registros técnicos pode ser
                        usado para responder solicitações, prevenir abusos,
                        diagnosticar falhas e apurar ocorrências. Aplicam-se,
                        conforme a finalidade, interesse legítimo avaliado,
                        obrigação legal ou exercício regular de direitos.
                     </li>
                  </ul>
                  <p>
                     Campos opcionais podem ser deixados em branco. Quando
                     uma informação for necessária para prestar um atendimento
                     ou cumprir uma obrigação legal, a organização deve
                     informar a finalidade e explicar o efeito da falta desse
                     dado. Se o tratamento depender de consentimento, a
                     solicitação deve indicar a finalidade específica e como
                     revogá-lo.
                  </p>
               </PolicySection>

               <PolicySection index={sections[2]}>
                  <p>
                     A informação sobre deficiência ou condição de saúde deve
                     ser tratada com a proteção de dado pessoal sensível. Seu
                     uso deve se limitar ao que for necessário para avaliar
                     acessibilidade ou adequação do atendimento, sob hipótese
                     do art. 11 da LGPD. Quando a base for consentimento, ele
                     deve ser específico, destacado e vinculado a finalidades
                     determinadas. O interesse legítimo do art. 7º não
                     autoriza o tratamento de dados sensíveis.
                  </p>
                  <p>
                     O melhor interesse da criança ou do adolescente deve
                     prevalecer em cada operação, inclusive na escolha da base
                     legal e na limitação dos dados coletados. A informação
                     deve ser acessível ao responsável e adequada à compreensão
                     da criança ou do adolescente. Quando o tratamento de
                     dados de criança se basear em consentimento, ele deve ser
                     específico e destacado e dado por pelo menos um dos pais
                     ou pelo responsável legal, observadas as exceções legais.
                  </p>
               </PolicySection>

               <PolicySection index={sections[3]}>
                  <p>
                     A equipe de cada organização usa informações segundo as
                     atribuições necessárias ao atendimento. Prestadores de
                     hospedagem, banco de dados, armazenamento de imagens,
                     suporte e monitoramento podem tratar dados para operar a
                     plataforma. Parceiros de atendimento podem receber os
                     dados indispensáveis à atividade que executam. Autoridades
                     podem receber informações quando houver obrigação legal
                     ou requisição válida. Cada compartilhamento deve ter
                     finalidade, base legal e responsabilidades definidas.
                  </p>
                  <p>
                     Se um fornecedor armazenar dados, processá-los ou prestar
                     suporte a partir de outro país, a transferência deve
                     observar um mecanismo admitido pelo art. 33 da LGPD e pela
                     regulamentação da ANPD, como cláusulas-padrão contratuais
                     quando aplicáveis. Você pode solicitar informações sobre
                     o compartilhamento, os destinos e as garantias da
                     transferência.
                  </p>
               </PolicySection>

               <PolicySection index={sections[4]}>
                  <p>
                     O painel web usa cookie de autenticação para manter a
                     sessão da área credenciada. Esse cookie expira em até um
                     dia e é removido ao sair da conta. Ele também pode ser
                     removido nas configurações do navegador. Ao bloqueá-lo, o
                     painel pode perder a sessão.
                  </p>
                  <p>
                     Páginas do site podem carregar conteúdo do Instagram e
                     mapas do Google. Esses serviços podem receber dados
                     técnicos de navegação e usar suas próprias tecnologias de
                     armazenamento. Tecnologias opcionais sujeitas a
                     consentimento devem oferecer escolha antes da ativação e
                     retirada da autorização.
                  </p>
                  <p>
                     Quando disponível, a busca por voz usa o microfone
                     mediante permissão do navegador. O reconhecimento pode
                     envolver o fornecedor do navegador. O texto reconhecido
                     é enviado à busca para responder à pergunta. Quando o
                     assistente da FAQ estiver integrado à Maritaca AI, a
                     pergunta e trechos da conversa podem ser enviados ao
                     fornecedor para gerar a resposta. Evite incluir
                     documentos, dados de saúde ou outras informações
                     pessoais nas consultas.
                  </p>
               </PolicySection>

               <PolicySection index={sections[5]}>
                  <p>
                     O período de guarda varia com o tipo de registro, a
                     necessidade do atendimento, as obrigações legais e o
                     exercício regular de direitos. Ao terminar a finalidade
                     ou o prazo aplicável, os dados devem ser eliminados ou
                     anonimizados, salvo hipótese de conservação autorizada
                     pela LGPD. A conservação em cópias de segurança deve
                     observar o ciclo de descarte definido para elas.
                  </p>
                  <p>
                     A organização deve aplicar medidas técnicas e
                     administrativas proporcionais ao risco, como controle de
                     permissões, proteção das credenciais e revisão dos
                     registros de acesso. Incidentes que possam acarretar
                     risco ou dano relevante aos titulares devem ser
                     comunicados à Autoridade Nacional de Proteção de Dados
                     (ANPD) e aos titulares, nos prazos aplicáveis.
                  </p>
               </PolicySection>

               <PolicySection index={sections[6]}>
                  <p>
                     As sugestões de destinação apoiam a equipe na
                     comparação entre doações disponíveis e pedidos em
                     aberto. Quando os recursos de busca semântica e
                     explicação assistida estiverem habilitados, descrições
                     operacionais e características do item podem ser usadas
                     para recuperar pedidos semelhantes e indicar o que
                     precisa de conferência. A equipe decide se usa a
                     sugestão e confirma a destinação e o recebimento.
                  </p>
                  <p>
                     Você pode solicitar informações sobre os critérios e
                     contestar uma sugestão que afete seu atendimento. A LGPD
                     também prevê o direito de solicitar revisão de decisões
                     tomadas unicamente com base em tratamento automatizado
                     que afetem seus interesses.
                  </p>
               </PolicySection>

               <PolicySection index={sections[7]}>
                  <p>
                     Você ou seu representante pode solicitar gratuitamente,
                     nos termos da LGPD:
                  </p>
                  <ul>
                     <li>Confirmação de tratamento e acesso aos seus dados.</li>
                     <li>Correção de dados incompletos, inexatos ou desatualizados.</li>
                     <li>
                        Anonimização, bloqueio ou eliminação de dados
                        desnecessários, excessivos ou tratados irregularmente.
                     </li>
                     <li>
                        Portabilidade, conforme regulamentação, observados os
                        segredos comercial e industrial.
                     </li>
                     <li>
                        Eliminação de dados tratados com consentimento,
                        ressalvadas as hipóteses legais de conservação.
                     </li>
                     <li>
                        Informação sobre compartilhamento, sobre a possibilidade
                        de negar o consentimento e sobre as consequências da
                        recusa.
                     </li>
                     <li>
                        Revogação do consentimento e oposição a tratamentos
                        realizados sem consentimento quando houver descumprimento
                        da LGPD.
                     </li>
                     <li>
                        Revisão de decisão tomada exclusivamente por tratamento
                        automatizado que afete seus interesses e informações
                        sobre seus critérios e procedimentos nos limites legais.
                     </li>
                  </ul>
                  <p>
                     A confirmação ou o acesso pode ser fornecido de imediato
                     em formato simplificado. A declaração completa é
                     fornecida em até 15 dias a partir do pedido, ressalvada
                     regra específica aplicável. Pode ser solicitada
                     comprovação proporcional de identidade ou representação
                     para proteger os dados. Guarde o comprovante de sua
                     solicitação. Se o direito não puder ser exercido junto
                     ao controlador, é possível{' '}
                     <a className={textLink} href={dataSubjectPetition}>
                        apresentar uma petição à ANPD
                     </a>.
                  </p>
               </PolicySection>

               <PolicySection index={sections[8]}>
                  <p>
                     Controlador é quem decide por que e como os dados são
                     tratados. Para dados de atendimento, procure a
                     organização responsável pelo projeto social que realizou
                     o seu cadastro.
                  </p>
                  {controller && (
                     <p>
                        <strong>Controlador responsável pela operação desta plataforma</strong>
                        <br />
                        {controller}{identifier ? ' · ' + identifier : ''}
                     </p>
                  )}
                  {officer && (
                     <p>
                        <strong>Encarregado pelo tratamento de dados</strong>
                        <br />
                        {officer}
                     </p>
                  )}
                  {contact && (
                     <p>
                        <strong>Canal de privacidade</strong>
                        <br />
                        <a className={textLink + ' break-all'} href={'mailto:' + contact}>
                           {contact}
                        </a>
                     </p>
                  )}
                  {(!controller || !contact) && (
                     <p className="rounded-lg border border-blue-100 bg-blue-50 p-4">
                        A identificação oficial e o canal de privacidade serão
                        completados neste aviso após confirmação pela
                        organização responsável pela plataforma.
                     </p>
                  )}
                  <p>
                     Ao entrar em contato, descreva o direito que deseja
                     exercer e informe um meio para receber a resposta. Evite
                     enviar CPF, documentos ou dados de saúde no primeiro
                     contato.
                  </p>
               </PolicySection>
            </article>
         </div>
      </div>
   );
}
