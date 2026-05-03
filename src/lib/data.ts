import {
  Building2,
  GraduationCap,
  HeartPulse,
  BarChart3,
  Code2,
  ShieldCheck,
  Lightbulb,
  Users,
  TrendingUp,
  Headphones,
  Globe2,
  UserIcon,
  UserKeyIcon,
  SettingsIcon,
  UserStarIcon,
  UsersIcon,
  ShieldUserIcon,
} from "lucide-react";

export const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Segmentos", href: "#segmentos" },
  { label: "Sobre nós", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export const solutions = [
  {
    name: "SECP Servidor",
    description:
      "Acesse seu painel individual para consultar marcações, acompanhar espelho de frequência, justificar ocorrências, solicitar ajustes e verificar saldos de banco de horas, compensações, folgas e recesso.",
    icon: UserIcon,
    // color: "text-blue-600",
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
  
  {
    name: "SECP Gestor",
    description:
      "Acompanhe a frequência dos servidores vinculados à sua unidade, analise justificativas, aprove ajustes de ponto, homologue espelhos de frequência e consulte pendências da equipe.",
    icon: UserKeyIcon,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    name: "SECP Nucgp",
    description:
      "Gerencie informações funcionais, cadastros de servidores, lotações, jornadas, afastamentos, licenças, feriados, regras de frequência e fechamento mensal de ponto.",
    icon: UsersIcon,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    name: "SECP Nutec",
    description:
      "Acompanhe a saúde técnica do SECP, consulte logs, monitore integrações, filas de processamento, autenticação, serviços de biometria, notificações e rotinas de sustentação do sistema.",
    icon: ShieldUserIcon,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    name: "SECP Auditor",
    description:
      "Consulte registros, trilhas de auditoria, histórico de alterações, aprovações, homologações e relatórios de conformidade, com acesso voltado à fiscalização e controle.",
    icon: UserStarIcon,
    color: "text-sky-700",
    bg: "bg-sky-50",
  },
  {
    name: "SECP Master",
    description:
      "Administre globalmente o SECP, incluindo tenants, órgãos, unidades, perfis, permissões, integrações, parâmetros gerais, segurança e configurações sistêmicas.",
    icon: SettingsIcon,
    color: "text-blue-700",
    bg: "bg-blue-50",
  },
];

export const metrics = [
  { value: "+100", label: "Clientes atendidos em todo o Brasil", icon: Users },
  { value: "+200", label: "Projetos entregues com sucesso", icon: Building2 },
  { value: "99,9%", label: "Uptime e segurança que você confia", icon: ShieldCheck },
  { value: "24/7", label: "Suporte especializado sempre disponível", icon: Headphones },
];

export const benefits = [
  {
    title: "Segurança e Conformidade",
    description:
      "Soluções alinhadas às melhores práticas de segurança, governança e proteção de dados.",
    icon: ShieldCheck,
  },
  {
    title: "Inovação Constante",
    description:
      "Investimento contínuo em tecnologia de ponta para entregar mais valor.",
    icon: Lightbulb,
  },
  {
    title: "Foco no Cliente",
    description:
      "Atuação lado a lado para entender o contexto e resolver desafios reais.",
    icon: Users,
  },
  {
    title: "Resultados Comprovados",
    description:
      "Metodologias e indicadores que garantem performance e retorno sobre investimento.",
    icon: TrendingUp,
  },
];

export const footerLinks = {
  Soluções: ["Jaraki GovTech", "Jaraki Educacional", "Jaraki Health", "Jaraki Finance", "Jaraki Systems"],
  Empresa: ["Sobre nós", "Cases", "Blog", "Trabalhe conosco", "Contato"],
  Suporte: ["Central de ajuda", "Documentação", "Suporte técnico", "Status do sistema"],
};

export const contact = [
  { label: "(61) 99999-9999", icon: Headphones },
  { label: "contato@jaraki.com.br", icon: Globe2 },
  { label: "Brasília - DF, Brasil", icon: Building2 },
];
